import type { Meta, StoryObj } from "@storybook/nextjs-vite"
import { createAgent } from "@ui-sdk/react/agent"
import { expect, waitFor, within } from "storybook/test"

import { RadioGroup } from "@/components/generated/radio-group"
import { RadioGroupChoiceCard } from "@/components/generated/radio-group-choice-card"
import { RadioGroupDemo } from "@/components/generated/radio-group-demo"
import { RadioGroupDescription } from "@/components/generated/radio-group-description"
import { RadioGroupDisabled } from "@/components/generated/radio-group-disabled"
import { RadioGroupFieldset } from "@/components/generated/radio-group-fieldset"
import { RadioGroupForm } from "@/components/generated/radio-group-form"
import { RadioGroupInvalid } from "@/components/generated/radio-group-invalid"
import { RadioGroupRtlExample } from "@/components/generated/radio-group-rtl-example"

const meta = {
  tags: ["ai-generated"],
  component: RadioGroup,
  parameters: { layout: "padded" },
  decorators: [(Story) => <div className="mx-auto w-full max-w-sm"><Story /></div>],
} satisfies Meta<typeof RadioGroup>

export default meta
type Story = StoryObj<typeof meta>

const agent = createAgent()

export const Default: Story = {
  render: () => <RadioGroupDemo />,
  play: async ({ canvas, userEvent }) => {
    const comfortable = canvas.getByRole("radio", { name: "Comfortable" })
    const compact = canvas.getByRole("radio", { name: "Compact" })
    await userEvent.tab()
    await expect(comfortable).toHaveFocus()
    await userEvent.keyboard("{ArrowDown}")
    await expect(compact).toHaveFocus()
    await expect(compact).toBeChecked()
    await expect(comfortable).not.toBeChecked()
    await expect(canvas.getAllByRole("radio", { checked: true })).toHaveLength(1)
  },
}

export const Description: Story = {
  render: () => <RadioGroupDescription />,
}

export const ChoiceCard: Story = {
  render: () => <RadioGroupChoiceCard />,
  play: async ({ canvas, userEvent }) => {
    const pro = canvas.getByRole("radio", { name: "Pro For growing businesses." })
    await userEvent.click(canvas.getByText("For growing businesses."))
    await expect(pro).toBeChecked()
  },
}

export const Fieldset: Story = {
  render: () => <RadioGroupFieldset />,
  play: async ({ canvas }) => {
    const subscriptions = within(canvas.getByRole("group", { name: "Subscription Plan" }))
    await expect(subscriptions.getByRole("radio", { name: "Monthly ($9.99/month)" })).toBeChecked()
  },
}

export const Disabled: Story = {
  render: () => <RadioGroupDisabled />,
  play: async ({ canvas, userEvent }) => {
    await expect(canvas.getByRole("radio", { name: "Disabled" })).toBeDisabled()
    await userEvent.click(canvas.getByRole("radio", { name: "Option 2" }))
    await userEvent.keyboard("{ArrowUp}")
    await expect(canvas.getByRole("radio", { name: "Option 3" })).toHaveFocus()
    await expect(canvas.getByRole("radio", { name: "Option 3" })).toBeChecked()
  },
}

export const Invalid: Story = {
  render: () => <RadioGroupInvalid />,
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("radio", { name: "SMS only" })).toBeInvalid()
  },
}

export const RightToLeft: Story = {
  render: () => <RadioGroupRtlExample />,
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("radio", { name: "مريح" }))
    await userEvent.keyboard("{ArrowLeft}")
    await expect(canvas.getByRole("radio", { name: "مضغوط" })).toBeChecked()
  },
}

export const ControlledForm: Story = {
  render: () => <RadioGroupForm />,
  play: async ({ canvas, userEvent }) => {
    const form = within(canvas.getByRole("form", { name: "Delivery preferences" }))
    const fieldset = form.getByRole("group", { name: "Delivery speed" })
    const group = within(fieldset).getByRole("radiogroup", { name: "Delivery speed" })
    const choices = within(group)
    const standard = choices.getByRole("radio", { name: "Standard" })
    const express = choices.getByRole("radio", { name: "Express" })
    const save = form.getByRole("button", { name: "Save" })

    await expect(fieldset).toHaveAccessibleDescription("Choose how quickly your order arrives.")
    await expect(express).toHaveAccessibleDescription("Arrives in 2 business days.")
    await expect(standard).toBeChecked()
    await userEvent.click(choices.getByText("Arrives in 2 business days.", { exact: true }))
    await expect(express).toBeChecked()
    await userEvent.click(save)
    await expect(form.getByRole("status")).toHaveTextContent("express")

    const field = await waitFor(() => {
      const field = agent.snapshot().find(({ label, offPage }) => label === "Delivery speed" && !offPage)
      if (!field) throw new Error("Delivery speed should be discoverable")
      return field
    })
    const standardChoice = field.items?.find(({ label }) => label === "Standard")
    if (!standardChoice) throw new Error("Standard should be available as a choice")
    const result = await agent.act({
      steps: [{ ref: field.ref, action: "setValue", args: [standardChoice.value] }],
    })
    await expect(result.ok, result.error?.message).toBe(true)
    await expect(standard).toBeChecked()
    await userEvent.click(save)
    await expect(form.getByRole("status")).toHaveTextContent("standard")
  },
}
