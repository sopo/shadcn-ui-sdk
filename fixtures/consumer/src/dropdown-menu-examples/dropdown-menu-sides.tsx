"use client"

import { Button } from "@/design/ui/stock-button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/design/ui/dropdown-menu"

export function DropdownMenuSides() {
  return (
    <div className="flex flex-wrap justify-center gap-2">
      {(
        [
          "inline-start",
          "left",
          "top",
          "bottom",
          "right",
          "inline-end",
        ] as const
      ).map((side) => (
        <DropdownMenu key={side}>
          <DropdownMenuTrigger
            render={<Button variant="outline" className="w-fit capitalize" />}
          >
            {side.replace("-", " ")}
          </DropdownMenuTrigger>
          <DropdownMenuContent side={side}>
            <DropdownMenuGroup>
              <DropdownMenuItem>Profile</DropdownMenuItem>
              <DropdownMenuItem>Billing</DropdownMenuItem>
              <DropdownMenuItem>Settings</DropdownMenuItem>
            </DropdownMenuGroup>
          </DropdownMenuContent>
        </DropdownMenu>
      ))}
    </div>
  )
}
