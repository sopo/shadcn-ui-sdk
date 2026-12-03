"use client"

import { useState } from "react"

import { Button } from "@/design/ui/stock-button"
import {
  Command,
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/design/ui/command"

export function CommandActions() {
  const [open, setOpen] = useState(false)
  const [action, setAction] = useState("None")

  return (
    <div className="flex flex-col items-start gap-3">
      <Button variant="outline" onClick={() => setOpen(true)}>
        Choose an action
      </Button>
      <output className="text-sm">Last action: {action}</output>
      <CommandDialog title="File actions" open={open} onOpenChange={setOpen} showCloseButton>
        <Command
          onAction={(value) => {
            setAction(value)
            setOpen(false)
          }}
        >
          <CommandInput aria-label="Search file actions" placeholder="Search files..." />
          <CommandList>
            <CommandEmpty>No file actions found.</CommandEmpty>
            <CommandGroup heading="Files">
              <CommandItem value="new">New file</CommandItem>
              <CommandItem value="duplicate" disabled>Duplicate file</CommandItem>
              <CommandItem value="rename">Rename file</CommandItem>
            </CommandGroup>
          </CommandList>
        </Command>
      </CommandDialog>
    </div>
  )
}
