import { NextResponse } from "next/server"
import { env } from "@/config/env"
import type { OrderDraft } from "@/features/order/types/payment"
import { mockCatalog } from "@/server/catalog/mock-catalog"
import { savePending } from "@/server/payments/kakaopay-memory"


export const runtime = "nodejs"

type ReadyRequest = {
  // DIRECT든 CART든 결국 items[]로 통일해서 보내는 걸 권장
  draft: OrderDraft
  partnerUserId?: string // 로그인 붙이면 유저 id 넣기(지금은 옵션)
}

function computeOrder(draft: OrderDraft) {
  const items = draft.items

  if (!items?.length) {
    throw new Error("No items")
  }

  let total = 0
  const names: string[] = []

  for (const it of items) {
    const product = mockCatalog[it.productId]
    if (!product) throw new Error(`Unknown productId: ${it.productId}`)
    if (it.qty <= 0) throw new Error(`Invalid qty for ${it.productId}`)

    total += product.price * it.qty
    names.push(product.name)
  }

  // 카카오페이는 item_name 길이/표현을 너무 길게 하지 않는 게 안전
  const itemName = names.length === 1 ? names[0] : `${names[0]} 외 ${names.length - 1}건`

  return { totalAmount: total, itemName, quantity: items.reduce((a, b) => a + b.qty, 0) }
}

export async function POST(req: Request) {
  try {
    const body = (await req.json()) as ReadyRequest
    const { draft, partnerUserId } = body

    const orderId = crypto.randomUUID() // 우리 쪽 주문번호(임시)
    const partner_order_id = orderId
    const partner_user_id = partnerUserId ?? "guest"

    // 주문 합계 및 카카오페이 결제 정보 계산
    const { totalAmount, itemName, quantity } = computeOrder(draft)

    const approvalUrl = `${env.APP_URL}/orders/complete`
    const failUrl = `${env.APP_URL}/orders/fail`
    const cancelUrl = `${env.APP_URL}/orders/cancel`


    // KakaoPay ready 요청 payload
    const payload = {
      cid: env.KAKAOPAY_CID,
      partner_order_id,
      partner_user_id,
      item_name: itemName,
      quantity,
      total_amount: totalAmount,
      tax_free_amount: 0,
      approval_url: approvalUrl,
      fail_url: failUrl,
      cancel_url: cancelUrl,
    }
    

    const res = await fetch("https://open-api.kakaopay.com/online/v1/payment/ready", {
      method: "POST",
      headers: {
        Authorization: `SECRET_KEY ${env.KAKAOPAY_SECRET_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify(payload),
      cache: "no-store",
    })
    
  
    const raw = await res.text()
    
    let data: unknown
    try {
      data = JSON.parse(raw)
    } catch {
      data = { raw }
    }
    
    if (!res.ok) {
      console.log("❌ Kakao ready failed", { status: res.status, data })
      return NextResponse.json(
        { message: "KakaoPay ready failed", kakao: data },
        { status: 400 }
      )
    }

    
    console.log("📦 Kakao payload", payload)
    console.log("🔑 Authorization", `SECRET_KEY ${env.KAKAOPAY_SECRET_KEY.slice(0, 10)}...`)

    // ✅ 여기서부터는 data가 unknown이니까 안전하게 꺼내기
    const obj = (typeof data === "object" && data !== null) ? data as Record<string, unknown> : {}
    
    const tid = typeof obj.tid === "string" ? obj.tid : ""
    const redirectUrl =
      typeof obj.next_redirect_pc_url === "string"
        ? obj.next_redirect_pc_url
        : typeof obj.next_redirect_mobile_url === "string"
          ? obj.next_redirect_mobile_url
          : ""
    
    // tid/redirectUrl 검증
    if (!tid || !redirectUrl) {
      return NextResponse.json(
        { message: "Invalid KakaoPay response", kakao: data },
        { status: 500 }
      )
    }
    

    // approve에서 쓰려고 tid를 우리 서버에 저장
    savePending({
      orderId,
      tid,
      draft,
      totalAmount,
      createdAt: Date.now(),
    })

    return NextResponse.json({
      orderId,
      redirectUrl,
    })
  } catch (e) {
    const msg = e instanceof Error ? e.message : "Unknown error"
    return NextResponse.json({ message: msg }, { status: 500 })
  }
}
