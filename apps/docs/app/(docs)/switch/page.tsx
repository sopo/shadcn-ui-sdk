import type { Metadata } from "next"

import Bash from "@/components/bash"
import Code from "@/components/code-block"
import DocsArticle from "@/components/docs-article"
import DocsHeading from "@/components/docs-heading"
import DocsSection from "@/components/docs-section"
import DocsShell from "@/components/docs-shell"
import { sharedExampleCode } from "@/components/generated/shared-example-code"
import { SwitchChoiceCard } from "@/components/generated/switch-choice-card"
import { SwitchDemo } from "@/components/generated/switch-demo"
import { SwitchDescription } from "@/components/generated/switch-description"
import { SwitchDisabled } from "@/components/generated/switch-disabled"
import { switchExampleCode } from "@/components/generated/switch-example-code"
import { SwitchForm } from "@/components/generated/switch-form"
import { SwitchInvalid } from "@/components/generated/switch-invalid"
import { SwitchRtlExample } from "@/components/generated/switch-rtl-example"
import { SwitchSizes } from "@/components/generated/switch-sizes"

export const metadata: Metadata = {
  title: "Switch",
}

const examples = [
  { id: "description", title: "Description", filenames: ["switch-description.tsx"], Component: SwitchDescription },
  { id: "choice-card", title: "Choice Card", filenames: ["switch-choice-card.tsx"], Component: SwitchChoiceCard },
  { id: "disabled", title: "Disabled", filenames: ["switch-disabled.tsx"], Component: SwitchDisabled },
  { id: "invalid", title: "Invalid", filenames: ["switch-invalid.tsx"], Component: SwitchInvalid },
  { id: "size", title: "Size", filenames: ["switch-sizes.tsx"], Component: SwitchSizes },
  {
    id: "rtl",
    title: "RTL",
    filenames: ["switch-rtl.tsx", "language-selector.tsx", "switch-rtl-example.tsx"],
    Component: SwitchRtlExample,
  },
  { id: "controlled-form", title: "Controlled form", filenames: ["switch-form.tsx"], Component: SwitchForm },
] as const

const headings = {
  installation: { id: "install-switch", title: "Installation" },
  usage: { id: "usage", title: "Usage" },
  examples: { id: "examples", title: "Examples", children: examples.map(({ id, title }) => ({ id, title })) },
  apiReference: { id: "api-reference", title: "API Reference" },
}

const usageCode = `import { Switch } from "@/components/ui/switch"

<Switch aria-label="Airplane Mode" />`

const exampleCode = { ...switchExampleCode, ...sharedExampleCode }

export default function SwitchPage() {
  return (
    <DocsArticle title="Switch" headings={Object.values(headings)}>
      <section aria-label="Switch preview" className="flex flex-col gap-4">
        <DocsShell>
          <SwitchDemo />
        </DocsShell>
        <Code code={switchExampleCode["switch-demo.tsx"]} filename="switch-demo.tsx" expandable />
      </section>

      <section aria-labelledby={headings.installation.id} className="flex flex-col gap-3">
        <DocsHeading heading={headings.installation} />
        <Bash code="pnpm dlx shadcn@latest add @ui-sdk/switch" />
      </section>

      <section aria-labelledby={headings.usage.id} className="flex flex-col gap-3">
        <DocsHeading heading={headings.usage} />
        <Code code={usageCode} filename="switch-usage.tsx" />
      </section>

      <section aria-labelledby={headings.examples.id} className="flex flex-col gap-8">
        <DocsHeading heading={headings.examples} />
        {examples.map(({ id, title, filenames, Component }) => (
          <DocsSection key={id}>
            <DocsHeading as="h3" heading={{ id, title }} />
            <DocsShell
              label={`${title} preview`}
              contentClassName={id === "choice-card" ? "w-full max-w-sm" : undefined}
            >
              <Component />
            </DocsShell>
            {filenames.map((filename) => (
              <Code key={filename} code={exampleCode[filename]} filename={filename} expandable />
            ))}
          </DocsSection>
        ))}
      </section>

      <section aria-labelledby={headings.apiReference.id} className="flex flex-col gap-3">
        <DocsHeading heading={headings.apiReference} />
        <div
          role="region"
          aria-label="Switch props table"
          tabIndex={0}
          className="overflow-x-auto rounded-xl bg-primary/4"
        >
          <table className="w-full min-w-80 text-left text-sm">
            <caption className="sr-only">Switch props</caption>
            <thead>
              <tr>
                <th scope="col" className="p-3 font-semibold">Prop</th>
                <th scope="col" className="p-3 font-semibold">Type</th>
                <th scope="col" className="p-3 font-semibold">Default</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-t border-border align-top">
                <th scope="row" className="p-3 font-normal"><code>size</code></th>
                <td className="p-3"><code>{'"sm" | "default"'}</code></td>
                <td className="p-3"><code>{'"default"'}</code></td>
              </tr>
            </tbody>
          </table>
        </div>
        <a
          href="https://ui-sdk.dev/docs/react/components/switch#api-reference"
          className="docs-nav-link self-start text-sm"
        >
          UI SDK Switch API Reference
        </a>
      </section>
    </DocsArticle>
  )
}
