import type { Meta, StoryObj } from "@storybook/nextjs-vite"
import { expect } from "storybook/test"

import { Progress, ProgressValue } from "@/components/generated/progress"
import { ProgressWithLabel } from "@/components/generated/progress-label"
import { ProgressRtl } from "@/components/generated/progress-rtl"
import { ProgressRtlExample } from "@/components/generated/progress-rtl-example"
import { ProgressUpload } from "@/components/generated/progress-upload"

const meta = {
  tags: ["ai-generated"],
  component: Progress,
  parameters: { layout: "padded" },
} satisfies Meta<typeof Progress>

export default meta
type Story = StoryObj<typeof meta>

export const WithLabel: Story = {
  render: () => <ProgressWithLabel />,
  play: async ({ canvas }) => {
    const progress = canvas.getByRole("progressbar", { name: "Upload progress" })
    await expect(progress).toHaveAttribute("aria-valuenow", "56")
    await expect(canvas.getByText("56%")).toBeVisible()
  },
}

export const Indeterminate: Story = {
  render: () => (
    <Progress aria-label="Preparing upload" value={null}>
      <ProgressValue>{(formatted, value) => value === null ? formatted : value}</ProgressValue>
    </Progress>
  ),
  play: async ({ canvas }) => {
    const progress = canvas.getByRole("progressbar", { name: "Preparing upload" })
    await expect(progress).not.toHaveAttribute("aria-valuenow")
    await expect(canvas.getByText("indeterminate")).toBeVisible()
  },
}

export const Controlled: Story = {
  render: () => <ProgressUpload />,
  play: async ({ canvas, userEvent }) => {
    const progress = canvas.getByRole("progressbar", { name: "Files uploaded" })
    canvas.getByRole("slider", { name: "Set uploaded files" }).focus()
    await expect(canvas.getByText("2 of 4 (50%)")).toBeVisible()
    await userEvent.keyboard("{Home}")
    await expect(progress).toHaveAttribute("aria-valuenow", "0")
    await expect(canvas.getByText("0 of 4 (0%)")).toBeVisible()
    await userEvent.keyboard("{End}")
    await expect(progress).toHaveAttribute("aria-valuenow", "4")
    await expect(canvas.getByText("4 of 4 (100%)")).toBeVisible()
  },
}

export const RightToLeft: Story = {
  render: () => <ProgressRtlExample />,
  play: async ({ canvas, userEvent }) => {
    await expect(canvas.getByRole("progressbar", { name: "تقدم الرفع" })).toHaveAttribute("dir", "rtl")
    await expect(canvas.getByText("٥٦%")).toBeVisible()
    await userEvent.selectOptions(canvas.getByRole("combobox", { name: "Language" }), "en")
    await expect(canvas.getByRole("progressbar", { name: "Upload progress" })).toHaveAttribute("dir", "ltr")
    await expect(canvas.getByText("56%")).toBeVisible()
  },
}

export const ArabicNumerals: Story = {
  render: () => (
    <div lang="ar-EG">
      <ProgressRtl />
    </div>
  ),
  play: async ({ canvas }) => {
    const progress = canvas.getByRole("progressbar", { name: "تقدم الرفع" })
    await expect(progress).toHaveAttribute("aria-valuetext", expect.stringContaining("٥٦"))
    await expect(canvas.getByText("٥٦%")).toBeVisible()
  },
}
