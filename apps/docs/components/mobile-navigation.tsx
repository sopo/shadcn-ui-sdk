"use client"

import { Dialog } from "@base-ui/react/dialog"
import { Menu, X } from "lucide-react"
import { useState } from "react"

import Sidenav from "./sidenav"

export default function MobileNavigation() {
  const [open, setOpen] = useState(false)

  return (
    <Dialog.Root open={open} onOpenChange={setOpen}>
      <Dialog.Trigger className="flex items-center gap-2 rounded-md px-2 py-2 text-sm hover:bg-muted sm:hidden">
        <Menu className="size-4" aria-hidden="true" />
        Menu
      </Dialog.Trigger>
      <Dialog.Portal className="relative z-30">
        <Dialog.Backdrop className="fixed inset-0 bg-foreground/25 transition-opacity data-ending-style:opacity-0 data-starting-style:opacity-0" />
        <Dialog.Popup className="fixed inset-x-0 top-0 max-h-dvh overflow-y-auto rounded-b-xl border-b border-border bg-background p-5 shadow-lg transition duration-200 data-ending-style:-translate-y-2 data-ending-style:opacity-0 data-starting-style:-translate-y-2 data-starting-style:opacity-0">
          <div className="mb-5 flex items-center justify-between px-3">
            <Dialog.Title className="font-semibold">
              Documentation menu
            </Dialog.Title>
            <Dialog.Close
              aria-label="Close menu"
              className="rounded-md p-2 hover:bg-muted"
            >
              <X className="size-4" aria-hidden="true" />
            </Dialog.Close>
          </div>
          <Sidenav onNavigate={() => setOpen(false)} />
        </Dialog.Popup>
      </Dialog.Portal>
    </Dialog.Root>
  )
}
