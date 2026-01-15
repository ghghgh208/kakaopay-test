export type OrderDraft =
  | { kind: "DIRECT"; items: { productId: string; qty: number }[] }
  | { kind: "CART"; items: { productId: string; qty: number }[] }
