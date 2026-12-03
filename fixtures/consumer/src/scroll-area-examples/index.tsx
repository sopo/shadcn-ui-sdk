import { ScrollAreaDemo } from "./scroll-area-demo"
import { ScrollAreaHorizontalDemo } from "./scroll-area-horizontal-demo"
import { ScrollAreaRtlExample } from "./scroll-area-rtl-example"

export function ScrollAreaExamples() {
  const direction = new URLSearchParams(window.location.search).get("dir") === "rtl" ? "rtl" : "ltr"
  return (
    <main className="grid justify-items-start gap-6 p-6">
      <section aria-label="Vertical">
        <ScrollAreaDemo />
      </section>
      <section aria-label="Horizontal" dir={direction}>
        <ScrollAreaHorizontalDemo />
      </section>
      <section aria-label="RTL">
        <ScrollAreaRtlExample />
      </section>
    </main>
  )
}
