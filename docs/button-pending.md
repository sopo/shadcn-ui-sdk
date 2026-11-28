# Button pending behavior

When replacing a stock shadcn Button, review your existing `onClick` handlers. The installed Button inherits UI SDK's pending behavior for any handler that returns a promise. Return or await the asynchronous work you want Button to track.

While the promise runs, Button exposes `aria-busy="true"` and `aria-disabled="true"`, keeps focus, and ignores repeat clicks and keyboard presses. It becomes actionable again when the promise resolves or rejects.

After about one second, UI SDK announces “Loading” through a polite live region. Set `pendingAnnouncement` to a localized message or use an empty string to silence the announcement. Use `data-pending` to show a visual status while keeping the action label stable. [UI SDK Button pending behavior](https://ui-sdk.dev/docs/react/components/button#pending)

```tsx
import { Button } from "@/components/ui/button"

export function SaveButton({ save }: { save: () => Promise<void> }) {
  return (
    <div className="flex items-center gap-2">
      <Button className="peer" onClick={save} pendingAnnouncement="Saving changes">
        Save changes
      </Button>
      <span aria-hidden="true" className="hidden peer-data-pending:inline">
        Saving…
      </span>
    </div>
  )
}
```

Import Button from your configured shadcn UI directory. For async work started by a form's `onSubmit`, manage pending state in the form. [UI SDK Button forms](https://ui-sdk.dev/docs/react/components/button#forms)
