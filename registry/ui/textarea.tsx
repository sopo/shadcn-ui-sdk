"use client"

import type { ComponentProps } from "react"
import { Textarea as TextareaPrimitive } from "@ui-sdk/react/textarea"
import { cn } from "cn"

function Textarea({
  className,
  defaultValue,
  onSelect,
  onSubmit,
  rows,
  value,
  ...props
}: ComponentProps<"textarea">) {
  return (
    <TextareaPrimitive
      data-slot="textarea"
      className={cn(
        "flex min-h-16 w-full rounded-md border border-input bg-transparent px-2.5 py-2 text-base shadow-xs transition-[color,box-shadow] outline-none placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 disabled:cursor-not-allowed disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-3 aria-invalid:ring-destructive/20 md:text-sm dark:bg-input/30 dark:aria-invalid:border-destructive/50 dark:aria-invalid:ring-destructive/40",
        rows === undefined && "field-sizing-content",
        className,
      )}
      rows={rows}
      value={value == null ? undefined : String(value)}
      defaultValue={defaultValue == null ? undefined : String(defaultValue)}
      // The primitive reserves onSubmit for keyboard shortcuts and omits onSelect.
      render={onSelect || onSubmit ? <textarea onSelect={onSelect} onSubmit={onSubmit} /> : undefined}
      {...props}
    />
  )
}

export { Textarea }
