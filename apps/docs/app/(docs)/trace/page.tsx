import type { Metadata } from "next"

import Bash from "@/components/bash"
import Code from "@/components/code-block"
import DocsArticle from "@/components/docs-article"
import DocsHeading from "@/components/docs-heading"
import DocsSection from "@/components/docs-section"
import DocsShell from "@/components/docs-shell"
import { TraceCollapsibleDemo } from "@/components/generated/trace-collapsible"
import { TraceDescriptionDemo } from "@/components/generated/trace-description"
import { TraceDialog } from "@/components/generated/trace-dialog"
import { traceExampleCode } from "@/components/generated/trace-example-code"
import { TraceLink } from "@/components/generated/trace-link"
import { TraceOpen } from "@/components/generated/trace-open"
import { TraceSheet } from "@/components/generated/trace-sheet"
import { TraceStatic } from "@/components/generated/trace-static"
import { TraceStatus } from "@/components/generated/trace-status"
import { TraceTurn } from "@/components/generated/trace-turn"

export const metadata: Metadata = {
  title: "Trace",
}

const examples = [
  { id: "trace-line", title: "Trace Line", filename: "trace-static.tsx", Component: TraceStatic },
  { id: "status", title: "Status", filename: "trace-status.tsx", Component: TraceStatus },
  {
    id: "description",
    title: "Description",
    filename: "trace-description.tsx",
    Component: TraceDescriptionDemo,
  },
  { id: "open-state", title: "Open State", filename: "trace-open.tsx", Component: TraceOpen },
  { id: "link", title: "Link", filename: "trace-link.tsx", Component: TraceLink },
  { id: "dialog", title: "Dialog", filename: "trace-dialog.tsx", Component: TraceDialog },
  { id: "sheet", title: "Sheet", filename: "trace-sheet.tsx", Component: TraceSheet },
  { id: "turn", title: "Whole Turn", filename: "trace-turn.tsx", Component: TraceTurn },
] as const

const headings = {
  installation: { id: "install-trace", title: "Installation" },
  usage: { id: "usage", title: "Usage" },
  examples: { id: "examples", title: "Examples", children: examples.map(({ id, title }) => ({ id, title })) },
  apiReference: { id: "api-reference", title: "API Reference" },
}

const usageCode = `import { SearchIcon } from "lucide-react"
import { Trace, TraceIcon, TraceLine, TraceTitle } from "@/components/ui/trace"

<Trace>
  <TraceLine>
    <TraceIcon>
      <SearchIcon />
    </TraceIcon>
    <TraceTitle>Searched for minimumReleaseAge</TraceTitle>
  </TraceLine>
</Trace>`

const props = [
  { prop: "TraceLine.status", type: '"running" | "error" | "pending"', defaultValue: "undefined" },
  { prop: "TraceCollapsible.open", type: "boolean", defaultValue: "undefined" },
  {
    prop: "TraceCollapsible.onOpenChange",
    type: "(open: boolean, details: ChangeDetails<CollapsibleOpenChangeReason>) => void",
    defaultValue: "undefined",
  },
  { prop: "TraceCollapsibleTrigger.nativeButton", type: "boolean", defaultValue: "true" },
]

const previewWidth = "w-full max-w-sm"

export default function TracePage() {
  return (
    <DocsArticle title="Trace" headings={Object.values(headings)}>
      <section aria-label="Trace preview" className="flex flex-col gap-4">
        <DocsShell label="Collapsible preview" contentClassName={previewWidth}>
          <TraceCollapsibleDemo />
        </DocsShell>
        <Code code={traceExampleCode["trace-collapsible.tsx"]} filename="trace-collapsible.tsx" expandable />
      </section>

      <section aria-labelledby={headings.installation.id} className="flex flex-col gap-3">
        <DocsHeading heading={headings.installation} />
        <Bash code="pnpm dlx shadcn@latest add @ui-sdk/trace" />
      </section>

      <section aria-labelledby={headings.usage.id} className="flex flex-col gap-3">
        <DocsHeading heading={headings.usage} />
        <Code code={usageCode} filename="trace-usage.tsx" />
      </section>

      <section aria-labelledby={headings.examples.id} className="flex flex-col gap-8">
        <DocsHeading heading={headings.examples} />
        {examples.map(({ id, title, filename, Component }) => (
          <DocsSection key={id}>
            <DocsHeading as="h3" heading={{ id, title }} />
            <DocsShell label={`${title} preview`} contentClassName={previewWidth}>
              <Component />
            </DocsShell>
            <Code code={traceExampleCode[filename]} filename={filename} expandable />
          </DocsSection>
        ))}
      </section>

      <section aria-labelledby={headings.apiReference.id} className="flex flex-col gap-3">
        <DocsHeading heading={headings.apiReference} />
        <div
          role="region"
          aria-label="Trace props table"
          tabIndex={0}
          className="overflow-x-auto rounded-xl bg-primary/4"
        >
          <table className="w-full min-w-80 text-left text-sm">
            <caption className="sr-only">Trace props</caption>
            <thead>
              <tr>
                <th scope="col" className="p-3 font-semibold">Prop</th>
                <th scope="col" className="p-3 font-semibold">Type</th>
                <th scope="col" className="p-3 font-semibold">Default</th>
              </tr>
            </thead>
            <tbody>
              {props.map(({ prop, type, defaultValue }) => (
                <tr key={prop} className="border-t border-border align-top">
                  <th scope="row" className="p-3 font-normal"><code>{prop}</code></th>
                  <td className="p-3"><code>{type}</code></td>
                  <td className="p-3"><code>{defaultValue}</code></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-sm text-muted-foreground">
          Set <code>nativeButton</code> to <code>false</code> when <code>render</code> uses a
          non-button element. UI SDK provides keyboard activation for the rendered element.
        </p>
        <a
          href="https://ui-sdk.dev/docs/react/components/collapsible#api-reference"
          className="docs-nav-link self-start text-sm"
        >
          UI SDK Collapsible API Reference
        </a>
      </section>
    </DocsArticle>
  )
}
