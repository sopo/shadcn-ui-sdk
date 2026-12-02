import type { Metadata } from "next"

import Bash from "@/components/bash"
import Code from "@/components/code-block"
import DocsArticle from "@/components/docs-article"
import DocsHeading from "@/components/docs-heading"
import DocsSection from "@/components/docs-section"
import DocsShell from "@/components/docs-shell"
import { ResizableControlled } from "@/components/generated/resizable-controlled"
import { ResizableDemo } from "@/components/generated/resizable-demo"
import { resizableExampleCode } from "@/components/generated/resizable-example-code"
import { ResizableHorizontal } from "@/components/generated/resizable-horizontal"
import { ResizableNested } from "@/components/generated/resizable-nested"
import { ResizableRtlExample } from "@/components/generated/resizable-rtl-example"
import { ResizableVertical } from "@/components/generated/resizable-vertical"
import { ResizableHandleDemo } from "@/components/generated/resizable-with-handle"
import { sharedExampleCode } from "@/components/generated/shared-example-code"

export const metadata: Metadata = {
  title: "Resizable",
}

const examples = [
  { id: "horizontal", title: "Horizontal", filenames: ["resizable-horizontal.tsx"], Component: ResizableHorizontal },
  { id: "vertical", title: "Vertical", filenames: ["resizable-vertical.tsx"], Component: ResizableVertical },
  { id: "with-handle", title: "With Handle", filenames: ["resizable-with-handle.tsx"], Component: ResizableHandleDemo },
  { id: "nested", title: "Nested", filenames: ["resizable-nested.tsx"], Component: ResizableNested },
  { id: "controlled", title: "Controlled", filenames: ["resizable-controlled.tsx"], Component: ResizableControlled },
  {
    id: "rtl",
    title: "RTL",
    filenames: ["resizable-rtl-example.tsx", "resizable-rtl.tsx", "language-selector.tsx"],
    Component: ResizableRtlExample,
  },
] as const

const headings = {
  installation: { id: "install-resizable", title: "Installation" },
  usage: { id: "usage", title: "Usage" },
  examples: { id: "examples", title: "Examples", children: examples.map(({ id, title }) => ({ id, title })) },
  apiReference: { id: "api-reference", title: "API Reference" },
}

const usageCode = `import {
  ResizableHandle,
  ResizablePanel,
  ResizablePanelGroup,
} from "@/components/ui/resizable"

<ResizablePanelGroup orientation="horizontal">
  <ResizablePanel>One</ResizablePanel>
  <ResizableHandle />
  <ResizablePanel>Two</ResizablePanel>
</ResizablePanelGroup>`

const exampleCode = { ...resizableExampleCode, ...sharedExampleCode }
const props = [
  { name: "ResizablePanelGroup.step", type: "number", default: "5" },
  { name: "ResizablePanelGroup.largeStep", type: "number", default: "step" },
  { name: "ResizablePanelGroup.onLayoutChange", type: "(layout: Record<string, number>) => void", default: "—" },
  { name: "ResizablePanelGroup.onLayoutChanged", type: "(layout: Record<string, number>, details: { isUserInteraction: boolean }) => void", default: "—" },
  { name: "ResizablePanel.defaultSize", type: "number | string", default: "—" },
  { name: "ResizablePanel.minSize", type: "number | string", default: "0" },
  { name: "ResizablePanel.maxSize", type: "number | string", default: '"100%"' },
  { name: "ResizablePanel.collapsedSize", type: "number | string", default: "0" },
  { name: "ResizableHandle.withHandle", type: "boolean", default: "false" },
] as const

export default function ResizablePage() {
  return (
    <DocsArticle title="Resizable" headings={Object.values(headings)}>
      <section aria-label="Resizable preview" className="flex flex-col gap-4">
        <DocsShell contentClassName="w-full max-w-sm">
          <ResizableDemo />
        </DocsShell>
        <Code code={exampleCode["resizable-demo.tsx"]} filename="resizable-demo.tsx" expandable />
      </section>

      <section aria-labelledby={headings.installation.id} className="flex flex-col gap-3">
        <DocsHeading heading={headings.installation} />
        <Bash code="pnpm dlx shadcn@latest add @ui-sdk/resizable" />
      </section>

      <section aria-labelledby={headings.usage.id} className="flex flex-col gap-3">
        <DocsHeading heading={headings.usage} />
        <Code code={usageCode} filename="resizable-usage.tsx" />
      </section>

      <section aria-labelledby={headings.examples.id} className="flex flex-col gap-8">
        <DocsHeading heading={headings.examples} />
        {examples.map(({ id, title, filenames, Component }) => (
          <DocsSection key={id}>
            <DocsHeading as="h3" heading={{ id, title }} />
            <DocsShell label={`${title} preview`} contentClassName="w-full max-w-sm">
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
          aria-label="Resizable props table"
          tabIndex={0}
          className="overflow-x-auto rounded-xl bg-primary/4"
        >
          <table className="w-full min-w-80 text-left text-sm">
            <caption className="sr-only">Resizable props</caption>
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
        <p className="text-sm text-muted-foreground">
          Panel size numbers are pixels. Numeric strings are percentages. Sizes also accept{" "}
          <code>%</code>, <code>px</code>, <code>rem</code>, <code>em</code>, <code>vh</code>, and <code>vw</code>.
        </p>
        <p className="text-sm text-muted-foreground">
          <code>onLayoutChange</code> reports each panel’s percentage by ID.{" "}
          <code>onLayoutChanged</code> reports the initial and committed layouts with{" "}
          <code>isUserInteraction</code>. Both callbacks receive the layout resolved under the
          current panel constraints as their first argument. When migrating from v4’s{" "}
          <code>requestedLayout</code>, store the user’s preferred split separately if you need
          to restore it after a temporary clamp. Saving the resolved layout while clamped can
          replace that preference.
        </p>
        <a
          href="https://ui-sdk.dev/docs/react/components/resizable#api-reference"
          className="docs-nav-link self-start text-sm"
        >
          UI SDK Resizable API Reference
        </a>
      </section>
    </DocsArticle>
  )
}
