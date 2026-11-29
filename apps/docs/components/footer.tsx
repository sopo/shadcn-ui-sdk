import { ArrowUpRight } from "lucide-react"
import Link from "next/link"

import { LINKS, SITE_NAV_ITEMS } from "@/lib/links"

export default function Footer() {
  return (
    <footer className="mt-20 border-t border-border">
      <div className="mx-auto flex max-w-4xl flex-wrap items-start justify-between gap-4 px-4 py-8 text-sm text-muted-foreground">
        <nav aria-label="Footer" className="flex flex-wrap items-center gap-x-5 gap-y-2">
          {SITE_NAV_ITEMS.map(({ href, label }) => (
            <Link key={href} href={href} className="hidden rounded-xs hover:text-foreground sm:block">
              {label}
            </Link>
          ))}
          <a href={LINKS.GITHUB} className="flex items-center gap-1 rounded-xs hover:text-foreground">
            GitHub
            <ArrowUpRight className="size-3.5" aria-hidden="true" />
          </a>
          <a href={LINKS.ISSUES} className="flex items-center gap-1 rounded-xs hover:text-foreground">
            Issues
            <ArrowUpRight className="size-3.5" aria-hidden="true" />
          </a>
          <a href="/LICENSE" className="rounded-xs hover:text-foreground">
            Docs license
          </a>
        </nav>
        <a
          href="https://x.com/sopocodes"
          className="flex items-center gap-1 rounded-xs hover:text-foreground"
        >
          Created by @sopocodes
          <ArrowUpRight className="size-3.5" aria-hidden="true" />
        </a>
      </div>
    </footer>
  )
}
