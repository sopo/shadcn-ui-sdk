import { BookmarkIcon } from "lucide-react"

import { Toggle } from "@/design/ui/toggle"

export function ToggleIcon() {
  return (
    <Toggle aria-label="Favorite" defaultPressed>
      <BookmarkIcon className="group-aria-pressed/toggle:fill-foreground" />
    </Toggle>
  )
}
