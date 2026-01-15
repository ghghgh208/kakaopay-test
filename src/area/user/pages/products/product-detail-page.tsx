"use client"

import { KakaoPayBuyNowButton } from "@/area/user/pages/products/_components/KakaoPayBuyNowButton"

const MOCK: Record<string, { id: string; name: string; price: number }> = {
  "p-001": { id: "p-001", name: "국산 설향 딸기 500g", price: 12900 },
  "p-002": { id: "p-002", name: "햅쌀 백미 10kg", price: 32900 },
}

export function ProductDetailPage({ productId }: { productId: string }) {
    const product = MOCK[productId]
  
    return (
      <section className="space-y-6">
        <div className="rounded-2xl border bg-white p-6 text-sm text-zinc-600">
          debug productId: <b className="text-zinc-900">{String(productId)}</b>
        </div>
  
        {!product ? (
          <div className="rounded-2xl border bg-white p-6">
            상품을 찾을 수 없어요.
          </div>
        ) : (
          <>
            <div className="rounded-2xl border bg-white p-6">
              <h1 className="text-2xl font-semibold">{product.name}</h1>
              <p className="mt-2 text-zinc-600">{product.price.toLocaleString()}원</p>
            </div>
  
            <div className="rounded-2xl border bg-white p-6">
              <KakaoPayBuyNowButton productId={product.id} qty={1} />
            </div>
          </>
        )}
      </section>
    )
  }
  