import type { OrderDraft } from "@/features/order/types/payment"

export type PendingKakaoPay = {
  orderId: string
  tid: string
  draft: OrderDraft
  totalAmount: number
  createdAt: number
}

// dev 서버에서 HMR로 모듈이 리로드돼도 최대한 유지되게 globalThis 사용
const g = globalThis as unknown as { __kakaopayPending?: Map<string, PendingKakaoPay> }

export const pendingKakaoPay: Map<string, PendingKakaoPay> =
  g.__kakaopayPending ?? (g.__kakaopayPending = new Map())

export function savePending(p: PendingKakaoPay) {
  pendingKakaoPay.set(p.orderId, p)
}

export function getPending(orderId: string) {
  return pendingKakaoPay.get(orderId)
}

export function deletePending(orderId: string) {
  pendingKakaoPay.delete(orderId)
}
