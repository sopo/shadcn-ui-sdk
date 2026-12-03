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

export function PortalContainer({ useDefaultContainer = false }: { useDefaultContainer?: boolean }) {
  const container = useRef<HTMLDivElement>(null)
  const [selections, setSelections] = useState(0)
  const [buttonClicks, setButtonClicks] = useState(0)
  const [buttonSelections, setButtonSelections] = useState(0)
  const submenu = (
    <ContextMenuSubContent>
      <ContextMenuItem onClick={() => setSelections((count) => count + 1)}>
        Select action
      </ContextMenuItem>
      <ContextMenuItem
        onSelect={() => setButtonSelections((count) => count + 1)}
        render={<button type="button" onClick={() => setButtonClicks((count) => count + 1)} />}
      >
        Select button action
      </ContextMenuItem>
    </ContextMenuSubContent>
  )

  return (
    <>
      <ContextMenu>
        <ContextMenuTrigger className="rounded-md border border-dashed p-6">
          {useDefaultContainer ? "Open default portal menu" : "Open targeted menu"}
        </ContextMenuTrigger>
        <ContextMenuContent>
          <ContextMenuSub>
            <ContextMenuSubTrigger>More actions</ContextMenuSubTrigger>
            {useDefaultContainer ? (
              <ContextMenuPortal>{submenu}</ContextMenuPortal>
            ) : (
              <ContextMenuPortal container={container} keepMounted>
                {submenu}
              </ContextMenuPortal>
            )}
          </ContextMenuSub>
        </ContextMenuContent>
      </ContextMenu>
      <div ref={container} data-testid="submenu-container" />
      <output>Selections: {selections}</output>
      <output>Button clicks: {buttonClicks}, selections: {buttonSelections}</output>
    </>
  )
}
