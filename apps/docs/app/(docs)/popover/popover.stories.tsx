import type { Meta, StoryObj } from "@storybook/nextjs-vite"
import { expect, waitFor, within } from "storybook/test"

import { Popover } from "@/components/generated/popover"
import { PopoverAlignments } from "@/components/generated/popover-alignments"
import { PopoverBasic } from "@/components/generated/popover-basic"
import { PopoverForm } from "@/components/generated/popover-form"
import { PopoverRtlExample } from "@/components/generated/popover-rtl-example"

const meta = {
  title: "Components/Popover",
  component: Popover,
  parameters: { layout: "centered" },
} satisfies Meta<typeof Popover>

export default meta
type Story = StoryObj<typeof meta>

export const Basic: Story = {
  render: () => <PopoverBasic />,
  play: async ({ canvas, userEvent }) => {
    const trigger = canvas.getByRole("button", { name: "Open Popover" })
    await userEvent.tab()
    await expect(trigger).toHaveFocus()
    await userEvent.keyboard("{Enter}")
    const popover = await canvas.findByRole("dialog", { name: "Dimensions" })
    await waitFor(() => expect(popover).toHaveFocus())
    await userEvent.keyboard("{Escape}")
    await waitFor(() => expect(popover).not.toBeVisible())
    await expect(trigger).toHaveFocus()
  },
}

export const Align: Story = {
  render: () => <PopoverAlignments />,
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: "End" }))
    await expect(await canvas.findByRole("dialog")).toHaveTextContent("Aligned to end")
  },
}

export const WithForm: Story = {
  render: () => <PopoverForm />,
  play: async ({ canvas, userEvent }) => {
    const trigger = canvas.getByRole("button", { name: "Open Popover" })
    await userEvent.click(trigger)
    const popover = await canvas.findByRole("dialog", { name: "Dimensions" })
    const width = within(popover).getByRole("textbox", { name: "Width" })
    const height = within(popover).getByRole("textbox", { name: "Height" })
    await waitFor(() => expect(width).toHaveFocus())
    await userEvent.clear(width)
    await userEvent.type(width, "80%")
    await userEvent.tab()
    await expect(width).toHaveValue("80%")
    await expect(height).toHaveFocus()
  },
}

export const RightToLeft: Story = {
  render: () => <PopoverRtlExample />,
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: "بداية السطر" }))
    const popover = await canvas.findByRole("dialog", { name: "الأبعاد" })
    await expect(popover).toHaveAttribute("dir", "rtl")
    await waitFor(() => expect(popover).toHaveAttribute("data-side", "right"))
  },
}
