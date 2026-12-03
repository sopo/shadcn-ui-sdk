import type { Metadata } from "next"

import Bash from "@/components/bash"
import Code from "@/components/code-block"
import DocsArticle from "@/components/docs-article"
import DocsHeading from "@/components/docs-heading"
import DocsSection from "@/components/docs-section"
import DocsShell from "@/components/docs-shell"
import { HoverCardDemo } from "@/components/generated/hover-card-demo"
import { hoverCardExampleCode } from "@/components/generated/hover-card-example-code"
import { HoverCardLink } from "@/components/generated/hover-card-link"
import { HoverCardRtlExample } from "@/components/generated/hover-card-rtl-example"
import { HoverCardSides } from "@/components/generated/hover-card-sides"
import { sharedExampleCode } from "@/components/generated/shared-example-code"

export const metadata: Metadata = { title: "Hover Card" }

const examples = [
  { id: "basic", title: "Basic", filenames: ["hover-card-demo.tsx"], Component: HoverCardDemo },
  { id: "sides", title: "Sides", filenames: ["hover-card-sides.tsx"], Component: HoverCardSides },
  { id: "link-with-delays", title: "Link with Delays", filenames: ["hover-card-link.tsx"], Component: HoverCardLink },
  {
    id: "rtl",
    title: "RTL",
    filenames: ["hover-card-rtl-example.tsx", "hover-card-rtl.tsx", "language-selector.tsx"],
    Component: HoverCardRtlExample,
  },
] as const

const headings = {
  installation: { id: "install-hover-card", title: "Installation" },
  usage: { id: "usage", title: "Usage" },
  examples: { id: "examples", title: "Examples", children: examples.map(({ id, title }) => ({ id, title })) },
  apiReference: { id: "api-reference", title: "API Reference" },
}

const usageCode = `import {
  HoverCard,
  HoverCardContent,
  HoverCardTrigger,
} from "@/components/ui/hover-card"

<HoverCard>
  <HoverCardTrigger>Hover</HoverCardTrigger>
  <HoverCardContent>
    The React Framework – created and maintained by @vercel.
  </HoverCardContent>
</HoverCard>`

const apiProps = [
  ["HoverCardTrigger.delay", "number", "600"],
  ["HoverCardTrigger.closeDelay", "number", "300"],
  ["HoverCardContent.side", '"top" | "right" | "bottom" | "left" | "inline-start" | "inline-end" | "start" | "end"', '"bottom"'],
  ["HoverCardContent.sideOffset", "number", "4"],
  ["HoverCardContent.align", '"start" | "center" | "end"', '"center"'],
  ["HoverCardContent.alignOffset", "number", "4"],
] as const

const exampleCode = { ...hoverCardExampleCode, ...sharedExampleCode }

export default function HoverCardPage() {
  return (
    <DocsArticle title="Hover Card" headings={Object.values(headings)}>
      <section aria-label="Hover Card preview" className="flex flex-col gap-4">
        <DocsShell>
          <HoverCardDemo />
        </DocsShell>
        <Code code={exampleCode["hover-card-demo.tsx"]} filename="hover-card-demo.tsx" expandable />
      </section>

      <section aria-labelledby={headings.installation.id} className="flex flex-col gap-3">
        <DocsHeading heading={headings.installation} />
        <Bash code="pnpm dlx shadcn@latest add @ui-sdk/hover-card" />
      </section>

      <section aria-labelledby={headings.usage.id} className="flex flex-col gap-3">
        <DocsHeading heading={headings.usage} />
        <Code code={usageCode} filename="hover-card-usage.tsx" />
      </section>

      <section aria-labelledby={headings.examples.id} className="flex flex-col gap-8">
        <DocsHeading heading={headings.examples} />
        {examples.map(({ id, title, filenames, Component }) => (
          <DocsSection key={id}>
            <DocsHeading as="h3" heading={{ id, title }} />
            <DocsShell label={`${title} preview`}>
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
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b border-border">
                <th scope="col" className="py-2 pr-6 font-medium">Prop</th>
                <th scope="col" className="py-2 pr-6 font-medium">Type</th>
                <th scope="col" className="py-2 font-medium">Default</th>
              </tr>
            </thead>
            <tbody>
              {apiProps.map(([prop, type, defaultValue]) => (
                <tr key={prop} className="border-b border-border">
                  <td className="py-2 pr-6"><code>{prop}</code></td>
                  <td className="py-2 pr-6"><code>{type}</code></td>
                  <td className="py-2"><code>{defaultValue}</code></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <a
          href="https://ui-sdk.dev/docs/react/components/hover-card#api-reference"
          className="docs-nav-link self-start text-sm"
        >
          UI SDK Hover Card API Reference
        </a>
      </section>
    </DocsArticle>
  )
}
