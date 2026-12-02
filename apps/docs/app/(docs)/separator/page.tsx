import type { Metadata } from "next"

import Bash from "@/components/bash"
import Code from "@/components/code-block"
import DocsArticle from "@/components/docs-article"
import DocsHeading from "@/components/docs-heading"
import DocsSection from "@/components/docs-section"
import DocsShell from "@/components/docs-shell"
import { SeparatorDecorative } from "@/components/generated/separator-decorative"
import SeparatorDemo from "@/components/generated/separator-demo"
import { separatorExampleCode } from "@/components/generated/separator-example-code"
import { SeparatorList } from "@/components/generated/separator-list"
import { SeparatorMenu } from "@/components/generated/separator-menu"
import { SeparatorRtlExample } from "@/components/generated/separator-rtl-example"
import { SeparatorVertical } from "@/components/generated/separator-vertical"
import { sharedExampleCode } from "@/components/generated/shared-example-code"

export const metadata: Metadata = {
  title: "Separator",
}

const examples = [
  { id: "vertical", title: "Vertical", filenames: ["separator-vertical.tsx"], Component: SeparatorVertical },
  { id: "menu", title: "Menu", filenames: ["separator-menu.tsx"], Component: SeparatorMenu },
  { id: "list", title: "List", filenames: ["separator-list.tsx"], Component: SeparatorList },
  { id: "decorative", title: "Decorative", filenames: ["separator-decorative.tsx"], Component: SeparatorDecorative },
  {
    id: "rtl",
    title: "RTL",
    filenames: ["separator-rtl-example.tsx", "separator-rtl.tsx", "language-selector.tsx"],
    Component: SeparatorRtlExample,
  },
] as const

const headings = {
  installation: { id: "install-separator", title: "Installation" },
  usage: { id: "usage", title: "Usage" },
  examples: { id: "examples", title: "Examples", children: examples.map(({ id, title }) => ({ id, title })) },
  apiReference: { id: "api-reference", title: "API Reference" },
}

const props = [
  { name: "orientation", type: '"horizontal" | "vertical"', default: '"horizontal"' },
  { name: "decorative", type: "boolean", default: "false" },
] as const

const usageCode = `import { Separator } from "@/components/ui/separator"

<Separator />`

const exampleCode = { ...separatorExampleCode, ...sharedExampleCode }

export default function SeparatorPage() {
  return (
    <DocsArticle title="Separator" headings={Object.values(headings)}>
      <section aria-label="Separator preview" className="flex flex-col gap-4">
        <DocsShell>
          <SeparatorDemo />
        </DocsShell>
        <Code code={exampleCode["separator-demo.tsx"]} filename="separator-demo.tsx" expandable />
      </section>

      <section aria-labelledby={headings.installation.id} className="flex flex-col gap-3">
        <DocsHeading heading={headings.installation} />
        <Bash code="pnpm dlx shadcn@latest add @ui-sdk/separator" />
      </section>

      <section aria-labelledby={headings.usage.id} className="flex flex-col gap-3">
        <DocsHeading heading={headings.usage} />
        <Code code={usageCode} filename="separator-usage.tsx" />
      </section>

      <section aria-labelledby={headings.examples.id} className="flex flex-col gap-8">
        <DocsHeading heading={headings.examples} />
        {examples.map(({ id, title, filenames, Component }) => (
          <DocsSection key={id}>
            <DocsHeading as="h3" heading={{ id, title }} />
            <DocsShell
              label={`${title} preview`}
              contentClassName={id === "list" ? "w-full max-w-sm" : undefined}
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
          aria-label="Separator props table"
          tabIndex={0}
          className="overflow-x-auto rounded-xl bg-primary/4"
        >
          <table className="w-full min-w-80 text-left text-sm">
            <caption className="sr-only">Separator props</caption>
            <thead>
              <tr>
                <th scope="col" className="p-3 font-semibold">Prop</th>
                <th scope="col" className="p-3 font-semibold">Type</th>
                <th scope="col" className="p-3 font-semibold">Default</th>
              </tr>
            </thead>
            <tbody>
              {props.map(({ name, type, default: defaultValue }) => (
                <tr key={name} className="border-t border-border align-top">
                  <th scope="row" className="p-3 font-normal"><code>{name}</code></th>
                  <td className="p-3"><code>{type}</code></td>
                  <td className="p-3"><code>{defaultValue}</code></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <a
          href="https://ui-sdk.dev/docs/react/components/separator#api-reference"
          className="docs-nav-link self-start text-sm"
        >
          UI SDK Separator API Reference
        </a>
      </section>
    </DocsArticle>
  )
}
