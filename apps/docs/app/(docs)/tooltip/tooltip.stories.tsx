import type { Meta, StoryObj } from "@storybook/nextjs-vite"
import { expect, waitFor, within } from "storybook/test"

import { Tooltip, TooltipProvider } from "@/components/generated/tooltip"
import { TooltipDemo } from "@/components/generated/tooltip-demo"
import { TooltipDisabled } from "@/components/generated/tooltip-disabled"
import { TooltipKeyboard } from "@/components/generated/tooltip-keyboard"
import { TooltipLanguageExample } from "@/components/generated/tooltip-rtl"
import { TooltipSides } from "@/components/generated/tooltip-sides"

const meta = {
  tags: ["ai-generated"],
  component: Tooltip,
  parameters: { layout: "centered" },
  decorators: [(Story) => (
    <TooltipProvider>
      <Story />
    </TooltipProvider>
  )],
} satisfies Meta<typeof Tooltip>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  render: () => <TooltipDemo />,
  play: async ({ canvas, userEvent }) => {
    const button = canvas.getByRole("button", { name: "Hover" })
    await expect(button).toHaveAccessibleDescription("Add to library")
    await userEvent.tab()
    await expect(button).toHaveFocus()
    const tooltip = await canvas.findByRole("tooltip")
    await waitFor(() => expect(tooltip).toBeVisible())

    await userEvent.keyboard("{Escape}")
    await waitFor(() => expect(tooltip).not.toBeVisible())
    await expect(button).toHaveFocus()
  },
}

export const Side: Story = {
  render: () => <TooltipSides />,
  play: async ({ canvas, userEvent }) => {
    await userEvent.hover(canvas.getByRole("button", { name: "bottom" }))
    const tooltip = await canvas.findByRole("tooltip")
    await waitFor(() => expect(tooltip).toHaveAttribute("data-side", "bottom"))
  },
}

export const WithKeyboardShortcut: Story = {
  render: () => <TooltipKeyboard />,
  play: async ({ canvas, userEvent }) => {
    await userEvent.hover(canvas.getByRole("button", { name: "Save Changes S" }))
    const tooltip = await canvas.findByRole("tooltip")
    const key = within(tooltip).getByText("S", { exact: true })
    await waitFor(() => expect(key).toBeVisible())
  },
}

export const DisabledButton: Story = {
  render: () => <TooltipDisabled />,
  play: async ({ canvas, userEvent }) => {
    const button = canvas.getByRole("button", { name: "Disabled" })
    await expect(button).toBeDisabled()
    const wrapper = button.parentElement
    if (!wrapper) throw new Error("Expected the disabled Button to have a trigger wrapper")

    await userEvent.hover(wrapper)
    const tooltip = await canvas.findByRole("tooltip")
    await waitFor(() => expect(tooltip).toBeVisible())
    await expect(tooltip).toHaveTextContent("This feature is currently unavailable")
  },
}

export const RightToLeft: Story = {
  render: () => <TooltipLanguageExample />,
  play: async ({ canvas, userEvent }) => {
    await userEvent.hover(canvas.getByRole("button", { name: "بداية السطر" }))
    const tooltip = await canvas.findByRole("tooltip")
    await waitFor(() => expect(tooltip).toHaveAttribute("data-side", "right"))
  },
}
