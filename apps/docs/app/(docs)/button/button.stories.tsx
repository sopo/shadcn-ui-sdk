import type { Meta, StoryObj } from "@storybook/nextjs-vite"
import { expect, waitFor, within } from "storybook/test"

import { Button } from "@/components/generated/button"
import { DropdownExample, PendingExample, UsageExample } from "./interactive-examples"

const meta = {
  tags: ["ai-generated"],
  component: Button,
  args: { children: "Button" },
  parameters: { layout: "centered" },
} satisfies Meta<typeof Button>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}

export const Variants: Story = {
  render: () => (
    <div className="flex flex-wrap items-center gap-3">
      <Button>Default</Button>
      <Button variant="outline">Outline</Button>
      <Button variant="secondary">Secondary</Button>
      <Button variant="ghost">Ghost</Button>
      <Button variant="destructive">Destructive</Button>
      <Button variant="link">Link</Button>
    </div>
  ),
}

export const Sizes: Story = {
  render: () => (
    <div className="flex flex-wrap items-center gap-3">
      <Button size="xs">Extra small</Button>
      <Button size="sm">Small</Button>
      <Button>Default</Button>
      <Button size="lg">Large</Button>
    </div>
  ),
}

export const Disabled: Story = {
  args: { children: "Publish", disabled: true },
}

export const Usage: Story = {
  render: () => <UsageExample />,
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Add item" }))
    await expect(canvas.getByRole("status")).toHaveTextContent("Items added: 1")
  },
}

export const Pending: Story = {
  render: () => <PendingExample delay={1000} />,
  play: async ({ canvas, userEvent }) => {
    const button = canvas.getByRole("button", { name: "Save changes" })
    const progress = canvas.getByText("Saving…")

    await userEvent.click(button)
    await expect(button).toHaveAttribute("aria-disabled", "true")
    await expect(progress).toBeVisible()
  },
}

export const Dropdown: Story = {
  render: () => <DropdownExample />,
  play: async ({ canvas, canvasElement, userEvent }) => {
    const trigger = canvas.getByRole("button", { name: "Open menu" })
    const body = within(canvasElement.ownerDocument.body)

    await userEvent.tab()
    await expect(trigger).toHaveFocus()
    await userEvent.keyboard("{Enter}")
    await expect(await body.findByRole("menuitem", { name: "Profile" })).toHaveFocus()
    await userEvent.keyboard("{Escape}")
    await waitFor(() => expect(trigger).toHaveFocus())
  },
}

export const CssCheck: Story = {
  play: async ({ canvas }) => {
    const button = canvas.getByRole("button", { name: "Button" })
    const style = getComputedStyle(button)

    await expect(style.display).toBe("inline-flex")
    await expect(style.height).toBe("36px")
  },
}
