import type { Meta, StoryObj } from "@storybook/nextjs-vite"
import { expect } from "storybook/test"

import { Slider } from "@/components/generated/slider"
import { SliderControlled } from "@/components/generated/slider-controlled"
import { SliderDemo } from "@/components/generated/slider-demo"
import { SliderDisabled } from "@/components/generated/slider-disabled"
import { SliderMultiple } from "@/components/generated/slider-multiple"
import { SliderRange } from "@/components/generated/slider-range"
import { SliderRtlExample } from "@/components/generated/slider-rtl-example"
import { SliderVertical } from "@/components/generated/slider-vertical"

const meta = {
  tags: ["ai-generated"],
  component: Slider,
  decorators: [(Story) => <div className="w-80"><Story /></div>],
  parameters: { layout: "centered" },
} satisfies Meta<typeof Slider>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  render: () => <SliderDemo />,
  play: async ({ canvas, userEvent }) => {
    const thumb = canvas.getByRole("slider", { name: "Slider" })
    await expect(thumb).toHaveValue("75")
    await userEvent.tab()
    await expect(thumb).toHaveFocus()
    await userEvent.keyboard("{End}{ArrowRight}")
    await expect(thumb).toHaveValue("100")
  },
}

export const Range: Story = {
  render: () => <SliderRange />,
  play: async ({ canvas, userEvent }) => {
    const start = canvas.getByRole("slider", { name: "Slider 1" })
    const end = canvas.getByRole("slider", { name: "Slider 2" })
    await userEvent.tab()
    await expect(start).toHaveFocus()
    await userEvent.keyboard("{ArrowRight}")
    await expect(start).toHaveValue("30")
    await userEvent.tab()
    await expect(end).toHaveFocus()
    await expect(end).toHaveValue("50")
  },
}

export const MultipleThumbs: Story = {
  render: () => <SliderMultiple />,
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("slider", { name: "Slider 1" })).toHaveValue("10")
    await expect(canvas.getByRole("slider", { name: "Slider 2" })).toHaveValue("20")
    await expect(canvas.getByRole("slider", { name: "Slider 3" })).toHaveValue("70")
  },
}

export const Controlled: Story = {
  render: () => <SliderControlled />,
  play: async ({ canvas, userEvent }) => {
    await userEvent.tab()
    await userEvent.keyboard("{ArrowRight}")
    await expect(canvas.getByText("0.4, 0.7")).toBeVisible()
  },
}

export const Vertical: Story = {
  render: () => <SliderVertical />,
  play: async ({ canvas, userEvent }) => {
    const [thumb] = canvas.getAllByRole("slider")
    await expect(thumb).toHaveAttribute("aria-orientation", "vertical")
    await userEvent.tab()
    await userEvent.keyboard("{ArrowUp}")
    await expect(thumb).toHaveValue("51")
  },
}

export const Disabled: Story = {
  render: () => <SliderDisabled />,
  play: async ({ canvas, userEvent }) => {
    const thumb = canvas.getByRole("slider")
    await userEvent.tab()
    await expect(thumb).not.toHaveFocus()
    await expect(thumb).toBeDisabled()
    await expect(thumb).toHaveValue("50")
  },
}

export const RightToLeft: Story = {
  render: () => <SliderRtlExample />,
  play: async ({ canvas, userEvent }) => {
    const thumb = canvas.getByRole("slider")
    await userEvent.tab()
    await userEvent.tab()
    await expect(thumb).toHaveFocus()
    await userEvent.keyboard("{ArrowLeft}")
    await expect(thumb).toHaveValue("76")
    await userEvent.selectOptions(canvas.getByRole("combobox", { name: "Language" }), "en")
    await userEvent.tab()
    await userEvent.keyboard("{ArrowLeft}")
    await expect(thumb).toHaveValue("75")
  },
}
