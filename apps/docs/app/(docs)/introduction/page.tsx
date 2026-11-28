import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Introduction",
}

export default function IntroductionPage() {
  return (
    <article className="flex flex-col gap-8">
      <div className="flex flex-col gap-4">
        <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">
          Introduction
        </h1>
        <p className="text-lg leading-relaxed text-muted-foreground">
          shadcn UI SDK is a registry of editable React components. It pairs
          shadcn-compatible styling with interaction primitives from UI SDK.
        </p>
      </div>

      <section className="flex flex-col gap-3 border-t border-border pt-7">
        <h2 className="text-xl font-semibold tracking-tight">
          How the registry works
        </h2>
        <p className="leading-relaxed text-muted-foreground">
          The shadcn CLI adds a component’s source to your project. You can edit
          that source alongside the rest of your UI and style it with your
          project’s Tailwind CSS theme.
        </p>
        <p className="leading-relaxed text-muted-foreground">
          UI SDK supplies the underlying interaction behavior, so the source you
          install can focus on a component’s appearance and how you compose it.
        </p>
      </section>
    </article>
  )
}
