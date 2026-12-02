import { Toaster } from "@/design/ui/toast"

import { ToastDemo } from "./toast-demo"
import { ToastLifecycle } from "./toast-lifecycle"
import { ToastPromise } from "./toast-promise"
import { ToastTypes } from "./toast-types"

export function ToastExamples() {
  return (
    <main className="grid justify-items-start gap-6 p-6">
      <ToastDemo />
      <ToastTypes />
      <ToastPromise />
      <ToastLifecycle />
      <Toaster />
    </main>
  )
}
