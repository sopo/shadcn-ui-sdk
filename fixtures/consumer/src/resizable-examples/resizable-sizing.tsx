"use client"

import { useState } from "react"

import {
  ResizableHandle,
  ResizablePanel,
  ResizablePanelGroup,
} from "@/design/ui/resizable"

export function ResizableSizing() {
  const [dir, setDir] = useState<"ltr" | "rtl">("ltr")
  const [layout, setLayout] = useState<Record<string, number>>({})
  const [committedByUser, setCommittedByUser] = useState<boolean>()

  return (
    <div className="flex flex-col items-start gap-4">
      <button type="button" onClick={() => setDir(dir === "ltr" ? "rtl" : "ltr")}>
        Switch writing direction
      </button>
      <ResizablePanelGroup
        dir={dir}
        className="h-24 w-[400px]"
        onLayoutChange={setLayout}
        onLayoutChanged={(_, { isUserInteraction }) => setCommittedByUser(isUserInteraction)}
      >
        <ResizablePanel
          id="pixels"
          render={<div data-slot="pixel-panel" />}
          defaultSize={96}
          minSize="64px"
          maxSize="8rem"
        >
          Pixels
        </ResizablePanel>
        <ResizableHandle aria-label="Resize pixels" />
        <ResizablePanel id="remaining">Remaining</ResizablePanel>
      </ResizablePanelGroup>
      <output aria-label="Layout">{JSON.stringify(layout)}</output>
      <output aria-label="User commit">{String(committedByUser)}</output>
      <ResizablePanelGroup className="h-24 w-[400px]">
        <ResizablePanel id="percentage" defaultSize="25">Percentage</ResizablePanel>
        <ResizableHandle aria-label="Resize percentage" />
        <ResizablePanel />
      </ResizablePanelGroup>
      <ResizablePanelGroup className="h-24 w-[400px]">
        <ResizablePanel
          id="relative"
          style={{ fontSize: 20 }}
          defaultSize="4em"
          minSize="3em"
          maxSize="20vw"
        >
          Relative
        </ResizablePanel>
        <ResizableHandle aria-label="Resize relative" />
        <ResizablePanel />
      </ResizablePanelGroup>
      <ResizablePanelGroup orientation="vertical" className="h-[200px] w-[400px]">
        <ResizablePanel id="viewport-height" defaultSize="10vh">Viewport height</ResizablePanel>
        <ResizableHandle aria-label="Resize viewport height" />
        <ResizablePanel />
      </ResizablePanelGroup>
    </div>
  )
}
