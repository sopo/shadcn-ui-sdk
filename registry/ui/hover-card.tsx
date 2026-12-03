"use client"

import {
  HoverCard as HoverCardPrimitive,
  HoverCardContent as HoverCardContentPrimitive,
  HoverCardTrigger as HoverCardTriggerPrimitive,
} from "@ui-sdk/react/hover-card"
import { cn } from "cn"
import * as React from "react"
import { flushSync } from "react-dom"

type TriggerDelays = { delay?: number; closeDelay?: number }

const TriggerDelayContext = React.createContext<((delays: TriggerDelays) => void) | null>(null)

function HoverCard({
  children,
  delay,
  closeDelay,
  ...props
}: React.ComponentProps<typeof HoverCardPrimitive>) {
  const [triggerDelays, setTriggerDelays] = React.useState<TriggerDelays>({})
  const updateTriggerDelays = React.useCallback((next: TriggerDelays) => {
    // The primitive reads root timing during the same event that enters the trigger.
    flushSync(() => {
      setTriggerDelays((current) => (
        current.delay === next.delay && current.closeDelay === next.closeDelay ? current : next
      ))
    })
  }, [])

  return (
    <TriggerDelayContext value={updateTriggerDelays}>
      <HoverCardPrimitive
        delay={triggerDelays.delay ?? delay}
        closeDelay={triggerDelays.closeDelay ?? closeDelay}
        {...props}
      >
        {children}
      </HoverCardPrimitive>
    </TriggerDelayContext>
  )
}

type TriggerProps = React.ComponentProps<typeof HoverCardTriggerPrimitive> & TriggerDelays

function HoverCardTrigger({
  delay,
  closeDelay,
  onPointerOverCapture,
  onFocusCapture,
  ...props
}: TriggerProps) {
  const updateTriggerDelays = React.useContext(TriggerDelayContext)

  return (
    <HoverCardTriggerPrimitive
      onPointerOverCapture={(event) => {
        onPointerOverCapture?.(event)
        if (!(event.relatedTarget instanceof Node && event.currentTarget.contains(event.relatedTarget))) {
          updateTriggerDelays?.({ delay, closeDelay })
        }
      }}
      onFocusCapture={(event) => {
        onFocusCapture?.(event)
        updateTriggerDelays?.({ delay, closeDelay })
      }}
      {...props}
    />
  )
}

const logicalSides = { "inline-start": "start", "inline-end": "end" } as const
type PrimitiveContentProps<Payload> = React.ComponentProps<typeof HoverCardContentPrimitive<Payload>>
type ContentProps<Payload> = Omit<PrimitiveContentProps<Payload>, "side"> & {
  side?: PrimitiveContentProps<Payload>["side"] | keyof typeof logicalSides
}

function HoverCardContent<Payload = unknown>({
  className,
  side = "bottom",
  sideOffset = 4,
  align = "center",
  alignOffset = 4,
  ...props
}: ContentProps<Payload>) {
  const placement = side === "inline-start" || side === "inline-end" ? logicalSides[side] : side

  return (
    <HoverCardContentPrimitive<Payload>
      side={placement}
      sideOffset={sideOffset}
      align={align}
      alignOffset={alignOffset}
      className={(state) => cn(
        "max-h-(--available-height) w-64 max-w-[min(var(--available-width,100dvw),calc(100dvw-1rem))] origin-(--transform-origin) overflow-y-auto rounded-lg bg-popover p-4 text-sm text-popover-foreground shadow-md ring-1 ring-foreground/10 outline-hidden duration-100 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2 data-open:animate-in data-open:fade-in-0 data-open:zoom-in-95 data-closed:animate-out data-closed:fade-out-0 data-closed:zoom-out-95 motion-reduce:animate-none",
        typeof className === "function" ? className(state) : className,
      )}
      {...props}
    />
  )
}

export { HoverCard, HoverCardTrigger, HoverCardContent }
