"use client"

import { ChevronLeft, ChevronRight } from "lucide-react"
import Link from "next/link"
import { usePathname } from "next/navigation"

import { DOCS_SECTIONS } from "@/lib/links"

const pages = DOCS_SECTIONS.flatMap((section) => section.links)

export default function DocsPagination() {
  const pathname = usePathname()
  const index = pages.findIndex((page) => page.href === pathname)

  if (index === -1) return null

  const previous = pages[index - 1]
  const next = pages[index + 1]

  if (!previous && !next) return null

  return (
    <nav
      aria-label="Documentation pagination"
      className="mt-6 grid grid-cols-2 gap-4 border-t border-border py-6"
    >
      {previous ? (
        <div className="col-start-1 flex flex-col items-start gap-2">
          <span className="text-sm font-medium text-muted-foreground">
            Previous
          </span>
          <Link
            href={previous.href}
            rel="prev"
            aria-label={`Previous ${previous.label}`}
            className="docs-nav-link text-sm"
          >
            <ChevronLeft aria-hidden="true" className="size-4 shrink-0" />
            {previous.label}
          </Link>
        </div>
      ) : null}
      {next ? (
        <div className="col-start-2 flex flex-col items-end gap-2 text-right">
          <span className="text-sm font-medium text-muted-foreground">Next</span>
          <Link
            href={next.href}
            rel="next"
            aria-label={`Next ${next.label}`}
            className="docs-nav-link text-sm"
          >
            {next.label}
            <ChevronRight aria-hidden="true" className="size-4 shrink-0" />
          </Link>
        </div>
      ) : null}
    </nav>
  )
}
