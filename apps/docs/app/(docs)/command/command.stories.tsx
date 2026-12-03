import type { Meta, StoryObj } from "@storybook/nextjs-vite"
import { expect, waitFor, within } from "storybook/test"

import { Command } from "@/components/generated/command"
import { CommandActions } from "@/components/generated/command-actions"
import { CommandBasic } from "@/components/generated/command-basic"
import { CommandDemo } from "@/components/generated/command-demo"
import { CommandWithGroups } from "@/components/generated/command-groups"
import { CommandRtlExample } from "@/components/generated/command-rtl-example"
import { CommandManyItems } from "@/components/generated/command-scrollable"
import { CommandWithShortcuts } from "@/components/generated/command-shortcuts"

const meta = {
  tags: ["ai-generated"],
  component: Command,
  parameters: { layout: "padded" },
  decorators: [(Story) => <div className="mx-auto w-full max-w-sm"><Story /></div>],
} satisfies Meta<typeof Command>

export default meta
type Story = StoryObj<typeof meta>

export const Inline: Story = {
  render: () => <CommandDemo />,
  play: async ({ canvas, userEvent }) => {
    const input = canvas.getByRole("combobox")
    const list = within(canvas.getByRole("listbox"))
    await expect(list.getByRole("option", { name: "Calculator" })).toHaveAttribute("aria-disabled", "true")
    await userEvent.type(input, "bill")
    await expect(await list.findByRole("option", { name: /Billing/ })).toHaveTextContent("Billing⌘B")
    await expect(list.queryByRole("group", { name: "Suggestions" })).toBeNull()
    await userEvent.clear(input)
    await userEvent.type(input, "no-match")
    await expect(await canvas.findByText("No results found.")).toBeVisible()
    await expect(list.queryByRole("option")).toBeNull()
  },
}
export const InDialog: Story = {
  render: () => <CommandBasic />,
  play: async ({ canvas, canvasElement, userEvent }) => {
    const trigger = canvas.getByRole("button", { name: "Open Menu" })
    await userEvent.click(trigger)
    const screen = within(canvasElement.ownerDocument.body)
    const dialog = await screen.findByRole("dialog", { name: "Command Palette" })
    const input = within(dialog).getByRole("combobox")
    await waitFor(() => expect(input).toHaveFocus())
    await userEvent.keyboard("{Escape}")
    await waitFor(() => expect(dialog).not.toBeVisible())
    await expect(trigger).toHaveFocus()
  },
}
export const Shortcuts: Story = {
  render: () => <CommandWithShortcuts />,
}
export const Groups: Story = {
  render: () => <CommandWithGroups />,
}
export const Scrollable: Story = {
  render: () => <CommandManyItems />,
}
export const RunAnAction: Story = {
  render: () => <CommandActions />,
  play: async ({ canvas, canvasElement, userEvent }) => {
    const trigger = canvas.getByRole("button", { name: "Choose an action" })
    await userEvent.click(trigger)
    const screen = within(canvasElement.ownerDocument.body)
    const dialog = await screen.findByRole("dialog", { name: "File actions" })
    const input = within(dialog).getByRole("combobox", { name: "Search file actions" })
    await waitFor(() => expect(input).toHaveFocus())
    await userEvent.keyboard("{ArrowDown}{Enter}")
    await waitFor(() => expect(dialog).not.toBeVisible())
    await expect(canvas.getByRole("status")).toHaveTextContent("Last action: rename")
    await expect(trigger).toHaveFocus()
  },
}
export const RightToLeft: Story = {
  render: () => <CommandRtlExample />,
  play: async ({ canvas, userEvent }) => {
    const input = canvas.getByRole("combobox", { name: "اكتب أمرًا أو ابحث..." })
    await expect(input).toHaveAttribute("dir", "rtl")
    await userEvent.type(input, "الفوترة")
    const list = within(canvas.getByRole("listbox"))
    await expect(await list.findByRole("option", { name: /الفوترة/ })).toBeVisible()
    await expect(list.getAllByRole("option")).toHaveLength(1)
  },
}
