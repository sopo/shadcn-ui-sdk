import type { Meta, StoryObj } from "@storybook/nextjs-vite"
import { expect, waitFor, within } from "storybook/test"

import { Sheet } from "@/components/generated/sheet"
import { SheetDemo } from "@/components/generated/sheet-demo"
import { SheetNoCloseButton } from "@/components/generated/sheet-no-close-button"
import { SheetRtlExample } from "@/components/generated/sheet-rtl-example"
import { SheetSide } from "@/components/generated/sheet-side"

const meta = {
  title: "Components/Sheet",
  component: Sheet,
  parameters: { layout: "centered" },
} satisfies Meta<typeof Sheet>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  render: () => <SheetDemo />,
  play: async ({ canvas, canvasElement, userEvent }) => {
    const trigger = canvas.getByRole("button", { name: "Open" })
    await userEvent.tab()
    await expect(trigger).toHaveFocus()
    await userEvent.keyboard("{Enter}")

    const body = within(canvasElement.ownerDocument.body)
    const sheet = await body.findByRole("dialog", { name: "Edit profile" })
    const name = within(sheet).getByRole("textbox", { name: /^Name$/ })
    await waitFor(() => expect(name).toHaveFocus())
    await userEvent.tab({ shift: true })
    await expect(within(sheet).getAllByRole("button", { name: "Close" })[1]).toHaveFocus()
    await userEvent.keyboard("{Escape}")
    await waitFor(() => expect(trigger).toHaveFocus())
  },
}

export const Side: Story = {
  render: () => <SheetSide />,
  play: async ({ canvas, canvasElement, userEvent }) => {
    const trigger = canvas.getByRole("button", { name: "top" })
    await userEvent.click(trigger)
    const body = within(canvasElement.ownerDocument.body)
    const sheet = await body.findByRole("dialog", { name: "Edit profile" })
    await userEvent.click(within(sheet).getByRole("button", { name: "Cancel" }))
    await waitFor(() => expect(trigger).toHaveFocus())
  },
}

export const NoCloseButton: Story = {
  render: () => <SheetNoCloseButton />,
  play: async ({ canvas, canvasElement, userEvent }) => {
    const trigger = canvas.getByRole("button", { name: "Open Sheet" })
    await userEvent.click(trigger)
    const body = within(canvasElement.ownerDocument.body)
    const sheet = await body.findByRole("dialog", { name: "No Close Button" })
    await expect(within(sheet).queryByRole("button")).not.toBeInTheDocument()
    await userEvent.keyboard("{Escape}")
    await waitFor(() => expect(trigger).toHaveFocus())
  },
}

export const RightToLeft: Story = {
  render: () => <SheetRtlExample />,
  play: async ({ canvas, canvasElement, userEvent }) => {
    const trigger = canvas.getByRole("button", { name: "فتح" })
    await userEvent.click(trigger)
    const body = within(canvasElement.ownerDocument.body)
    const sheet = await body.findByRole("dialog", { name: "تعديل الملف الشخصي" })
    await expect(sheet).toHaveAttribute("dir", "rtl")
    await userEvent.click(within(sheet).getByRole("button", { name: "إغلاق" }))
    await waitFor(() => expect(trigger).toHaveFocus())
  },
}
