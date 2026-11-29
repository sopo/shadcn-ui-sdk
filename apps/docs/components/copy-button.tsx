"use client"

import { Check, Copy } from "lucide-react"
import { useEffect, useRef, useState } from "react"

import { Button } from "@/components/generated/button"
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
      <Button
        type="button"
        variant="ghost"
        size="icon"
        className="bg-background hover:bg-background/65"
        aria-label={label}
        title={status === "copied" ? "Copied" : label}
        onClick={() => void copy()}
      >
        {status === "copied" ? (
          <Check aria-hidden="true" />
        ) : (
          <Copy aria-hidden="true" />
        )}
      </Button>
    </div>
  )
}
