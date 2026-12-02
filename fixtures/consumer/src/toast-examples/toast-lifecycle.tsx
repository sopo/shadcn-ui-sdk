import { useRef, useState } from "react"

import { Button } from "@/design/ui/stock-button"
import {
  Toast,
  ToastClose,
  ToastContent,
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

  function startUpload() {
    const upload = new Promise<string>((resolve, reject) => {
      pending.current = { resolve, reject }
    })
    const result = promise(upload, {
      loading: "Uploading report",
      success: (name) => `${name} uploaded`,
      error: { title: "Upload failed", priority: "high" },
    })
    if (result !== upload) throw new Error("Toast must return the original promise")
  }

  return (
    <section aria-label="Upload notifications" className="grid justify-items-start gap-2">
      <Button onClick={() => add({ id: "reminder", title: "Review the report" })}>
        Show reminder
      </Button>
      <Button onClick={startUpload}>Start upload</Button>
      <Button onClick={() => pending.current?.resolve("Report")}>Finish upload</Button>
      <Button onClick={() => pending.current?.reject(new Error("Upload failed"))}>Fail upload</Button>
      <Button onClick={() => toasts.filter(({ id }) => id !== "reminder").forEach(({ id }) => close(id))}>
        Clear uploads
      </Button>
      <output aria-label="Notification IDs" aria-live="off">{toasts.map(({ id }) => id).join(", ")}</output>
    </section>
  )
}

function UploadToastList() {
  const { toasts } = useToastManager()

  return toasts.map((item) => (
    <Toast toast={item} key={item.id}>
      <ToastContent>
        <ToastTitle className="flex-1" />
        <ToastClose />
      </ToastContent>
    </Toast>
  ))
}

export function ToastLifecycle() {
  const [manager] = useState(() => createToastManager())

  return (
    <ToastProvider toastManager={manager} timeout={0}>
      <UploadNotifications />
      <ToastPortal>
        <ToastViewport aria-label="Project notifications">
          <UploadToastList />
        </ToastViewport>
      </ToastPortal>
    </ToastProvider>
  )
}
