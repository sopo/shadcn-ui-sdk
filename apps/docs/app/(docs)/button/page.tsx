import { ArrowUpIcon } from "lucide-react"
import type { Metadata } from "next"
import type { ReactNode } from "react"

import Code from "@/components/code-block"
import DocsSection from "@/components/docs-section"
import DocsShell from "@/components/docs-shell"
import { Button, buttonVariants } from "@/components/generated/button"

import {
  DropdownExample,
  PendingExample,
  UsageExample,
} from "./interactive-examples"

export const metadata: Metadata = {
  title: "Button",
}

type ExampleProps = {
  title: string
  description: ReactNode
  code: string
  filename: string
  expandable?: boolean
  children: ReactNode
}

function Example({
  title,
  description,
  code,
  filename,
  expandable,
  children,
}: ExampleProps) {
  return (
    <DocsSection>
      <div className="flex flex-col gap-2">
        <h2 className="text-xl font-semibold tracking-tight">{title}</h2>
        <p className="leading-relaxed text-muted-foreground [&_code]:text-sm [&_code]:text-foreground">
          {description}
        </p>
      </div>
      <DocsShell label={`${title} preview`}>{children}</DocsShell>
      <Code code={code} filename={filename} expandable={expandable} />
    </DocsSection>
  )
}

export default function ButtonPage() {
  return (
    <article className="flex flex-col gap-12">
      <div className="flex flex-col gap-4">
        <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">
          Button
        </h1>
        <p className="text-lg leading-relaxed text-muted-foreground">
          Trigger an action with shadcn Vega styles and UI SDK behavior.
        </p>
      </div>

      <Example
        title="Usage"
        description={
          <>
            Import <code>Button</code> from your configured shadcn UI directory.
            If your existing Base UI click handler reads a button-specific
            property such as <code>form</code>, narrow{" "}
            <code>event.currentTarget</code> to <code>HTMLButtonElement</code>{" "}
            first. Its type is <code>HTMLElement</code> because{" "}
            <code>render</code> can change the underlying element.
          </>
        }
        code={usageCode}
        filename="button-usage.tsx"
        expandable
      >
        <UsageExample />
      </Example>

      <Example
        title="Variants"
        description={
          <>
            Set <code>variant</code> to change the appearance. The Vega styles
            read color and radius tokens from your theme.
          </>
        }
        code={variantsCode}
        filename="button-variants.tsx"
      >
        <div className="flex flex-wrap items-center justify-center gap-2">
          <Button>Default</Button>
          <Button variant="outline">Outline</Button>
          <Button variant="secondary">Secondary</Button>
          <Button variant="ghost">Ghost</Button>
          <Button variant="destructive">Destructive</Button>
          <Button variant="link">Link</Button>
        </div>
      </Example>

      <Example
        title="Sizes"
        description={
          <>
            Set <code>size</code> for text and icon-only buttons. Give icon-only
            buttons an accessible name. For icons next to a label, use{" "}
            <code>data-icon="inline-start"</code> or{" "}
            <code>data-icon="inline-end"</code> to adjust spacing.
          </>
        }
        code={sizesCode}
        filename="button-sizes.tsx"
        expandable
      >
        <div className="flex flex-col gap-3">
          <div className="flex flex-wrap items-center justify-center gap-2">
            <Button size="xs">Extra small</Button>
            <Button size="sm">Small</Button>
            <Button>Default size</Button>
            <Button size="lg">Large</Button>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-2">
            <Button size="icon-xs" aria-label="Extra small move up">
              <ArrowUpIcon aria-hidden="true" />
            </Button>
            <Button size="icon-sm" aria-label="Small move up">
              <ArrowUpIcon aria-hidden="true" />
            </Button>
            <Button size="icon" aria-label="Move up">
              <ArrowUpIcon aria-hidden="true" />
            </Button>
            <Button size="icon-lg" aria-label="Large move up">
              <ArrowUpIcon aria-hidden="true" />
            </Button>
          </div>
        </div>
      </Example>

      <Example
        title="Styled link"
        description={
          <>
            Apply <code>buttonVariants</code> to an anchor to keep link
            semantics in a React Server Component. If you migrate a link that
            uses <code>Button</code> with <code>render</code>, omit Base UI’s{" "}
            <code>nativeButton</code> prop. UI SDK determines the semantics
            from the rendered element.
          </>
        }
        code={linkCode}
        filename="button-link.tsx"
      >
        <a href="/introduction" className={buttonVariants({ variant: "outline" })}>
          Read the introduction
        </a>
      </Example>

      <Example
        title="Dropdown trigger"
        description={
          <>
            Keep the stock shadcn Base UI Dropdown Menu. Pass the installed{" "}
            <code>Button</code> to <code>DropdownMenuTrigger</code>’s{" "}
            <code>render</code> prop.
          </>
        }
        code={dropdownCode}
        filename="button-dropdown.tsx"
        expandable
      >
        <DropdownExample />
      </Example>

      <Example
        title="Disabled"
        description={
          <>
            Set <code>disabled</code> to make an action unavailable and remove
            the button from the tab order.
          </>
        }
        code={disabledCode}
        filename="button-disabled.tsx"
      >
        <Button disabled>Publish</Button>
      </Example>

      <Example
        title="Pending"
        description={
          <>
            Review your <code>onClick</code> handlers when replacing a stock
            shadcn Button. Return or await the promise you want Button to track.
            While it runs, Button keeps focus, ignores repeat presses, and
            exposes <code>aria-busy</code> and <code>aria-disabled</code>.
            Button becomes available again when the promise resolves or
            rejects.
            <span className="mt-2 block">
              This preview simulates a save and uses <code>data-pending</code>{" "}
              to show a status while keeping the button label stable. After
              about a second, UI SDK announces “Loading” by default. Set{" "}
              <code>pendingAnnouncement</code> to customize the message or pass
              an empty string to silence it. For work started by a form’s{" "}
              <code>onSubmit</code>, manage pending state in the form.
            </span>
          </>
        }
        code={pendingCode}
        filename="button-pending.tsx"
        expandable
      >
        <PendingExample delay={saveDelay} />
      </Example>
    </article>
  )
}

const usageCode = `"use client"

import { PlusIcon } from "lucide-react"
import { useState } from "react"

import { Button } from "@/components/ui/button"

export function AddItemButton() {
  const [count, setCount] = useState(0)

  return (
    <div className="flex flex-wrap items-center gap-3">
      <Button onClick={() => setCount((value) => value + 1)}>
        <PlusIcon data-icon="inline-start" aria-hidden="true" />
        Add item
      </Button>
      <output>Items added: {count}</output>
    </div>
  )
}`

const variantsCode = `import { Button } from "@/components/ui/button"

export function ButtonVariants() {
  return (
    <div className="flex flex-wrap items-center gap-2">
      <Button>Default</Button>
      <Button variant="outline">Outline</Button>
      <Button variant="secondary">Secondary</Button>
      <Button variant="ghost">Ghost</Button>
      <Button variant="destructive">Destructive</Button>
      <Button variant="link">Link</Button>
    </div>
  )
}`

const sizesCode = `import { ArrowUpIcon } from "lucide-react"

import { Button } from "@/components/ui/button"

export function ButtonSizes() {
  return (
    <div className="flex flex-col gap-3">
      <div className="flex flex-wrap items-center gap-2">
        <Button size="xs">Extra small</Button>
        <Button size="sm">Small</Button>
        <Button>Default size</Button>
        <Button size="lg">Large</Button>
      </div>
      <div className="flex flex-wrap items-center gap-2">
        <Button size="icon-xs" aria-label="Extra small move up">
          <ArrowUpIcon aria-hidden="true" />
        </Button>
        <Button size="icon-sm" aria-label="Small move up">
          <ArrowUpIcon aria-hidden="true" />
        </Button>
        <Button size="icon" aria-label="Move up">
          <ArrowUpIcon aria-hidden="true" />
        </Button>
        <Button size="icon-lg" aria-label="Large move up">
          <ArrowUpIcon aria-hidden="true" />
        </Button>
      </div>
    </div>
  )
}`

const linkCode = `import { buttonVariants } from "@/components/ui/button"

export function IntroductionLink() {
  return (
    <a href="/introduction" className={buttonVariants({ variant: "outline" })}>
      Read the introduction
    </a>
  )
}`

const dropdownCode = `"use client"

import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"

export function ProfileMenu() {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger render={<Button variant="outline" />}>
        Open menu
      </DropdownMenuTrigger>
      <DropdownMenuContent>
        <DropdownMenuGroup>
          <DropdownMenuItem>Profile</DropdownMenuItem>
        </DropdownMenuGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}`

const disabledCode = `import { Button } from "@/components/ui/button"

export function PublishButton() {
  return <Button disabled>Publish</Button>
}`

const saveDelay = 1800

const pendingCode = `"use client"

import { Button } from "@/components/ui/button"

export function SaveButton() {
  return (
    <div className="flex flex-col items-center gap-2">
      <Button
        className="peer"
        onClick={() => new Promise<void>((resolve) => setTimeout(resolve, ${saveDelay}))}
        pendingAnnouncement="Saving changes"
      >
        Save changes
      </Button>
      <span aria-hidden="true" className="invisible peer-data-pending:visible">
        Saving…
      </span>
    </div>
  )
}`
