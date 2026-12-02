"use client"

import * as React from "react"

import {
  ResizableHandle,
  ResizablePanel,
  ResizablePanelGroup,
} from "@/design/ui/resizable"

type Layout = Record<string, number>

export function ResizableControlled() {
  const [layout, setLayout] = React.useState<Layout>({})

  return (
    <ResizablePanelGroup
      orientation="horizontal"
      className="min-h-[200px] rounded-lg border"
      onLayoutChange={setLayout}
    >
      <ResizablePanel defaultSize="30%" id="left" minSize="20%">
        <div className="flex h-full flex-col items-center justify-center gap-2 p-6">
          <span className="font-semibold">
            {Math.round(layout.left ?? 30)}%
          </span>
        </div>
      </ResizablePanel>
      <ResizableHandle />
      <ResizablePanel defaultSize="70%" id="right" minSize="30%">
        <div className="flex h-full flex-col items-center justify-center gap-2 p-6">
          <span className="font-semibold">
            {Math.round(layout.right ?? 70)}%
          </span>
        </div>
      </ResizablePanel>
    </ResizablePanelGroup>
  )
}
