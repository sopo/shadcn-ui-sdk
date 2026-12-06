"use client"

import { useEffect, useState } from "react"

import CopyButton from "@/components/copy-button"

export default function RegistryConfig() {
  const [origin, setOrigin] = useState("<docs-site-origin>")

  useEffect(() => {
    setOrigin(window.location.origin)
  }, [])

  const code = JSON.stringify(
    { registries: { "@ui-sdk": origin + "/r/{name}.json" } },
    null,
    2,
  )

  return (
    <div className="min-w-0 rounded-xl bg-primary/4">
      <div className="flex min-h-12 items-center justify-between gap-2 border-b px-3">
        <span className="font-mono text-xs text-muted-foreground">components.json</span>
        <CopyButton code={code} label="Copy configuration" />
      </div>
      <pre tabIndex={0} className="overflow-x-auto p-4 font-mono text-sm">
        <code>{code}</code>
      </pre>
    </div>
  )
}
