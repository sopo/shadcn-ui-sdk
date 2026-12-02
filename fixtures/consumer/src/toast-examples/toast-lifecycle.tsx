import { useEffect, useRef, useState, type Dispatch, type SetStateAction } from "react"

import { Button } from "@/design/ui/stock-button"
import {
  Toast,
  ToastAction,
  ToastClose,
  ToastContent,
  ToastDescription,
  ToastPortal,
  ToastProvider,
  ToastTitle,
  ToastViewport,
  createToastManager,
  useToastManager,
} from "@/design/ui/toast"

function UploadNotifications() {
  const { add, close, promise, toasts } = useToastManager()
  const pending = useRef<{
    resolve: (value: string) => void
    reject: (error: Error) => void
  } | null>(null)

  const [outcome, setOutcome] = useState("")

  function startUpload(withLoadingTimeout = false) {
    setOutcome("")
    const upload = new Promise<string>((resolve, reject) => {
      pending.current = { resolve, reject }
    })
    const result = promise(upload, {
      loading: withLoadingTimeout ? { description: "Uploading report", timeout: 0 } : "Uploading report",
      success: (name) => withLoadingTimeout
        ? { description: `${name} uploaded`, type: "info" }
        : `${name} uploaded`,
      error: (error) => {
        const description = error instanceof Error ? error.message : "Upload failed"
        return withLoadingTimeout ? { description, type: "info", timeout: 0 } : description
      },
    })
    void result.then(
      (value) => setOutcome(`Resolved: ${value}`),
      (error: Error) => setOutcome(`Rejected: ${error.message}`),
    )
  }

  return (
    <section aria-label="Upload notifications" className="grid justify-items-start gap-2">
      <Button onClick={() => add({ id: "reminder", title: "Review the report", timeout: 0 })}>
        Show reminder
      </Button>
      <Button onClick={() => startUpload()}>Start upload</Button>
      <Button onClick={() => startUpload(true)}>Start persistent upload</Button>
      <Button onClick={() => pending.current?.resolve("Report")}>Finish upload</Button>
      <Button onClick={() => pending.current?.reject(new Error("Upload failed"))}>Fail upload</Button>
      <Button onClick={() => toasts.filter(({ id }) => id !== "reminder").forEach(({ id }) => close(id))}>
        Clear uploads
      </Button>
      <output aria-label="Upload outcome">{outcome}</output>
      <output aria-label="Notification IDs" aria-live="off">{toasts.map(({ id }) => id).join(", ")}</output>
    </section>
  )
}

function UploadToastList({ onMountChange }: { onMountChange: Dispatch<SetStateAction<number>> }) {
  const { toasts } = useToastManager()
  const [reviewed, setReviewed] = useState(false)

  useEffect(() => {
    onMountChange((count) => count + 1)
    return () => onMountChange((count) => count - 1)
  }, [onMountChange])

  return toasts.map((item) => (
    <Toast toast={item} key={item.id}>
      <ToastContent>
        <div className="flex-1">
          <ToastTitle />
          <ToastDescription />
        </div>
        {item.id === "reminder" && (
          <ToastAction onClick={() => setReviewed(true)}>
            {reviewed ? "Reviewed" : "Mark reviewed"}
          </ToastAction>
        )}
        <ToastClose />
      </ToastContent>
    </Toast>
  ))
}

export function ToastLifecycle() {
  const [manager] = useState(() => createToastManager())
  const [mountedLists, setMountedLists] = useState(0)

  return (
    <ToastProvider toastManager={manager} timeout={1800}>
      <UploadNotifications />
      <output aria-label="Mounted notification lists">{mountedLists}</output>
      <ToastPortal>
        <ToastViewport
          aria-label="Project notifications"
          render={(props, state) => <div {...props} data-placement={state.side} />}
        >
          <UploadToastList onMountChange={setMountedLists} />
        </ToastViewport>
      </ToastPortal>
    </ToastProvider>
  )
}

function EmptyViewportDemo() {
  const { add } = useToastManager()

  return (
    <>
      <Button onClick={() => add({ title: "Hidden upload" })}>Add to empty viewport</Button>
      <ToastPortal>
        <ToastViewport aria-label="Empty notifications" />
      </ToastPortal>
    </>
  )
}

export function EmptyViewport() {
  return (
    <ToastProvider>
      <EmptyViewportDemo />
    </ToastProvider>
  )
}
