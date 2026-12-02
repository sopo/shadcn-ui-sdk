import { BoldIcon, ItalicIcon, UnderlineIcon } from "lucide-react"

import { Button } from "@/design/ui/stock-button"
import { Toggle } from "@/design/ui/toggle"

const sizes = [
  { size: "sm", iconSize: "icon-sm", Icon: BoldIcon },
  { size: "default", iconSize: "icon", Icon: ItalicIcon },
  { size: "lg", iconSize: "icon-lg", Icon: UnderlineIcon },
] as const

export function ToggleWithButton() {
  return (
    <>
      <section aria-label="With Button Text" className="flex flex-col gap-4">
        {sizes.map(({ size }) => (
          <div key={size} role="group" aria-label={size} className="flex items-center gap-2">
            <Button size={size} variant="outline">
              Button
            </Button>
            <Toggle variant="outline" aria-label={`Toggle ${size}`} size={size}>
              Toggle
            </Toggle>
          </div>
        ))}
      </section>
      <section aria-label="With Button Icon" className="flex flex-col gap-4">
        {sizes.map(({ size, iconSize, Icon }) => (
          <div key={size} role="group" aria-label={size} className="flex items-center gap-2">
            <Button variant="outline" size={iconSize}>
              <Icon />
            </Button>
            <Toggle variant="outline" aria-label={`Toggle ${size} icon`} size={size}>
              <Icon />
            </Toggle>
          </div>
        ))}
      </section>
      <section aria-label="With Button Icon + Text" className="flex flex-col gap-4">
        {sizes.map(({ size, Icon }) => (
          <div key={size} role="group" aria-label={size} className="flex items-center gap-2">
            <Button size={size} variant="outline">
              <Icon data-icon="inline-start" />
              Button
            </Button>
            <Toggle variant="outline" aria-label={`Toggle ${size} icon text`} size={size}>
              <Icon />
              Toggle
            </Toggle>
          </div>
        ))}
      </section>
    </>
  )
}
