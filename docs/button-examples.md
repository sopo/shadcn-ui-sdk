# Button examples

Import `Button` and `buttonVariants` from your configured shadcn UI directory. The examples below use `@/components/ui`.

## Variants and sizes

```tsx
import { ArrowUpIcon } from "lucide-react"
import { Button } from "@/components/ui/button"

<Button variant="outline">Button</Button>
<Button size="sm">Small</Button>
<Button size="icon" aria-label="Move up">
  <ArrowUpIcon />
</Button>
```

Both exports accept the same options.

| Option | Values |
| --- | --- |
| `variant` | `default`, `outline`, `secondary`, `ghost`, `destructive`, `link` |
| `size` | `default`, `xs`, `sm`, `lg`, `icon`, `icon-xs`, `icon-sm`, `icon-lg` |

The Vega styles read your theme's semantic color and radius tokens. Use `data-icon="inline-start"` or `data-icon="inline-end"` on an icon or Spinner next to the label to get the documented spacing. [shadcn Button examples](https://ui.shadcn.com/docs/components/base/button)

## Click handlers

UI SDK types `onClick` as a React mouse event on `HTMLElement` because `render` can change the underlying element. If your handler uses a button-specific property such as `form`, narrow `event.currentTarget` to `HTMLButtonElement` first.

```tsx
"use client"

import { Button } from "@/components/ui/button"

export function ResetButton() {
  return (
    <Button
      onClick={(event) => {
        if (event.currentTarget instanceof HTMLButtonElement) {
          event.currentTarget.form?.reset()
        }
      }}
    >
      Reset form
    </Button>
  )
}
```

[UI SDK Button API](https://ui-sdk.dev/docs/react/components/button#api-reference)

## Styled links

```tsx
import { buttonVariants } from "@/components/ui/button"

<a href="/login" className={buttonVariants({ variant: "outline" })}>
  Login
</a>
```

This anchor retains link semantics and works in a React Server Component. For custom compositions that use `Button`'s `render` prop, omit Base UI's `nativeButton` prop when migrating. UI SDK uses the rendered element to determine its semantics. [shadcn As Link example](https://ui.shadcn.com/docs/components/base/button#as-link) · [UI SDK Button links](https://ui-sdk.dev/docs/react/components/button#links)

## Dropdown Menu

Use the stock shadcn Base UI Dropdown Menu and pass your installed Button to its `render` prop. The trigger works with the documented JSX.

```tsx
import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"

<DropdownMenu>
  <DropdownMenuTrigger render={<Button variant="outline" />}>
    Open
  </DropdownMenuTrigger>
  <DropdownMenuContent>
    <DropdownMenuGroup>
      <DropdownMenuItem>Profile</DropdownMenuItem>
    </DropdownMenuGroup>
  </DropdownMenuContent>
</DropdownMenu>
```

[shadcn Dropdown Menu example](https://ui.shadcn.com/docs/components/base/dropdown-menu#usage)

The consumer fixture includes stock Dropdown Menu and Spinner source from shadcn/ui. The shadcn copyright and MIT license notice also appear in the [Button source](../registry/ui/button.tsx). [shadcn/ui license](https://github.com/shadcn-ui/ui/blob/main/LICENSE.md)
