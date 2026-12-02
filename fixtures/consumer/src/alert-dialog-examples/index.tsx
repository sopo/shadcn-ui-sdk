import { AlertDialogBasic } from "./alert-dialog-basic"
import { AlertDialogConfirmation } from "./alert-dialog-confirmation"
import { AlertDialogDemo } from "./alert-dialog-demo"
import { AlertDialogDestructive } from "./alert-dialog-destructive"
import { AlertDialogWithMedia } from "./alert-dialog-media"
import { AlertDialogNested } from "./alert-dialog-nested"
import { AlertDialogPortalExample } from "./alert-dialog-portal"
import { AlertDialogPortalLifecycle } from "./alert-dialog-portal-lifecycle"
import { AlertDialogRtlExample } from "./alert-dialog-rtl-example"
import { AlertDialogSmall } from "./alert-dialog-small"
import { AlertDialogSmallWithMedia } from "./alert-dialog-small-media"

export function AlertDialogExamples() {
  return (
    <main className="grid justify-items-start gap-4 p-6">
      <section aria-label="Default">
        <AlertDialogDemo />
      </section>
      <section aria-label="Basic">
        <AlertDialogBasic />
      </section>
      <section aria-label="Small">
        <AlertDialogSmall />
      </section>
      <section aria-label="Media">
        <AlertDialogWithMedia />
      </section>
      <section aria-label="Small with Media">
        <AlertDialogSmallWithMedia />
      </section>
      <section aria-label="Destructive">
        <AlertDialogDestructive />
      </section>
      <section aria-label="Custom portal">
        <AlertDialogPortalExample />
      </section>
      <section aria-label="Temporary portal">
        <AlertDialogPortalLifecycle />
      </section>
      <section aria-label="Nested dialogs">
        <AlertDialogNested />
      </section>
      <section aria-label="Nested dialogs with forced overlay">
        <AlertDialogNested forceOverlay />
      </section>
      <section aria-label="RTL">
        <AlertDialogRtlExample />
      </section>
      <section aria-label="Confirm accessory connection">
        <AlertDialogConfirmation type="accessory" />
      </section>
      <section aria-label="Confirm chat deletion">
        <AlertDialogConfirmation />
      </section>
    </main>
  )
}
