import { useRef, useState } from "react"
import { ArrowUpIcon, GitBranchIcon, GitForkIcon } from "lucide-react"
import { Button, buttonVariants } from "@/design/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/design/ui/stock-dropdown-menu"
import { Spinner } from "@/design/ui/spinner"

function ButtonDropdownExample() {
  const buttonRef = useRef<HTMLButtonElement>(null)
  const [clicks, setClicks] = useState(0)
  const [lastKey, setLastKey] = useState("")

  return (
    <div className="flex flex-wrap items-center gap-2">
      <DropdownMenu>
        <DropdownMenuTrigger
          render={
            <Button ref={buttonRef} variant="outline" onClick={() => setClicks((count) => count + 1)} />
          }
          onKeyDown={(event) => setLastKey(event.key)}
        >
          Open
        </DropdownMenuTrigger>
        <DropdownMenuContent>
          <DropdownMenuGroup>
            <DropdownMenuItem>Profile</DropdownMenuItem>
          </DropdownMenuGroup>
        </DropdownMenuContent>
      </DropdownMenu>
      <Button variant="outline" onClick={() => buttonRef.current?.focus()}>
        Focus menu trigger
      </Button>
      <output>Trigger clicks: {clicks}</output>
      <output>Trigger key: {lastKey}</output>
    </div>
  )
}

export function ButtonExamples() {
  return (
    <section id="button-examples" aria-label="Button examples" className="grid gap-4">
      <div className="flex flex-wrap items-center gap-2">
        <Button variant="outline">Button</Button>
        <Button>Default</Button>
        <Button variant="secondary">Secondary</Button>
        <Button variant="outline">Outline</Button>
        <Button variant="ghost">Ghost</Button>
        <Button variant="destructive">Destructive</Button>
        <Button variant="link">Link variant</Button>
      </div>
      <div className="flex flex-wrap items-center gap-2">
        <Button size="xs">Extra small</Button>
        <Button size="sm">Small</Button>
        <Button size="default">Default size</Button>
        <Button size="lg">Large</Button>
        <Button size="icon-xs" aria-label="Extra small icon">
          <ArrowUpIcon />
        </Button>
        <Button size="icon-sm" aria-label="Small icon">
          <ArrowUpIcon />
        </Button>
        <Button size="icon" aria-label="Default icon">
          <ArrowUpIcon />
        </Button>
        <Button size="icon-lg" aria-label="Large icon">
          <ArrowUpIcon />
        </Button>
      </div>
      <div className="flex flex-wrap items-center gap-2">
        <Button variant="outline">
          <GitBranchIcon data-icon="inline-start" />
          New Branch
        </Button>
        <Button variant="outline">
          Fork
          <GitForkIcon data-icon="inline-end" />
        </Button>
        <Button className="rounded-full">Get Started</Button>
        <Button disabled>
          <Spinner data-icon="inline-start" aria-hidden="true" />
          Generating
        </Button>
        <a href="#button-examples" className={buttonVariants({ variant: "outline" })}>
          Login
        </a>
      </div>
      <ButtonDropdownExample />
    </section>
  )
}
