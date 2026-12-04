import type { Meta, StoryObj } from "@storybook/nextjs-vite"
import { expect, waitFor, within } from "storybook/test"

import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/generated/select"
import { SelectAlignItem } from "@/components/generated/select-align-item"
import { SelectDemo } from "@/components/generated/select-demo"
import { SelectDisabled } from "@/components/generated/select-disabled"
import { SelectGroups } from "@/components/generated/select-groups"
import { SelectInvalid } from "@/components/generated/select-invalid"
import { SelectRtlExample } from "@/components/generated/select-rtl-example"
import { SelectScrollable } from "@/components/generated/select-scrollable"

const meta = {
  title: "Components/Select",
  component: Select,
  parameters: { layout: "centered" },
} satisfies Meta<typeof Select>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  render: () => <SelectDemo />,
  play: async ({ canvas, userEvent }) => {
    const trigger = canvas.getByRole("combobox")
    await expect(trigger).toHaveTextContent("Select a fruit")
    await userEvent.tab()
    await expect(trigger).toHaveFocus()
    await userEvent.keyboard("{Enter}")
    const list = await canvas.findByRole("listbox")
    await userEvent.click(within(list).getByRole("option", { name: "Banana" }))
    await expect(trigger).toHaveTextContent("Banana")
    await waitFor(() => expect(trigger).toHaveFocus())

    await userEvent.keyboard("{ArrowDown}")
    const reopenedList = await canvas.findByRole("listbox")
    await userEvent.keyboard("{Home}")
    await waitFor(() => expect(within(reopenedList).getByRole("option", { name: "Select a fruit" })).toHaveFocus())
    await userEvent.keyboard("{Enter}")
    await expect(trigger).toHaveTextContent("Select a fruit")
  },
}

export const RichOptions: Story = {
  render: () => (
    <Select>
      <SelectTrigger aria-label="Plan">
        <SelectValue placeholder="Choose a plan" />
      </SelectTrigger>
      <SelectContent>
        <SelectItem value="basic">Basic</SelectItem>
        <SelectItem value="pro">
          <span aria-hidden>★</span>
          <strong>Professional</strong>
        </SelectItem>
      </SelectContent>
    </Select>
  ),
  play: async ({ canvas, userEvent }) => {
    const trigger = canvas.getByRole("combobox", { name: "Plan" })
    await userEvent.click(trigger)
    const list = await canvas.findByRole("listbox")
    const option = within(list).getByRole("option", { name: "Professional" })
    await expect(within(option).getByText("Professional", { selector: "strong" })).toBeVisible()
    await userEvent.keyboard("p")
    await waitFor(() => expect(option).toHaveFocus())
    await userEvent.keyboard("{Enter}")
    await expect(trigger).toHaveTextContent("Professional")
  },
}

export const FormattedValue: Story = {
  render: () => {
    const plans: Record<string, string> = { basic: "Basic plan", pro: "Professional plan" }

    return (
      <Select>
        <SelectTrigger aria-label="Plan">
          <SelectValue>{(value) => value === null ? "Choose a plan" : plans[value]}</SelectValue>
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="basic">Basic</SelectItem>
          <SelectItem value="pro">Professional</SelectItem>
        </SelectContent>
      </Select>
    )
  },
  play: async ({ canvas, userEvent }) => {
    const trigger = canvas.getByRole("combobox", { name: "Plan" })
    await expect(trigger).toHaveTextContent("Choose a plan")
    await userEvent.click(trigger)
    const list = await canvas.findByRole("listbox")
    await userEvent.click(within(list).getByRole("option", { name: "Professional" }))
    await expect(trigger).toHaveTextContent("Professional plan")
  },
}

export const Alignment: Story = {
  render: () => <SelectAlignItem />,
  play: async ({ canvas, userEvent }) => {
    const toggle = canvas.getByRole("switch", { name: "Align Item" })
    await expect(toggle).toBeChecked()
    await userEvent.click(toggle)
    await userEvent.click(canvas.getByRole("combobox"))
    const list = await canvas.findByRole("listbox")
    const popup = list.closest('[data-slot="select-content"]')
    await expect(popup).toHaveAttribute("data-align-trigger", "false")
    await expect(within(list).getByRole("option", { name: "Banana" })).toHaveAttribute("aria-selected", "true")
    await userEvent.keyboard("{Escape}")
  },
}

export const Groups: Story = {
  render: () => <SelectGroups />,
  play: async ({ canvas, userEvent }) => {
    await userEvent.tab()
    await userEvent.keyboard("{ArrowDown}")
    const list = await canvas.findByRole("listbox")
    await expect(within(list).getByRole("group", { name: "Fruits" })).toBeVisible()
    const vegetables = within(list).getByRole("group", { name: "Vegetables" })
    await userEvent.keyboard("c")
    await waitFor(() => expect(within(vegetables).getByRole("option", { name: "Carrot" })).toHaveFocus())
    await userEvent.keyboard("{Enter}")
    await expect(canvas.getByRole("combobox")).toHaveTextContent("Carrot")
  },
}

export const Scrollable: Story = {
  render: () => <SelectScrollable />,
  play: async ({ canvas, userEvent }) => {
    await userEvent.tab()
    await userEvent.keyboard("{Enter}")
    const list = await canvas.findByRole("listbox")
    await userEvent.keyboard("{End}")
    await waitFor(() => expect(within(list).getByRole("option", { name: "Chile Standard Time" })).toHaveFocus())
    await userEvent.keyboard("{Enter}")
    await expect(canvas.getByRole("combobox")).toHaveTextContent("Chile Standard Time")
  },
}

export const Disabled: Story = {
  render: () => <SelectDisabled />,
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("combobox")).toBeDisabled()
  },
}

export const Invalid: Story = {
  render: () => <SelectInvalid />,
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("combobox")).toBeInvalid()
    await expect(canvas.getByText("Please select a fruit.")).toBeVisible()
  },
}

export const RightToLeft: Story = {
  render: () => <SelectRtlExample />,
  play: async ({ canvas, userEvent }) => {
    const trigger = canvas.getByRole("combobox", { name: "اختر فاكهة" })
    await expect(trigger).toHaveAttribute("dir", "rtl")
    await userEvent.click(trigger)
    const list = await canvas.findByRole("listbox")
    await userEvent.click(within(list).getByRole("option", { name: /^موز$/ }))
    await expect(trigger).toHaveTextContent("موز")
    await userEvent.selectOptions(canvas.getByRole("combobox", { name: "Language" }), "en")
    await expect(trigger).toHaveTextContent("Banana")
  },
}
