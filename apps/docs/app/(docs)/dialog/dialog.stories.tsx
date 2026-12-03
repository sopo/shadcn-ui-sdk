import type { Meta, StoryObj } from "@storybook/nextjs-vite"
import { expect, waitFor, within } from "storybook/test"

import { Dialog } from "@/components/generated/dialog"
import { DialogCloseButton } from "@/components/generated/dialog-close-button"
import { DialogDemo } from "@/components/generated/dialog-demo"
import { DialogNoCloseButton } from "@/components/generated/dialog-no-close-button"
import { DialogPortalExample } from "@/components/generated/dialog-portal-example"
import { DialogRtlExample } from "@/components/generated/dialog-rtl-example"
import { DialogScrollableContent } from "@/components/generated/dialog-scrollable-content"
import { DialogStickyFooter } from "@/components/generated/dialog-sticky-footer"

const meta = {
  title: "Components/Dialog",
  component: Dialog,
  parameters: { layout: "centered" },
} satisfies Meta<typeof Dialog>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  render: () => <DialogDemo />,
  play: async ({ canvas, canvasElement, userEvent }) => {
    const trigger = canvas.getByRole("button", { name: "Open Dialog" })
    const body = within(canvasElement.ownerDocument.body)
    await userEvent.tab()
    await expect(trigger).toHaveFocus()
    await userEvent.keyboard("{Enter}")

    const dialog = await body.findByRole("dialog", { name: "Edit profile" })
    await waitFor(() => expect(within(dialog).getByRole("textbox", { name: /^Name$/ })).toHaveFocus())
    await userEvent.tab({ shift: true })
    await expect(within(dialog).getByRole("button", { name: "Close" })).toHaveFocus()
    await userEvent.keyboard("{Escape}")
    await waitFor(() => expect(trigger).toHaveFocus())
  },
}

export const CustomCloseButton: Story = {
  render: () => <DialogCloseButton />,
  play: async ({ canvas, canvasElement, userEvent }) => {
    const trigger = canvas.getByRole("button", { name: "Share" })
    await userEvent.click(trigger)
    const body = within(canvasElement.ownerDocument.body)
    const dialog = await body.findByRole("dialog", { name: "Share link" })
    const closeButtons = within(dialog).getAllByRole("button", { name: "Close" })
    await expect(closeButtons).toHaveLength(2)
    await userEvent.click(closeButtons[0])
    await waitFor(() => expect(trigger).toHaveFocus())
  },
}

export const NoCloseButton: Story = {
  render: () => <DialogNoCloseButton />,
  play: async ({ canvas, canvasElement, userEvent }) => {
    const trigger = canvas.getByRole("button", { name: "No Close Button" })
    await userEvent.click(trigger)
    const body = within(canvasElement.ownerDocument.body)
    const dialog = await body.findByRole("dialog", { name: "No Close Button" })
    await expect(within(dialog).queryByRole("button")).not.toBeInTheDocument()
    await userEvent.keyboard("{Escape}")
    await waitFor(() => expect(trigger).toHaveFocus())
  },
}

export const ScrollableContent: Story = { render: () => <DialogScrollableContent /> }

export const StickyFooter: Story = { render: () => <DialogStickyFooter /> }

export const CustomPortal: Story = { render: () => <DialogPortalExample /> }

export const RightToLeft: Story = { render: () => <DialogRtlExample /> }
