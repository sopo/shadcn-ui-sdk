import { SliderControlled } from "./slider-controlled"
import { SliderDemo } from "./slider-demo"
import { SliderDisabled } from "./slider-disabled"
import { SliderMultiple } from "./slider-multiple"
import { SliderRange } from "./slider-range"
import { SliderRtlExample } from "./slider-rtl-example"
import { SliderVertical } from "./slider-vertical"

export function SliderExamples() {
  return (
    <main className="grid gap-6 p-6">
      <section aria-label="Slider demo">
        <SliderDemo />
      </section>
      <section aria-label="Range">
        <SliderRange />
      </section>
      <section aria-label="Multiple Thumbs">
        <SliderMultiple />
      </section>
      <section aria-label="Vertical">
        <SliderVertical />
      </section>
      <section aria-label="Controlled">
        <SliderControlled />
      </section>
      <section aria-label="Disabled">
        <SliderDisabled />
      </section>
      <section aria-label="RTL">
        <SliderRtlExample />
      </section>
    </main>
  )
}
