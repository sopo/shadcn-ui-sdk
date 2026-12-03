import type { Meta, StoryObj } from "@storybook/nextjs-vite"
import { expect, waitFor } from "storybook/test"

import { ScrollArea, ScrollBar } from "@/components/generated/scroll-area"
import { ScrollAreaDemo } from "@/components/generated/scroll-area-demo"
import { ScrollAreaHorizontalDemo } from "@/components/generated/scroll-area-horizontal-demo"
import { ScrollAreaRtlExample } from "@/components/generated/scroll-area-rtl-example"

const meta = {
  tags: ["ai-generated"],
  component: ScrollArea,
  parameters: { layout: "centered" },
} satisfies Meta<typeof ScrollArea>

export default meta
type Story = StoryObj<typeof meta>

const viewportSelector = '[data-slot="scroll-area-viewport"]'
const thumbSelector = '[data-slot="scroll-area-thumb"]'

async function expectThumbToMove(thumb: HTMLElement, position: "top" | "left", scroll: () => void) {
  const initialPosition = thumb.getBoundingClientRect()[position]
  scroll()
  await waitFor(() => expect(thumb.getBoundingClientRect()[position]).toBeGreaterThan(initialPosition))
}

export const Vertical: Story = {
  render: () => <ScrollAreaDemo />,
  play: async ({ canvasElement, userEvent }) => {
    const viewport = canvasElement.querySelector<HTMLElement>(viewportSelector)!
    const thumb = canvasElement.querySelector<HTMLElement>(`${thumbSelector}[data-orientation="vertical"]`)!
    await waitFor(() => expect(thumb).toBeVisible())
    await userEvent.tab()
    await expect(viewport).toHaveFocus()

    await expectThumbToMove(thumb, "top", () => viewport.scrollTo(0, 200))
  },
}

export const Horizontal: Story = {
  render: () => <ScrollAreaHorizontalDemo />,
  play: async ({ canvasElement }) => {
    const viewport = canvasElement.querySelector<HTMLElement>(viewportSelector)!
    const thumb = canvasElement.querySelector<HTMLElement>(`${thumbSelector}[data-orientation="horizontal"]`)!
    await waitFor(() => expect(thumb).toBeVisible())

    await expectThumbToMove(thumb, "left", () => viewport.scrollTo(150, 0))
  },
}

export const BothAxes: Story = {
  render: () => (
    <div className="[&_[data-slot=scroll-area]]:h-48">
      <ScrollAreaHorizontalDemo />
    </div>
  ),
  play: async ({ canvasElement }) => {
    for (const orientation of ["horizontal", "vertical"]) {
      const thumb = canvasElement.querySelector(`${thumbSelector}[data-orientation="${orientation}"]`)
      await waitFor(() => expect(thumb).toBeVisible())
    }
  },
}

export const ContentFits: Story = {
  render: () => (
    <ScrollArea className="h-48 w-64 rounded-md border p-4">
      <p>No additional releases.</p>
      <ScrollBar orientation="horizontal" />
    </ScrollArea>
  ),
  play: async ({ canvasElement }) => {
    const thumbs = canvasElement.querySelectorAll(thumbSelector)
    for (const thumb of thumbs) {
      await expect(thumb).not.toBeVisible()
    }
  },
}

export const RightToLeft: Story = {
  render: () => <ScrollAreaRtlExample />,
  play: async ({ canvas, canvasElement, userEvent }) => {
    const viewport = canvasElement.querySelector(viewportSelector)!
    await expect(getComputedStyle(viewport).direction).toBe("rtl")
    await userEvent.selectOptions(canvas.getByRole("combobox", { name: "Language" }), "en")
    await expect(getComputedStyle(viewport).direction).toBe("ltr")
  },
}
