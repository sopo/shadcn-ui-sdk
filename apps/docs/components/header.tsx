import { ArrowUpRight, Layers3 } from "lucide-react"
import Link from "next/link"

import { LINKS } from "@/lib/links"

import MobileNavigation from "./mobile-navigation"

export default function Header() {
  return (
    <header className="sticky top-0 z-20 border-b border-border bg-background/90 backdrop-blur-md">
      <div className="mx-auto flex min-h-16 max-w-4xl items-center justify-between gap-4 px-5">
        <Link
          href="/"
          className="flex items-center gap-2.5 text-sm font-semibold tracking-tight"
        >
          <Layers3 className="size-5 text-brand" aria-hidden="true" />
          shadcn UI SDK
        </Link>
        <MobileNavigation />
        <nav
          aria-label="Main"
          className="hidden items-center gap-5 text-sm sm:flex"
        >
          <Link
            href={LINKS.DOCS}
            className="text-muted-foreground hover:text-foreground"
          >
            Docs
          </Link>
          <a
            href={LINKS.GITHUB}
            className="flex items-center gap-1 text-muted-foreground hover:text-foreground"
          >
            GitHub
            <ArrowUpRight className="size-3.5" aria-hidden="true" />
          </a>
        </nav>
      </div>
    </header>
  )
}
