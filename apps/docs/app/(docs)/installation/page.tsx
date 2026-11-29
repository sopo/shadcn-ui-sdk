import type { Metadata } from "next"

import Bash from "@/components/bash"
import DocsArticle from "@/components/docs-article"
import DocsHeading from "@/components/docs-heading"

import RegistryConfig from "./registry-config"

export const metadata: Metadata = {
  title: "Installation",
}

const headings = {
  prerequisites: { id: "prerequisites", title: "Prerequisites" },
  namespace: { id: "configure-the-namespace", title: "Configure the namespace" },
  install: { id: "install-component", title: "Install a component" },
}

export default function InstallationPage() {
  return (
    <DocsArticle
      title="Installation"
      description="Add components from the shadcn UI SDK registry with the shadcn CLI."
      headings={Object.values(headings)}
      className="gap-8"
    >
      <section aria-labelledby={headings.prerequisites.id} className="flex flex-col gap-3">
        <DocsHeading heading={headings.prerequisites} />
        <p className="leading-relaxed text-muted-foreground">
          Use a project with React 19 and Tailwind CSS v4. If you need to set
          up shadcn/ui, follow the{" "}
          <a
            href="https://ui.shadcn.com/docs/installation"
            className="rounded-xs text-brand underline underline-offset-4"
          >
            official shadcn/ui installation guide
          </a>{" "}
          for your framework.
        </p>
      </section>

      <section aria-labelledby={headings.namespace.id} className="flex flex-col gap-3">
        <DocsHeading heading={headings.namespace} />
        <p className="leading-relaxed text-muted-foreground">
          Add the <code>@ui-sdk</code> entry under <code>registries</code> in
          your <code>components.json</code>. Use this site’s origin, including
          its scheme and any port, and leave <code>{"{name}"}</code> in the URL
          so the CLI can substitute the component name.
        </p>
        <RegistryConfig />
      </section>

      <section
        aria-labelledby={headings.install.id}
        className="flex flex-col gap-3"
      >
        <DocsHeading heading={headings.install} />
        <p className="leading-relaxed text-muted-foreground">
          Replace <code>component-name</code> with the name of the component
          you want to install.
        </p>
        <Bash code="pnpm dlx shadcn@latest add @ui-sdk/component-name" />
      </section>
    </DocsArticle>
  )
}
