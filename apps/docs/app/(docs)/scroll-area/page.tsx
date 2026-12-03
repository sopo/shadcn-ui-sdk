import type { Metadata } from "next"

import Bash from "@/components/bash"
import Code from "@/components/code-block"
import DocsArticle from "@/components/docs-article"
import DocsHeading from "@/components/docs-heading"
import DocsSection from "@/components/docs-section"
import DocsShell from "@/components/docs-shell"
import { ScrollAreaDemo } from "@/components/generated/scroll-area-demo"
import { scrollAreaExampleCode } from "@/components/generated/scroll-area-example-code"
import { ScrollAreaHorizontalDemo } from "@/components/generated/scroll-area-horizontal-demo"
import { ScrollAreaRtlExample } from "@/components/generated/scroll-area-rtl-example"
import { sharedExampleCode } from "@/components/generated/shared-example-code"

export const metadata: Metadata = {
  title: "Scroll Area",
}

const examples = [
  {
    id: "horizontal",
    title: "Horizontal",
    filenames: ["scroll-area-horizontal-demo.tsx", "scroll-area-image.tsx"],
    Component: ScrollAreaHorizontalDemo,
  },
  {
    id: "rtl",
    title: "RTL",
    filenames: ["scroll-area-rtl-example.tsx", "scroll-area-rtl.tsx", "language-selector.tsx"],
    Component: ScrollAreaRtlExample,
  },
] as const

const headings = {
  installation: { id: "install-scroll-area", title: "Installation" },
  usage: { id: "usage", title: "Usage" },
  examples: { id: "examples", title: "Examples", children: examples.map(({ id, title }) => ({ id, title })) },
  apiReference: { id: "api-reference", title: "API Reference" },
}

const props = [
  { name: "ScrollArea.type", type: '"auto" | "always" | "scroll" | "hover"', default: '"auto"' },
  { name: "ScrollBar.orientation", type: '"horizontal" | "vertical"', default: '"vertical"' },
] as const

const usageCode = `import { ScrollArea } from "@/components/ui/scroll-area"

<ScrollArea className="h-24">
  <p className="min-h-48">Scrollable content</p>
</ScrollArea>`

const exampleCode = { ...scrollAreaExampleCode, ...sharedExampleCode }

export default function ScrollAreaPage() {
  return (
    <DocsArticle title="Scroll Area" headings={Object.values(headings)}>
      <section aria-label="Scroll Area preview" className="flex flex-col gap-4">
        <DocsShell>
          <ScrollAreaDemo />
        </DocsShell>
        <Code code={exampleCode["scroll-area-demo.tsx"]} filename="scroll-area-demo.tsx" expandable />
      </section>

      <section aria-labelledby={headings.installation.id} className="flex flex-col gap-3">
        <DocsHeading heading={headings.installation} />
        <Bash code="pnpm dlx shadcn@latest add @ui-sdk/scroll-area" />
      </section>

      <section aria-labelledby={headings.usage.id} className="flex flex-col gap-3">
        <DocsHeading heading={headings.usage} />
        <Code code={usageCode} filename="scroll-area-usage.tsx" />
      </section>

      <section aria-labelledby={headings.examples.id} className="flex flex-col gap-8">
        <DocsHeading heading={headings.examples} />
        {examples.map(({ id, title, filenames, Component }) => (
          <DocsSection key={id}>
            <DocsHeading as="h3" heading={{ id, title }} />
            <DocsShell
              label={`${title} preview`}
              contentClassName={id === "horizontal" ? "w-full max-w-96 [&_[data-slot=scroll-area]]:max-w-full" : undefined}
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
          aria-label="Scroll Area props table"
          tabIndex={0}
          className="overflow-x-auto rounded-xl bg-primary/4"
        >
          <table className="w-full min-w-80 text-left text-sm">
            <caption className="sr-only">Scroll Area props</caption>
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
          href="https://ui-sdk.dev/docs/react/components/scroll-area#api-reference"
          className="docs-nav-link self-start text-sm"
        >
          UI SDK Scroll Area API Reference
        </a>
      </section>
    </DocsArticle>
  )
}
