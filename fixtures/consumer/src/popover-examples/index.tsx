import { PopoverAlignments } from "./popover-alignments"
import { PopoverBasic } from "./popover-basic"
import PopoverDemo from "./popover-demo"
import { PopoverForm } from "./popover-form"
import { PopoverRtlExample } from "./popover-rtl-example"

const examples = [
  ["Preview", PopoverDemo],
  ["Basic", PopoverBasic],
  ["Align", PopoverAlignments],
  ["With Form", PopoverForm],
  ["RTL", PopoverRtlExample],
] as const

export function PopoverExamples() {
  return (
    <main className="grid justify-items-center gap-8 p-6">
      {examples.map(([name, Example]) => (
        <section key={name} aria-label={name}>
          <Example />
        </section>
      ))}
    </main>
  )
}
