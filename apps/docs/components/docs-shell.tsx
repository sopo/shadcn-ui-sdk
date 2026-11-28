import type { PropsWithChildren } from "react"

export default function DocsShell({
  children,
  label,
}: PropsWithChildren<{ label?: string }>) {
  return (
    <div
      role={label ? "group" : undefined}
      aria-label={label}
      className="flex min-h-64 items-center justify-center rounded-2xl border border-border bg-muted/40 p-6"
    >
      <div className="min-w-0">{children}</div>
    </div>
  )
}
