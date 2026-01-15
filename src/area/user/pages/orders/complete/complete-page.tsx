"use client"

import { useEffect, useState } from "react"
import { useSearchParams, useRouter } from "next/navigation"
import { approveKakaoPay } from "@/area/user/api/payments"

export function CompletePage() {
  const params = useSearchParams()
  const router = useRouter()

  const orderId = params.get("orderId")
  const pgToken = params.get("pg_token")

  const [status, setStatus] = useState<"loading" | "success" | "error">("loading")
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    if (!orderId || !pgToken) {
      setStatus("error")
      setError("결제 정보가 올바르지 않습니다.")
      return
    }

    approveKakaoPay(orderId, pgToken)
      .then(() => setStatus("success"))
      .catch((e) => {
        setStatus("error")
        setError(e.message ?? "결제 승인 실패")
      })
  }, [orderId, pgToken])

  if (status === "loading") {
    return <div className="p-6">결제 승인 중...</div>
  }

  if (status === "error") {
    return (
      <div className="p-6">
        <p className="text-red-600">{error}</p>
        <button
          className="mt-4 rounded bg-black px-4 py-2 text-white"
          onClick={() => router.replace("/")}
        >
          홈으로
        </button>
      </div>
    )
  }

  return (
    <div className="p-6">
      <h1 className="text-xl font-bold">결제가 완료되었습니다 🎉</h1>
      <button
        className="mt-4 rounded bg-black px-4 py-2 text-white"
        onClick={() => router.replace("/orders")}
      >
        주문내역 보기
      </button>
    </div>
  )
}
