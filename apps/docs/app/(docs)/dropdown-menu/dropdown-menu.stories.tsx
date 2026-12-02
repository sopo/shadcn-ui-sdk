import { createAgent } from "@ui-sdk/react/agent"
import type { Meta, StoryObj } from "@storybook/nextjs-vite"
import { expect, waitFor, within } from "storybook/test"

import { DropdownMenuBasic } from "@/components/generated/dropdown-menu-basic"
import { DropdownMenuCheckboxes } from "@/components/generated/dropdown-menu-checkboxes"
import { DropdownMenuDestructive } from "@/components/generated/dropdown-menu-destructive"
import { DropdownMenuInDialog } from "@/components/generated/dropdown-menu-in-dialog"
import { DropdownMenuRadioGroupDemo } from "@/components/generated/dropdown-menu-radio-group"
import { DropdownMenuRtlExample } from "@/components/generated/dropdown-menu-rtl-example"
import { DropdownMenuSubmenu } from "@/components/generated/dropdown-menu-submenu"

const meta = {
  title: "Dropdown Menu",
  tags: ["ai-generated"],
  component: DropdownMenuBasic,
  parameters: { layout: "centered" },
} satisfies Meta<typeof DropdownMenuBasic>

export default meta
type Story = StoryObj<typeof meta>

const agent = createAgent()

export const Basic: Story = {
  play: async ({ canvas, canvasElement, userEvent }) => {
    const body = within(canvasElement.ownerDocument.body)
    const trigger = canvas.getByRole("button", { name: "Open" })
    const target = agent.snapshot().find(({ component, label, offPage }) =>
      component === "menu" && label === "Open" && !offPage,
    )
    if (!target) throw new Error("Expected the agent to find the menu trigger")

    const result = await agent.act({ steps: [{ ref: target.ref, action: "press" }] })
    await expect(result.ok, result.error?.message).toBe(true)
    const profile = await body.findByRole("menuitem", { name: "Profile" })
    await waitFor(() => expect(profile).toBeVisible())
    await userEvent.keyboard("{Escape}")
    await waitFor(() => expect(profile).not.toBeVisible())
    await expect(trigger).toHaveFocus()
  },
}

export const Checkboxes: Story = {
  render: () => <DropdownMenuCheckboxes />,
  play: async ({ canvas, canvasElement, userEvent }) => {
    const body = within(canvasElement.ownerDocument.body)
    await userEvent.click(canvas.getByRole("button", { name: "Open" }))
    const panel = await body.findByRole("menuitemcheckbox", { name: "Panel" })
    await expect(panel).toHaveAttribute("aria-checked", "false")
    await userEvent.click(panel)
    await expect(panel).toHaveAttribute("aria-checked", "true")
    await expect(body.getByRole("menuitemcheckbox", { name: "Status Bar" })).toHaveAttribute("aria-checked", "true")
    await expect(body.getByRole("menuitemcheckbox", { name: "Activity Bar" })).toHaveAttribute("aria-disabled", "true")
  },
}

export const RadioGroup: Story = {
  render: () => <DropdownMenuRadioGroupDemo />,
  play: async ({ canvas, canvasElement, userEvent }) => {
    const body = within(canvasElement.ownerDocument.body)
    await userEvent.click(canvas.getByRole("button", { name: "Open" }))
    const top = await body.findByRole("menuitemradio", { name: "Top" })
    const bottom = body.getByRole("menuitemradio", { name: "Bottom" })
    await expect(bottom).toHaveAttribute("aria-checked", "true")
    await userEvent.click(top)
    await expect(top).toHaveAttribute("aria-checked", "true")
    await expect(bottom).toHaveAttribute("aria-checked", "false")
  },
}

export const Submenu: Story = {
  render: () => <DropdownMenuSubmenu />,
  play: async ({ canvas, canvasElement, userEvent }) => {
    const body = within(canvasElement.ownerDocument.body)
    await userEvent.click(canvas.getByRole("button", { name: "Open" }))
    await userEvent.hover(await body.findByRole("menuitem", { name: "Invite users" }))
    const email = await body.findByRole("menuitem", { name: "Email" })
    await waitFor(() => expect(email).toBeVisible())
  },
}

export const Destructive: Story = {
  render: () => <DropdownMenuDestructive />,
}

export const InDialog: Story = {
  render: () => <DropdownMenuInDialog />,
  play: async ({ canvas, canvasElement, userEvent }) => {
    const body = within(canvasElement.ownerDocument.body)
    await userEvent.click(canvas.getByRole("button", { name: "Open Dialog" }))
    const dialog = within(await body.findByRole("dialog"))
    await userEvent.click(dialog.getByRole("button", { name: "Open Menu" }))
    const copy = await dialog.findByRole("menuitem", { name: "Copy" })
    await waitFor(() => expect(copy).toBeVisible())
  },
}

export const RightToLeft: Story = {
  render: () => <DropdownMenuRtlExample />,
}
