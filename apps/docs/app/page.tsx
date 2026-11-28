import { ArrowRight } from "lucide-react"
import Link from "next/link"

import { Button, buttonVariants } from "@/components/generated/button"
import { LINKS } from "@/lib/links"

export default function HomePage() {
  return (
    <main className="mx-auto w-full max-w-4xl px-5">
      <header className="border-b border-border pt-12 pb-10 sm:pt-20 sm:pb-14">
        <h1 className="max-w-3xl text-4xl leading-[1.08] font-semibold tracking-[-0.035em] text-pretty sm:text-5xl lg:text-6xl">
          shadcn, built on <span className="whitespace-nowrap">UI SDK</span>
        </h1>
        <span className="mt-4 inline-flex rounded-full bg-brand-subtle px-2.5 py-1 text-xs font-medium text-brand">
          Still in early development
        </span>
        <p className="mt-4 max-w-2xl leading-relaxed text-pretty text-muted-foreground sm:text-lg">
          Editable React components with shadcn styling and UI SDK interaction
          behavior.
        </p>
        <Link
          href={LINKS.INSTALLATION}
          className={buttonVariants({ size: "lg", className: "mt-6 min-h-11" })}
        >
          Get Started
          <ArrowRight data-icon="inline-end" aria-hidden="true" />
        </Link>
      </header>

      <section aria-labelledby="components" className="flex flex-col gap-4 pt-8 sm:pt-10">
        <h2 id="components" className="text-xl font-semibold tracking-tight">
          Components
        </h2>
        <article className="grid rounded-xl border border-border sm:grid-cols-[minmax(0,1fr)_14rem]">
          <div className="flex flex-col justify-center gap-1.5 p-5 sm:p-6">
            <h3 className="text-base font-semibold">Button</h3>
            <p className="text-sm leading-relaxed text-muted-foreground">
              Trigger actions with shadcn variants and pending states.
            </p>
          </div>
          <div className="flex items-center justify-center rounded-b-xl border-t border-border bg-muted/45 p-5 sm:rounded-r-xl sm:rounded-bl-none sm:border-t-0 sm:border-l">
            <Button variant="outline" render={<Link href={LINKS.BUTTON} />}>
              View Button
              <ArrowRight data-icon="inline-end" aria-hidden="true" />
            </Button>
          </div>
        </article>
      </section>
    </main>
  )
}
