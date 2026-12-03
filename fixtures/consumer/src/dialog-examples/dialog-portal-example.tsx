"use client"

import { useRef } from "react"

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogOverlay,
  DialogPortal,
  DialogTitle,
  DialogTrigger,
} from "@/design/ui/dialog"
import { Button } from "@/design/ui/stock-button"

export function DialogPortalExample() {
  const container = useRef<HTMLDivElement>(null)

  return (
    <>
      <Dialog>
        <DialogTrigger render={<Button variant="outline">Review Project</Button>} />
        <DialogPortal container={container} keepMounted>
          <DialogOverlay />
          <DialogContent showCloseButton={false}>
            <DialogHeader>
              <DialogTitle>Project details</DialogTitle>
              <DialogDescription>Review the current project details.</DialogDescription>
            </DialogHeader>
            <DialogFooter showCloseButton />
          </DialogContent>
        </DialogPortal>
      </Dialog>
      <div ref={container} id="dialog-portal-container" />
    </>
  )
}
