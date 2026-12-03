import type { Metadata } from "next"

import Bash from "@/components/bash"
import Code from "@/components/code-block"
import DocsArticle from "@/components/docs-article"
import DocsHeading from "@/components/docs-heading"
import DocsSection from "@/components/docs-section"
import DocsShell from "@/components/docs-shell"
import { sharedExampleCode } from "@/components/generated/shared-example-code"
import { SliderControlled } from "@/components/generated/slider-controlled"
import { SliderDemo } from "@/components/generated/slider-demo"
import { SliderDisabled } from "@/components/generated/slider-disabled"
import { sliderExampleCode } from "@/components/generated/slider-example-code"
import { SliderMultiple } from "@/components/generated/slider-multiple"
import { SliderRange } from "@/components/generated/slider-range"
import { SliderRtlExample } from "@/components/generated/slider-rtl-example"
import { SliderVertical } from "@/components/generated/slider-vertical"

export const metadata: Metadata = {
  title: "Slider",
}

const examples = [
  { id: "range", title: "Range", files: ["slider-range.tsx"], Component: SliderRange },
  { id: "multiple-thumbs", title: "Multiple Thumbs", files: ["slider-multiple.tsx"], Component: SliderMultiple },
  { id: "vertical", title: "Vertical", files: ["slider-vertical.tsx"], Component: SliderVertical },
  { id: "controlled", title: "Controlled", files: ["slider-controlled.tsx"], Component: SliderControlled },
  { id: "disabled", title: "Disabled", files: ["slider-disabled.tsx"], Component: SliderDisabled },
  {
    id: "rtl",
    title: "RTL",
    files: ["slider-rtl-example.tsx", "slider-rtl.tsx", "language-selector.tsx"],
    Component: SliderRtlExample,
  },
] as const

const headings = {
  installation: { id: "install-slider", title: "Installation" },
  usage: { id: "usage", title: "Usage" },
  examples: { id: "examples", title: "Examples", children: examples.map(({ id, title }) => ({ id, title })) },
  apiReference: { id: "api-reference", title: "API Reference" },
}

const props = [
  { name: "aria-label", type: "string", default: '"Slider" or "Slider 1", "Slider 2", …' },
  { name: "aria-labelledby", type: "string", default: "—" },
  { name: "aria-describedby", type: "string", default: "—" },
  { name: "largeStep", type: "number", default: "10" },
] as const

const usageCode = `import { Slider } from "@/components/ui/slider"

<Slider defaultValue={[33]} max={100} step={1} />`

const exampleCode = { ...sliderExampleCode, ...sharedExampleCode }

export default function SliderPage() {
  return (
    <DocsArticle title="Slider" headings={Object.values(headings)}>
      <section aria-label="Slider preview" className="flex flex-col gap-4">
        <DocsShell contentClassName="w-full max-w-xs">
          <SliderDemo />
        </DocsShell>
        <Code code={exampleCode["slider-demo.tsx"]} filename="slider-demo.tsx" expandable />
      </section>

      <section aria-labelledby={headings.installation.id} className="flex flex-col gap-3">
        <DocsHeading heading={headings.installation} />
        <Bash code="pnpm dlx shadcn@latest add @ui-sdk/slider" />
      </section>

      <section aria-labelledby={headings.usage.id} className="flex flex-col gap-3">
        <DocsHeading heading={headings.usage} />
        <Code code={usageCode} filename="slider-usage.tsx" />
      </section>

      <section aria-labelledby={headings.examples.id} className="flex flex-col gap-8">
        <DocsHeading heading={headings.examples} />
        {examples.map(({ id, title, files, Component }) => (
          <DocsSection key={id}>
            <DocsHeading as="h3" heading={{ id, title }} />
            <DocsShell label={`${title} preview`} contentClassName="w-full max-w-xs">
              <Component />
            </DocsShell>
            {id === "range" && (
              <p className="text-sm text-muted-foreground">
                A dragged thumb stops at its neighbor. When migrating from Base UI, drag each thumb
                separately to move both ends of the range.
              </p>
            )}
            {files.map((filename) => (
              <Code key={filename} code={exampleCode[filename]} filename={filename} expandable />
            ))}
          </DocsSection>
        ))}
      </section>

      <section aria-labelledby={headings.apiReference.id} className="flex flex-col gap-3">
        <DocsHeading heading={headings.apiReference} />
        <div
          role="region"
          aria-label="Slider props table"
          tabIndex={0}
          className="overflow-x-auto rounded-xl bg-primary/4"
        >
          <table className="w-full min-w-80 text-left text-sm">
            <caption className="sr-only">Slider props</caption>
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
          href="https://ui-sdk.dev/docs/react/components/slider#api-reference"
          className="docs-nav-link self-start text-sm"
        >
          UI SDK Slider API Reference
        </a>
      </section>
    </DocsArticle>
  )
}
