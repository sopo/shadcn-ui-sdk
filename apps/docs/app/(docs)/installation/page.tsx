import type { Metadata } from "next"

import Bash from "@/components/bash"

import RegistryConfig from "./registry-config"

export const metadata: Metadata = {
  title: "Installation",
}

export default function InstallationPage() {
  return (
    <article className="flex flex-col gap-8">
      <div className="flex flex-col gap-4">
        <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">
          Installation
        </h1>
        <p className="text-lg leading-relaxed text-muted-foreground">
          Add components from the shadcn UI SDK registry with the shadcn CLI.
        </p>
      </div>

      <section className="flex flex-col gap-3 border-t border-border pt-7">
        <h2 className="text-xl font-semibold tracking-tight">
          Prerequisites
        </h2>
        <p className="leading-relaxed text-muted-foreground">
          Use a project with React 19 and Tailwind CSS v4. If you need to set
          up shadcn/ui, follow the{" "}
          <a
            href="https://ui.shadcn.com/docs/installation"
            className="font-medium text-brand underline underline-offset-4"
          >
            official shadcn/ui installation guide
          </a>{" "}
          for your framework.
        </p>
      </section>

      <section className="flex flex-col gap-3 border-t border-border pt-7">
        <h2 className="text-xl font-semibold tracking-tight">
          Configure the namespace
        </h2>
        <p className="leading-relaxed text-muted-foreground">
          Add the <code>@ui-sdk</code> entry under <code>registries</code> in
          your <code>components.json</code>. Use this site’s origin, including
          its scheme and any port, and leave <code>{"{name}"}</code> in the URL
          so the CLI can substitute the component name.
        </p>
        <RegistryConfig />
      </section>

      <section
        aria-labelledby="install-component"
        className="flex flex-col gap-3 border-t border-border pt-7"
      >
        <h2 id="install-component" className="text-xl font-semibold tracking-tight">
          Install a component
        </h2>
        <p className="leading-relaxed text-muted-foreground">
          Replace <code>component-name</code> with the name of the component
          you want to install.
        </p>
        <Bash code="pnpm dlx shadcn@latest add @ui-sdk/component-name" />
      </section>
    </article>
  )
}
