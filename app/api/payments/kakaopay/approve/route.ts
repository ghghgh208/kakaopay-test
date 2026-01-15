import { NextResponse } from "next/server"
import { env } from "@/config/env"
import { getPending, deletePending } from "@/server/payments/kakaopay-memory"

export const runtime = "nodejs"

type ApproveRequest = {
  orderId: string
  pgToken: string
  partnerUserId?: string
}

export async function POST(req: Request) {
  try {
    const body = (await req.json()) as ApproveRequest
    const { orderId, pgToken, partnerUserId } = body

    if (!orderId || !pgToken) {
      return NextResponse.json({ message: "Missing params" }, { status: 400 })
    }

    // ready 단계에서 저장해둔 tid를 조회
    const pending = getPending(orderId)
    if (!pending) {
      return NextResponse.json({ message: "Order not found or expired" }, { status: 404 })
    }

    // KakaoPay approve 요청 파라미터
    const params = new URLSearchParams({
      cid: env.KAKAOPAY_CID,
      tid: pending.tid,
      partner_order_id: orderId,
      partner_user_id: partnerUserId ?? "guest",
      pg_token: pgToken,
    })

    const res = await fetch("https://open-api.kakaopay.com/online/v1/payment/approve", {
      method: "POST",
      headers: {
        Authorization: `SECRET_KEY ${env.KAKAOPAY_SECRET_KEY}`,
        "Content-Type": "application/x-www-form-urlencoded;charset=utf-8",
      },
      body: params.toString(),
      cache: "no-store",
    })

    const data = await res.json()

    if (!res.ok) {
      return NextResponse.json(
        { message: "KakaoPay approve failed", kakao: data },
        { status: 400 }
      )
    }

    // 승인 성공 → 임시 저장 삭제
    deletePending(orderId)

    // 실서비스면 여기서:
    // - 주문 상태 PAID로 변경
    // - 결제 정보 저장
    // - 재고 차감

    return NextResponse.json({
      orderId,
      approvedAt: data.approved_at,
      amount: data.amount,
    })
  } catch (e) {
    const msg = e instanceof Error ? e.message : "Unknown error"
    return NextResponse.json({ message: msg }, { status: 500 })
  }
}
