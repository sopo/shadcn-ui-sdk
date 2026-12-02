import { useRef, useState } from "react"

import {
  AlertDialog,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogPortal,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/design/ui/alert-dialog"

export function AlertDialogPortalLifecycle() {
  const container = useRef<HTMLDivElement>(null)
  const inspection = useRef<HTMLButtonElement>(null)
  const blockControl = useRef<HTMLInputElement>(null)
  const [blocked, setBlocked] = useState(false)
  const defaultOpen = new URLSearchParams(window.location.search).has("open-draft")

  return (
    <>
      <div ref={container} data-testid="temporary-dialog-container" />
      <label>
        <input
          ref={blockControl}
          type="checkbox"
          checked={blocked}
          onChange={(event) => setBlocked(event.currentTarget.checked)}
        />
        Block draft review
      </label>
      <AlertDialog
        defaultOpen={defaultOpen}
        onOpenChange={(open, details) => {
          if (open && blocked) details.cancel()
        }}
      >
        <AlertDialogTrigger>Review Draft</AlertDialogTrigger>
        <AlertDialogPortal container={container}>
          <span>Draft review is open</span>
          <AlertDialogContent
            className="duration-500!"
            initialFocus={() => inspection.current}
            finalFocus={() => blockControl.current}
          >
            <AlertDialogTitle>Discard draft?</AlertDialogTitle>
            <AlertDialogDescription>Your draft has unsaved changes.</AlertDialogDescription>
            <AlertDialogCancel>Keep Draft</AlertDialogCancel>
            <button ref={inspection}>Inspect Draft</button>
          </AlertDialogContent>
        </AlertDialogPortal>
      </AlertDialog>
    </>
  )
}
