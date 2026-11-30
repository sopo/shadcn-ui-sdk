import type { Metadata } from "next"

import Bash from "@/components/bash"
import Code from "@/components/code-block"
import DocsArticle from "@/components/docs-article"
import DocsHeading from "@/components/docs-heading"
import DocsSection from "@/components/docs-section"
import DocsShell from "@/components/docs-shell"
import { TooltipProvider } from "@/components/generated/tooltip"
import { TooltipDemo } from "@/components/generated/tooltip-demo"
import { TooltipDisabled } from "@/components/generated/tooltip-disabled"
import { tooltipExampleCode } from "@/components/generated/tooltip-example-code"
import { TooltipKeyboard } from "@/components/generated/tooltip-keyboard"
import { TooltipLanguageExample } from "@/components/generated/tooltip-rtl"
import { TooltipSides } from "@/components/generated/tooltip-sides"

export const metadata: Metadata = {
  title: "Tooltip",
}

const examples = [
  { id: "side", title: "Side", filename: "tooltip-sides.tsx", Component: TooltipSides },
  {
    id: "with-keyboard-shortcut",
    title: "With keyboard shortcut",
    filename: "tooltip-keyboard.tsx",
    Component: TooltipKeyboard,
  },
  {
    id: "disabled-button",
    title: "Disabled button",
    filename: "tooltip-disabled.tsx",
    Component: TooltipDisabled,
  },
  { id: "rtl", title: "RTL", filename: "tooltip-rtl.tsx", Component: TooltipLanguageExample },
] as const

const headings = {
  installation: { id: "install-tooltip", title: "Installation" },
  usage: { id: "usage", title: "Usage" },
  examples: { id: "examples", title: "Examples", children: examples.map(({ id, title }) => ({ id, title })) },
  apiReference: { id: "api-reference", title: "API Reference" },
}

const usageCode = `import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip"

export function LibraryTooltip() {
  return (
    <TooltipProvider>
      <Tooltip>
        <TooltipTrigger>Hover</TooltipTrigger>
        <TooltipContent>Add to library</TooltipContent>
      </Tooltip>
    </TooltipProvider>
  )
}`

const tooltipProps = [
  { name: "TooltipProvider.delay", type: "number", defaultValue: "0" },
  { name: "TooltipProvider.closeDelay", type: "number", defaultValue: "0" },
  {
    name: "TooltipContent.side",
    type: '"top" | "right" | "bottom" | "left" | "inline-start" | "inline-end" | "start" | "end"',
    defaultValue: '"top"',
  },
]

export default function TooltipPage() {
  return (
    <DocsArticle title="Tooltip" headings={Object.values(headings)}>
      <TooltipProvider>
        <section aria-label="Tooltip preview" className="flex flex-col gap-4">
          <DocsShell>
            <TooltipDemo />
          </DocsShell>
          <Code code={tooltipExampleCode["tooltip-demo.tsx"]} filename="tooltip-demo.tsx" expandable />
        </section>

        <section aria-labelledby={headings.installation.id} className="flex flex-col gap-3">
          <DocsHeading heading={headings.installation} />
          <Bash code="pnpm dlx shadcn@latest add @ui-sdk/tooltip" />
        </section>

        <section aria-labelledby={headings.usage.id} className="flex flex-col gap-3">
          <DocsHeading heading={headings.usage} />
          <Code code={usageCode} filename="tooltip-usage.tsx" />
        </section>

        <section aria-labelledby={headings.examples.id} className="flex flex-col gap-8">
          <div className="flex flex-col gap-3">
            <DocsHeading heading={headings.examples} />
            <p className="text-sm text-muted-foreground">
              Wrap copied examples in one shared <code>TooltipProvider</code> in your app layout
              or around the section that renders them. The provider gives the previews a 0 ms
              hover delay. Outside a provider, UI SDK defaults to 600 ms.
            </p>
            <p className="text-sm text-muted-foreground">
              Install the stock shadcn/ui Base UI <code>Button</code> to run the copied examples.
              The keyboard shortcut example also requires shadcn/ui <code>Kbd</code> and
              the <code>lucide-react</code> package.
            </p>
          </div>
          {examples.map(({ id, title, filename, Component }) => (
            <DocsSection key={id}>
              <DocsHeading as="h3" heading={{ id, title }} />
              <DocsShell label={`${title} preview`}>
                <Component />
              </DocsShell>
              <Code code={tooltipExampleCode[filename]} filename={filename} expandable />
            </DocsSection>
          ))}
        </section>
      </TooltipProvider>

      <section aria-labelledby={headings.apiReference.id} className="flex flex-col gap-3">
        <DocsHeading heading={headings.apiReference} />
        <div
          role="region"
          aria-label="Tooltip props table"
          tabIndex={0}
          className="overflow-x-auto rounded-xl bg-primary/4"
        >
          <table className="w-full min-w-80 text-left text-sm">
            <caption className="sr-only">Tooltip props</caption>
            <thead>
              <tr>
                <th scope="col" className="p-3 font-semibold">Prop</th>
                <th scope="col" className="p-3 font-semibold">Type</th>
                <th scope="col" className="p-3 font-semibold">Default</th>
              </tr>
            </thead>
            <tbody>
              {tooltipProps.map(({ name, type, defaultValue }) => (
                <tr key={name} className="border-t border-border align-top">
                  <th scope="row" className="p-3 font-normal"><code>{name}</code></th>
                  <td className="wrap-anywhere p-3"><code>{type}</code></td>
                  <td className="p-3"><code>{defaultValue}</code></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-sm text-muted-foreground">
          Set shared hover delays with <code>TooltipProvider</code> or set delays for one
          tooltip with <code>Tooltip</code>. UI SDK groups tooltips automatically across providers,
          so hovering another trigger while a tooltip is open or just after it closes can open
          the next tooltip instantly. Remove the Base UI provider&apos;s <code>timeout</code> prop
          when migrating.
        </p>
        <a
          href="https://ui-sdk.dev/docs/react/components/tooltip#delay-and-grouping"
          className="docs-nav-link self-start text-sm"
        >
          UI SDK Tooltip delay and grouping
        </a>
        <a
          href="https://ui-sdk.dev/docs/react/components/tooltip#api-reference"
          className="docs-nav-link self-start text-sm"
        >
          UI SDK Tooltip API Reference
        </a>
      </section>
    </DocsArticle>
  )
}
