import { Field, FieldLabel } from "@/design/ui/stock-field"
import { Input } from "@/design/ui/stock-input"

export function LabelInField() {
  return (
    <Field>
      <FieldLabel htmlFor="email">Your email address</FieldLabel>
      <Input id="email" />
    </Field>
  )
}
