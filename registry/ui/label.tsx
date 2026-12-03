"use client"

import { Label as LabelPrimitive } from "@ui-sdk/react/label"
import { cn } from "cn"
import type { ComponentProps } from "react"

function Label({
  className,
  "data-slot": slot = "label",
  ...props
}: ComponentProps<"label"> & { "data-slot"?: string }) {
  return (
    <LabelPrimitive
      className={cn(
        "flex items-center gap-2 text-sm leading-none font-medium select-none group-data-[disabled=true]:pointer-events-none group-data-[disabled=true]:opacity-50 peer-disabled:cursor-not-allowed peer-disabled:opacity-50",
        className,
      )}
      {...props}
      render={<label data-slot={slot} />}
    />
  )
}

export { Label }
