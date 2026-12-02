import type { Meta, StoryObj } from "@storybook/nextjs-vite"
import { expect } from "storybook/test"

import { Tabs } from "@/components/generated/tabs"
import { TabsControlled } from "@/components/generated/tabs-controlled"
import { TabsDemo } from "@/components/generated/tabs-demo"
import { TabsDisabled } from "@/components/generated/tabs-disabled"
import { TabsIcons } from "@/components/generated/tabs-icons"
import { TabsLine } from "@/components/generated/tabs-line"
import { TabsRtlExample } from "@/components/generated/tabs-rtl-example"
import { TabsVertical } from "@/components/generated/tabs-vertical"

const meta = {
  tags: ["ai-generated"],
  component: Tabs,
  parameters: { layout: "padded" },
} satisfies Meta<typeof Tabs>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  render: () => <TabsDemo />,
  play: async ({ canvas, userEvent }) => {
    const overview = canvas.getByRole("tab", { name: "Overview" })
    const analytics = canvas.getByRole("tab", { name: "Analytics" })

    overview.focus()
    await userEvent.keyboard("{ArrowRight}")
    await expect(analytics).toHaveFocus()
    await expect(overview).toHaveAttribute("aria-selected", "true")
    await userEvent.keyboard("{Enter}")
    await expect(analytics).toHaveAttribute("aria-selected", "true")
    await expect(canvas.getByRole("tabpanel", { name: "Analytics" })).toBeVisible()
  },
}

export const Line: Story = {
  render: () => <TabsLine />,
  play: async ({ canvas, userEvent }) => {
    const reports = canvas.getByRole("tab", { name: "Reports" })
    await userEvent.click(reports)
    await expect(reports).toHaveAttribute("aria-selected", "true")
    await expect(canvas.getByRole("tablist")).toHaveAttribute("data-variant", "line")
  },
}

export const Vertical: Story = {
  render: () => <TabsVertical />,
  play: async ({ canvas, userEvent }) => {
    canvas.getByRole("tab", { name: "Account" }).focus()
    await userEvent.keyboard("{ArrowDown} ")
    const password = canvas.getByRole("tab", { name: "Password" })
    await expect(password).toHaveFocus()
    await expect(password).toHaveAttribute("aria-selected", "true")
  },
}

export const Disabled: Story = {
  render: () => <TabsDisabled />,
  play: async ({ canvas, userEvent }) => {
    const disabled = canvas.getByRole("tab", { name: "Disabled" })
    await expect(disabled).toHaveAttribute("aria-disabled", "true")
    disabled.focus()
    await userEvent.keyboard("{Enter}")
    await expect(disabled).toHaveAttribute("aria-selected", "false")
    await expect(canvas.getByRole("tab", { name: "Home" })).toHaveAttribute("aria-selected", "true")
  },
}

export const Icons: Story = {
  render: () => <TabsIcons />,
  play: async ({ canvas, userEvent }) => {
    const code = canvas.getByRole("tab", { name: "Code" })
    await userEvent.click(code)
    await expect(code).toHaveAttribute("aria-selected", "true")
  },
}

export const Controlled: Story = {
  render: () => <TabsControlled />,
  play: async ({ canvas, userEvent }) => {
    const activity = canvas.getByRole("tab", { name: "Activity" })
    activity.focus()
    await userEvent.keyboard("{ArrowLeft}")
    await expect(canvas.getByRole("tabpanel", { name: "Details" })).toBeVisible()
    await userEvent.click(canvas.getByRole("button", { name: "Show activity" }))
    await expect(canvas.getByRole("tabpanel", { name: "Activity" })).toBeVisible()
  },
}

export const RightToLeft: Story = {
  render: () => <TabsRtlExample />,
  play: async ({ canvas, userEvent }) => {
    canvas.getByRole("tab", { name: "نظرة عامة" }).focus()
    await userEvent.keyboard("{ArrowLeft}")
    await expect(canvas.getByRole("tab", { name: "التحليلات" })).toHaveFocus()
    await userEvent.keyboard("{Enter}")
    await expect(canvas.getByRole("tabpanel", { name: "التحليلات" })).toBeVisible()
  },
}
