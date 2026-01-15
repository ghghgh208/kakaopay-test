"use client"

import { useState } from "react"
import { readyKakaoPay } from "@/area/user/api/payments"
import type { OrderDraft } from "@/features/order/types/payment"
import { useCartStore } from "@/stores/cart.store"
import { PayButton } from "@/shared/ui/PayButton"

export function KakaoPayCheckoutButton() {
  const [loading, setLoading] = useState(false)
  const items = useCartStore((s) => s.items)

  const onClick = async () => {
    if (!items.length) {
      alert("장바구니가 비어있어요.")
      return
    }

    try {
      setLoading(true)

      const draft: OrderDraft = {
        kind: "CART",
        items: items.map((i) => ({ productId: i.productId, qty: i.qty })),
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
      {loading ? "결제 준비 중..." : "카카오페이로 결제하기"}
    </PayButton>
  )
}
