"use client"

import { useState } from "react"

import { Button } from "@/design/ui/stock-button"
import { Toggle } from "@/design/ui/toggle"

export function ToggleControlled() {
  const [pressed, setPressed] = useState(false)

  return (
    <div className="flex flex-wrap items-center gap-2">
      <Toggle pressed={pressed} onPressedChange={setPressed}>Pin</Toggle>
      <Button variant="outline" disabled={!pressed} onClick={() => setPressed(false)}>
        Clear selection
      </Button>
    </div>
  )
}
