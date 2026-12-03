import { DialogCloseButton } from "./dialog-close-button"
import { DialogDemo } from "./dialog-demo"
import { DialogNoCloseButton } from "./dialog-no-close-button"
import { DialogPortalExample } from "./dialog-portal-example"
import { DialogDelayedPortal, DialogPortalLifecycle } from "./dialog-portal-lifecycle"
import { DialogRtlExample } from "./dialog-rtl-example"
import { DialogScrollableContent } from "./dialog-scrollable-content"
import { DialogStickyFooter } from "./dialog-sticky-footer"

export function DialogExamples() {
  return (
    <main className="grid justify-items-start gap-4 p-6">
      <DialogDemo />
      <DialogCloseButton />
      <DialogNoCloseButton />
      <DialogStickyFooter />
      <DialogScrollableContent />
      <DialogPortalExample />
      <DialogPortalLifecycle />
      <DialogDelayedPortal />
      <DialogRtlExample />
    </main>
  )
}
