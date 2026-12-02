import { CollapsibleBasic } from "./collapsible-basic"
import { CollapsibleControlled } from "./collapsible-controlled"
import { CollapsibleDemo } from "./collapsible-demo"
import { CollapsibleFileTree } from "./collapsible-file-tree"
import { CollapsibleSettings } from "./collapsible-settings"

export function CollapsibleExamples() {
  return (
    <main className="grid justify-items-start gap-6 p-6">
      <section aria-label="Order details">
        <CollapsibleDemo />
      </section>
      <section aria-label="Basic">
        <CollapsibleBasic />
      </section>
      <section aria-label="Controlled state">
        <CollapsibleControlled />
      </section>
      <section aria-label="Settings panel">
        <CollapsibleSettings />
      </section>
      <section aria-label="File tree">
        <CollapsibleFileTree />
      </section>
    </main>
  )
}
