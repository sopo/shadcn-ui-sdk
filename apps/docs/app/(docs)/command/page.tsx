import type { Metadata } from "next"

import Bash from "@/components/bash"
import Code from "@/components/code-block"
import DocsArticle from "@/components/docs-article"
import DocsHeading from "@/components/docs-heading"
import DocsSection from "@/components/docs-section"
import DocsShell from "@/components/docs-shell"
import { CommandActions } from "@/components/generated/command-actions"
import { CommandBasic } from "@/components/generated/command-basic"
import { CommandDemo } from "@/components/generated/command-demo"
import { commandExampleCode } from "@/components/generated/command-example-code"
import { CommandWithGroups } from "@/components/generated/command-groups"
import { CommandRtlExample } from "@/components/generated/command-rtl-example"
import { CommandManyItems } from "@/components/generated/command-scrollable"
import { CommandWithShortcuts } from "@/components/generated/command-shortcuts"
import { sharedExampleCode } from "@/components/generated/shared-example-code"

export const metadata: Metadata = { title: "Command" }

const examples = [
  { id: "basic", title: "Basic", filenames: ["command-basic.tsx"], Component: CommandBasic },
  { id: "shortcuts", title: "Shortcuts", filenames: ["command-shortcuts.tsx"], Component: CommandWithShortcuts },
  { id: "groups", title: "Groups", filenames: ["command-groups.tsx"], Component: CommandWithGroups },
  { id: "scrollable", title: "Scrollable", filenames: ["command-scrollable.tsx"], Component: CommandManyItems },
  { id: "run-an-action", title: "Run an action", filenames: ["command-actions.tsx"], Component: CommandActions },
  { id: "rtl", title: "RTL", filenames: ["command-rtl-example.tsx", "command-rtl.tsx", "language-selector.tsx"], Component: CommandRtlExample },
] as const

const headings = {
  installation: { id: "install-command", title: "Installation" },
  usage: { id: "usage", title: "Usage" },
  examples: { id: "examples", title: "Examples", children: examples.map(({ id, title }) => ({ id, title })) },
  apiReference: { id: "api-reference", title: "API Reference" },
}

const usageCode = `import {
  Command,
  CommandEmpty,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command"

<Command>
  <CommandInput aria-label="Search actions" placeholder="Search actions..." />
  <CommandList>
    <CommandEmpty>No actions found.</CommandEmpty>
    <CommandItem>Open file</CommandItem>
    <CommandItem>New folder</CommandItem>
  </CommandList>
</Command>`

const commandProps = [
  { name: "Command · loop", type: "boolean", defaultValue: "false" },
  { name: "CommandDialog · title", type: "string", defaultValue: '"Command Palette"' },
  { name: "CommandDialog · description", type: "string", defaultValue: '"Search for a command to run..."' },
  { name: "CommandDialog · className", type: "string", defaultValue: "undefined" },
  { name: "CommandDialog · showCloseButton", type: "boolean", defaultValue: "false" },
  { name: "CommandDialog · children", type: "ReactNode", defaultValue: "Required" },
  { name: "CommandGroup · heading", type: "ReactNode", defaultValue: "undefined" },
]

const exampleCode = { ...commandExampleCode, ...sharedExampleCode }

export default function CommandPage() {
  return (
    <DocsArticle title="Command" headings={Object.values(headings)}>
      <section aria-label="Command preview" className="flex flex-col gap-4">
        <DocsShell contentClassName="w-full max-w-sm">
          <CommandDemo />
        </DocsShell>
        <Code code={exampleCode["command-demo.tsx"]} filename="command-demo.tsx" expandable />
      </section>

      <section aria-labelledby={headings.installation.id} className="flex flex-col gap-3">
        <DocsHeading heading={headings.installation} />
        <Bash code="pnpm dlx shadcn@latest add @ui-sdk/command" />
      </section>

      <section aria-labelledby={headings.usage.id} className="flex flex-col gap-3">
        <DocsHeading heading={headings.usage} />
        <Code code={usageCode} filename="command-usage.tsx" />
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
        <div role="region" aria-label="Command props table" tabIndex={0} className="overflow-x-auto rounded-xl bg-primary/4">
          <table className="w-full min-w-80 text-left text-sm">
            <caption className="sr-only">Command props</caption>
            <thead>
              <tr>
                <th scope="col" className="p-3 font-semibold">Prop</th>
                <th scope="col" className="p-3 font-semibold">Type</th>
                <th scope="col" className="p-3 font-semibold">Default</th>
              </tr>
            </thead>
            <tbody>
              {commandProps.map(({ name, type, defaultValue }) => (
                <tr key={name} className="border-t border-border align-top">
                  <th scope="row" className="p-3 font-normal"><code>{name}</code></th>
                  <td className="wrap-anywhere p-3"><code>{type}</code></td>
                  <td className="p-3"><code>{defaultValue}</code></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <a href="https://ui-sdk.dev/docs/react/components/command#api-reference" className="docs-nav-link self-start text-sm">
          UI SDK Command API Reference
        </a>
        <a href="https://base-ui.com/react/components/dialog#api-reference" className="docs-nav-link self-start text-sm">
          Base UI Dialog API Reference
        </a>

        <h3 className="text-base font-semibold">Migrating custom cmdk behavior</h3>
        <ul className="grid list-disc gap-2 ps-5 text-sm">
          <li>
            cmdk item callbacks receive <code>onSelect(value)</code>. Use <code>Command</code>’s <code>onAction(value, details)</code> to run a command by value.
            {" "}<code>CommandItem</code>’s <code>onSelect(event)</code> receives the activation event.
          </li>
          <li>
            Change a custom <code>filter(value, search, keywords)</code> to <code>filter(item, query)</code> and read <code>item.value</code>, <code>item.label</code>, and <code>item.keywords</code>.
            Use <code>filter={"{false}"}</code> for externally filtered results. Composed items keep their JSX order.
          </li>
          <li>
            cmdk infers a trimmed item value from text when the value is omitted. UI SDK still searches rendered text and generates an item identifier.
            Set an explicit <code>CommandItem value</code> for actions or controlled highlights.
            To control the search text, move <code>value</code> and <code>onValueChange</code> from <code>CommandInput</code> to <code>query</code> and <code>onQueryChange</code> on <code>Command</code>.
          </li>
        </ul>
        <a href="https://github.com/dip/cmdk#parts-and-styling" className="docs-nav-link self-start text-sm">
          cmdk API Reference
        </a>
      </section>
    </DocsArticle>
  )
}
