import { Checkbox } from "@/design/ui/stock-checkbox"
import { Label } from "@/design/ui/label"

export function LabelWrapped() {
  return (
    <Label>
      <Checkbox />
      <span>Send me updates</span>
    </Label>
  )
}
