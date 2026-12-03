import { useRef, useState } from "react"

import {
  ContextMenu,
  ContextMenuContent,
  ContextMenuItem,
  ContextMenuPortal,
  ContextMenuSub,
  ContextMenuSubContent,
  ContextMenuSubTrigger,
  ContextMenuTrigger,
} from "@/design/ui/context-menu"

export function PortalContainer() {
  const container = useRef<HTMLDivElement>(null)
  const [selections, setSelections] = useState(0)

  return (
    <>
      <ContextMenu>
        <ContextMenuTrigger className="rounded-md border border-dashed p-6">
          Open targeted menu
        </ContextMenuTrigger>
        <ContextMenuContent>
          <ContextMenuSub>
            <ContextMenuSubTrigger>More actions</ContextMenuSubTrigger>
            <ContextMenuPortal container={container}>
              <ContextMenuSubContent>
                <ContextMenuItem onClick={() => setSelections((count) => count + 1)}>
                  Select action
                </ContextMenuItem>
              </ContextMenuSubContent>
            </ContextMenuPortal>
          </ContextMenuSub>
        </ContextMenuContent>
      </ContextMenu>
      <div ref={container} data-testid="submenu-container" />
      <output>Selections: {selections}</output>
    </>
  )
}
