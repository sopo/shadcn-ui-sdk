"use client"

import { useRef } from "react"

import {
  AlertDialog,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogOverlay,
  AlertDialogPortal,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/design/ui/alert-dialog"
import { Button } from "@/design/ui/stock-button"

export function AlertDialogPortalExample() {
  const container = useRef<HTMLDivElement>(null)

  return (
    <>
      <div ref={container} data-testid="dialog-container" />
      <AlertDialog>
        <AlertDialogTrigger render={<Button variant="outline" />}>Review Archive</AlertDialogTrigger>
        <AlertDialogPortal container={container} keepMounted>
          <AlertDialogOverlay className="bg-black/20" />
          <AlertDialogContent>
            <AlertDialogHeader>
              <AlertDialogTitle>Archive this chat?</AlertDialogTitle>
              <AlertDialogDescription>You can restore the chat at any time.</AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter>
              <AlertDialogCancel>Keep Chat</AlertDialogCancel>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialogPortal>
      </AlertDialog>
    </>
  )
}
