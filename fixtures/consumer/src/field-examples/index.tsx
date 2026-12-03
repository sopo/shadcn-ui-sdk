import { Field, FieldDescription, FieldError, FieldLabel } from "@/design/ui/field"

import { FieldCheckbox } from "./field-checkbox"
import { FieldChoiceCard } from "./field-choice-card"
import { FieldDemo } from "./field-demo"
import { FieldGroupExample } from "./field-group"
import { FieldInput } from "./field-input"
import { FieldResponsive } from "./field-responsive"
import { FieldSelect } from "./field-select"
import { FieldValidation } from "./field-validation"

export function FieldExamples() {
  return (
    <main className="grid w-full gap-8 p-6">
      <section aria-label="Payment method"><FieldDemo /></section>
      <section aria-label="Input"><FieldInput /></section>
      <section aria-label="Select"><FieldSelect /></section>
      <section aria-label="Checkbox"><FieldCheckbox /></section>
      <section aria-label="Choice card"><FieldChoiceCard /></section>
      <section aria-label="Field group"><FieldGroupExample /></section>
      <section aria-label="Responsive"><FieldResponsive /></section>
      <section aria-label="Validation"><FieldValidation /></section>
      <section aria-label="Native input">
        <Field invalid data-disabled="false">
          <FieldLabel htmlFor="native-user">Username</FieldLabel>
          <input id="native-user" aria-describedby="native-user-policy" required />
          <FieldDescription>Enter the name you use at work.</FieldDescription>
          <FieldError errors={[{ message: "Ignored" }]}>Username is required.</FieldError>
        </Field>
        <p id="native-user-policy">Use at least three characters.</p>
        <Field data-disabled>
          <FieldLabel htmlFor="native-optional">Display name</FieldLabel>
          <input id="native-optional" />
          <FieldError errors={[undefined, {}]} />
        </Field>
      </section>
    </main>
  )
}
