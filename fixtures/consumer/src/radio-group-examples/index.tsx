import { RadioGroupChoiceCard } from "./radio-group-choice-card"
import { RadioGroupDemo } from "./radio-group-demo"
import { RadioGroupDescription } from "./radio-group-description"
import { RadioGroupDisabled } from "./radio-group-disabled"
import { RadioGroupFieldset } from "./radio-group-fieldset"
import { RadioGroupForm } from "./radio-group-form"
import { RadioGroupInvalid } from "./radio-group-invalid"
import { RadioGroupRtlExample } from "./radio-group-rtl-example"

export function RadioGroupExamples() {
  return (
    <main className="grid gap-6 p-6">
      <section aria-label="Radio Group demo">
        <RadioGroupDemo />
      </section>
      <RadioGroupDescription />
      <section aria-label="Choice Card">
        <RadioGroupChoiceCard />
      </section>
      <RadioGroupFieldset />
      <section aria-label="Disabled options">
        <RadioGroupDisabled />
      </section>
      <RadioGroupInvalid />
      <RadioGroupRtlExample />
      <RadioGroupForm />
    </main>
  )
}
