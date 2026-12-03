"use client"

import type { ComponentProps } from "react"
import {
  Slider as SliderPrimitive,
  SliderControl,
  SliderIndicator,
  SliderThumb,
  SliderTrack,
} from "@ui-sdk/react/slider"
import { cn } from "cn"

const rootClassName = "data-[orientation=horizontal]:w-full data-[orientation=vertical]:h-full"

function Slider<Value extends number | number[] = number | number[]>({
  className,
  defaultValue,
  value,
  "aria-label": label,
  "aria-labelledby": labelledBy,
  "aria-describedby": describedBy,
  ...props
}: ComponentProps<typeof SliderPrimitive<Value>>) {
  const currentValue = value ?? defaultValue
  const thumbCount = Array.isArray(currentValue) ? currentValue.length : 1

  return (
    <SliderPrimitive
      data-slot="slider"
      className={
        typeof className === "function"
          ? (state) => cn(rootClassName, className(state))
          : cn(rootClassName, className)
      }
      defaultValue={defaultValue}
      value={value}
      aria-label={label}
      aria-labelledby={labelledBy}
      {...props}
    >
      <SliderControl className="relative flex min-h-6 w-full touch-none items-center select-none data-disabled:opacity-50 data-[orientation=vertical]:h-full data-[orientation=vertical]:min-h-40 data-[orientation=vertical]:w-6 data-[orientation=vertical]:flex-col">
        <SliderTrack
          data-slot="slider-track"
          className="relative grow rounded-full bg-muted data-[orientation=horizontal]:h-1.5 data-[orientation=horizontal]:w-full data-[orientation=vertical]:h-full data-[orientation=vertical]:w-1.5"
        >
          <SliderIndicator
            data-slot="slider-range"
            className="rounded-full bg-primary data-[orientation=horizontal]:h-full data-[orientation=vertical]:w-full"
          />
          {Array.from({ length: thumbCount }, (_, index) => (
            <SliderThumb
              key={index}
              index={index}
              aria-label={thumbCount === 1 ? label ?? "Slider" : `${label ?? "Slider"} ${index + 1}`}
              aria-labelledby={labelledBy}
              aria-describedby={describedBy}
              className="block size-4 rounded-full border border-primary bg-background shadow-sm ring-ring/50 transition-[color,box-shadow] hover:ring-4 has-[:focus-visible]:ring-4 data-disabled:pointer-events-none"
            />
          ))}
        </SliderTrack>
      </SliderControl>
    </SliderPrimitive>
  )
}

export { Slider }
