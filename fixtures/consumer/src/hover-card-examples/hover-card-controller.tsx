import { createHoverCardController } from "@ui-sdk/react/hover-card"
import { useState } from "react"

import {
  HoverCard,
  HoverCardContent,
  HoverCardTrigger,
} from "@/design/ui/hover-card"

export function HoverCardControllerExample() {
  const [controller] = useState(() => createHoverCardController<string>())

  return (
    <div className="flex gap-4">
      <HoverCardTrigger
        controller={controller}
        href="#detached"
        delay={180}
        closeDelay={460}
        payload="Detached trigger preview"
      >
        Detached trigger
      </HoverCardTrigger>
      <HoverCard controller={controller}>
        <HoverCardContent<string>>{({ payload }) => payload}</HoverCardContent>
      </HoverCard>
      <HoverCard>
        <HoverCardTrigger
          controller={controller}
          href="#nested"
          delay={220}
          closeDelay={360}
          payload="Nested trigger preview"
        >
          Nested trigger
        </HoverCardTrigger>
        <HoverCardContent>Nearest root preview</HoverCardContent>
      </HoverCard>
    </div>
  )
}
