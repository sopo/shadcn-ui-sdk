import { SeparatorDecorative } from "./separator-decorative"
import SeparatorDemo from "./separator-demo"
import { SeparatorList } from "./separator-list"
import { SeparatorMenu } from "./separator-menu"
import { SeparatorRtlExample } from "./separator-rtl-example"
import { SeparatorVertical } from "./separator-vertical"

export function SeparatorExamples() {
  return (
    <main className="grid justify-items-start gap-6 p-6">
      <section aria-label="Horizontal">
        <SeparatorDemo />
      </section>
      <section aria-label="Vertical">
        <SeparatorVertical />
      </section>
      <section aria-label="Menu">
        <SeparatorMenu />
      </section>
      <section aria-label="List" className="w-full max-w-sm">
        <SeparatorList />
      </section>
      <section aria-label="Decorative">
        <SeparatorDecorative />
      </section>
      <section aria-label="RTL">
        <SeparatorRtlExample />
      </section>
    </main>
  )
}
