import type { Meta, StoryObj } from "@storybook/nextjs-vite"
import { expect, waitFor } from "storybook/test"

import { Trace } from "@/components/generated/trace"
import { TraceCollapsibleDemo } from "@/components/generated/trace-collapsible"
import { TraceOpen } from "@/components/generated/trace-open"
import { TraceStatus } from "@/components/generated/trace-status"
import { TraceTurn } from "@/components/generated/trace-turn"

const meta = {
  tags: ["ai-generated"],
  component: Trace,
  parameters: { layout: "padded" },
  decorators: [
    (Story) => (
      <div className="mx-auto w-full max-w-sm">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof Trace>

export default meta
type Story = StoryObj<typeof meta>

export const Status: Story = {
  render: () => <TraceStatus />,
  play: async ({ canvas }) => {
    for (const [name, status] of [
      ["Failed to run pnpm lint", "error"],
      ["Running pnpm build", "running"],
      ["Run pnpm test", "pending"],
    ]) {
      const title = canvas.getByText(name, { exact: true })
      await expect(title.closest("[data-status]")).toHaveAttribute("data-status", status)
    }
    await expect(canvas.queryByRole("button")).toBeNull()
    await expect(canvas.queryByRole("img")).toBeNull()
    await expect(canvas.getByText("Ran pnpm install", { exact: true })).toBeVisible()
  },
}

export const Collapsible: Story = {
  render: () => <TraceCollapsibleDemo />,
  play: async ({ canvas, userEvent }) => {
    const trigger = canvas.getByRole("button", { name: "Ran node --version" })
    await expect(trigger).toHaveAttribute("aria-expanded", "false")
    await userEvent.tab()
    await expect(trigger).toHaveFocus()
    await userEvent.keyboard("{Enter}")
    await expect(trigger).toHaveAttribute("aria-expanded", "true")
    await expect(canvas.getByText(/v24\.18\.0/)).toBeVisible()
    await userEvent.keyboard(" ")
    await expect(trigger).toHaveAttribute("aria-expanded", "false")
    await waitFor(() => expect(canvas.queryByText(/v24\.18\.0/)).toBeNull())
  },
}

export const OpenState: Story = {
  render: () => <TraceOpen />,
  play: async ({ canvas, userEvent }) => {
    const node = canvas.getByRole("button", { name: "Ran node --version" })
    const pnpm = canvas.getByRole("button", { name: "Ran pnpm --version" })
    await expect(node).toHaveAttribute("aria-expanded", "true")
    await expect(pnpm).toHaveAttribute("aria-expanded", "false")
    await userEvent.click(canvas.getByRole("button", { name: "Show the pnpm output" }))
    await expect(pnpm).toHaveAttribute("aria-expanded", "true")
    await expect(canvas.getByText(/10\.33\.4/)).toBeVisible()
    await userEvent.click(pnpm)
    await expect(pnpm).toHaveAttribute("aria-expanded", "false")
    await expect(node).toHaveAttribute("aria-expanded", "true")
  },
}

export const WholeTurn: Story = {
  render: () => <TraceTurn />,
  play: async ({ canvas, userEvent }) => {
    const thought = canvas.getByRole("button", { name: "Thought 12s" })
    const commands = canvas.getByRole("button", { name: "Ran 2 commands, 1 failed" })
    const failedCommand = canvas.getByRole("button", { name: "Failed to run pnpm --version" })
    await userEvent.click(thought)
    await userEvent.click(failedCommand)
    await expect(canvas.getByText("command not found: pnpm")).toBeVisible()
    await userEvent.click(commands)
    await expect(thought).toHaveAttribute("aria-expanded", "true")
    await userEvent.click(commands)
    await expect(failedCommand).toHaveAttribute("aria-expanded", "true")
  },
}
