import type { Meta, StoryObj } from "@storybook/nextjs-vite"
import { createAgent } from "@ui-sdk/react/agent"
import { expect, waitFor, within } from "storybook/test"

import { Combobox } from "@/components/generated/combobox"
import { ComboboxAutoHighlight } from "@/components/generated/combobox-auto-highlight"
import { ComboboxBasic } from "@/components/generated/combobox-basic"
import { ComboboxWithClear } from "@/components/generated/combobox-clear"
import { ComboboxWithCustomItems } from "@/components/generated/combobox-custom-items"
import { ComboboxDisabled } from "@/components/generated/combobox-disabled"
import { ComboboxWithGroupsAndSeparator } from "@/components/generated/combobox-groups"
import { ComboboxInvalid } from "@/components/generated/combobox-invalid"
import { ComboboxMultiple } from "@/components/generated/combobox-multiple"
import { ComboboxPopup } from "@/components/generated/combobox-popup"

const meta = {
  tags: ["ai-generated"],
  component: Combobox,
  parameters: { layout: "padded" },
  decorators: [(Story) => <div className="mx-auto w-full max-w-xs"><Story /></div>],
} satisfies Meta<typeof Combobox>

export default meta
type Story = StoryObj<typeof meta>

const agent = createAgent()

export const Single: Story = {
  render: () => <ComboboxBasic />,
  play: async ({ canvas }) => {
    const input = canvas.getByRole("combobox", { name: "Select a framework" })
    const field = agent.snapshot().find(({ component, label, offPage }) =>
      component === "combobox" && label === "Select a framework" && !offPage,
    )
    const item = field?.items?.find(({ label }) => label === "SvelteKit")
    await expect(item).toBeDefined()
    const result = await agent.act({
      steps: [{ ref: field!.ref, action: "setValue", args: [item!.value] }],
    })
    await expect(result.ok, result.error?.message).toBe(true)
    await expect(input).toHaveValue("SvelteKit")
  },
}

export const AutoHighlight: Story = {
  render: () => <ComboboxAutoHighlight />,
  play: async ({ canvas, canvasElement, userEvent }) => {
    const input = canvas.getByRole("combobox")
    const screen = within(canvasElement.ownerDocument.body)
    await userEvent.type(input, "nuxt")
    const option = await screen.findByRole("option", { name: "Nuxt.js" })
    await expect(option).toHaveAttribute("data-highlighted")
    await userEvent.keyboard("{Enter}")
    await expect(input).toHaveValue("Nuxt.js")
  },
}

export const Clear: Story = {
  render: () => <ComboboxWithClear />,
  play: async ({ canvas, userEvent }) => {
    const input = canvas.getByRole("combobox")
    await expect(input).toHaveValue("Next.js")
    await userEvent.click(canvas.getByRole("button", { name: "Clear selection" }))
    await expect(input).toHaveValue("")
    await expect(input).toHaveFocus()
  },
}

export const Multiple: Story = {
  render: () => <ComboboxMultiple />,
  play: async ({ canvas, userEvent }) => {
    const input = canvas.getByRole("combobox")
    await userEvent.type(input, "astro")
    await userEvent.keyboard("{Enter}")
    await expect(canvas.getByRole("button", { name: "Remove Astro" })).toBeVisible()
    await userEvent.click(canvas.getByRole("button", { name: "Remove Next.js" }))
    await expect(canvas.queryByRole("button", { name: "Remove Next.js" })).toBeNull()
    await userEvent.click(input)
    await userEvent.keyboard("{Backspace}")
    await expect(canvas.queryByRole("button", { name: "Remove Astro" })).toBeNull()
  },
}

export const Groups: Story = {
  render: () => <ComboboxWithGroupsAndSeparator />,
  play: async ({ canvas, canvasElement, userEvent }) => {
    const screen = within(canvasElement.ownerDocument.body)
    await userEvent.type(canvas.getByRole("combobox"), "Tokyo")
    const group = await screen.findByRole("group", { name: "Asia/Pacific" })
    await waitFor(() => expect(within(group).getByRole("option", { name: "(GMT+9) Tokyo" })).toBeVisible())
    await expect(screen.queryByRole("group", { name: "Europe" })).toBeNull()
  },
}

export const CustomItems: Story = {
  render: () => <ComboboxWithCustomItems />,
}

export const Disabled: Story = {
  render: () => <ComboboxDisabled />,
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("combobox")).toBeDisabled()
  },
}

export const Invalid: Story = {
  render: () => <ComboboxInvalid />,
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("combobox")).toBeInvalid()
  },
}

export const Popup: Story = {
  render: () => <ComboboxPopup />,
  play: async ({ canvas, canvasElement, userEvent }) => {
    const trigger = canvas.getByRole("button", { name: "Select country" })
    const screen = within(canvasElement.ownerDocument.body)
    await userEvent.click(trigger)
    const search = await screen.findByRole("combobox", { name: "Search" })
    await expect(search).toHaveFocus()
    await userEvent.keyboard("{Escape}")
    await waitFor(() => expect(trigger).toHaveFocus())
  },
}
