import type { ReactNode } from "react"

export default function Catalog({
  title,
  description,
  emptyMessage,
  children,
}: {
  title: string
  description: string
  emptyMessage: string
  children: ReactNode[]
}) {
  return (
    <main className="mx-auto w-full max-w-4xl px-4 pt-12 sm:pt-16">
      <header className="flex flex-col gap-3 border-b pb-8">
        <h1 className="text-4xl font-medium tracking-tight sm:text-5xl">{title}</h1>
        <p className="max-w-xl leading-relaxed text-muted-foreground">{description}</p>
      </header>
      {children.length > 0 ? (
        <ul className="divide-y">{children}</ul>
      ) : (
        <p className="py-8 text-sm text-muted-foreground">{emptyMessage}</p>
      )}
    </main>
  )
}
