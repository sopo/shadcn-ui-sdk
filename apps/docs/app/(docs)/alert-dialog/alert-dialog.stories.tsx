import type { Meta, StoryObj } from "@storybook/nextjs-vite"
import { expect, waitFor, within } from "storybook/test"

import { AlertDialog } from "@/components/generated/alert-dialog"
import { AlertDialogConfirmation } from "@/components/generated/alert-dialog-confirmation"
import { AlertDialogDemo } from "@/components/generated/alert-dialog-demo"
import { AlertDialogDestructive } from "@/components/generated/alert-dialog-destructive"
import { AlertDialogPortalExample } from "@/components/generated/alert-dialog-portal"
import { AlertDialogRtlExample } from "@/components/generated/alert-dialog-rtl-example"
import { AlertDialogSmallWithMedia } from "@/components/generated/alert-dialog-small-media"

const meta = {
  title: "Components/Alert Dialog",
  component: AlertDialog,
  parameters: { layout: "centered" },
} satisfies Meta<typeof AlertDialog>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  render: () => <AlertDialogDemo />,
  play: async ({ canvas, canvasElement, userEvent }) => {
    const trigger = canvas.getByRole("button", { name: "Show Dialog" })
    const portal = within(canvasElement.ownerDocument.body)
    await userEvent.tab()
    await expect(trigger).toHaveFocus()
    await userEvent.keyboard("{Enter}")

    const dialog = await portal.findByRole("alertdialog", { name: "Are you absolutely sure?" })
    const cancel = within(dialog).getByRole("button", { name: "Cancel" })
    await waitFor(() => expect(cancel).toHaveFocus())
    await userEvent.tab({ shift: true })
    await expect(within(dialog).getByRole("button", { name: "Continue" })).toHaveFocus()
    await userEvent.keyboard("{Escape}")
    await waitFor(() => expect(trigger).toHaveFocus())
  },
}

export const SmallWithMedia: Story = {
  render: () => <AlertDialogSmallWithMedia />,
  play: async ({ canvas, canvasElement, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Show Dialog" }))
    const portal = within(canvasElement.ownerDocument.body)
    const dialog = await portal.findByRole("alertdialog", { name: "Allow accessory to connect?" })
    await expect(dialog).toHaveAttribute("data-size", "sm")
    await waitFor(() => expect(within(dialog).getByRole("button", { name: "Don't allow" })).toHaveFocus())
  },
}

export const Destructive: Story = {
  render: () => <AlertDialogDestructive />,
  play: async ({ canvas, canvasElement, userEvent }) => {
    const trigger = canvas.getByRole("button", { name: "Delete Chat" })
    await userEvent.click(trigger)
    const portal = within(canvasElement.ownerDocument.body)
    const dialog = await portal.findByRole("alertdialog", { name: "Delete chat?" })
    const cancel = within(dialog).getByRole("button", { name: "Cancel" })
    await waitFor(() => expect(cancel).toHaveFocus())
    await userEvent.click(cancel)
    await waitFor(() => expect(dialog).not.toBeVisible())
    await expect(trigger).toHaveFocus()
  },
}

export const ControlledConfirmation: Story = {
  render: () => <AlertDialogConfirmation />,
  play: async ({ canvas, canvasElement, userEvent }) => {
    const trigger = canvas.getByRole("button", { name: "Delete Chat" })
    await userEvent.click(trigger)
    const portal = within(canvasElement.ownerDocument.body)
    const dialog = await portal.findByRole("alertdialog", { name: "Delete this chat?" })
    await userEvent.click(within(dialog).getByRole("button", { name: "Delete" }))
    await expect(canvas.getByRole("status")).toHaveTextContent("Chat deleted")
    await waitFor(() => expect(trigger).toHaveFocus())
  },
}

export const CustomPortal: Story = {
  render: () => <AlertDialogPortalExample />,
}

export const RightToLeft: Story = {
  render: () => <AlertDialogRtlExample />,
}
