import type { Meta, StoryObj } from "@storybook/nextjs-vite"
import { expect } from "storybook/test"

import { Field } from "@/components/generated/field"
import { FieldChoiceCard } from "@/components/generated/field-choice-card"
import { FieldDemo } from "@/components/generated/field-demo"
import { FieldGroupExample } from "@/components/generated/field-group"
import { FieldSelect } from "@/components/generated/field-select"
import { FieldValidation } from "@/components/generated/field-validation"

const meta = {
  tags: ["ai-generated"],
  component: Field,
  parameters: { layout: "padded" },
} satisfies Meta<typeof Field>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  render: () => <FieldDemo />,
  play: async ({ canvas, userEvent }) => {
    const payment = canvas.getByRole("group", { name: "Payment Method" })
    const number = canvas.getByRole("textbox", { name: "Card Number" })
    await expect(payment).toHaveAccessibleDescription("All transactions are secure and encrypted")
    await expect(number).toBeRequired()
    await expect(number).toHaveAccessibleDescription("Enter your 16-digit card number")
    await userEvent.click(canvas.getByText("Card Number", { exact: true }))
    await expect(number).toHaveFocus()
  },
}

export const Validation: Story = {
  render: () => <FieldValidation />,
  play: async ({ canvas, userEvent }) => {
    const email = canvas.getByRole("textbox", { name: "Email" })
    await expect(email).toHaveAccessibleDescription("Use your work email address. Enter a valid email address.")
    await expect(email).toHaveAttribute("aria-invalid", "true")

    const checkbox = canvas.getByRole("checkbox", { name: "Accept the terms" })
    await userEvent.click(canvas.getByText("Accept the terms", { exact: true }))
    await expect(checkbox).toBeChecked()
    await expect(checkbox).toHaveAccessibleDescription(
      "Review the terms before continuing. Acceptance is required. Use your organization’s agreement.",
    )
  },
}

export const ChoiceCard: Story = {
  render: () => <FieldChoiceCard />,
  play: async ({ canvas, userEvent }) => {
    const vm = canvas.getByRole("radio", { name: /Virtual Machine/ })
    await userEvent.click(canvas.getByText("Virtual Machine", { exact: true }))
    await expect(vm).toBeChecked()
  },
}

export const Disabled: Story = {
  render: () => <FieldGroupExample />,
  play: async ({ canvas, userEvent }) => {
    const [disabled, enabled] = canvas.getAllByRole("checkbox", { name: "Push notifications" })
    await expect(disabled).toHaveAttribute("aria-disabled", "true")
    await userEvent.click(canvas.getAllByText("Push notifications", { exact: true })[0])
    await expect(disabled).toBeChecked()
    await expect(enabled).not.toHaveAttribute("aria-disabled", "true")
  },
}

export const Select: Story = {
  render: () => <FieldSelect />,
  play: async ({ canvas, userEvent }) => {
    const trigger = canvas.getByRole("combobox", { name: "Department" })
    await expect(trigger).toHaveAccessibleDescription("Select your department or area of work.")
    await userEvent.click(canvas.getByText("Department", { exact: true }))
    await expect(trigger).toHaveAttribute("aria-expanded", "true")
  },
}
