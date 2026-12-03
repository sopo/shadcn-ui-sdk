import type { Metadata } from "next"

import Bash from "@/components/bash"
import Code from "@/components/code-block"
import DocsArticle from "@/components/docs-article"
import DocsHeading from "@/components/docs-heading"
import DocsSection from "@/components/docs-section"
import DocsShell from "@/components/docs-shell"
import { ProgressControlled } from "@/components/generated/progress-controlled"
import ProgressDemo from "@/components/generated/progress-demo"
import { progressExampleCode } from "@/components/generated/progress-example-code"
import { ProgressFileUploadList } from "@/components/generated/progress-file-upload-list"
import { ProgressWithLabel } from "@/components/generated/progress-label"
import { ProgressRtlExample } from "@/components/generated/progress-rtl-example"
import { sharedExampleCode } from "@/components/generated/shared-example-code"

export const metadata: Metadata = {
  title: "Progress",
}

const examples = [
  { id: "label", title: "Label", filenames: ["progress-label.tsx"], Component: ProgressWithLabel },
  { id: "controlled", title: "Controlled", filenames: ["progress-controlled.tsx"], Component: ProgressControlled },
  { id: "file-upload-list", title: "File Upload List", filenames: ["progress-file-upload-list.tsx"], Component: ProgressFileUploadList },
  {
    id: "rtl",
    title: "RTL",
    filenames: ["progress-rtl-example.tsx", "progress-rtl.tsx", "language-selector.tsx"],
    Component: ProgressRtlExample,
  },
] as const

const headings = {
  installation: { id: "install-progress", title: "Installation" },
  usage: { id: "usage", title: "Usage" },
  examples: { id: "examples", title: "Examples", children: examples.map(({ id, title }) => ({ id, title })) },
  apiReference: { id: "api-reference", title: "API Reference" },
}

const usageCode = `import { Progress } from "@/components/ui/progress"

<Progress aria-label="Upload progress" value={33} />`

const exampleCode = { ...progressExampleCode, ...sharedExampleCode }

export default function ProgressPage() {
  return (
    <DocsArticle title="Progress" headings={Object.values(headings)}>
      <section aria-label="Progress preview" className="flex flex-col gap-4">
        <DocsShell contentClassName="w-full max-w-sm [&>*]:mx-auto">
          <ProgressDemo />
        </DocsShell>
        <Code code={exampleCode["progress-demo.tsx"]} filename="progress-demo.tsx" expandable />
      </section>

      <section aria-labelledby={headings.installation.id} className="flex flex-col gap-3">
        <DocsHeading heading={headings.installation} />
        <Bash code="pnpm dlx shadcn@latest add @ui-sdk/progress" />
      </section>

      <section aria-labelledby={headings.usage.id} className="flex flex-col gap-3">
        <DocsHeading heading={headings.usage} />
        <Code code={usageCode} filename="progress-usage.tsx" />
      </section>

      <section aria-labelledby={headings.examples.id} className="flex flex-col gap-8">
        <DocsHeading heading={headings.examples} />
        {examples.map(({ id, title, filenames, Component }) => (
          <DocsSection key={id}>
            <DocsHeading as="h3" heading={{ id, title }} />
            <DocsShell label={`${title} preview`} contentClassName="w-full max-w-md">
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
        <div className="overflow-x-auto rounded-xl bg-primary/4">
          <table className="w-full text-left text-sm">
            <caption className="sr-only">Progress props</caption>
            <thead>
              <tr>
                <th scope="col" className="p-3 font-semibold">Prop</th>
                <th scope="col" className="p-3 font-semibold">Type</th>
                <th scope="col" className="p-3 font-semibold">Default</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-t border-border align-top">
                <th scope="row" className="p-3 font-normal"><code>ProgressValue.children</code></th>
                <td className="p-3"><code>ReactNode | ((formattedValue: string | null, value: number | null) =&gt; ReactNode)</code></td>
                <td className="p-3">Formatted value</td>
              </tr>
            </tbody>
          </table>
        </div>
        <a
          href="https://ui-sdk.dev/docs/react/components/progress#api-reference"
          className="docs-nav-link self-start text-sm"
        >
          UI SDK Progress API Reference
        </a>
      </section>
    </DocsArticle>
  )
}
