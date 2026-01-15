import Link from "next/link"

export default function CustomerLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <div className="min-h-screen bg-zinc-50">
      {/* 헤더 */}
      <header className="border-b bg-white">
        <div className="mx-auto flex h-14 max-w-5xl items-center px-6">
          <Link
            href="/"
            className="text-lg font-bold tracking-tight text-zinc-900"
          >
            함께팜
          </Link>
        </div>
      </header>

      {/* 페이지 */}
      <main>{children}</main>
    </div>
  )
}
