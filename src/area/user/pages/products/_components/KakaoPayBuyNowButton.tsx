"use client"

import { readyKakaoPay } from "@/area/user/api/payments"
import type { OrderDraft } from "@/features/order/types/payment"
import { useState } from "react"
import { PayButton } from "@/shared/ui/PayButton"

type Props = {
  productId: string
  qty?: number
}

export function KakaoPayBuyNowButton({ productId, qty = 1 }: Props) {
  const [loading, setLoading] = useState(false)

  const onClick = async () => {
    try {
      setLoading(true)

      const draft: OrderDraft = {
        kind: "DIRECT",
        items: [{ productId, qty }],
      }

      const { redirectUrl } = await readyKakaoPay(draft)
      window.location.href = redirectUrl
    } catch (e) {
      alert(e instanceof Error ? e.message : "결제 준비 실패")
    } finally {
      setLoading(false)
    }
  }

  return (
    <PayButton full onClick={onClick} disabled={loading}>
      {loading ? "결제 준비 중..." : "카카오페이로 바로결제"}
    </PayButton>
  )
}

