import { useRef, useState } from "react"

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuPortal,
  DropdownMenuSub,
  DropdownMenuSubContent,
  DropdownMenuSubTrigger,
  DropdownMenuTrigger,
} from "@/design/ui/dropdown-menu"

export function PortalContainer() {
  const container = useRef<HTMLDivElement>(null)
  const [selections, setSelections] = useState(0)

  return (
    <>
      <DropdownMenu>
        <DropdownMenuTrigger>Open targeted menu</DropdownMenuTrigger>
        <DropdownMenuContent>
          <DropdownMenuSub>
            <DropdownMenuSubTrigger>More actions</DropdownMenuSubTrigger>
            <DropdownMenuPortal container={container}>
              <DropdownMenuSubContent>
                <DropdownMenuItem onClick={() => setSelections((count) => count + 1)}>
                  Select action
                </DropdownMenuItem>
              </DropdownMenuSubContent>
            </DropdownMenuPortal>
          </DropdownMenuSub>
        </DropdownMenuContent>
      </DropdownMenu>
      <div ref={container} data-testid="submenu-container">
        <button type="button">Outside action</button>
      </div>
      <output>Selections: {selections}</output>
    </>
  )
}
