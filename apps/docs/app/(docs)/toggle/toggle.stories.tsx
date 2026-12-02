import type { Meta, StoryObj } from "@storybook/nextjs-vite"
import { createAgent } from "@ui-sdk/react/agent"
import { expect } from "storybook/test"

import { Toggle } from "@/components/generated/toggle"
import { ToggleControlled } from "@/components/generated/toggle-controlled"
import { ToggleDisabled } from "@/components/generated/toggle-disabled"
import { ToggleIcon } from "@/components/generated/toggle-icon"
import { ToggleRtlExample } from "@/components/generated/toggle-rtl-example"
import { ToggleSizes } from "@/components/generated/toggle-sizes"

const meta = {
  tags: ["ai-generated"],
  component: Toggle,
  args: { children: "Italic" },
  parameters: { layout: "centered" },
} satisfies Meta<typeof Toggle>

export default meta
type Story = StoryObj<typeof meta>

const agent = createAgent()

export const Default: Story = {
  play: async ({ canvas, userEvent }) => {
    const toggle = canvas.getByRole("button", { name: "Italic" })
    await expect(toggle).toHaveAttribute("aria-pressed", "false")
    await userEvent.tab()
    await expect(toggle).toHaveFocus()
    await userEvent.keyboard(" ")
    await expect(toggle).toHaveAttribute("aria-pressed", "true")
    await userEvent.keyboard("{Enter}")
    await expect(toggle).toHaveAttribute("aria-pressed", "false")
  },
}

export const IconOnly: Story = {
  render: () => <ToggleIcon />,
  play: async ({ canvas }) => {
    const favorite = canvas.getByRole("button", { name: "Favorite" })
    await expect(favorite).toHaveAttribute("aria-pressed", "true")
    const target = agent.snapshot().find(({ component, label, offPage }) =>
      component === "toggle" && label === "Favorite" && !offPage,
    )
    if (!target) throw new Error("Expected the agent to find Favorite")
    await expect(target.actions).toContain("setPressed")
    const result = await agent.act({ steps: [{ ref: target.ref, action: "setPressed", args: [false] }] })
    await expect(result.ok, result.error?.message).toBe(true)
    await expect(favorite).toHaveAttribute("aria-pressed", "false")
  },
}

export const OutlinedSizes: Story = {
  render: () => <ToggleSizes />,
}

export const Disabled: Story = {
  render: () => <ToggleDisabled />,
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("button", { name: /^Toggle disabled$/ })).toBeDisabled()
    await expect(canvas.getByRole("button", { name: "Toggle disabled outline" })).toBeDisabled()
  },
}

export const Controlled: Story = {
  render: () => <ToggleControlled />,
  play: async ({ canvas, userEvent }) => {
    const toggle = canvas.getByRole("button", { name: "Pin" })
    const clear = canvas.getByRole("button", { name: "Clear selection" })
    await userEvent.click(toggle)
    await expect(toggle).toHaveAttribute("aria-pressed", "true")
    await userEvent.click(clear)
    await expect(toggle).toHaveAttribute("aria-pressed", "false")
  },
}

export const RightToLeft: Story = {
  render: () => <ToggleRtlExample />,
}
