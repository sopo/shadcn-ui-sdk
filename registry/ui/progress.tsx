"use client"

import type { ComponentProps, ReactNode } from "react"
import {
  Progress as ProgressPrimitive,
  ProgressIndicator as ProgressIndicatorPrimitive,
  ProgressLabel as ProgressLabelPrimitive,
  ProgressTrack as ProgressTrackPrimitive,
  ProgressValue as ProgressValuePrimitive,
} from "@ui-sdk/react/progress"
import { cn } from "cn"

function mergeClassName<State>(
  styles: string,
  className: string | ((state: State) => string | undefined) | undefined,
) {
  return typeof className === "function"
    ? (state: State) => cn(styles, className(state))
    : cn(styles, className)
}

function Progress({
  className,
  children,
  ...props
}: ComponentProps<typeof ProgressPrimitive>) {
  const track = <ProgressTrack><ProgressIndicator /></ProgressTrack>

  return (
    <ProgressPrimitive
      className={mergeClassName("flex flex-wrap gap-3", className)}
      {...props}
    >
      {typeof children === "function"
        ? (state) => <>{children(state)}{track}</>
        : <>{children}{track}</>}
    </ProgressPrimitive>
  )
}

function ProgressTrack({ className, ...props }: ComponentProps<typeof ProgressTrackPrimitive>) {
  return (
    <ProgressTrackPrimitive
      className={mergeClassName(
        "relative flex h-1.5 w-full items-center overflow-x-hidden rounded-full bg-muted",
        className,
      )}
      {...props}
    />
  )
}

function ProgressIndicator({
  className,
  ...props
}: ComponentProps<typeof ProgressIndicatorPrimitive>) {
  return (
    <ProgressIndicatorPrimitive
      className={mergeClassName("h-full bg-primary motion-safe:transition-[width]", className)}
      {...props}
    />
  )
}

function ProgressLabel({ className, ...props }: ComponentProps<typeof ProgressLabelPrimitive>) {
  return (
    <ProgressLabelPrimitive
      className={mergeClassName("text-sm font-medium", className)}
      {...props}
    />
  )
}

type ProgressValueProps = Omit<ComponentProps<typeof ProgressValuePrimitive>, "children"> & {
  children?: ReactNode | ((formattedValue: string | null, value: number | null) => ReactNode)
}

function ProgressValue({ className, children, ...props }: ProgressValueProps) {
  return (
    <ProgressValuePrimitive
      className={mergeClassName("ms-auto text-sm tabular-nums text-muted-foreground", className)}
      {...props}
    >
      {typeof children === "function"
        ? (state) => children(state.value === null ? "indeterminate" : state.text, state.value)
        : children}
    </ProgressValuePrimitive>
  )
}

export { Progress, ProgressTrack, ProgressIndicator, ProgressLabel, ProgressValue }
