"use client"

import type { ComponentProps, CSSProperties } from "react"
import { Switch as SwitchPrimitive, SwitchThumb } from "@ui-sdk/react/switch"
import { cn } from "cn"

type SwitchProps = ComponentProps<typeof SwitchPrimitive> & {
  size?: "sm" | "default"
}

const switchStyles =
  "peer group/switch relative inline-flex shrink-0 items-center rounded-full border border-transparent shadow-xs outline-none motion-safe:transition-[background-color,border-color,box-shadow] motion-safe:duration-180 group-has-[:focus-visible]/field-label:border-transparent group-has-[:focus-visible]/field-label:ring-0 after:absolute after:-inset-x-3 after:-inset-y-2 focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 aria-invalid:border-destructive aria-invalid:ring-3 aria-invalid:ring-destructive/20 data-[size=default]:h-[18.4px] data-[size=default]:w-[32px] data-[size=sm]:h-[14px] data-[size=sm]:w-[24px] dark:aria-invalid:border-destructive/50 dark:aria-invalid:ring-destructive/40 data-checked:bg-primary data-unchecked:bg-input dark:data-unchecked:bg-input/80 data-disabled:cursor-not-allowed data-disabled:opacity-50"

const thumbDuration = 180
const thumbStyle: CSSProperties & { "--switch-thumb-duration": string } = {
  "--switch-thumb-duration": `${thumbDuration}ms`,
}

function attachThumbAnimation(thumb: HTMLSpanElement | null) {
  if (!thumb) return

  let stretch: Animation | undefined
  const stretchOnTravel = (event: TransitionEvent) => {
    if (event.propertyName !== "translate") return

    const scale = stretch?.playState === "running" ? getComputedStyle(thumb).scale : "1"
    stretch?.cancel()
    stretch = thumb.animate(
      [
        { scale, easing: "ease-in-out" },
        { scale: "1.2 1", offset: 0.25, easing: "ease-in-out" },
        { scale: "1" },
      ],
      thumbDuration,
    )
  }

  // Starting from the CSS transition avoids a pulse on mount or with reduced motion.
  thumb.addEventListener("transitionrun", stretchOnTravel)
  return () => {
    thumb.removeEventListener("transitionrun", stretchOnTravel)
    stretch?.cancel()
  }
}

function Switch({ className, size = "default", ...props }: SwitchProps) {
  return (
    <SwitchPrimitive
      data-slot="switch"
      data-size={size}
      className={
        typeof className === "function"
          ? (state) => cn(switchStyles, className(state))
          : cn(switchStyles, className)
      }
      {...props}
    >
      <SwitchThumb
        data-slot="switch-thumb"
        className="pointer-events-none block translate-x-0 rounded-full bg-background ring-0 motion-safe:transition-[translate] motion-safe:duration-(--switch-thumb-duration) motion-safe:ease-[cubic-bezier(0.34,1.56,0.64,1)] group-data-[size=default]/switch:size-4 group-data-[size=sm]/switch:size-3 data-checked:translate-x-[calc(100%-2px)] [&:dir(rtl)[data-checked]]:translate-x-[calc(2px-100%)] dark:data-checked:bg-primary-foreground dark:data-unchecked:bg-foreground"
        style={thumbStyle}
        ref={attachThumbAnimation}
      />
    </SwitchPrimitive>
  )
}

export { Switch }
