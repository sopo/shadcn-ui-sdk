import type { Meta, StoryObj } from "@storybook/nextjs-vite"
import { createAgent } from "@ui-sdk/react/agent"
import { expect } from "storybook/test"

import { ResizableHandle, ResizablePanel, ResizablePanelGroup } from "@/components/generated/resizable"
import { ResizableControlled } from "@/components/generated/resizable-controlled"
import { ResizableDemo } from "@/components/generated/resizable-demo"
import { ResizableHorizontal } from "@/components/generated/resizable-horizontal"
import { ResizableNested } from "@/components/generated/resizable-nested"
import { ResizableRtlExample } from "@/components/generated/resizable-rtl-example"
import { ResizableVertical } from "@/components/generated/resizable-vertical"
import { ResizableHandleDemo } from "@/components/generated/resizable-with-handle"

const meta = {
  tags: ["ai-generated"],
  component: ResizablePanelGroup,
  decorators: [(Story) => <div className="mx-auto w-full max-w-sm"><Story /></div>],
} satisfies Meta<typeof ResizablePanelGroup>

export default meta
type Story = StoryObj<typeof meta>
const agent = createAgent()

export const Demo: Story = {
  render: () => <ResizableDemo />,
  play: async ({ canvas }) => {
    const [outer, inner] = canvas.getAllByRole("separator")
    await expect(outer).toHaveAttribute("aria-orientation", "vertical")
    await expect(inner).toHaveAttribute("aria-orientation", "horizontal")
  },
}

export const Horizontal: Story = {
  render: () => <ResizableHorizontal />,
  play: async ({ canvas, userEvent }) => {
    const handle = canvas.getByRole("separator", { name: "Resize panels" })
    await expect(handle).toHaveAttribute("aria-valuenow", "25")
    handle.focus()
    await userEvent.keyboard("{ArrowRight}")
    await expect(handle).toHaveAttribute("aria-valuenow", "30")
  },
}

export const Vertical: Story = {
  render: () => <ResizableVertical />,
  play: async ({ canvas, userEvent }) => {
    const handle = canvas.getByRole("separator")
    await expect(handle).toHaveAttribute("aria-orientation", "horizontal")
    handle.focus()
    await userEvent.keyboard("{ArrowDown}")
    await expect(handle).toHaveAttribute("aria-valuenow", "30")
  },
}

export const WithHandle: Story = {
  render: () => <ResizableHandleDemo />,
  play: async ({ canvas }) => {
    const grip = canvas.getByRole("separator").firstElementChild
    await expect(grip).toHaveAttribute("aria-hidden", "true")
    await expect(grip?.getBoundingClientRect().height).toBe(24)
  },
}

export const Nested: Story = {
  render: () => <ResizableNested />,
}

export const Controlled: Story = {
  render: () => <ResizableControlled />,
  play: async ({ canvas, userEvent }) => {
    const handle = canvas.getByRole("separator")
    handle.focus()
    await userEvent.keyboard("{Home}")
    await expect(canvas.getByText("20%", { exact: true })).toBeVisible()
    await expect(canvas.getByText("80%", { exact: true })).toBeVisible()
  },
}

export const RightToLeft: Story = {
  render: () => <ResizableRtlExample />,
  play: async ({ canvas, userEvent }) => {
    const outer = canvas.getAllByRole("separator")[0]
    await expect(getComputedStyle(outer).direction).toBe("rtl")
    outer.focus()
    await userEvent.keyboard("{ArrowLeft}")
    await expect(outer).toHaveAttribute("aria-valuenow", "55")
    await userEvent.selectOptions(canvas.getByRole("combobox", { name: "Language" }), "en")
    await expect(getComputedStyle(outer).direction).toBe("ltr")
    outer.focus()
    await userEvent.keyboard("{ArrowLeft}")
    await expect(outer).toHaveAttribute("aria-valuenow", "50")
  },
}

export const NamedPanes: Story = {
  render: () => (
    <ResizablePanelGroup aria-label="Workspace panes" className="h-24">
      <ResizablePanel defaultSize="30%">Files</ResizablePanel>
      <ResizableHandle aria-label="Resize files" />
      <ResizablePanel>Editor</ResizablePanel>
    </ResizablePanelGroup>
  ),
  play: async ({ canvas }) => {
    const handle = canvas.getByRole("separator", { name: "Resize files" })
    await expect(handle).toHaveAttribute("aria-valuenow", "30")
    const group = agent.snapshot().find(({ label, offPage }) => label === "Workspace panes" && !offPage)
    if (!group) throw new Error("Expected the agent to find Workspace panes")
    await expect(group.actions).toContain("setLayout")
    const result = await agent.act({
      steps: [{ ref: group.ref, action: "setLayout", args: ["60,40"] }],
    })
    await expect(result.ok, result.error?.message).toBe(true)
    await expect(handle).toHaveAttribute("aria-valuenow", "60")
  },
}
