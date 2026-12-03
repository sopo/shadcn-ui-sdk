"use client"

import type { ComponentProps } from "react"
import { Input as InputPrimitive } from "@ui-sdk/react/input"
import { renderElement } from "@ui-sdk/react/primitive"
import { cn } from "cn"

type InputProps = ComponentProps<"input"> &
  Pick<ComponentProps<typeof InputPrimitive>, "render"> & { "data-slot"?: string }

function Input({ className, "data-slot": slot, defaultValue, render, value, ...props }: InputProps) {
  const numericValue = typeof value === "number" ? value : undefined

  return (
    <InputPrimitive
      className={cn(
        "h-9 w-full min-w-0 rounded-md border border-input bg-transparent px-2.5 py-1 text-base shadow-xs transition-[color,box-shadow] outline-none file:inline-flex file:h-7 file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-foreground placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-3 aria-invalid:ring-destructive/20 md:text-sm dark:bg-input/30 dark:aria-invalid:border-destructive/50 dark:aria-invalid:ring-destructive/40",
        className,
      )}
      defaultValue={defaultValue == null ? undefined : String(defaultValue)}
      value={value == null ? undefined : String(value)}
      {...props}
      render={
        slot === undefined && numericValue === undefined
          ? render
          : (elementProps, state) =>
              renderElement(
                "input",
                {
                  ...elementProps,
                  "data-slot": slot ?? elementProps["data-slot"],
                  // React preserves in-progress decimals when the value is a number.
                  value: numericValue ?? elementProps.value,
                },
                render,
                state,
              )
      }
    />
  )
}

export { Input }
