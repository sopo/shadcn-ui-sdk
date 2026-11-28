import { ArrowUpRight } from "lucide-react"

import { LINKS } from "@/lib/links"

export default function Footer() {
  return (
    <footer className="mt-20 border-t border-border">
      <div className="mx-auto flex max-w-4xl flex-wrap gap-x-6 gap-y-3 px-5 py-7 text-sm text-muted-foreground">
        <a href={LINKS.GITHUB} className="flex items-center gap-1 hover:text-foreground">
          GitHub
          <ArrowUpRight className="size-3.5" aria-hidden="true" />
        </a>
        <a href={LINKS.ISSUES} className="flex items-center gap-1 hover:text-foreground">
          Issues
          <ArrowUpRight className="size-3.5" aria-hidden="true" />
        </a>
        <a href="/LICENSE" className="hover:text-foreground">
          Docs license
        </a>
        <a
          href="https://x.com/sopocodes"
          className="flex items-center gap-1 hover:text-foreground sm:ml-auto"
        >
          Created by @sopocodes
          <ArrowUpRight className="size-3.5" aria-hidden="true" />
        </a>
      </div>
    </footer>
  )
}
