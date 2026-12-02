import type { Metadata } from "next"

import Bash from "@/components/bash"
import Code from "@/components/code-block"
import DocsArticle from "@/components/docs-article"
import DocsHeading from "@/components/docs-heading"
import DocsSection from "@/components/docs-section"
import DocsShell from "@/components/docs-shell"
import { AvatarWithBadge } from "@/components/generated/avatar-badge"
import { AvatarBadgeIconExample } from "@/components/generated/avatar-badge-icon"
import { AvatarBasic } from "@/components/generated/avatar-basic"
import { AvatarDropdown } from "@/components/generated/avatar-dropdown"
import { avatarExampleCode } from "@/components/generated/avatar-example-code"
import { AvatarFallbackExample } from "@/components/generated/avatar-fallback"
import { AvatarGroupExample } from "@/components/generated/avatar-group"
import { AvatarGroupCountExample } from "@/components/generated/avatar-group-count"
import { AvatarGroupCountIconExample } from "@/components/generated/avatar-group-icon"
import { AvatarRtlExample } from "@/components/generated/avatar-rtl"
import { AvatarSizes } from "@/components/generated/avatar-sizes"
import { sharedExampleCode } from "@/components/generated/shared-example-code"

export const metadata: Metadata = {
  title: "Avatar",
}

const examples = [
  { id: "fallback", title: "Fallback", filenames: ["avatar-fallback.tsx"], Component: AvatarFallbackExample },
  { id: "sizes", title: "Sizes", filenames: ["avatar-sizes.tsx"], Component: AvatarSizes },
  { id: "badge", title: "Badge", filenames: ["avatar-badge.tsx"], Component: AvatarWithBadge },
  { id: "badge-icon", title: "Badge with Icon", filenames: ["avatar-badge-icon.tsx"], Component: AvatarBadgeIconExample },
  { id: "group", title: "Group", filenames: ["avatar-group.tsx"], Component: AvatarGroupExample },
  { id: "group-count", title: "Group Count", filenames: ["avatar-group-count.tsx"], Component: AvatarGroupCountExample },
  {
    id: "group-icon",
    title: "Group Count with Icon",
    filenames: ["avatar-group-icon.tsx"],
    Component: AvatarGroupCountIconExample,
  },
  { id: "dropdown", title: "Dropdown", filenames: ["avatar-dropdown.tsx"], Component: AvatarDropdown },
  {
    id: "rtl",
    title: "RTL",
    filenames: ["avatar-rtl.tsx", "language-selector.tsx"],
    Component: AvatarRtlExample,
  },
] as const

const headings = {
  installation: { id: "install-avatar", title: "Installation" },
  usage: { id: "usage", title: "Usage" },
  examples: { id: "examples", title: "Examples", children: examples.map(({ id, title }) => ({ id, title })) },
  apiReference: { id: "api-reference", title: "API Reference" },
}

const usageCode = `import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"

<Avatar>
  <AvatarImage src="https://github.com/shadcn.png" alt="@shadcn" />
  <AvatarFallback>CN</AvatarFallback>
</Avatar>`

const exampleCode = { ...avatarExampleCode, ...sharedExampleCode }

export default function AvatarPage() {
  return (
    <DocsArticle title="Avatar" headings={Object.values(headings)}>
      <section aria-label="Avatar preview" className="flex flex-col gap-4">
        <DocsShell>
          <AvatarBasic />
        </DocsShell>
        <Code code={exampleCode["avatar-basic.tsx"]} filename="avatar-basic.tsx" expandable />
      </section>

      <section aria-labelledby={headings.installation.id} className="flex flex-col gap-3">
        <DocsHeading heading={headings.installation} />
        <Bash code="pnpm dlx shadcn@latest add @ui-sdk/avatar" />
      </section>

      <section aria-labelledby={headings.usage.id} className="flex flex-col gap-3">
        <DocsHeading heading={headings.usage} />
        <Code code={usageCode} filename="avatar-usage.tsx" />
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
        <div
          role="region"
          aria-label="Avatar props table"
          tabIndex={0}
          className="overflow-x-auto rounded-xl bg-primary/4"
        >
          <table className="w-full min-w-80 text-left text-sm">
            <caption className="sr-only">Avatar props</caption>
            <thead>
              <tr>
                <th scope="col" className="p-3 font-semibold">Prop</th>
                <th scope="col" className="p-3 font-semibold">Type</th>
                <th scope="col" className="p-3 font-semibold">Default</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-t border-border align-top">
                <th scope="row" className="p-3 font-normal"><code>size</code></th>
                <td className="p-3"><code>{'"default" | "sm" | "lg"'}</code></td>
                <td className="p-3"><code>"default"</code></td>
              </tr>
            </tbody>
          </table>
        </div>
        <a
          href="https://ui-sdk.dev/docs/react/components/avatar#api-reference"
          className="docs-nav-link self-start text-sm"
        >
          UI SDK Avatar API Reference
        </a>
      </section>
    </DocsArticle>
  )
}
