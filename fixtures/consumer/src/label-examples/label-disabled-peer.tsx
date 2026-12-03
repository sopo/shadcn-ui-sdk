import { Input } from "@/design/ui/stock-input"
import { Label } from "@/design/ui/label"

export function LabelDisabledPeer() {
  return (
    <div className="flex flex-col-reverse gap-2">
      <Input id="label-account-email" className="peer" type="email" disabled />
      <Label htmlFor="label-account-email">Account email</Label>
    </div>
  )
}
