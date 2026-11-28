"use client"

import { Check, Copy } from "lucide-react"
import { useEffect, useRef, useState } from "react"

export default function CopyButton({
  code,
  label,
}: {
  code: string
  label: string
}) {
  const [status, setStatus] = useState<"idle" | "copied" | "error">("idle")
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined)

  useEffect(() => () => clearTimeout(timer.current), [])

  async function copy() {
    clearTimeout(timer.current)

    try {
      await navigator.clipboard.writeText(code)
      setStatus("copied")
      timer.current = setTimeout(() => setStatus("idle"), 1500)
    } catch {
      setStatus("error")
    }
  }

  return (
    <div className="flex shrink-0 items-center gap-2">
      <span
        role="status"
        className={status === "error" ? "text-xs text-destructive" : "sr-only"}
      >
        {status === "copied" ? "Copied" : status === "error" ? "Copy failed" : ""}
      </span>
      <button
        type="button"
        aria-label={label}
        title={status === "copied" ? "Copied" : label}
        className="inline-flex size-9 cursor-pointer items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-accent hover:text-accent-foreground"
        onClick={copy}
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
