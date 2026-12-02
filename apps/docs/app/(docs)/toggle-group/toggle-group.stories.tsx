import type { Meta, StoryObj } from "@storybook/nextjs-vite"
import { createAgent } from "@ui-sdk/react/agent"
import { createRef, useState } from "react"
import { expect, within } from "storybook/test"

import { ToggleGroup, ToggleGroupItem } from "@/components/generated/toggle-group"
import { ToggleGroupDisabled } from "@/components/generated/toggle-group-disabled"
import { ToggleGroupFontWeightSelector } from "@/components/generated/toggle-group-font-weight"
import { ToggleGroupKeyboard } from "@/components/generated/toggle-group-keyboard"
import { ToggleGroupRtlExample } from "@/components/generated/toggle-group-rtl-example"
import { ToggleGroupStyles } from "@/components/generated/toggle-group-styles"

const meta = {
  tags: ["ai-generated"],
  component: ToggleGroup,
  parameters: { layout: "centered" },
} satisfies Meta<typeof ToggleGroup>

export default meta
type Story = StoryObj<typeof meta>

const agent = createAgent()

export const MultipleSelection: Story = {
  render: function Render() {
    const [value, setValue] = useState<string[]>([])

    return (
      <div className="flex flex-col gap-2">
        <ToggleGroup aria-label="Text formatting" value={value} onValueChange={setValue} multiple>
          <ToggleGroupItem value="bold">Bold</ToggleGroupItem>
          <ToggleGroupItem value="italic">Italic</ToggleGroupItem>
        </ToggleGroup>
        <output aria-label="Selected values">{value.join(", ")}</output>
      </div>
    )
  },
  play: async ({ canvas, userEvent }) => {
    const bold = canvas.getByRole("button", { name: "Bold" })
    const italic = canvas.getByRole("button", { name: "Italic" })
    await userEvent.tab()
    await expect(bold).toHaveFocus()
    await userEvent.keyboard("{ArrowRight}")
    await expect(italic).toHaveFocus()
    await expect(italic).toHaveAttribute("aria-pressed", "false")
    await userEvent.keyboard("{Enter}")
    await expect(italic).toHaveAttribute("aria-pressed", "true")
    await userEvent.keyboard("{ArrowLeft}")
    await expect(bold).toHaveFocus()
    await userEvent.keyboard(" ")
    await expect(bold).toHaveAttribute("aria-pressed", "true")
    await expect(italic).toHaveAttribute("aria-pressed", "true")
    await expect(canvas.getByRole("status", { name: "Selected values" })).toHaveTextContent("bold, italic")

    const target = agent.snapshot().find(({ component, label, offPage }) =>
      component === "toggle" && label === "Italic" && !offPage,
    )
    if (!target) throw new Error("Expected the agent to find Italic")
    await expect(target.actions).toContain("setPressed")
    const result = await agent.act({ steps: [{ ref: target.ref, action: "setPressed", args: [false] }] })
    await expect(result.ok, result.error?.message).toBe(true)
    await expect(bold).toHaveAttribute("aria-pressed", "true")
    await expect(italic).toHaveAttribute("aria-pressed", "false")
  },
}

const elementGroupRef = createRef<HTMLElement>()
const functionGroupRef = createRef<HTMLDivElement>()
const elementItemRef = createRef<HTMLButtonElement>()
const functionItemRef = createRef<HTMLButtonElement>()

export const CustomRender: Story = {
  render: () => (
    <div className="flex flex-col gap-2">
      <ToggleGroup aria-label="Element group" render={<section ref={elementGroupRef} />}>
        <ToggleGroupItem value="bold" render={<button ref={elementItemRef} />}>
          Bold
        </ToggleGroupItem>
        <ToggleGroupItem
          value="italic"
          ref={functionItemRef}
          render={(props, state) => <button {...props} data-active={state.pressed} />}
        >
          Italic
        </ToggleGroupItem>
      </ToggleGroup>
      <ToggleGroup
        aria-label="Function group"
        ref={functionGroupRef}
        render={(props) => <div {...props} />}
      >
        <ToggleGroupItem value="underline">Underline</ToggleGroupItem>
      </ToggleGroup>
    </div>
  ),
  play: async ({ canvas, userEvent }) => {
    const elementGroup = canvas.getByRole("group", { name: "Element group" })
    const functionGroup = canvas.getByRole("group", { name: "Function group" })
    const bold = within(elementGroup).getByRole("button", { name: "Bold" })
    const italic = within(elementGroup).getByRole("button", { name: "Italic" })

    await expect(elementGroup).toHaveAttribute("data-slot", "toggle-group")
    await expect(functionGroup).toHaveAttribute("data-slot", "toggle-group")
    await expect(bold).toHaveAttribute("data-slot", "toggle-group-item")
    await expect(italic).toHaveAttribute("data-slot", "toggle-group-item")
    await expect(elementGroupRef.current).toBe(elementGroup)
    await expect(functionGroupRef.current).toBe(functionGroup)
    await expect(elementItemRef.current).toBe(bold)
    await expect(functionItemRef.current).toBe(italic)

    await userEvent.click(bold)
    await expect(bold).toHaveAttribute("aria-pressed", "true")
    await userEvent.keyboard("{ArrowRight}")
    await expect(italic).toHaveFocus()
    await userEvent.keyboard("{Enter}")
    await expect(bold).toHaveAttribute("aria-pressed", "false")
    await expect(italic).toHaveAttribute("aria-pressed", "true")
    await expect(italic).toHaveAttribute("data-active", "true")
  },
}

export const GroupStyles: Story = {
  render: () => <ToggleGroupStyles />,
  play: async ({ canvas }) => {
    const spaced = canvas.getByRole("group", { name: "Spaced" })
    const connected = canvas.getByRole("group", { name: "Connected" })
    const items = within(connected)
    const first = items.getByRole("button", { name: "First" })
    const middle = items.getByRole("button", { name: "Middle" })
    const last = items.getByRole("button", { name: "Last" })
    await expect(getComputedStyle(spaced).columnGap).toBe("8px")
    await expect(getComputedStyle(connected).columnGap).toBe("0px")
    await expect(getComputedStyle(first).height).toBe("32px")
    await expect(getComputedStyle(middle).borderInlineStartWidth).toBe("0px")
    await expect(getComputedStyle(last).borderTopWidth).toBe("0px")
    await expect(getComputedStyle(last).height).toBe("40px")
  },
}

export const Vertical: Story = {
  render: () => <ToggleGroupKeyboard />,
  play: async ({ canvas, userEvent }) => {
    const draft = canvas.getByRole("button", { name: "Draft" })
    const review = canvas.getByRole("button", { name: "In review" })
    const published = canvas.getByRole("button", { name: "Published" })
    await userEvent.tab()
    await expect(draft).toHaveFocus()
    await userEvent.keyboard("{ArrowDown}")
    await expect(review).toHaveFocus()
    await expect(review).toHaveAttribute("aria-disabled", "true")
    await userEvent.keyboard(" ")
    await expect(review).toHaveAttribute("aria-pressed", "false")
    await expect(draft).toHaveAttribute("aria-pressed", "true")
    await userEvent.keyboard("{ArrowDown}")
    await expect(published).toHaveFocus()
    await expect(published).toHaveAttribute("aria-pressed", "false")
    await userEvent.keyboard("{Enter}")
    await expect(draft).toHaveAttribute("aria-pressed", "false")
    await expect(published).toHaveAttribute("aria-pressed", "true")
  },
}

export const Disabled: Story = {
  render: () => <ToggleGroupDisabled />,
  play: async ({ canvas, userEvent }) => {
    const bold = canvas.getByRole("button", { name: "Toggle bold" })
    await expect(bold).toHaveAttribute("aria-disabled", "true")
    await userEvent.tab()
    await expect(bold).toHaveFocus()
    await userEvent.keyboard(" ")
    await expect(bold).toHaveAttribute("aria-pressed", "false")
  },
}

export const Controlled: Story = {
  render: () => <ToggleGroupFontWeightSelector />,
  play: async ({ canvas, userEvent }) => {
    const normal = canvas.getByRole("button", { name: "Normal" })
    const bold = canvas.getByRole("button", { name: "Bold" })
    await expect(normal).toHaveAttribute("aria-pressed", "true")
    await userEvent.click(bold)
    await expect(normal).toHaveAttribute("aria-pressed", "false")
    await expect(bold).toHaveAttribute("aria-pressed", "true")
    await expect(canvas.getByText("font-bold", { exact: true })).toBeVisible()
  },
}

export const RightToLeft: Story = {
  render: () => <ToggleGroupRtlExample />,
  play: async ({ canvas, userEvent }) => {
    const list = canvas.getByRole("button", { name: "قائمة" })
    const grid = canvas.getByRole("button", { name: "شبكة" })
    await userEvent.click(grid)
    await userEvent.keyboard("{ArrowRight}")
    await expect(list).toHaveFocus()
    await expect(list).toHaveAttribute("aria-pressed", "false")
    await expect(grid).toHaveAttribute("aria-pressed", "true")
  },
}
