import type { Meta, StoryObj } from "@storybook/nextjs-vite"
import { expect } from "storybook/test"

import { Input } from "@/components/generated/input"
import { InputDisabled } from "@/components/generated/input-disabled"
import { InputFile } from "@/components/generated/input-file"
import { InputForm } from "@/components/generated/input-form"
import { InputInvalid } from "@/components/generated/input-invalid"
import { InputRequired } from "@/components/generated/input-required"

const meta = {
  tags: ["ai-generated"],
  component: Input,
  args: { "aria-label": "Username", defaultValue: "jordan" },
  parameters: { layout: "padded" },
  decorators: [(Story) => <div className="w-full max-w-sm"><Story /></div>],
} satisfies Meta<typeof Input>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  play: async ({ canvas, userEvent }) => {
    const input = canvas.getByRole("textbox", { name: "Username" })
    await expect(input).toHaveValue("jordan")
    await userEvent.tab()
    await expect(input).toHaveFocus()
    await userEvent.keyboard("{End}lee")
    await expect(input).toHaveValue("jordanlee")
  },
}

export const Disabled: Story = {
  render: () => <InputDisabled />,
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("textbox", { name: "Email" })).toBeDisabled()
  },
}

export const Invalid: Story = {
  render: () => <InputInvalid />,
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("textbox", { name: "Invalid Input" })).toHaveAttribute("aria-invalid", "true")
  },
}

export const Required: Story = {
  render: () => <InputRequired />,
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("textbox", { name: /Required Field/ })).toBeRequired()
  },
}

export const File: Story = {
  render: () => <InputFile />,
  play: async ({ canvas, userEvent }) => {
    const input = canvas.getByLabelText("Picture")
    await userEvent.upload(input, new globalThis.File(["example"], "portrait.png", { type: "image/png" }))
    await expect(input).toHaveValue("C:\\fakepath\\portrait.png")
  },
}

export const ControlledForm: Story = {
  render: () => <InputForm />,
  play: async ({ canvas, userEvent }) => {
    const email = canvas.getByRole("textbox", { name: "Email" })
    await userEvent.click(canvas.getByText("Email", { exact: true }))
    await expect(email).toHaveFocus()
    await userEvent.clear(email)
    await userEvent.type(email, "jordan@example.com{Enter}")
    await expect(canvas.getByRole("status")).toHaveTextContent("jordan@example.com")
  },
}
