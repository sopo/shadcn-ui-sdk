import type { Meta, StoryObj } from "@storybook/nextjs-vite"
import { expect } from "storybook/test"

import { Switch } from "@/components/generated/switch"
import { SwitchChoiceCard } from "@/components/generated/switch-choice-card"
import { SwitchDisabled } from "@/components/generated/switch-disabled"
import { SwitchForm } from "@/components/generated/switch-form"
import { SwitchInvalid } from "@/components/generated/switch-invalid"
import { SwitchRtlExample } from "@/components/generated/switch-rtl-example"
import { SwitchSizes } from "@/components/generated/switch-sizes"

const meta = {
  tags: ["ai-generated"],
  component: Switch,
  args: { "aria-label": "Airplane Mode" },
  parameters: { layout: "centered" },
} satisfies Meta<typeof Switch>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  play: async ({ canvas, userEvent }) => {
    const toggle = canvas.getByRole("switch", { name: "Airplane Mode" })
    await userEvent.tab()
    await expect(toggle).toHaveFocus()
    await userEvent.keyboard(" ")
    await expect(toggle).toBeChecked()
  },
}

export const Checked: Story = {
  args: { defaultChecked: true },
}

export const ChoiceCard: Story = {
  render: () => <SwitchChoiceCard />,
  play: async ({ canvas, userEvent }) => {
    const toggle = canvas.getByRole("switch", { name: /Enable notifications/ })
    await expect(toggle).toBeChecked()
    await userEvent.click(canvas.getByText("Enable notifications"))
    await expect(toggle).not.toBeChecked()
  },
}

export const Disabled: Story = {
  render: () => <SwitchDisabled />,
  play: async ({ canvas, userEvent }) => {
    const toggle = canvas.getByRole("switch", { name: "Disabled" })
    await expect(toggle).toBeDisabled()
    await userEvent.click(canvas.getByText("Disabled"))
    await expect(toggle).not.toBeChecked()
  },
}

export const Invalid: Story = {
  render: () => <SwitchInvalid />,
}

export const Sizes: Story = {
  render: () => <SwitchSizes />,
}

export const RightToLeft: Story = {
  render: () => <SwitchRtlExample />,
}

export const ControlledForm: Story = {
  render: () => <SwitchForm />,
  play: async ({ canvas, userEvent }) => {
    const toggle = canvas.getByRole("switch", { name: "Product updates" })
    await userEvent.click(canvas.getByText("Product updates"))
    await expect(toggle).toBeChecked()
    await userEvent.click(canvas.getByRole("button", { name: "Save" }))
    await expect(canvas.getByRole("status")).toHaveTextContent("weekly")
  },
}
