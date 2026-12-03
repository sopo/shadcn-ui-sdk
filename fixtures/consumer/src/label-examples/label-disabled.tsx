import { Field } from "@/design/ui/stock-field"
import { Input } from "@/design/ui/stock-input"
import { Label } from "@/design/ui/label"

export function LabelDisabled() {
  return (
    <Field data-disabled={true}>
      <Label htmlFor="label-demo-disabled">Disabled</Label>
      <Input id="label-demo-disabled" placeholder="Disabled" disabled />
    </Field>
  )
}
