"use client"

import { ChevronRight } from "lucide-react"
import Link from "next/link"
import { usePathname } from "next/navigation"

import { LINKS, SITE_NAV_ITEMS } from "@/lib/links"
import { cn } from "@/lib/utils"

import MobileNavigation from "./mobile-navigation"

export default function Header() {
  const pathname = usePathname()

  return (
    <header className="sticky top-0 z-40 bg-background/80 backdrop-blur-md">
      <div className="mx-auto flex min-h-(--header-height) max-w-4xl items-center justify-between gap-4 px-4">
        <MobileNavigation />
        <nav
          aria-label="Main"
          className="hidden items-center gap-4 text-sm sm:flex"
        >
          {SITE_NAV_ITEMS.map(({ href, label }) => (
            <Link
              key={href}
              href={href}
              aria-label={href === "/" ? "Home, shadcn UI SDK" : undefined}
              aria-current={pathname === href ? "page" : undefined}
              className={cn(
                "inline-flex min-h-8 items-center rounded-xs hover:text-foreground",
                pathname === href ? "text-foreground" : "text-muted-foreground",
              )}
            >
              {label}
            </Link>
          ))}
        </nav>
        <a href={LINKS.GITHUB} className="docs-nav-link text-sm">
          GitHub
          <ChevronRight className="size-4 shrink-0" aria-hidden="true" />
        </a>
      </div>
    </header>
  )
}
