"use client"

import { Check, Copy } from "lucide-react"
import { useEffect, useRef, useState } from "react"

import { cn } from "@/lib/utils"

export default function CopyButton({
  code,
  label,
}: {
  code: string
  label: string
}) {
  const [status, setStatus] = useState<"idle" | "copied" | "error">("idle")
  const copyAttempt = useRef(0)
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined)

  useEffect(() => () => {
    copyAttempt.current += 1
    clearTimeout(timer.current)
  }, [])

  async function copy() {
    const attempt = ++copyAttempt.current
    let result: "copied" | "error" = "copied"

    try {
      await navigator.clipboard.writeText(code)
    } catch {
      result = "error"
    }

    if (attempt !== copyAttempt.current) return

    clearTimeout(timer.current)
    setStatus(result)
    if (result === "copied") {
      timer.current = setTimeout(() => setStatus("idle"), 1500)
    }
  }

  return (
    <div className="flex shrink-0 items-center gap-2">
      <span
        role="status"
        className={cn("text-xs text-destructive", status !== "error" && "sr-only")}
      >
        {status === "copied" ? "Copied" : status === "error" ? "Copy failed" : ""}
      </span>
      <button
        type="button"
        className="inline-flex size-9 items-center justify-center rounded-md bg-background hover:bg-accent"
        aria-label={label}
        title={status === "copied" ? "Copied" : label}
        onClick={() => void copy()}
      >
        {status === "copied" ? (
          <Check className="size-4" aria-hidden="true" />
        ) : (
          <Copy className="size-4" aria-hidden="true" />
        )}
      </button>
    </div>
  )
}
