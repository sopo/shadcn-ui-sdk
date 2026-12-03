import type { Meta, StoryObj } from "@storybook/nextjs-vite"
import { expect, waitFor } from "storybook/test"

import { HoverCard } from "@/components/generated/hover-card"
import { HoverCardDemo } from "@/components/generated/hover-card-demo"
import { HoverCardLink } from "@/components/generated/hover-card-link"
import { HoverCardRtlExample } from "@/components/generated/hover-card-rtl-example"
import { HoverCardSides } from "@/components/generated/hover-card-sides"

const meta = {
  title: "Components/Hover Card",
  component: HoverCard,
  parameters: { layout: "centered" },
} satisfies Meta<typeof HoverCard>

export default meta
type Story = StoryObj<typeof meta>

export const Basic: Story = {
  render: () => <HoverCardDemo />,
  play: async ({ canvas, userEvent }) => {
    const trigger = canvas.getByRole("button", { name: "Hover Here" })
    await userEvent.hover(trigger)
    const preview = await canvas.findByText("@nextjs", { exact: true })
    await waitFor(() => expect(preview).toBeVisible())
  },
}

export const LinkWithDelays: Story = {
  render: () => <HoverCardLink />,
  play: async ({ canvas, userEvent }) => {
    const trigger = canvas.getByRole("link", { name: "Next.js" })
    await userEvent.tab()
    await expect(trigger).toHaveFocus()
    const preview = await canvas.findByText("Next.js documentation", { exact: true })
    await waitFor(() => expect(preview).toBeVisible())
    await userEvent.keyboard("{Escape}")
    await waitFor(() => expect(preview).not.toBeVisible())
    await expect(trigger).toHaveFocus()
  },
}

export const Sides: Story = {
  render: () => <HoverCardSides />,
  play: async ({ canvas, userEvent }) => {
    await userEvent.hover(canvas.getByRole("button", { name: "bottom" }))
    const preview = await canvas.findByRole("heading", { name: /^Hover Card$/ })
    await waitFor(() => expect(preview.closest('[data-slot="hover-card-content"]')).toHaveAttribute("data-side", "bottom"))
  },
}

export const RightToLeft: Story = {
  render: () => <HoverCardRtlExample />,
  play: async ({ canvas, userEvent }) => {
    await userEvent.hover(canvas.getByRole("button", { name: "بداية السطر" }))
    const name = await canvas.findByText("سماعات لاسلكية", { exact: true })
    const preview = name.closest('[data-slot="hover-card-content"]')
    await expect(preview).toHaveAttribute("dir", "rtl")
    await waitFor(() => expect(preview).toHaveAttribute("data-side", "right"))
  },
}
