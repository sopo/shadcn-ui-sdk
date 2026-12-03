import { TabsControlled } from "./tabs-controlled"
import { TabsDemo } from "./tabs-demo"
import { TabsDisabled } from "./tabs-disabled"
import { TabsIcons } from "./tabs-icons"
import { TabsLine } from "./tabs-line"
import { TabsRtlExample } from "./tabs-rtl-example"
import { TabsVertical } from "./tabs-vertical"

const examples = [
  ["Tabs demo", TabsDemo],
  ["Line", TabsLine],
  ["Vertical", TabsVertical],
  ["Disabled", TabsDisabled],
  ["Icons", TabsIcons],
  ["Controlled", TabsControlled],
  ["RTL", TabsRtlExample],
] as const

export function TabsExamples() {
  return (
    <main className="grid justify-items-start gap-8 p-6">
      {examples.map(([label, Example]) => (
        <section key={label} aria-label={label}><Example /></section>
      ))}
    </main>
  )
}
