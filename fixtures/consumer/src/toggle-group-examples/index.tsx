import { ToggleGroupDemo } from "./toggle-group-demo"
import { ToggleGroupDisabled } from "./toggle-group-disabled"
import { ToggleGroupFontWeightSelector } from "./toggle-group-font-weight"
import { ToggleGroupKeyboard } from "./toggle-group-keyboard"
import { ToggleGroupOutline } from "./toggle-group-outline"
import { ToggleGroupRtlExample } from "./toggle-group-rtl-example"
import { ToggleGroupSizes } from "./toggle-group-sizes"
import { ToggleGroupSpacing } from "./toggle-group-spacing"
import { ToggleGroupStyles } from "./toggle-group-styles"
import { ToggleGroupUsage } from "./toggle-group-usage"
import { ToggleGroupVertical } from "./toggle-group-vertical"

const examples = [
  ["Toggle Group usage", ToggleGroupUsage],
  ["Toggle Group demo", ToggleGroupDemo],
  ["Outline", ToggleGroupOutline],
  ["Size", ToggleGroupSizes],
  ["Spacing", ToggleGroupSpacing],
  ["Group styles", ToggleGroupStyles],
  ["Vertical", ToggleGroupVertical],
  ["Disabled", ToggleGroupDisabled],
  ["Custom", ToggleGroupFontWeightSelector],
  ["RTL", ToggleGroupRtlExample],
  ["Keyboard", ToggleGroupKeyboard],
] as const

export function ToggleGroupExamples() {
  return (
    <main className="grid justify-items-start gap-6 p-6">
      {examples.map(([label, Example]) => (
        <section key={label} aria-label={label}><Example /></section>
      ))}
    </main>
  )
}
