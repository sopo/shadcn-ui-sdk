import type { Meta, StoryObj } from "@storybook/nextjs-vite"
import { expect } from "storybook/test"

import { Label } from "@/components/generated/label"
import LabelDemo from "@/components/generated/label-demo"
import { LabelDisabled } from "@/components/generated/label-disabled"
import { LabelDisabledPeer } from "@/components/generated/label-disabled-peer"
import { LabelInField } from "@/components/generated/label-in-field"
import { LabelRtlExample } from "@/components/generated/label-rtl-example"
import { LabelWithInput } from "@/components/generated/label-with-input"
import { LabelWrapped } from "@/components/generated/label-wrapped"

const meta = {
  tags: ["ai-generated"],
  component: Label,
  parameters: { layout: "centered" },
} satisfies Meta<typeof Label>

export default meta
type Story = StoryObj<typeof meta>

export const ExplicitCheckbox: Story = {
  render: () => <LabelDemo />,
  play: async ({ canvas, userEvent }) => {
    const checkbox = canvas.getByRole("checkbox", { name: "Accept terms and conditions" })
    await expect(checkbox).not.toBeChecked()
    await userEvent.click(canvas.getByText("Accept terms and conditions", { exact: true }))
    await expect(checkbox).toBeChecked()
  },
}

export const WithInput: Story = {
  render: () => <LabelWithInput />,
  play: async ({ canvas, userEvent }) => {
    const input = canvas.getByRole("textbox", { name: "Username" })
    await userEvent.click(canvas.getByText("Username", { exact: true }))
    await expect(input).toHaveFocus()
  },
}

export const InField: Story = {
  render: () => <LabelInField />,
}

export const WrappedCheckbox: Story = {
  render: () => <LabelWrapped />,
  play: async ({ canvas, userEvent }) => {
    const checkbox = canvas.getByRole("checkbox", { name: "Send me updates" })
    await userEvent.click(canvas.getByText("Send me updates", { exact: true }))
    await expect(checkbox).toBeChecked()
  },
}

export const DisabledInput: Story = {
  render: () => <LabelDisabled />,
  play: async ({ canvas, userEvent }) => {
    const input = canvas.getByRole("textbox", { name: "Disabled" })
    await expect(input).toBeDisabled()
    await userEvent.click(canvas.getByText("Disabled", { exact: true }))
    await expect(input).not.toHaveFocus()
  },
}

export const DisabledPeer: Story = {
  render: () => <LabelDisabledPeer />,
  play: async ({ canvas, userEvent }) => {
    const input = canvas.getByRole("textbox", { name: "Account email" })
    const label = canvas.getByText("Account email", { exact: true })
    await expect(input).toBeDisabled()
    await expect(getComputedStyle(label).opacity).toBe("0.5")
    await expect(getComputedStyle(label).cursor).toBe("not-allowed")
    await userEvent.click(label)
    await expect(input).not.toHaveFocus()
  },
}

export const RightToLeft: Story = {
  render: () => <LabelRtlExample />,
  play: async ({ canvas, userEvent }) => {
    const label = canvas.getByText("قبول الشروط والأحكام", { exact: true })
    await expect(getComputedStyle(label).direction).toBe("rtl")
    await userEvent.click(label)
    await expect(canvas.getByRole("checkbox", { name: "قبول الشروط والأحكام" })).toBeChecked()

    await userEvent.selectOptions(canvas.getByRole("combobox", { name: "Language" }), "en")
    const english = canvas.getByText("Accept terms and conditions", { exact: true })
    await expect(getComputedStyle(english).direction).toBe("ltr")
    await expect(canvas.getByRole("checkbox", { name: "Accept terms and conditions" })).toBeChecked()
  },
}
