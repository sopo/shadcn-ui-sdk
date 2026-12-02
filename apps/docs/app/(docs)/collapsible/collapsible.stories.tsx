import type { Meta, StoryObj } from "@storybook/nextjs-vite"
import { expect, waitFor } from "storybook/test"

import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/generated/collapsible"
import { CollapsibleBasic } from "@/components/generated/collapsible-basic"
import { CollapsibleControlled } from "@/components/generated/collapsible-controlled"
import { CollapsibleDemo } from "@/components/generated/collapsible-demo"
import { CollapsibleFileTree } from "@/components/generated/collapsible-file-tree"
import { CollapsibleRtlExample } from "@/components/generated/collapsible-rtl-example"
import { CollapsibleSettings } from "@/components/generated/collapsible-settings"

const meta = {
  tags: ["ai-generated"],
  component: Collapsible,
  parameters: { layout: "padded" },
  decorators: [
    (Story) => (
      <div className="mx-auto w-full max-w-[350px]">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof Collapsible>

export default meta
type Story = StoryObj<typeof meta>

export const OrderDetails: Story = {
  render: () => <CollapsibleDemo />,
  play: async ({ canvas, userEvent }) => {
    const trigger = canvas.getByRole("button", { name: "Toggle details" })
    await expect(trigger).toHaveAttribute("aria-expanded", "false")
    await userEvent.click(trigger)
    await expect(canvas.getByText("Shipping address")).toBeVisible()
    await expect(trigger).toHaveAttribute("aria-expanded", "true")
    await userEvent.keyboard("{Enter}")
    await expect(trigger).toHaveFocus()
    await expect(trigger).toHaveAttribute("aria-expanded", "false")
  },
}

export const ControlledState: Story = {
  render: () => <CollapsibleControlled />,
  play: async ({ canvas, userEvent }) => {
    const trigger = canvas.getByRole("button", { name: "Toggle" })
    trigger.focus()
    await userEvent.keyboard(" ")
    await expect(canvas.getByText("Content", { exact: true })).toBeVisible()
    await userEvent.keyboard(" ")
    await expect(trigger).toHaveAttribute("aria-expanded", "false")
  },
}

export const Basic: Story = {
  render: () => <CollapsibleBasic />,
}

export const PanelLinks: Story = {
  render: () => (
    <div className="grid gap-2">
      <Collapsible defaultOpen>
        <CollapsibleTrigger>Billing details</CollapsibleTrigger>
        <CollapsibleContent id="billing-panel" data-slot="billing-details">
          Billing address
        </CollapsibleContent>
      </Collapsible>
      <Collapsible defaultOpen>
        <CollapsibleTrigger>Shipping details</CollapsibleTrigger>
        <CollapsibleContent render={<section id="shipping-panel" />}>
          Shipping address
        </CollapsibleContent>
      </Collapsible>
    </div>
  ),
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("button", { name: "Billing details" }))
      .toHaveAttribute("aria-controls", "billing-panel")
    await expect(canvas.getByText("Billing address")).toHaveAttribute("id", "billing-panel")
    await expect(canvas.getByText("Billing address")).toHaveAttribute("data-slot", "billing-details")
    await expect(canvas.getByRole("button", { name: "Shipping details" }))
      .toHaveAttribute("aria-controls", "shipping-panel")
    await expect(canvas.getByText("Shipping address")).toHaveAttribute("id", "shipping-panel")
  },
}

export const SettingsPanel: Story = {
  render: () => <CollapsibleSettings />,
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Toggle additional radius settings" }))
    await expect(canvas.getByRole("textbox", { name: "Additional radius X" })).toHaveValue("0")
  },
}

export const FileTree: Story = {
  render: () => <CollapsibleFileTree />,
  play: async ({ canvas, userEvent }) => {
    const components = canvas.getByRole("button", { name: "components" })
    const lib = canvas.getByRole("button", { name: "lib" })
    await userEvent.click(components)
    await userEvent.click(canvas.getByRole("button", { name: /^ui$/ }))
    await expect(canvas.getByRole("button", { name: "button.tsx" })).toBeVisible()
    await userEvent.click(lib)
    await userEvent.click(components)
    await expect(components).toHaveAttribute("aria-expanded", "false")
    await expect(lib).toHaveAttribute("aria-expanded", "true")
    await waitFor(() => expect(canvas.queryByRole("button", { name: "button.tsx" })).toBeNull())
  },
}

export const RightToLeft: Story = {
  render: () => <CollapsibleRtlExample />,
  play: async ({ canvas, userEvent }) => {
    const trigger = canvas.getByRole("button", { name: "Toggle details" })
    await expect(getComputedStyle(trigger).direction).toBe("rtl")
    await userEvent.click(trigger)
    await expect(canvas.getByText("عنوان الشحن")).toBeVisible()
    await userEvent.selectOptions(canvas.getByRole("combobox", { name: "Language" }), "en")
    await expect(getComputedStyle(trigger).direction).toBe("ltr")
    await expect(canvas.getByText("Shipping address")).toBeVisible()
  },
}
