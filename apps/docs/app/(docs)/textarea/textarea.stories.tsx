import type { Meta, StoryObj } from "@storybook/nextjs-vite"
import { expect } from "storybook/test"

import { Textarea } from "@/components/generated/textarea"
import { TextareaDisabled } from "@/components/generated/textarea-disabled"
import { TextareaField } from "@/components/generated/textarea-field"
import { TextareaForm } from "@/components/generated/textarea-form"
import { TextareaInvalid } from "@/components/generated/textarea-invalid"
import { TextareaRtlExample } from "@/components/generated/textarea-rtl-example"

const meta = {
  tags: ["ai-generated"],
  component: Textarea,
  args: { "aria-label": "Message", placeholder: "Type your message here." },
  parameters: { layout: "padded" },
} satisfies Meta<typeof Textarea>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  play: async ({ canvas, userEvent }) => {
    const textarea = canvas.getByRole("textbox", { name: "Message" })
    await userEvent.tab()
    await expect(textarea).toHaveFocus()
    await userEvent.keyboard("First line{Enter}Second line")
    await expect(textarea).toHaveValue("First line\nSecond line")
  },
}

export const Field: Story = {
  render: () => <TextareaField />,
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByText("Message", { exact: true }))
    await expect(canvas.getByRole("textbox", { name: "Message" })).toHaveFocus()
  },
}

export const Disabled: Story = {
  render: () => <TextareaDisabled />,
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("textbox", { name: "Message" })).toBeDisabled()
  },
}

export const Invalid: Story = {
  render: () => <TextareaInvalid />,
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("textbox", { name: "Message" })).toHaveAttribute("aria-invalid", "true")
  },
}

export const RightToLeft: Story = {
  render: () => <TextareaRtlExample />,
  play: async ({ canvas, userEvent }) => {
    const textarea = canvas.getByRole("textbox", { name: "التعليقات" })
    await expect(textarea).toHaveStyle({ direction: "rtl" })
    await userEvent.type(textarea, "ملاحظات")
    await expect(textarea).toHaveValue("ملاحظات")
  },
}

export const ControlledForm: Story = {
  render: () => <TextareaForm />,
  play: async ({ canvas, userEvent }) => {
    const textarea = canvas.getByRole("textbox", { name: "Feedback" })
    await expect(textarea).toHaveAccessibleDescription("Share your feedback in as many lines as you need.")
    await userEvent.click(canvas.getByRole("button", { name: "Focus feedback" }))
    await expect(textarea).toHaveFocus()
    await userEvent.clear(textarea)
    await userEvent.type(textarea, "Edited feedback")
    await userEvent.click(canvas.getByRole("button", { name: "Send feedback" }))
    await expect(canvas.getByRole("status")).toHaveTextContent("Edited feedback")
  },
}
