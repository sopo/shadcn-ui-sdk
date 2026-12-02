"use client"

import type { ComponentProps } from "react"
import {
  Radio as RadioPrimitive,
  RadioGroup as RadioGroupPrimitive,
  RadioIndicator,
} from "@ui-sdk/react/radio"
import { cn } from "cn"

type RadioGroupProps<Value extends string> = Parameters<typeof RadioGroupPrimitive<Value>>[0]
type RadioGroupItemProps = ComponentProps<typeof RadioPrimitive>

const groupStyles = "grid w-full gap-3"
const radioStyles =
  "group/radio-group-item peer relative flex aspect-square size-4 shrink-0 rounded-full border border-input outline-none group-has-[:focus-visible]/field-label:ring-0 group-has-[:focus-visible]/field-label:not-data-checked:border-input after:absolute after:-inset-x-3 after:-inset-y-2 focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 data-disabled:cursor-not-allowed data-disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-3 aria-invalid:ring-destructive/20 aria-invalid:aria-checked:border-primary dark:bg-input/30 dark:aria-invalid:border-destructive/50 dark:aria-invalid:ring-destructive/40 data-checked:border-primary data-checked:bg-primary data-checked:text-primary-foreground group-has-[:focus-visible]/field-label:data-checked:border-primary dark:data-checked:bg-primary"

function mergeClassName<State>(
  styles: string,
  className: string | ((state: State) => string | undefined) | undefined,
) {
  return typeof className === "function"
    ? (state: State) => cn(styles, className(state))
    : cn(styles, className)
}

function RadioGroup<Value extends string = string>({ className, ...props }: RadioGroupProps<Value>) {
  return (
    <RadioGroupPrimitive
      data-slot="radio-group"
      className={mergeClassName(groupStyles, className)}
      {...props}
    />
  )
}

function RadioGroupItem({ className, ...props }: RadioGroupItemProps) {
  return (
    <RadioPrimitive
      data-slot="radio-group-item"
      className={mergeClassName(radioStyles, className)}
      {...props}
    >
      <RadioIndicator
        data-slot="radio-group-indicator"
        className="flex size-4 items-center justify-center"
        aria-hidden="true"
      >
        <span className="absolute top-1/2 left-1/2 size-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary-foreground" />
      </RadioIndicator>
    </RadioPrimitive>
  )
}

export { RadioGroup, RadioGroupItem }
