import type { Meta, StoryObj } from "@storybook/nextjs-vite"
import { expect, waitFor, within } from "storybook/test"

import { Toaster, toast } from "@/components/generated/toast"
import { ToastDemo } from "@/components/generated/toast-demo"
import { ToastPromise } from "@/components/generated/toast-promise"
import { ToastTypes } from "@/components/generated/toast-types"

const meta = {
  tags: ["ai-generated"],
  component: Toaster,
  parameters: { layout: "centered" },
  decorators: [(Story) => (
    <Toaster>
      <Story />
    </Toaster>
  )],
  beforeEach: () => () => toast.close(),
} satisfies Meta<typeof Toaster>

export default meta
type Story = StoryObj<typeof meta>

export const Action: Story = {
  render: () => <ToastDemo />,
  play: async ({ canvas, canvasElement, userEvent }) => {
    const notifications = within(canvasElement.ownerDocument.body)
    await userEvent.click(canvas.getByRole("button", { name: "Show Toast" }))
    const viewport = await notifications.findByRole("region", { name: "Notifications" })
    const action = await within(viewport).findByRole("button", { name: "Undo" })
    const title = within(viewport).getByText("Event created", { exact: true })
    await waitFor(() => expect(title).toBeVisible())
    await userEvent.click(action)
    await waitFor(() => expect(notifications.queryByRole("region", { name: "Notifications" })).toBeNull())
  },
}

export const Types: Story = {
  render: () => <ToastTypes />,
  play: async ({ canvas, canvasElement, userEvent }) => {
    const notifications = within(canvasElement.ownerDocument.body)
    await userEvent.click(canvas.getByRole("button", { name: "Error" }))
    const viewport = await notifications.findByRole("region", { name: "Notifications" })
    const description = within(viewport).getByText("The event could not be created.")
    await waitFor(() => expect(description).toBeVisible())
    const announcement = canvasElement.ownerDocument.querySelector('[aria-live="assertive"]')
    await waitFor(() => expect(announcement).toHaveTextContent("The event could not be created."))
  },
}

export const Promise: Story = {
  render: () => <ToastPromise />,
  play: async ({ canvas, canvasElement, userEvent }) => {
    const notifications = within(canvasElement.ownerDocument.body)
    await userEvent.click(canvas.getByRole("button", { name: "Create Event" }))
    const viewport = await notifications.findByRole("region", { name: "Notifications" })
    const content = within(viewport)
    const pending = content.getByText("Creating event…")
    await waitFor(() => expect(pending).toBeVisible())
    await content.findByText("Event created.", {}, { timeout: 5000 })
    await expect(content.queryByText("Creating event…")).not.toBeInTheDocument()
  },
}
