"use client"

import { useEffect, useState } from "react"

import Code from "@/components/code-block"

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

  return <Code code={code} filename="components.json" language="json" />
}
