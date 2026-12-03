import type { Metadata } from "next"

import Bash from "@/components/bash"
import Code from "@/components/code-block"
import DocsArticle from "@/components/docs-article"
import DocsHeading from "@/components/docs-heading"
import DocsSection from "@/components/docs-section"
import DocsShell from "@/components/docs-shell"
import { ContextMenuBasic } from "@/components/generated/context-menu-basic"
import { ContextMenuCheckboxes } from "@/components/generated/context-menu-checkboxes"
import { ContextMenuDemo } from "@/components/generated/context-menu-demo"
import { ContextMenuDestructive } from "@/components/generated/context-menu-destructive"
import { contextMenuExampleCode } from "@/components/generated/context-menu-example-code"
import { ContextMenuGroups } from "@/components/generated/context-menu-groups"
import { ContextMenuIcons } from "@/components/generated/context-menu-icons"
import { ContextMenuRadio } from "@/components/generated/context-menu-radio"
import { ContextMenuRtlExample } from "@/components/generated/context-menu-rtl-example"
import { ContextMenuShortcuts } from "@/components/generated/context-menu-shortcuts"
import { ContextMenuSides } from "@/components/generated/context-menu-sides"
import { ContextMenuSubmenu } from "@/components/generated/context-menu-submenu"
import { sharedExampleCode } from "@/components/generated/shared-example-code"

export const metadata: Metadata = {
  title: "Context Menu",
}

const examples = [
  { id: "basic", title: "Basic", filenames: ["context-menu-basic.tsx"], Component: ContextMenuBasic },
  { id: "submenu", title: "Submenu", filenames: ["context-menu-submenu.tsx"], Component: ContextMenuSubmenu },
  { id: "shortcuts", title: "Shortcuts", filenames: ["context-menu-shortcuts.tsx"], Component: ContextMenuShortcuts },
  { id: "groups", title: "Groups", filenames: ["context-menu-groups.tsx"], Component: ContextMenuGroups },
  { id: "icons", title: "Icons", filenames: ["context-menu-icons.tsx"], Component: ContextMenuIcons },
  { id: "checkboxes", title: "Checkboxes", filenames: ["context-menu-checkboxes.tsx"], Component: ContextMenuCheckboxes },
  { id: "radio", title: "Radio", filenames: ["context-menu-radio.tsx"], Component: ContextMenuRadio },
  { id: "destructive", title: "Destructive", filenames: ["context-menu-destructive.tsx"], Component: ContextMenuDestructive },
  { id: "sides", title: "Sides", filenames: ["context-menu-sides.tsx"], Component: ContextMenuSides },
  {
    id: "rtl",
    title: "RTL",
    filenames: ["context-menu-rtl.tsx", "language-selector.tsx", "context-menu-rtl-example.tsx"],
    Component: ContextMenuRtlExample,
  },
] as const

const headings = {
  installation: { id: "install-context-menu", title: "Installation" },
  usage: { id: "usage", title: "Usage" },
  examples: { id: "examples", title: "Examples", children: examples.map(({ id, title }) => ({ id, title })) },
  apiReference: { id: "api-reference", title: "API Reference" },
}

const usageCode = `import {
  ContextMenu,
  ContextMenuContent,
  ContextMenuItem,
  ContextMenuTrigger,
} from "@/components/ui/context-menu"

<ContextMenu>
  <ContextMenuTrigger>Right click here</ContextMenuTrigger>
  <ContextMenuContent>
    <ContextMenuItem>Profile</ContextMenuItem>
    <ContextMenuItem>Billing</ContextMenuItem>
    <ContextMenuItem>Team</ContextMenuItem>
    <ContextMenuItem>Subscription</ContextMenuItem>
  </ContextMenuContent>
</ContextMenu>`

const exampleCode = { ...contextMenuExampleCode, ...sharedExampleCode }

const props = [
  ["Root and Sub", "loopFocus", "boolean", "true"],
  ["Trigger", "tabIndex", "number", "0"],
  ["Content and SubContent", "side", '"top" | "right" | "bottom" | "left" | "inline-start" | "inline-end" | "start" | "end"', '"right" / "inline-end"'],
  ["Content and SubContent", "align", '"start" | "center" | "end"', '"start"'],
  ["Content and SubContent", "alignOffset", "number", "4"],
  ["Content and SubContent", "sideOffset", "number", "0"],
  ["Portal", "container", "HTMLElement | ShadowRoot | RefObject<HTMLElement | ShadowRoot | null> | null", "document.body"],
  ["Portal", "keepMounted", "boolean", "false"],
  ["Label, Item, CheckboxItem, RadioItem and SubTrigger", "inset", "boolean", "false"],
  ["Item", "variant", '"default" | "destructive"', '"default"'],
  ["Item, CheckboxItem and RadioItem", "closeOnClick", "boolean", "true / false / false"],
  ["CheckboxItem", "value", "string", "Generated"],
] as const

export default function ContextMenuPage() {
  return (
    <DocsArticle title="Context Menu" headings={Object.values(headings)}>
      <section aria-label="Context Menu preview" className="flex flex-col gap-4">
        <DocsShell contentClassName="grid w-full justify-items-center">
          <ContextMenuDemo />
        </DocsShell>
        <Code
          code={contextMenuExampleCode["context-menu-demo.tsx"]}
          filename="context-menu-demo.tsx"
          expandable
        />
      </section>

      <section aria-labelledby={headings.installation.id} className="flex flex-col gap-3">
        <DocsHeading heading={headings.installation} />
        <Bash code="pnpm dlx shadcn@latest add @ui-sdk/context-menu" />
      </section>

      <section aria-labelledby={headings.usage.id} className="flex flex-col gap-3">
        <DocsHeading heading={headings.usage} />
        <Code code={usageCode} filename="context-menu-usage.tsx" />
      </section>

      <section aria-labelledby={headings.examples.id} className="flex flex-col gap-8">
        <DocsHeading heading={headings.examples} />
        {examples.map(({ id, title, filenames, Component }) => (
          <DocsSection key={id}>
            <DocsHeading as="h3" heading={{ id, title }} />
            <DocsShell label={`${title} preview`} contentClassName="grid w-full justify-items-center">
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
          aria-label="Context Menu props table"
          tabIndex={0}
          className="overflow-x-auto rounded-xl bg-primary/4"
        >
          <table className="w-full min-w-80 text-left text-sm">
            <caption className="sr-only">Context Menu props</caption>
            <thead>
              <tr>
                <th scope="col" className="p-3 font-semibold">Prop</th>
                <th scope="col" className="p-3 font-semibold">Type</th>
                <th scope="col" className="p-3 font-semibold">Default</th>
              </tr>
            </thead>
            <tbody>
              {props.map(([part, prop, type, defaultValue]) => (
                <tr key={prop} className="border-t border-border align-top">
                  <th scope="row" className="p-3 font-normal">
                    <code>{prop}</code>
                    <span className="mt-1 block text-xs text-muted-foreground">{part}</span>
                  </th>
                  <td className="p-3"><code>{type}</code></td>
                  <td className="p-3"><code>{defaultValue}</code></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <a href="https://ui-sdk.dev/docs/react/components/menu#api-reference" className="docs-nav-link self-start text-sm">
          UI SDK Menu API Reference
        </a>
      </section>
    </DocsArticle>
  )
}
