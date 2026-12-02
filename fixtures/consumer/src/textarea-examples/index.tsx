import { TextareaButton } from "./textarea-button"
import { TextareaDemo } from "./textarea-demo"
import { TextareaDisabled } from "./textarea-disabled"
import { TextareaField } from "./textarea-field"
import { TextareaForm } from "./textarea-form"
import { TextareaInvalid } from "./textarea-invalid"
import { TextareaRtlExample } from "./textarea-rtl-example"

export function TextareaExamples() {
  return (
    <main className="grid w-full max-w-md gap-6 p-6">
      <section aria-label="Default"><TextareaDemo /></section>
      <section aria-label="Field"><TextareaField /></section>
      <section aria-label="Disabled"><TextareaDisabled /></section>
      <section aria-label="Invalid"><TextareaInvalid /></section>
      <section aria-label="Button"><TextareaButton /></section>
      <section aria-label="RTL"><TextareaRtlExample /></section>
      <TextareaForm />
    </main>
  )
}
