"use client"

import { Dialog } from "@base-ui/react/dialog"
import { Equal, X } from "lucide-react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { useState } from "react"

import Sidenav from "./sidenav"

export default function MobileNavigation() {
  const [open, setOpen] = useState(false)
  const pathname = usePathname()

  return (
    <Dialog.Root open={open} onOpenChange={setOpen}>
      <Dialog.Trigger className="flex min-h-11 items-center gap-1 rounded-xs pr-2 text-sm text-muted-foreground hover:text-foreground sm:hidden">
        <Equal className="size-5" aria-hidden="true" />
        Menu
      </Dialog.Trigger>
      <Dialog.Portal className="relative z-30">
        <Dialog.Backdrop className="fixed inset-0 bg-foreground/20 motion-safe:transition-opacity data-ending-style:opacity-0 data-starting-style:opacity-0" />
        <Dialog.Popup className="fixed inset-x-0 top-0 max-h-dvh overflow-y-auto rounded-b-2xl bg-background px-4 pt-1.5 pb-7 motion-safe:transition-[translate,opacity] motion-safe:duration-200 data-ending-style:-translate-y-2 data-ending-style:opacity-0 data-starting-style:-translate-y-2 data-starting-style:opacity-0">
          <div className="mb-5 flex items-center">
            <Dialog.Title className="sr-only">Documentation menu</Dialog.Title>
            <Dialog.Close
              aria-label="Close menu"
              className="flex min-h-11 items-center gap-1 rounded-xs pr-2 text-sm text-muted-foreground hover:text-foreground"
            >
              <X className="size-5" aria-hidden="true" />
              Menu
            </Dialog.Close>
          </div>
          <Link
            href="/"
            aria-current={pathname === "/" ? "page" : undefined}
            className="mb-4 inline-flex min-h-8 items-center rounded-xs text-sm text-muted-foreground hover:text-foreground aria-[current=page]:text-foreground"
            onClick={() => setOpen(false)}
          >
            Home
          </Link>
          <Sidenav onNavigate={() => setOpen(false)} />
        </Dialog.Popup>
      </Dialog.Portal>
    </Dialog.Root>
  )
}
