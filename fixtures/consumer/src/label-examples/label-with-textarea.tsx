import { Field } from "@/design/ui/stock-field"
import { Label } from "@/design/ui/label"
import { Textarea } from "@/design/ui/stock-textarea"

export function LabelWithTextarea() {
  return (
    <Field>
      <Label htmlFor="label-demo-message">Message</Label>
      <Textarea id="label-demo-message" placeholder="Message" />
    </Field>
  )
}
