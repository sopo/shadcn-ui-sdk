import type { Meta, StoryObj } from "@storybook/nextjs-vite"
import { expect, screen, waitFor } from "storybook/test"

import { Avatar, AvatarFallback, AvatarImage } from "@/components/generated/avatar"
import { AvatarBadges } from "@/components/generated/avatar-badge-sizes"
import { AvatarDropdown } from "@/components/generated/avatar-dropdown"
import { AvatarFallbackExample } from "@/components/generated/avatar-fallback"
import { AvatarGroupCountExample } from "@/components/generated/avatar-group-count"
import { AvatarRtlExample } from "@/components/generated/avatar-rtl"
import { AvatarSizes } from "@/components/generated/avatar-sizes"

const meta = {
  tags: ["ai-generated"],
  component: Avatar,
  parameters: { layout: "centered" },
} satisfies Meta<typeof Avatar>

export default meta
type Story = StoryObj<typeof meta>

export const Loaded: Story = {
  render: () => (
    <Avatar>
      <AvatarImage
        src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='32' height='32'%3E%3Ccircle cx='16' cy='16' r='16' fill='teal'/%3E%3C/svg%3E"
        alt="Ada Lovelace"
      />
      <AvatarFallback>AL</AvatarFallback>
    </Avatar>
  ),
  play: async ({ canvas }) => {
    await expect(await canvas.findByRole("img", { name: "Ada Lovelace" })).toBeVisible()
    await expect(canvas.queryByText("AL")).toBeNull()
  },
}

export const FailedImage: Story = {
  render: () => <AvatarFallbackExample />,
  play: async ({ canvas }) => {
    const fallback = canvas.getByText("AL").parentElement
    await waitFor(() => expect(fallback).toHaveAttribute("data-loading-status", "error"))
    await expect(canvas.getByText("Ada Lovelace")).toBeInTheDocument()
    await expect(fallback).toBeVisible()
    await expect(canvas.queryByRole("img")).toBeNull()
  },
}

export const Sizes: Story = {
  render: () => <AvatarSizes />,
}

export const Badges: Story = {
  render: () => <AvatarBadges />,
}

export const Groups: Story = {
  render: () => <AvatarGroupCountExample />,
}

export const Dropdown: Story = {
  render: () => <AvatarDropdown />,
  play: async ({ canvas, userEvent }) => {
    const trigger = canvas.getByRole("button")
    trigger.focus()
    await userEvent.keyboard("{Enter}")
    const profile = await screen.findByRole("menuitem", { name: "Profile" })
    await waitFor(() => expect(profile).toHaveFocus())
    await userEvent.keyboard("{Escape}")
    await waitFor(() => expect(trigger).toHaveFocus())
  },
}

export const RightToLeft: Story = {
  render: () => <AvatarRtlExample />,
  play: async ({ canvas, userEvent }) => {
    const count = canvas.getByText("+٣")
    await expect(count).toHaveStyle({ direction: "rtl" })
    await userEvent.selectOptions(canvas.getByRole("combobox", { name: "Language" }), "en")
    await expect(canvas.getByText("+3")).toHaveStyle({ direction: "ltr" })
  },
}
