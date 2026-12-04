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

type SliderProps<Value extends number | number[]> = ComponentProps<typeof SliderPrimitive<Value>> & {
  "aria-label"?: string
  "aria-labelledby"?: string
  "aria-describedby"?: string
  largeStep?: number
}

function Slider<Value extends number | number[] = number | number[]>({
  className,
  defaultValue,
  value,
  largeStep = 10,
  "aria-label": label,
  "aria-labelledby": labelledBy,
  "aria-describedby": describedBy,
  ...props
}: SliderProps<Value>) {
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
      largeStep={largeStep}
      aria-label={label}
      aria-labelledby={labelledBy}
      {...props}
    >
      <SliderControl
        className={cn(
          "relative flex min-h-6 w-full touch-none items-center select-none data-disabled:opacity-50 [--slider-thumb-radius:--spacing(2)]",
          "data-[orientation=horizontal]:px-(--slider-thumb-radius)",
          "data-[orientation=vertical]:h-full data-[orientation=vertical]:min-h-40 data-[orientation=vertical]:w-6 data-[orientation=vertical]:flex-col data-[orientation=vertical]:py-(--slider-thumb-radius)",
        )}
      >
        {/* Thumbs and pointer input use the inset track while the rail fills the control. */}
        <SliderTrack
          data-slot="slider-track"
          className={cn(
            "relative grow before:pointer-events-none before:absolute before:inset-0 before:rounded-full before:bg-muted",
            "data-[orientation=horizontal]:h-1.5 data-[orientation=horizontal]:w-full data-[orientation=horizontal]:before:-inset-x-(--slider-thumb-radius)",
            "data-[orientation=vertical]:h-full data-[orientation=vertical]:w-1.5 data-[orientation=vertical]:before:-inset-y-(--slider-thumb-radius)",
          )}
        >
          <SliderIndicator
            data-slot="slider-range"
            className={cn(
              "rounded-full bg-primary data-[orientation=horizontal]:h-full data-[orientation=vertical]:w-full",
              thumbCount === 1 && [
                "box-content",
                "data-[orientation=horizontal]:-ms-(--slider-thumb-radius) data-[orientation=horizontal]:ps-(--slider-thumb-radius)",
                "data-[orientation=vertical]:-mb-(--slider-thumb-radius) data-[orientation=vertical]:pb-(--slider-thumb-radius)",
              ],
            )}
          />
          {Array.from({ length: thumbCount }, (_, index) => (
            <SliderThumb
              key={index}
              index={index}
              aria-label={thumbCount === 1 ? label ?? "Slider" : `${label ?? "Slider"} ${index + 1}`}
              aria-labelledby={labelledBy}
              aria-describedby={describedBy}
              className="block size-[calc(var(--slider-thumb-radius)*2)] rounded-full border border-primary bg-background shadow-sm ring-ring/50 transition-[color,box-shadow] hover:ring-4 has-[:focus-visible]:ring-4 data-disabled:pointer-events-none"
            />
          ))}
        </SliderTrack>
      </SliderControl>
    </SliderPrimitive>
  )
}

export { Slider }
