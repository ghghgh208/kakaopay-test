import Link from "next/link"

const MOCK = [
  { id: "p-001", name: "국산 설향 딸기 500g", price: 12900 },
  { id: "p-002", name: "햅쌀 백미 10kg", price: 32900 },
]


export function ProductsPage() {
  return (
    <main className="mx-auto max-w-3xl p-6">
      <h1 className="text-xl font-semibold">상품 목록</h1>

      <ul className="mt-4 space-y-3">
        {MOCK.map((p) => (
          <li key={p.id} className="rounded-xl border p-4">
            <div className="flex items-center justify-between">
              <div>
                <div className="font-medium">{p.name}</div>
                <div className="text-sm text-zinc-500">
                  {p.price.toLocaleString()}원
                </div>
              </div>

              <Link
                href={`/products/${p.id}`}
                className="rounded-xl bg-lime-500 px-4 py-2 text-sm font-semibold text-zinc-950 hover:bg-lime-400"
              >
                보기
              </Link>
            </div>
          </li>
        ))}
      </ul>
    </main>
  )
}
