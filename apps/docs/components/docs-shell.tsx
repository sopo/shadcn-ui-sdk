import type { PropsWithChildren } from "react"

import { cn } from "@/lib/utils"

export default function DocsShell({
  children,
  label,
  className,
  contentClassName,
}: PropsWithChildren<{ label?: string; className?: string; contentClassName?: string }>) {
  return (
    <div
      role={label ? "group" : undefined}
      aria-label={label}
      className={cn(
        "flex min-h-52 items-center justify-center rounded-3xl bg-primary/4 p-6 sm:min-h-64",
        className,
      )}
    >
      <div className={cn("min-w-0", contentClassName)}>{children}</div>
    </div>
  )
}
