import type { Meta, StoryObj } from "@storybook/nextjs-vite"
import { expect, waitFor } from "storybook/test"

import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/generated/accordion"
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
    await userEvent.click(canvas.getByRole("button", { name: "Billing address" }))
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
    const history = canvas.getByRole("button", { name: "Can I access my account history?" })
    const disabled = canvas.getByRole("button", { name: "Premium feature information" })
    const email = canvas.getByRole("button", { name: "How do I update my email address?" })

    history.focus()
    await userEvent.tab()
    await expect(email).toHaveFocus()
    await userEvent.tab({ shift: true })
    await expect(history).toHaveFocus()
    await expect(disabled).toBeDisabled()
    disabled.click()
    await expect(disabled).toHaveAttribute("aria-expanded", "false")
  },
}

export const LockedOpen: Story = {
  render: () => (
    <Accordion defaultValue={["history"]} collapsible={false}>
      <AccordionItem value="history">
        <AccordionTrigger render={<button id="history-trigger" />}>Account history</AccordionTrigger>
        <AccordionContent render={<section id="history-panel" />}>Review your past activity.</AccordionContent>
      </AccordionItem>
      <AccordionItem value="premium" disabled>
        <AccordionTrigger render={(props) => <button {...props} />}>Premium features</AccordionTrigger>
        <AccordionContent>Review your premium features.</AccordionContent>
      </AccordionItem>
    </Accordion>
  ),
  play: async ({ canvas, userEvent }) => {
    const history = canvas.getByRole("button", { name: "Account history" })
    const premium = canvas.getByRole("button", { name: "Premium features" })
    const panel = canvas.getByRole("region", { name: "Account history" })
    await expect(history).toHaveAttribute("id", "history-trigger")
    await expect(history).toHaveAttribute("aria-controls", "history-panel")
    await expect(panel).toHaveAttribute("id", "history-panel")
    await expect(panel).toHaveAttribute("aria-labelledby", "history-trigger")
    await expect(history).toHaveAttribute("aria-disabled", "true")
    await expect(history).not.toHaveAttribute("disabled")
    history.focus()
    await expect(history).toHaveFocus()
    await userEvent.keyboard("{Enter}")
    await expect(panel).toBeVisible()
    await expect(premium).toBeDisabled()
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
