import { ChevronRight } from "lucide-react"
import Link from "next/link"

import { LINKS } from "@/lib/links"

import { UsageExample } from "./(docs)/button/interactive-examples"

export default function HomePage() {
  return (
    <main className="mx-auto flex w-full max-w-4xl flex-col gap-14 px-4 pt-16 sm:gap-20 sm:pt-26">
      <header className="flex flex-col items-center gap-4 text-center">
        <h1 className="text-4xl leading-tight font-medium tracking-tight text-balance sm:text-6xl">
          shadcn, built on <span className="whitespace-nowrap">UI SDK</span>
        </h1>
        <p className="max-w-xl text-lg leading-snug font-medium text-pretty text-muted-foreground sm:text-2xl">
          Editable React components with shadcn styling and UI SDK interaction
          behavior.
        </p>
        <Link
          href={LINKS.INSTALLATION}
          className="inline-flex min-h-11 items-center rounded-full bg-brand px-5 text-sm font-medium text-white transition-[filter,scale] hover:brightness-90 motion-safe:active:scale-95 dark:text-background dark:hover:brightness-110"
        >
          Get Started
        </Link>
        <p className="text-xs text-muted-foreground">Still in early development</p>
      </header>

      <section aria-labelledby="components" className="flex flex-col gap-4">
        <h2 id="components" className="text-lg font-medium tracking-tight">
          Components
        </h2>
        <article className="flex flex-col rounded-3xl bg-primary/4">
          <div className="flex min-h-52 items-center justify-center p-6 sm:min-h-72">
            <UsageExample />
          </div>
          <div className="flex flex-wrap items-end justify-between gap-3 px-5 pb-5 sm:px-6 sm:pb-6">
            <div className="flex flex-col gap-1">
              <h3 className="font-medium">Button</h3>
              <p className="text-sm text-muted-foreground">
                Trigger actions with shadcn variants and pending states.
              </p>
            </div>
            <Link href={LINKS.BUTTON} className="docs-nav-link gap-0.5 text-sm">
              View Button
              <ChevronRight className="size-4 shrink-0" aria-hidden="true" />
            </Link>
          </div>
        </article>
      </section>
    </main>
  )
}
