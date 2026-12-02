import { useState } from "react"

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuShortcut,
  DropdownMenuTrigger,
} from "@/design/ui/dropdown-menu"
import { Button } from "@/design/ui/stock-button"

export function ProjectActions() {
  const [action, setAction] = useState("None")

  return (
    <div className="grid justify-items-start gap-2">
      <DropdownMenu>
        <DropdownMenuTrigger render={<Button variant="outline" />}>Manage project</DropdownMenuTrigger>
        <DropdownMenuContent>
          <DropdownMenuGroup>
            <DropdownMenuItem onClick={() => setAction("Rename")}>
              Rename <DropdownMenuShortcut>F2</DropdownMenuShortcut>
            </DropdownMenuItem>
            <DropdownMenuItem onClick={() => setAction("Duplicate")}>Duplicate</DropdownMenuItem>
            <DropdownMenuItem disabled onClick={() => setAction("Transfer")}>Transfer</DropdownMenuItem>
          </DropdownMenuGroup>
        </DropdownMenuContent>
      </DropdownMenu>
      <output>Project action: {action}</output>
    </div>
  )
}
