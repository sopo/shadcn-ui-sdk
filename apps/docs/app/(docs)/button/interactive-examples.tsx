"use client"

import { PlusIcon } from "lucide-react"

import { Button } from "@/components/generated/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/generated/stock-dropdown-menu"

export function DropdownExample() {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger render={<Button variant="outline" />}>
        Open menu
      </DropdownMenuTrigger>
      <DropdownMenuContent>
        <DropdownMenuGroup>
          <DropdownMenuItem>Profile</DropdownMenuItem>
        </DropdownMenuGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}

export function UsageExample() {
  return (
    <Button>
      <PlusIcon data-icon="inline-start" aria-hidden="true" />
      Add item
    </Button>
  )
}

export function PendingExample({ delay }: { delay: number }) {
  return (
    <div className="flex flex-col items-center gap-2">
      <Button
        className="peer"
        onClick={() => new Promise<void>((resolve) => setTimeout(resolve, delay))}
        pendingAnnouncement="Saving changes"
      >
        Save changes
      </Button>
      <span
        aria-hidden="true"
        className="invisible text-sm text-muted-foreground peer-data-pending:visible"
      >
        Saving…
      </span>
    </div>
  )
}
