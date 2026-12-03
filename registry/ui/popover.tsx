"use client"

import type * as React from "react"
import {
  Popover,
  PopoverContent as PopoverContentPrimitive,
  PopoverDescription as PopoverDescriptionPrimitive,
  PopoverTitle as PopoverTitlePrimitive,
  PopoverTrigger,
} from "@ui-sdk/react/popover"
import { cn } from "cn"

const logicalSides = { "inline-start": "start", "inline-end": "end" } as const

type PrimitiveContentProps<Payload> = React.ComponentProps<typeof PopoverContentPrimitive<Payload>>
type ContentProps<Payload> = Omit<PrimitiveContentProps<Payload>, "side"> & {
  side?: PrimitiveContentProps<Payload>["side"] | keyof typeof logicalSides
}

function PopoverContent<Payload = unknown>({
  className,
  align = "center",
  alignOffset = 0,
  side = "bottom",
  sideOffset = 4,
  ...props
}: ContentProps<Payload>) {
  const placement = side === "inline-start" || side === "inline-end" ? logicalSides[side] : side

  return (
    <PopoverContentPrimitive<Payload>
      align={align}
      alignOffset={alignOffset}
      side={placement}
      sideOffset={sideOffset}
      className={(state) => cn(
        "flex w-72 max-w-[calc(100dvw-1rem)] origin-(--transform-origin) flex-col gap-4 rounded-md bg-popover p-4 text-sm text-popover-foreground shadow-md ring-1 ring-foreground/10 outline-hidden duration-100 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2 data-open:animate-in data-open:fade-in-0 data-open:zoom-in-95 data-closed:animate-out data-closed:fade-out-0 data-closed:zoom-out-95 motion-reduce:animate-none",
        typeof className === "function" ? className(state) : className,
      )}
      {...props}
    />
  )
}

function PopoverHeader({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="popover-header"
      className={cn("flex flex-col gap-1 text-sm", className)}
      {...props}
    />
  )
}

function PopoverTitle({ className, ...props }: React.ComponentProps<typeof PopoverTitlePrimitive>) {
  return (
    <PopoverTitlePrimitive
      className={(state) => cn("font-medium", typeof className === "function" ? className(state) : className)}
      {...props}
    />
  )
}

function PopoverDescription({
  className,
  ...props
}: React.ComponentProps<typeof PopoverDescriptionPrimitive>) {
  return (
    <PopoverDescriptionPrimitive
      className={(state) => cn("text-muted-foreground", typeof className === "function" ? className(state) : className)}
      {...props}
    />
  )
}

export {
  Popover,
  PopoverContent,
  PopoverDescription,
  PopoverHeader,
  PopoverTitle,
  PopoverTrigger,
}
