import { copyFile, mkdir, readFile, writeFile } from "node:fs/promises"

const output = new URL("../components/generated/", import.meta.url)
const fixture = new URL("../../../fixtures/consumer/src/", import.meta.url)

async function generateRegistryComponent(name) {
  const item = JSON.parse(
    await readFile(new URL(`../public/r/${name}.json`, import.meta.url), "utf8"),
  )
  const component = item.files.find((file) => file.target === `@ui/${name}.tsx`)
  if (typeof component?.content !== "string") {
    throw new Error(`The ${name} registry item has no component source`)
  }
  const source = component.content
    .replaceAll('from "@/components/ui/button"', 'from "./stock-button"')
    .replaceAll('from "@/components/ui/dialog"', 'from "./stock-dialog"')
    .replaceAll('from "@/components/ui/label"', 'from "./stock-label"')
    .replaceAll('from "@/components/ui/separator"', 'from "./stock-separator"')
    .replaceAll('from "@/components/ui/input-group"', 'from "./input-group"')
    .replaceAll('from "@/components/ui/toggle"', 'from "./toggle"')
  await writeFile(new URL(`${name}.tsx`, output), source)
}

async function generateCompanion(name) {
  const filename = `${name}.tsx`
  const source = await readFile(new URL(`design/ui/${filename}`, fixture), "utf8")
  await writeFile(
    new URL(filename, output),
    source.replaceAll('from "@/design/ui/', 'from "./'),
  )
}

async function generateExamples(name, filenames, stockComponents = []) {
  const exportName = name.replace(/-([a-z])/g, (_, letter) => letter.toUpperCase())
  const examples = await Promise.all(
    filenames.map(async (filename) => {
      const source = (await readFile(new URL(`${name}-examples/${filename}`, fixture), "utf8"))
        .replaceAll('from "../shared-examples/', 'from "./')
      const preview = source.replaceAll('from "@/design/ui/', 'from "./')
      await writeFile(
        new URL(filename, output),
        name === "field" ? preview : preview.replaceAll('from "./field"', 'from "./stock-field"'),
      )
      const example = source
        .replaceAll('from "@/design/ui/stock-', 'from "@/design/ui/')
        .replaceAll('from "@/design/ui/', 'from "@/components/ui/')
      const companions = stockComponents.filter((component) =>
        example.includes(`from "@/components/ui/${component}"`),
      )
      const installComment = companions.length
        ? `// pnpm dlx shadcn@latest add ${companions.join(" ")}\n\n`
        : ""
      return [filename, installComment + example]
    }),
  )
  await writeFile(
    new URL(`${name}-example-code.ts`, output),
    `export const ${exportName}ExampleCode = ${JSON.stringify(Object.fromEntries(examples), null, 2)}\n`,
  )
}

const registry = JSON.parse(
  await readFile(new URL("../public/r/registry.json", import.meta.url), "utf8"),
)

await mkdir(output, { recursive: true })
await Promise.all([
  ...registry.items
    .filter((item) => item.type === "registry:ui")
    .map((item) => generateRegistryComponent(item.name)),
  ...["card", "code-block", "input-group", "item", "kbd", "stock-avatar", "stock-button", "stock-checkbox", "stock-dialog", "stock-dropdown-menu", "stock-field", "stock-input", "stock-label", "stock-radio-group", "stock-select", "stock-separator", "stock-sheet", "stock-slider", "stock-switch", "stock-tabs", "stock-textarea", "table"].map(generateCompanion),
  generateExamples("accordion", [
    "accordion-basic.tsx",
    "accordion-borders.tsx",
    "accordion-card.tsx",
    "accordion-controlled.tsx",
    "accordion-demo.tsx",
    "accordion-disabled.tsx",
    "accordion-multiple.tsx",
    "accordion-rtl-example.tsx",
    "accordion-rtl.tsx",
  ]),
  generateExamples("alert-dialog", [
    "alert-dialog-basic.tsx",
    "alert-dialog-confirmation.tsx",
    "alert-dialog-demo.tsx",
    "alert-dialog-destructive.tsx",
    "alert-dialog-media.tsx",
    "alert-dialog-portal.tsx",
    "alert-dialog-rtl-example.tsx",
    "alert-dialog-rtl.tsx",
    "alert-dialog-small-media.tsx",
    "alert-dialog-small.tsx",
  ]),
  generateExamples("avatar", [
    "avatar-badge-icon.tsx",
    "avatar-badge-sizes.tsx",
    "avatar-badge.tsx",
    "avatar-basic.tsx",
    "avatar-dropdown.tsx",
    "avatar-fallback.tsx",
    "avatar-group-count.tsx",
    "avatar-group-icon.tsx",
    "avatar-group.tsx",
    "avatar-rtl.tsx",
    "avatar-sizes.tsx",
  ]),
  generateExamples("checkbox", ["checkbox-form.tsx", "checkbox-invalid.tsx", "checkbox-table.tsx"]),
  generateExamples("collapsible", [
    "collapsible-basic.tsx",
    "collapsible-controlled.tsx",
    "collapsible-demo.tsx",
    "collapsible-file-tree.tsx",
    "collapsible-rtl-example.tsx",
    "collapsible-rtl.tsx",
    "collapsible-settings.tsx",
  ]),
  generateExamples("combobox", [
    "combobox-auto-highlight.tsx",
    "combobox-basic.tsx",
    "combobox-clear.tsx",
    "combobox-custom-items.tsx",
    "combobox-disabled.tsx",
    "combobox-groups.tsx",
    "combobox-input-group.tsx",
    "combobox-invalid.tsx",
    "combobox-multiple.tsx",
    "combobox-popup.tsx",
    "combobox-rtl-example.tsx",
    "combobox-rtl.tsx",
  ]),
  generateExamples("command", [
    "command-actions.tsx",
    "command-basic.tsx",
    "command-demo.tsx",
    "command-groups.tsx",
    "command-rtl-example.tsx",
    "command-rtl.tsx",
    "command-scrollable.tsx",
    "command-shortcuts.tsx",
  ], ["button"]),
  generateExamples("context-menu", [
    "context-menu-basic.tsx",
    "context-menu-checkboxes.tsx",
    "context-menu-demo.tsx",
    "context-menu-destructive.tsx",
    "context-menu-groups.tsx",
    "context-menu-icons.tsx",
    "context-menu-radio.tsx",
    "context-menu-rtl-example.tsx",
    "context-menu-rtl.tsx",
    "context-menu-shortcuts.tsx",
    "context-menu-sides.tsx",
    "context-menu-submenu.tsx",
  ]),
  generateExamples("dialog", [
    "dialog-close-button.tsx",
    "dialog-demo.tsx",
    "dialog-no-close-button.tsx",
    "dialog-portal-example.tsx",
    "dialog-rtl-example.tsx",
    "dialog-rtl.tsx",
    "dialog-scrollable-content.tsx",
    "dialog-sticky-footer.tsx",
  ], ["field", "input", "label"]),
  generateExamples("dropdown-menu", [
    "dropdown-menu-avatar.tsx",
    "dropdown-menu-basic.tsx",
    "dropdown-menu-checkboxes.tsx",
    "dropdown-menu-checkboxes-icons.tsx",
    "dropdown-menu-complex.tsx",
    "dropdown-menu-demo.tsx",
    "dropdown-menu-destructive.tsx",
    "dropdown-menu-icons.tsx",
    "dropdown-menu-in-dialog.tsx",
    "dropdown-menu-inset.tsx",
    "dropdown-menu-radio-group.tsx",
    "dropdown-menu-radio-icons.tsx",
    "dropdown-menu-rtl-example.tsx",
    "dropdown-menu-rtl.tsx",
    "dropdown-menu-shortcuts.tsx",
    "dropdown-menu-sides.tsx",
    "dropdown-menu-submenu.tsx",
  ]),
  generateExamples("field", [
    "field-checkbox.tsx",
    "field-choice-card.tsx",
    "field-demo.tsx",
    "field-group.tsx",
    "field-input.tsx",
    "field-responsive.tsx",
    "field-select.tsx",
    "field-validation.tsx",
  ], ["button", "checkbox", "input", "radio-group", "select", "textarea"]),
  generateExamples("hover-card", [
    "hover-card-demo.tsx",
    "hover-card-link.tsx",
    "hover-card-rtl-example.tsx",
    "hover-card-rtl.tsx",
    "hover-card-sides.tsx",
  ], ["button"]),
  generateExamples("input", [
    "input-disabled.tsx",
    "input-field.tsx",
    "input-file.tsx",
    "input-form.tsx",
    "input-input-group.tsx",
    "input-invalid.tsx",
    "input-required.tsx",
  ], ["button", "field", "input-group"]),
  generateExamples("label", [
    "label-demo.tsx",
    "label-disabled.tsx",
    "label-disabled-peer.tsx",
    "label-in-field.tsx",
    "label-rtl-example.tsx",
    "label-rtl.tsx",
    "label-with-checkbox.tsx",
    "label-with-input.tsx",
    "label-with-textarea.tsx",
    "label-wrapped.tsx",
  ], ["checkbox", "field", "input", "textarea"]),
  copyFile(new URL("label-examples/label-examples.ts", fixture), new URL("label-examples.ts", output)),
  generateExamples("popover", [
    "popover-alignments.tsx",
    "popover-basic.tsx",
    "popover-demo.tsx",
    "popover-form.tsx",
    "popover-rtl-example.tsx",
    "popover-rtl.tsx",
  ], ["button", "field", "input", "label"]),
  generateExamples("progress", [
    "progress-controlled.tsx",
    "progress-demo.tsx",
    "progress-file-upload-list.tsx",
    "progress-label.tsx",
    "progress-rtl-example.tsx",
    "progress-rtl.tsx",
    "progress-upload.tsx",
  ], ["item", "slider"]),
  generateExamples("radio-group", [
    "radio-group-choice-card.tsx",
    "radio-group-demo.tsx",
    "radio-group-description.tsx",
    "radio-group-disabled.tsx",
    "radio-group-fieldset.tsx",
    "radio-group-form.tsx",
    "radio-group-invalid.tsx",
    "radio-group-rtl-example.tsx",
    "radio-group-rtl.tsx",
  ], ["label", "field"]),
  generateExamples("resizable", [
    "resizable-controlled.tsx",
    "resizable-demo.tsx",
    "resizable-horizontal.tsx",
    "resizable-nested.tsx",
    "resizable-rtl-example.tsx",
    "resizable-rtl.tsx",
    "resizable-vertical.tsx",
    "resizable-with-handle.tsx",
  ]),
  generateExamples("scroll-area", [
    "scroll-area-demo.tsx",
    "scroll-area-horizontal-demo.tsx",
    "scroll-area-image.tsx",
    "scroll-area-rtl-example.tsx",
    "scroll-area-rtl.tsx",
  ], ["separator"]),
  generateExamples("select", [
    "select-align-item.tsx",
    "select-demo.tsx",
    "select-disabled.tsx",
    "select-groups.tsx",
    "select-invalid.tsx",
    "select-rtl-example.tsx",
    "select-rtl.tsx",
    "select-scrollable.tsx",
  ], ["field", "switch"]),
  generateExamples("separator", [
    "separator-decorative.tsx",
    "separator-demo.tsx",
    "separator-list.tsx",
    "separator-menu.tsx",
    "separator-rtl-example.tsx",
    "separator-rtl.tsx",
    "separator-vertical.tsx",
  ]),
  generateExamples("shared", ["language-selector.tsx"]),
  generateExamples("sheet", [
    "sheet-demo.tsx",
    "sheet-no-close-button.tsx",
    "sheet-rtl-example.tsx",
    "sheet-rtl.tsx",
    "sheet-side.tsx",
  ], ["field", "input", "label"]),
  generateExamples("slider", [
    "slider-controlled.tsx",
    "slider-demo.tsx",
    "slider-disabled.tsx",
    "slider-multiple.tsx",
    "slider-range.tsx",
    "slider-rtl-example.tsx",
    "slider-rtl.tsx",
    "slider-vertical.tsx",
  ], ["label"]),
  generateExamples("switch", [
    "switch-choice-card.tsx",
    "switch-demo.tsx",
    "switch-description.tsx",
    "switch-disabled.tsx",
    "switch-form.tsx",
    "switch-invalid.tsx",
    "switch-rtl.tsx",
    "switch-rtl-example.tsx",
    "switch-sizes.tsx",
  ]),
  generateExamples("tabs", [
    "tabs-controlled.tsx",
    "tabs-demo.tsx",
    "tabs-disabled.tsx",
    "tabs-icons.tsx",
    "tabs-line.tsx",
    "tabs-rtl-example.tsx",
    "tabs-rtl.tsx",
    "tabs-vertical.tsx",
  ], ["card"]),
  generateExamples("textarea", [
    "textarea-button.tsx",
    "textarea-demo.tsx",
    "textarea-disabled.tsx",
    "textarea-field.tsx",
    "textarea-form.tsx",
    "textarea-invalid.tsx",
    "textarea-rtl-example.tsx",
    "textarea-rtl.tsx",
  ], ["field", "button"]),
  generateExamples("toast", [
    "toast-demo.tsx",
    "toast-promise.tsx",
    "toast-types.tsx",
  ]),
  generateExamples("toggle", [
    "toggle-controlled.tsx",
    "toggle-demo.tsx",
    "toggle-disabled.tsx",
    "toggle-icon.tsx",
    "toggle-outline.tsx",
    "toggle-rtl-example.tsx",
    "toggle-rtl.tsx",
    "toggle-sizes.tsx",
    "toggle-text.tsx",
  ]),
  generateExamples("toggle-group", [
    "toggle-group-demo.tsx",
    "toggle-group-disabled.tsx",
    "toggle-group-font-weight.tsx",
    "toggle-group-keyboard.tsx",
    "toggle-group-outline.tsx",
    "toggle-group-rtl-example.tsx",
    "toggle-group-rtl.tsx",
    "toggle-group-sizes.tsx",
    "toggle-group-spacing.tsx",
    "toggle-group-styles.tsx",
    "toggle-group-vertical.tsx",
  ], ["field"]),
  generateExamples("tooltip", [
    "tooltip-demo.tsx",
    "tooltip-disabled.tsx",
    "tooltip-keyboard.tsx",
    "tooltip-rtl.tsx",
    "tooltip-sides.tsx",
  ]),
  generateExamples("trace", [
    "trace-collapsible.tsx",
    "trace-description.tsx",
    "trace-dialog.tsx",
    "trace-link.tsx",
    "trace-open.tsx",
    "trace-sheet.tsx",
    "trace-static.tsx",
    "trace-status.tsx",
    "trace-turn.tsx",
  ], ["button", "code-block", "dialog", "sheet"]),
])
