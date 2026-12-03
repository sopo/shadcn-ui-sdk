import { Label } from "@/design/ui/label"
import { Field } from "@/design/ui/stock-field"
import { Input } from "@/design/ui/stock-input"

export function LabelWithInput() {
  return (
    <Field>
      <Label htmlFor="label-demo-username">Username</Label>
      <Input id="label-demo-username" placeholder="Username" />
    </Field>
  )
}
