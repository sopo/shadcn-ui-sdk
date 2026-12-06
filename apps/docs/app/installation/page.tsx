import type { Metadata } from "next"
import Link from "next/link"

import Bash from "@/components/bash"
import { LINKS } from "@/lib/links"

import RegistryConfig from "./registry-config"

export const metadata: Metadata = { title: "Installation" }

export default function InstallationPage() {
  return (
    <main className="mx-auto flex w-full max-w-4xl flex-col gap-8 px-4 pt-12 sm:pt-16">
      <header className="flex flex-col gap-3">
        <h1 className="text-4xl font-medium tracking-tight sm:text-5xl">Installation</h1>
        <p className="leading-relaxed text-muted-foreground">
          Add Blocks to a React project configured with the shadcn/ui UI SDK base.
        </p>
      </header>

      <section aria-labelledby="prerequisites" className="flex flex-col gap-3">
        <h2 id="prerequisites" className="text-xl font-medium">Set up shadcn/ui</h2>
        <p className="leading-relaxed text-muted-foreground">
          Use React 19 and Tailwind CSS v4. Follow the{" "}
          <a href="https://ui.shadcn.com/docs/installation" className="docs-nav-link">
            shadcn/ui installation guide
          </a>{" "}
          for your framework and select the UI SDK base.
        </p>
        <Bash code="pnpm dlx shadcn@latest init --base ui-sdk" />
      </section>

      <section aria-labelledby="namespace" className="flex flex-col gap-3">
        <h2 id="namespace" className="text-xl font-medium">Configure the registry</h2>
        <p className="leading-relaxed text-muted-foreground">
          Add the <code>@ui-sdk</code> registry to <code>components.json</code>.
        </p>
        <RegistryConfig />
      </section>

      <section aria-labelledby="install-block" className="flex flex-col gap-3">
        <h2 id="install-block" className="text-xl font-medium">Install a Block</h2>
        <p className="leading-relaxed text-muted-foreground">
          Choose an item from <Link href={LINKS.BLOCKS} className="docs-nav-link">Blocks</Link> and run its install command.
        </p>
      </section>
    </main>
  )
}
