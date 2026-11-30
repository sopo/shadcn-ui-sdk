import type { Meta, StoryObj } from "@storybook/nextjs-vite"
import { expect, within } from "storybook/test"

import { Checkbox } from "@/components/generated/checkbox"
import { CheckboxForm } from "@/components/generated/checkbox-form"
import { CheckboxInvalid } from "@/components/generated/checkbox-invalid"
import { CheckboxTable } from "@/components/generated/checkbox-table"

const meta = {
  tags: ["ai-generated"],
  component: Checkbox,
  args: { "aria-label": "Receive notifications" },
  parameters: { layout: "centered" },
} satisfies Meta<typeof Checkbox>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  play: async ({ canvas, userEvent }) => {
    const checkbox = canvas.getByRole("checkbox", { name: "Receive notifications" })
    await userEvent.tab()
    await expect(checkbox).toHaveFocus()
    await userEvent.keyboard(" ")
    await expect(checkbox).toBeChecked()
  },
}

export const Checked: Story = {
  args: { defaultChecked: true },
}

export const Disabled: Story = {
  args: { defaultChecked: true, disabled: true },
}

export const ControlledForm: Story = {
  render: () => <CheckboxForm />,
  play: async ({ canvas, userEvent }) => {
    const checkbox = canvas.getByRole("checkbox", { name: "Receive product updates" })
    await expect(checkbox).toHaveAccessibleDescription("Receive a monthly email about new features.")
    await userEvent.click(canvas.getByText("Receive product updates"))
    await expect(checkbox).toBeChecked()
    await userEvent.click(canvas.getByRole("button", { name: "Save preferences" }))
    await expect(canvas.getByText("updates=monthly")).toBeVisible()
  },
}

export const Invalid: Story = {
  render: () => <CheckboxInvalid />,
}

export const TableSelection: Story = {
  render: () => <CheckboxTable />,
  play: async ({ canvas, userEvent }) => {
    const table = within(canvas.getByRole("table", { name: "Project members" }))
    const selectAll = table.getByRole("checkbox", { name: "Select all members" })
    const disabled = table.getByRole("checkbox", { name: "Select Emma Wilson" })

    await expect(selectAll).toBePartiallyChecked()
    await expect(disabled).toBeDisabled()
    await userEvent.click(selectAll)
    await expect(selectAll).toBeChecked()
    await expect(disabled).not.toBeChecked()
  },
}
