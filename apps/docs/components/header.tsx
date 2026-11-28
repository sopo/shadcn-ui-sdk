import { ArrowUpRight, Layers3 } from "lucide-react"
import Link from "next/link"

import { LINKS } from "@/lib/links"

import MobileNavigation from "./mobile-navigation"

export default function Header() {
  return (
    <header className="sticky top-0 z-20 border-b border-border bg-background/90 backdrop-blur-md">
      <div className="mx-auto flex min-h-16 max-w-4xl items-center justify-between gap-4 px-5">
        <Link
          href={LINKS.DOCS}
          className="flex items-center gap-2.5 text-sm font-semibold tracking-tight"
        >
          <Layers3 className="size-5 text-brand" aria-hidden="true" />
          shadcn UI SDK
        </Link>
        <MobileNavigation />
        <a
          href={LINKS.GITHUB}
          className="hidden items-center gap-1 text-sm text-muted-foreground hover:text-foreground sm:flex"
        >
          GitHub
          <ArrowUpRight className="size-3.5" aria-hidden="true" />
        </a>
      </div>
    </header>
  )
}
