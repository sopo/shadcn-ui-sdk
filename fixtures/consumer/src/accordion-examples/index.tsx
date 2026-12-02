import { AccordionBasic } from "./accordion-basic"
import { AccordionBorders } from "./accordion-borders"
import { AccordionCard } from "./accordion-card"
import { AccordionControlled } from "./accordion-controlled"
import { AccordionDemo } from "./accordion-demo"
import { AccordionDisabled } from "./accordion-disabled"
import { AccordionMultiple } from "./accordion-multiple"
import { AccordionRtlExample } from "./accordion-rtl-example"

export function AccordionExamples() {
  return (
    <main className="grid max-w-lg gap-6 p-6">
      <section aria-label="Shipping and returns">
        <AccordionDemo />
      </section>
      <section aria-label="Basic">
        <AccordionBasic />
      </section>
      <section aria-label="Multiple open sections">
        <AccordionMultiple />
      </section>
      <section aria-label="Controlled state">
        <AccordionControlled />
      </section>
      <section aria-label="Disabled item">
        <AccordionDisabled />
      </section>
      <section aria-label="Borders">
        <AccordionBorders />
      </section>
      <section aria-label="Card">
        <AccordionCard />
      </section>
      <section aria-label="Text direction">
        <AccordionRtlExample />
      </section>
    </main>
  )
}
