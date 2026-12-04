import { useState } from "react"

import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "@/design/ui/select"

const plans = [
  { label: "Basic", value: "basic" },
  { label: "Team", value: "team", disabled: true },
  { label: "Business", value: "business" },
]

export function SelectPlacement({ dir }: { dir: "ltr" | "rtl" }) {
  const [value, setValue] = useState<string | null>(null)

  return (
    <div dir={dir}>
      <Select items={plans} value={value} onValueChange={setValue}>
        <SelectTrigger size="sm" aria-label="Plan" aria-invalid={value === null || undefined} className="w-40">
          <SelectValue placeholder="Choose a plan" />
        </SelectTrigger>
        <SelectContent alignItemWithTrigger={false} side="inline-start" sideOffset={12} align="end" alignOffset={8}>
          <SelectGroup>
            <SelectLabel>Plans</SelectLabel>
            {plans.map((plan) => (
              <SelectItem key={plan.value} value={plan.value} disabled={plan.disabled}>
                {plan.label}
              </SelectItem>
            ))}
          </SelectGroup>
        </SelectContent>
      </Select>
    </div>
  )
}
