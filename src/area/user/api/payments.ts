import type { OrderDraft } from "@/features/order/types/payment"
import { http } from "@/lib/http/client"

// 결제 준비 (ready)
export async function readyKakaoPay(draft: OrderDraft) {
  const { data } = await http.post("/api/payments/kakaopay/ready", {
    draft,
  })

  return data as {
    orderId: string
    redirectUrl: string
  }
}

// 결제 승인 (approve)
export async function approveKakaoPay(orderId: string, pgToken: string) {
  const { data } = await http.post("/api/payments/kakaopay/approve", {
    orderId,
    pgToken,
  })

  return data
}
