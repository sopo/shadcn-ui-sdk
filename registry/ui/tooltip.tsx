"use client"

import {
  Tooltip as TooltipPrimitive,
  TooltipArrow,
  TooltipContent as TooltipContentPrimitive,
  TooltipTrigger,
  type TooltipProps,
} from "@ui-sdk/react/tooltip"
import { cn } from "cn"
import * as React from "react"

type TooltipDelays = {
  delay?: number
  closeDelay?: number
}

const TooltipDelayContext = React.createContext<TooltipDelays | null>(null)

function TooltipProvider({
  children,
  delay = 0,
  closeDelay = 0,
}: React.PropsWithChildren<TooltipDelays>) {
  return (
    <TooltipDelayContext value={{ delay, closeDelay }}>
      {children}
    </TooltipDelayContext>
  )
}

function Tooltip({ delay, closeDelay, ...props }: TooltipProps) {
  const defaults = React.useContext(TooltipDelayContext)

  return (
    <TooltipPrimitive
      delay={delay ?? defaults?.delay}
      closeDelay={closeDelay ?? defaults?.closeDelay}
      {...props}
    />
  )
}

const logicalSides = { "inline-start": "start", "inline-end": "end" } as const

type PrimitiveContentProps = React.ComponentProps<typeof TooltipContentPrimitive>
type ContentProps = Omit<PrimitiveContentProps, "side"> & {
  side?: PrimitiveContentProps["side"] | keyof typeof logicalSides
}

function TooltipContent({
  className,
  children,
  side = "top",
  ...props
}: ContentProps) {
  const placement = side === "inline-start" || side === "inline-end" ? logicalSides[side] : side

  return (
    <TooltipContentPrimitive
      side={placement}
      className={(state) => cn(
        "inline-flex w-fit max-w-xs origin-(--transform-origin) items-center gap-1.5 rounded-md bg-foreground px-3 py-1.5 text-xs text-background has-data-[slot=kbd]:pe-1.5 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2 data-open:animate-in data-open:fade-in-0 data-open:zoom-in-95 data-closed:animate-out data-closed:fade-out-0 data-closed:zoom-out-95 data-instant:animate-none motion-reduce:animate-none",
        typeof className === "function" ? className(state) : className,
      )}
      {...props}
    >
      {(state) => (
        <>
          {typeof children === "function" ? children(state) : children}
          <TooltipArrow className="pointer-events-none absolute size-2.5 rotate-45 rounded-[2px] bg-foreground data-[side=bottom]:-top-0.5 data-[side=left]:-right-0.5 data-[side=right]:-left-0.5 data-[side=top]:-bottom-0.5" />
        </>
      )}
    </TooltipContentPrimitive>
  )
}

export { Tooltip, TooltipTrigger, TooltipContent, TooltipProvider }
