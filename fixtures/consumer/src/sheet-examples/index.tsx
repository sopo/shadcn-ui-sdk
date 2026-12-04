import { SheetDemo } from "./sheet-demo"
import { SheetNoCloseButton } from "./sheet-no-close-button"
import { SheetRtlExample } from "./sheet-rtl-example"
import { SheetSide } from "./sheet-side"

export function SheetExamples() {
  return (
    <main className="grid justify-items-start gap-6 p-6">
      <section aria-label="Sheet preview">
        <SheetDemo />
      </section>
      <section aria-label="Side">
        <SheetSide />
      </section>
      <section aria-label="No Close Button">
        <SheetNoCloseButton />
      </section>
      <section aria-label="RTL">
        <SheetRtlExample />
      </section>
    </main>
  )
}
