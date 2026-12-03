import { createAgent } from "@ui-sdk/react/agent"
import type { Meta, StoryObj } from "@storybook/nextjs-vite"
import { expect, waitFor, within } from "storybook/test"

import { ContextMenuBasic } from "@/components/generated/context-menu-basic"
import { ContextMenuCheckboxes } from "@/components/generated/context-menu-checkboxes"
import { ContextMenuDestructive } from "@/components/generated/context-menu-destructive"
import { ContextMenuRadio } from "@/components/generated/context-menu-radio"
import { ContextMenuRtlExample } from "@/components/generated/context-menu-rtl-example"
import { ContextMenuSubmenu } from "@/components/generated/context-menu-submenu"

const meta = {
  title: "Context Menu",
  tags: ["ai-generated"],
  component: ContextMenuBasic,
  decorators: [(Story) => <div className="grid w-80 justify-items-center"><Story /></div>],
  parameters: { layout: "centered" },
} satisfies Meta<typeof ContextMenuBasic>

export default meta
type Story = StoryObj<typeof meta>

const agent = createAgent()

export const Basic: Story = {
  play: async ({ canvas, canvasElement, userEvent }) => {
    const trigger = canvas.getByText("Right click here").parentElement!
    const body = within(canvasElement.ownerDocument.body)
    trigger.focus()
    await expect(trigger).toHaveFocus()
    await userEvent.keyboard("{Shift>}{F10}{/Shift}")
    const back = await body.findByRole("menuitem", { name: "Back" })
    await waitFor(() => expect(back).toHaveFocus())
    await expect(body.getByRole("menuitem", { name: "Forward" })).toHaveAttribute("aria-disabled", "true")
    await expect(agent.snapshot()).toEqual(expect.arrayContaining([
      expect.objectContaining({
        component: "menu",
        open: true,
        buttons: ["Back", "Forward", "Reload"],
      }),
    ]))
    await userEvent.keyboard("{Escape}")
    await waitFor(() => expect(back).not.toBeVisible())
    await expect(trigger).toHaveFocus()
  },
}

export const Checkboxes: Story = {
  render: () => <ContextMenuCheckboxes />,
  play: async ({ canvas, canvasElement, userEvent }) => {
    const trigger = canvas.getByText("Right click here")
    const body = within(canvasElement.ownerDocument.body)
    await userEvent.pointer({ keys: "[MouseRight]", target: trigger })
    const urls = await body.findByRole("menuitemcheckbox", { name: "Show Full URLs" })
    await expect(urls).toHaveAttribute("aria-checked", "false")
    await userEvent.click(urls)
    await expect(urls).toHaveAttribute("aria-checked", "true")
    await expect(body.getByRole("menuitemcheckbox", { name: "Show Bookmarks Bar" }))
      .toHaveAttribute("aria-checked", "true")
  },
}

export const Radio: Story = {
  render: () => <ContextMenuRadio />,
  play: async ({ canvas, canvasElement, userEvent }) => {
    const trigger = canvas.getByText("Right click here")
    const body = within(canvasElement.ownerDocument.body)
    await userEvent.pointer({ keys: "[MouseRight]", target: trigger })
    const light = await body.findByRole("menuitemradio", { name: "Light" })
    const dark = body.getByRole("menuitemradio", { name: "Dark" })
    await expect(light).toHaveAttribute("aria-checked", "true")
    await userEvent.click(dark)
    await expect(dark).toHaveAttribute("aria-checked", "true")
    await expect(light).toHaveAttribute("aria-checked", "false")
  },
}

export const Submenu: Story = {
  render: () => <ContextMenuSubmenu />,
  play: async ({ canvas, canvasElement, userEvent }) => {
    const trigger = canvas.getByText("Right click here").parentElement!
    const body = within(canvasElement.ownerDocument.body)
    trigger.focus()
    await expect(trigger).toHaveFocus()
    await userEvent.keyboard("{Shift>}{F10}{/Shift}")
    const copy = await body.findByRole("menuitem", { name: /^Copy/ })
    await waitFor(() => expect(copy).toHaveFocus())
    await userEvent.keyboard("{ArrowDown}{ArrowDown}{ArrowRight}")
    const item = await body.findByRole("menuitem", { name: "Save Page..." })
    await waitFor(() => expect(item).toHaveFocus())
  },
}

export const Destructive: Story = {
  render: () => <ContextMenuDestructive />,
}

export const RightToLeft: Story = {
  render: () => <ContextMenuRtlExample />,
}
