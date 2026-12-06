import { ArrowRight } from "lucide-react"
import Link from "next/link"

import { LINKS } from "@/lib/links"

export default function HomePage() {
  return (
    <main className="mx-auto w-full max-w-4xl px-4 pt-16 sm:pt-24">
      <h1 className="max-w-2xl text-4xl leading-tight font-medium tracking-tight text-balance sm:text-6xl">
        Build interfaces with UI SDK
      </h1>
      <p className="mt-5 max-w-lg text-lg leading-relaxed text-muted-foreground">
        Install reusable screens and layouts for shadcn/ui, and explore interactive projects built with UI SDK.
      </p>
      <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2">
        <Link
          href={LINKS.BLOCKS}
          className="inline-flex min-h-11 items-center gap-2 rounded-lg bg-brand px-4 text-sm font-medium text-brand-foreground hover:brightness-95"
        >
          Browse Blocks
          <ArrowRight className="size-4" aria-hidden="true" />
        </Link>
        <Link href={LINKS.GALLERY} className="docs-nav-link min-h-11 text-sm">
          Explore the Gallery
        </Link>
      </div>
    </main>
  )
}
