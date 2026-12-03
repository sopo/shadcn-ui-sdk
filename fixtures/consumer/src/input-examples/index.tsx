import { InputDisabled } from "./input-disabled"
import { InputField } from "./input-field"
import { InputFile } from "./input-file"
import { InputForm } from "./input-form"
import { InputInputGroup } from "./input-input-group"
import { InputInvalid } from "./input-invalid"
import { InputRequired } from "./input-required"

export function InputExamples() {
  return (
    <main className="grid w-full max-w-md gap-6 p-6">
      <section aria-label="Field"><InputField /></section>
      <section aria-label="Disabled"><InputDisabled /></section>
      <section aria-label="Invalid"><InputInvalid /></section>
      <section aria-label="Required"><InputRequired /></section>
      <section aria-label="File"><InputFile /></section>
      <section aria-label="Input Group"><InputInputGroup /></section>
      <InputForm />
    </main>
  )
}
