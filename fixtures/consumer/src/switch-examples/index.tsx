import { SwitchChoiceCard } from "./switch-choice-card"
import { SwitchDemo } from "./switch-demo"
import { SwitchDescription } from "./switch-description"
import { SwitchDisabled } from "./switch-disabled"
import { SwitchForm } from "./switch-form"
import { SwitchInvalid } from "./switch-invalid"
import { SwitchRtlExample } from "./switch-rtl-example"
import { SwitchSizes } from "./switch-sizes"

export function SwitchExamples() {
  return (
    <main className="grid justify-items-start gap-6 p-6">
      <SwitchDemo />
      <SwitchForm />
      <SwitchDescription />
      <SwitchChoiceCard />
      <SwitchDisabled />
      <SwitchInvalid />
      <SwitchSizes />
      <SwitchRtlExample />
    </main>
  )
}
