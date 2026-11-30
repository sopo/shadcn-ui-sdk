"use client"

import type { ComponentProps } from "react"
import { Checkbox as CheckboxPrimitive, CheckboxIndicator, type CheckboxState } from "@ui-sdk/react/checkbox"
import { renderElement } from "@ui-sdk/react/primitive"
import { cn } from "cn"
import { CheckIcon, MinusIcon } from "lucide-react"

type CheckboxPrimitiveProps = ComponentProps<typeof CheckboxPrimitive>

type CheckboxProps = Omit<CheckboxPrimitiveProps, "checked" | "defaultChecked" | "onCheckedChange"> & {
  checked?: boolean
  defaultChecked?: boolean
  indeterminate?: boolean
  onCheckedChange?: (
    checked: boolean,
    details: Parameters<NonNullable<CheckboxPrimitiveProps["onCheckedChange"]>>[1],
  ) => void
}

const checkboxStyles =
  "peer relative flex size-4 shrink-0 items-center justify-center rounded-[4px] border border-input shadow-xs transition-shadow outline-none group-has-disabled/field:opacity-50 group-has-[:focus-visible]/field-label:ring-0 group-has-[:focus-visible]/field-label:not-data-checked:border-input after:absolute after:-inset-x-3 after:-inset-y-2 focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 data-disabled:cursor-not-allowed data-disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-3 aria-invalid:ring-destructive/20 aria-invalid:aria-checked:border-primary dark:bg-input/30 dark:aria-invalid:border-destructive/50 dark:aria-invalid:ring-destructive/40 data-checked:border-primary data-checked:bg-primary data-checked:text-primary-foreground group-has-[:focus-visible]/field-label:data-checked:border-primary dark:data-checked:bg-primary data-indeterminate:border-primary data-indeterminate:bg-primary data-indeterminate:text-primary-foreground dark:data-indeterminate:bg-primary"

function Checkbox({ className, indeterminate, onCheckedChange, render, style, ...props }: CheckboxProps) {
  // Base UI keeps the mixed presentation separate from the submitted checked value.
  function withIndeterminate(state: CheckboxState): CheckboxState {
    return indeterminate ? { ...state, indeterminate } : state
  }

  return (
    <CheckboxPrimitive
      className={
        typeof className === "function"
          ? (state) => cn(checkboxStyles, className(withIndeterminate(state)))
          : cn(checkboxStyles, className)
      }
      onCheckedChange={
        onCheckedChange && ((checked, details) => onCheckedChange(checked === true, details))
      }
      render={
        indeterminate
          ? ({ "data-unchecked": _, ...controlProps }, state) =>
              renderElement(
                "button",
                { ...controlProps, "aria-checked": "mixed", "data-indeterminate": "" },
                render,
                withIndeterminate(state),
              )
          : render
      }
      style={
        typeof style === "function" && indeterminate
          ? (state) => style(withIndeterminate(state))
          : style
      }
      {...props}
    >
      <CheckboxIndicator
        aria-hidden="true"
        keepMounted={indeterminate}
        className="grid place-content-center text-current transition-none [&>svg]:size-3.5"
      >
        {(state) => (indeterminate || state.indeterminate ? <MinusIcon /> : <CheckIcon />)}
      </CheckboxIndicator>
    </CheckboxPrimitive>
  )
}

export { Checkbox }
