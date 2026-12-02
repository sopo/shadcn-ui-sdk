import type { Meta, StoryObj } from "@storybook/nextjs-vite"
import { createAgent } from "@ui-sdk/react/agent"
import { expect, waitFor } from "storybook/test"

import { Accordion } from "@/components/generated/accordion"
import { AccordionBorders } from "@/components/generated/accordion-borders"
import { AccordionCard } from "@/components/generated/accordion-card"
import { AccordionControlled } from "@/components/generated/accordion-controlled"
import { AccordionDemo } from "@/components/generated/accordion-demo"
import { AccordionDisabled } from "@/components/generated/accordion-disabled"
import { AccordionMultiple } from "@/components/generated/accordion-multiple"
import { AccordionRtlExample } from "@/components/generated/accordion-rtl-example"

const meta = {
  tags: ["ai-generated"],
  component: Accordion,
  parameters: { layout: "padded" },
  decorators: [
    (Story) => (
      <div className="mx-auto w-full max-w-lg">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof Accordion>

export default meta
type Story = StoryObj<typeof meta>

const agent = createAgent()

export const Single: Story = {
  render: () => <AccordionDemo />,
  play: async ({ canvas, userEvent }) => {
    const shipping = canvas.getByRole("button", { name: "What are your shipping options?" })
    const returns = canvas.getByRole("button", { name: "What is your return policy?" })
    const panel = canvas.getByRole("region", { name: "What are your shipping options?" })

    await expect(panel).toBeVisible()
    await expect(shipping).toHaveAttribute("aria-controls", panel.id)
    await expect(panel).toHaveAttribute("aria-labelledby", shipping.id)
    shipping.focus()
    await userEvent.tab()
    await expect(returns).toHaveFocus()
    await userEvent.keyboard("{Enter}")
    await expect(shipping).toHaveAttribute("aria-expanded", "false")
    await expect(returns).toHaveAttribute("aria-expanded", "true")
    await userEvent.keyboard(" ")
    await expect(returns).toHaveAttribute("aria-expanded", "false")
  },
}

export const ControlledState: Story = {
  render: () => <AccordionControlled />,
  play: async ({ canvas, userEvent }) => {
    const state = canvas.getByRole("status")
    await expect(state).toHaveTextContent("Open section: billing")
    await userEvent.click(canvas.getByRole("button", { name: "Delivery address" }))
    await expect(state).toHaveTextContent("Open section: delivery")

    const checkout = agent.snapshot().find(({ label }) => label === "Checkout addresses")
    const billing = checkout?.items?.find(({ label }) => label === "Billing address")
    if (!checkout || !billing) {
      throw new Error("The agent could not find the checkout accordion and its billing section")
    }
    const result = await agent.act({ steps: [{ ref: checkout.ref, action: "open", args: [billing.value] }] })
    await expect(result.ok).toBe(true)
    await expect(state).toHaveTextContent("Open section: billing")
  },
}

export const Multiple: Story = {
  render: () => <AccordionMultiple />,
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Privacy & Security" }))
    await expect(canvas.getByRole("region", { name: "Notification Settings" })).toBeVisible()
    await expect(canvas.getByRole("region", { name: "Privacy & Security" })).toBeVisible()
  },
}

export const Disabled: Story = {
  render: () => <AccordionDisabled />,
  play: async ({ canvas, userEvent }) => {
    canvas.getByRole("button", { name: "Can I access my account history?" }).focus()
    await userEvent.tab()
    const disabled = canvas.getByRole("button", { name: "Premium feature information" })
    await expect(disabled).toHaveAttribute("aria-disabled", "true")
    await expect(disabled).toHaveFocus()
    await userEvent.keyboard("{Enter}")
    await expect(disabled).toHaveAttribute("aria-expanded", "false")
  },
}

export const Borders: Story = {
  render: () => <AccordionBorders />,
}

export const Card: Story = {
  render: () => <AccordionCard />,
}

export const RightToLeft: Story = {
  render: () => <AccordionRtlExample />,
  play: async ({ canvas, userEvent }) => {
    const trigger = canvas.getByRole("button", { name: "كيف يمكنني إعادة تعيين كلمة المرور؟" })
    const panel = canvas.getByRole("region", { name: "كيف يمكنني إعادة تعيين كلمة المرور؟" })
    await expect(getComputedStyle(trigger).direction).toBe("rtl")
    await expect(trigger).toHaveAttribute("aria-controls", panel.id)
    await expect(panel).toHaveAttribute("aria-labelledby", trigger.id)
    await userEvent.selectOptions(canvas.getByRole("combobox", { name: "Language" }), "en")
    const translated = canvas.getByRole("button", { name: "How do I reset my password?" })
    await expect(getComputedStyle(translated).direction).toBe("ltr")
    await userEvent.click(translated)
    await waitFor(() => expect(canvas.queryByRole("region", { name: "How do I reset my password?" })).toBeNull())
  },
}
