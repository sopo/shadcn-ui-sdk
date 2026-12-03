import type { Meta, StoryObj } from "@storybook/nextjs-vite"
import { expect, waitFor, within } from "storybook/test"

import {
  Command,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandShortcut,
} from "@/components/generated/command"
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
    const first = list.getByRole("option", { name: "Calendar" })
    const last = list.getByRole("option", { name: "Settings" })
    await waitFor(() => expect(first).toHaveAttribute("aria-selected", "true"))
    await userEvent.click(input)
    await userEvent.keyboard("{ArrowUp}")
    await expect(first).toHaveAttribute("aria-selected", "true")
    await userEvent.keyboard("{ArrowDown}{ArrowDown}{ArrowDown}{ArrowDown}")
    await expect(last).toHaveAttribute("aria-selected", "true")
    await userEvent.keyboard("{ArrowDown}")
    await expect(last).toHaveAttribute("aria-selected", "true")
    await userEvent.type(input, "bill")
    await expect(await list.findByRole("option", { name: /Billing/ })).toHaveTextContent("Billing⌘B")
    await expect(list.queryByRole("group", { name: "Suggestions" })).toBeNull()
    await userEvent.clear(input)
    await userEvent.type(input, "no-match")
    await expect(await canvas.findByText("No results found.")).toBeVisible()
    await expect(list.queryByRole("option")).toBeNull()
  },
}
export const KeyboardLoop: Story = {
  render: () => (
    <Command loop>
      <CommandInput aria-label="Search commands" />
      <CommandList>
        <CommandGroup>
          <CommandItem>Calendar</CommandItem>
          <CommandItem>Settings</CommandItem>
        </CommandGroup>
      </CommandList>
    </Command>
  ),
  play: async ({ canvas, userEvent }) => {
    const input = canvas.getByRole("combobox")
    const first = canvas.getByRole("option", { name: "Calendar" })
    const last = canvas.getByRole("option", { name: "Settings" })
    await waitFor(() => expect(first).toHaveAttribute("aria-selected", "true"))
    await userEvent.click(input)
    await userEvent.keyboard("{ArrowUp}")
    await expect(last).toHaveAttribute("aria-selected", "true")
    await userEvent.keyboard("{ArrowDown}")
    await expect(first).toHaveAttribute("aria-selected", "true")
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
export const CheckedItems: Story = {
  render: () => (
    <Command>
      <CommandInput aria-label="Search commands" />
      <CommandList>
        <CommandGroup>
          <CommandItem data-checked="true">Calendar</CommandItem>
          <CommandItem>Search Emoji</CommandItem>
          <CommandItem data-checked="true">
            Settings
            <CommandShortcut>⌘S</CommandShortcut>
          </CommandItem>
        </CommandGroup>
      </CommandList>
    </Command>
  ),
  play: async ({ canvas }) => {
    const checked = canvas.getByRole("option", { name: "Calendar" }).querySelector("svg")
    const unchecked = canvas.getByRole("option", { name: "Search Emoji" }).querySelector("svg")
    const withShortcut = canvas.getByRole("option", { name: "Settings" }).querySelector("svg")
    await expect(checked).toHaveStyle({ opacity: "1" })
    await expect(unchecked).toHaveStyle({ opacity: "0" })
    await expect(withShortcut).toHaveStyle({ display: "none" })
  },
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
