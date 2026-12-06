"use client"

import { ChevronRight } from "lucide-react"
import Link from "next/link"
import { usePathname } from "next/navigation"

import { LINKS, SITE_NAV_ITEMS } from "@/lib/links"

export default function Header() {
  const pathname = usePathname()

  return (
    <header className="sticky top-0 z-40 border-b bg-background">
      <div className="mx-auto flex min-h-(--header-height) max-w-4xl items-center justify-between gap-4 px-4">
        <nav aria-label="Main" className="flex flex-wrap items-center gap-x-5 text-sm">
          {SITE_NAV_ITEMS.map(({ href, label }) => (
            <Link
              key={href}
              href={href}
              aria-current={pathname === href ? "page" : undefined}
              className="inline-flex min-h-11 items-center rounded-xs text-muted-foreground hover:text-foreground aria-[current=page]:text-foreground"
            >
              {label}
            </Link>
          ))}
        </nav>
        <a href={LINKS.GITHUB} className="docs-nav-link hidden text-sm sm:inline-flex">
          GitHub
          <ChevronRight className="size-4 shrink-0" aria-hidden="true" />
        </a>
      </div>
    </header>
  )
}
