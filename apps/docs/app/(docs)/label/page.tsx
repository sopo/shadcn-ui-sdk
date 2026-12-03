import type { Metadata } from "next"

import Bash from "@/components/bash"
import Code from "@/components/code-block"
import DocsArticle from "@/components/docs-article"
import DocsHeading from "@/components/docs-heading"
import DocsSection from "@/components/docs-section"
import DocsShell from "@/components/docs-shell"
import LabelDemo from "@/components/generated/label-demo"
import { labelExampleCode } from "@/components/generated/label-example-code"
import { labelExamples } from "@/components/generated/label-examples"
import { sharedExampleCode } from "@/components/generated/shared-example-code"

export const metadata: Metadata = {
  title: "Label",
}

const headings = {
  installation: { id: "install-label", title: "Installation" },
  usage: { id: "usage", title: "Usage" },
  examples: { id: "examples", title: "Examples", children: labelExamples.map(({ id, title }) => ({ id, title })) },
  apiReference: { id: "api-reference", title: "API Reference" },
}

const usageCode = `import { Label } from "@/components/ui/label"

<>
  <Label htmlFor="email">Email</Label>
  <input id="email" type="email" />
</>`

const exampleCode = { ...labelExampleCode, ...sharedExampleCode }

export default function LabelPage() {
  return (
    <DocsArticle title="Label" headings={Object.values(headings)}>
      <section aria-label="Label preview" className="flex flex-col gap-4">
        <DocsShell>
          <LabelDemo />
        </DocsShell>
        <Code code={exampleCode["label-demo.tsx"]} filename="label-demo.tsx" expandable />
      </section>

      <section aria-labelledby={headings.installation.id} className="flex flex-col gap-3">
        <DocsHeading heading={headings.installation} />
        <Bash code="pnpm dlx shadcn@latest add @ui-sdk/label" />
      </section>

      <section aria-labelledby={headings.usage.id} className="flex flex-col gap-3">
        <DocsHeading heading={headings.usage} />
        <Code code={usageCode} filename="label-usage.tsx" />
      </section>

      <section aria-labelledby={headings.examples.id} className="flex flex-col gap-8">
        <DocsHeading heading={headings.examples} />
        {labelExamples.map(({ id, title, filenames, Component }) => (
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
        <p>Label accepts React’s native <code>&lt;label&gt;</code> props, including <code>htmlFor</code>.</p>
        <div
          role="region"
          aria-label="Label props table"
          tabIndex={0}
          className="overflow-x-auto rounded-xl bg-primary/4"
        >
          <table className="w-full min-w-80 text-left text-sm">
            <caption className="sr-only">Label props</caption>
            <thead>
              <tr>
                <th scope="col" className="p-3 font-semibold">Prop</th>
                <th scope="col" className="p-3 font-semibold">Type</th>
                <th scope="col" className="p-3 font-semibold">Default</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-t border-border align-top">
                <th scope="row" className="p-3 font-normal"><code>data-slot</code></th>
                <td className="p-3"><code>string</code></td>
                <td className="p-3"><code>"label"</code></td>
              </tr>
            </tbody>
          </table>
        </div>
        <a
          href="https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/label#attributes"
          className="docs-nav-link self-start text-sm"
        >
          Native label attributes
        </a>
        <a
          href="https://ui-sdk.dev/docs/react/components/label#accessibility"
          className="docs-nav-link self-start text-sm"
        >
          UI SDK Label accessibility and behavior
        </a>
      </section>
    </DocsArticle>
  )
}
