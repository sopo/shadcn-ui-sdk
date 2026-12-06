import type { Meta, StoryObj } from "@storybook/nextjs-vite"
import { expect } from "storybook/test"

import Catalog from "./catalog"

const meta = {
  title: "Site/Catalog",
  component: Catalog,
} satisfies Meta<typeof Catalog>

export default meta
type Story = StoryObj<typeof meta>

export const Empty: Story = {
  args: {
    title: "Blocks",
    description: "Installable layouts and screens for shadcn/ui projects using the UI SDK base.",
    emptyMessage: "No blocks published yet.",
    children: [],
  },
  async play({ canvas }) {
    await expect(canvas.getByRole("heading", { level: 1, name: "Blocks" })).toBeVisible()
    await expect(canvas.getByText("No blocks published yet.")).toBeVisible()
  },
}
