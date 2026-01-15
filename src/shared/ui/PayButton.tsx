"use client"

import { cn } from "@/lib/styles/cn"

type Props = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  full?: boolean
}

export function PayButton({ className, full, disabled, ...props }: Props) {
  return (
    <button
      {...props}
      disabled={disabled}
      className={cn(
        "inline-flex items-center justify-center rounded-xl px-5 py-3 text-sm font-semibold",
        "bg-lime-500 text-zinc-950 shadow-sm",
        "hover:bg-lime-400 active:bg-lime-500",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lime-300",
        "disabled:cursor-not-allowed disabled:opacity-50",
        full && "w-full",
        className
      )}
    />
  )
}
