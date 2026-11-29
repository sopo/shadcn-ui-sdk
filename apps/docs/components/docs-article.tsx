import type { PropsWithChildren } from "react"

import { cn } from "@/lib/utils"

import DocsPagination from "./docs-pagination"
import DocsTableOfContents, { type ContentsHeading } from "./docs-table-of-contents"

export default function DocsArticle({
  title,
  description,
  headings = [],
  className,
  children,
}: PropsWithChildren<{
  title: string
  description?: string
  headings?: readonly ContentsHeading[]
  className?: string
}>) {
  const headingCount = headings.reduce(
    (count, heading) => count + 1 + (heading.children?.length ?? 0),
    0,
  )
  const showContents = headingCount >= 2

  return (
    <div className="[--sidebar-width:12rem] xl:grid xl:grid-cols-[minmax(0,1fr)_var(--sidebar-width)] xl:gap-8">
      <div className="min-w-0">
        <article className={cn("flex flex-col gap-10", className)}>
          <header className="flex flex-col gap-3">
            <h1 className="text-3xl font-medium tracking-tight">
              {title}
            </h1>
            {description ? (
              <p className="leading-relaxed text-muted-foreground">
                {description}
              </p>
            ) : null}
          </header>
          {children}
        </article>
        <DocsPagination />
      </div>
      {showContents ? <DocsTableOfContents headings={headings} /> : null}
    </div>
  )
}
