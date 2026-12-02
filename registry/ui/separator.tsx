"use client"

import { Separator as SeparatorPrimitive } from "@ui-sdk/react/separator"
import { cn } from "cn"
import type { ComponentProps } from "react"

const separatorStyles =
  "shrink-0 bg-border data-horizontal:h-px data-horizontal:w-full data-vertical:w-px data-vertical:self-stretch"

function Separator({
  className,
  orientation = "horizontal",
  decorative = false,
  ...props
}: ComponentProps<typeof SeparatorPrimitive>) {
  return (
    <SeparatorPrimitive
      data-slot="separator"
      orientation={orientation}
      decorative={decorative}
      className={
        typeof className === "function"
          ? (state) => cn(separatorStyles, className(state))
          : cn(separatorStyles, className)
      }
      {...props}
    />
  )
}

export { Separator }
