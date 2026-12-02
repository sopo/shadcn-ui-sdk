import type { Meta, StoryObj } from "@storybook/nextjs-vite"
import { expect } from "storybook/test"

import { Separator } from "@/components/generated/separator"
import { SeparatorDecorative } from "@/components/generated/separator-decorative"
import SeparatorDemo from "@/components/generated/separator-demo"
import { SeparatorList } from "@/components/generated/separator-list"
import { SeparatorMenu } from "@/components/generated/separator-menu"
import { SeparatorRtlExample } from "@/components/generated/separator-rtl-example"
import { SeparatorVertical } from "@/components/generated/separator-vertical"

const meta = {
  tags: ["ai-generated"],
  component: Separator,
  parameters: { layout: "centered" },
} satisfies Meta<typeof Separator>

export default meta
type Story = StoryObj<typeof meta>

export const Horizontal: Story = {
  render: () => <SeparatorDemo />,
  play: async ({ canvas }) => {
    const separator = canvas.getByRole("separator")
    await expect(separator).toHaveAttribute("aria-orientation", "horizontal")
    await expect(getComputedStyle(separator).height).toBe("1px")
  },
}

export const Vertical: Story = {
  render: () => <SeparatorVertical />,
  play: async ({ canvas }) => {
    const separators = canvas.getAllByRole("separator")
    await expect(separators).toHaveLength(2)
    for (const separator of separators) {
      await expect(separator).toHaveAttribute("aria-orientation", "vertical")
      await expect(getComputedStyle(separator).width).toBe("1px")
    }
  },
}

export const Menu: Story = {
  render: () => <SeparatorMenu />,
}

export const List: Story = {
  parameters: { layout: "padded" },
  decorators: [
    (Story) => (
      <div className="flex justify-center">
        <Story />
      </div>
    ),
  ],
  render: () => <SeparatorList />,
  play: async ({ canvas }) => {
    await expect(canvas.getAllByRole("separator")).toHaveLength(2)
    const label = canvas.getByText("Item 1").getBoundingClientRect()
    const value = canvas.getByText("Value 1").getBoundingClientRect()
    await expect(value.left - label.right).toBeGreaterThan(16)
  },
}

export const Decorative: Story = {
  render: () => <SeparatorDecorative />,
  play: async ({ canvas, userEvent }) => {
    await expect(canvas.queryByRole("separator")).toBeNull()
    canvas.getByRole("link", { name: "shadcn/ui" }).focus()
    await userEvent.tab()
    await expect(canvas.getByRole("link", { name: "UI SDK" })).toHaveFocus()
  },
}

export const RightToLeft: Story = {
  render: () => <SeparatorRtlExample />,
  play: async ({ canvas, userEvent }) => {
    const separator = canvas.getByRole("separator")
    await expect(getComputedStyle(separator).direction).toBe("rtl")
    await userEvent.selectOptions(canvas.getByRole("combobox", { name: "Language" }), "en")
    await expect(getComputedStyle(separator).direction).toBe("ltr")
  },
}
