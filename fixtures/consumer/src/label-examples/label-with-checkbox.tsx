import { Checkbox } from "@/design/ui/stock-checkbox"
import { Field } from "@/design/ui/stock-field"
import { Label } from "@/design/ui/label"

export function LabelWithCheckbox() {
  return (
    <Field orientation="horizontal">
      <Checkbox id="label-demo-terms" />
      <Label htmlFor="label-demo-terms">Accept terms and conditions</Label>
    </Field>
  )
}
