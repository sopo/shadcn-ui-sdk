import { ButtonBehavior } from "./button-behavior"
import { useState } from "react"
import { createRoot } from "react-dom/client"
import { Button } from "@/design/ui/button"
import { AccordionExamples } from "./accordion-examples"
import { AlertDialogExamples } from "./alert-dialog-examples"
import { AvatarExamples } from "./avatar-examples"
import { ButtonExamples } from "./button-examples"
import { CheckboxForm } from "./checkbox-examples/checkbox-form"
import { CheckboxInvalid } from "./checkbox-examples/checkbox-invalid"
import { CheckboxTable } from "./checkbox-examples/checkbox-table"
import { ComboboxExamples } from "./combobox-examples"
import { CollapsibleExamples } from "./collapsible-examples"
import { CommandExamples } from "./command-examples"
import { ContextMenuExamples } from "./context-menu-examples"
import { DialogExamples } from "./dialog-examples"
import { DropdownMenuExamples } from "./dropdown-menu-examples"
import { FieldExamples } from "./field-examples"
import { HoverCardExamples } from "./hover-card-examples"
import { InputExamples } from "./input-examples"
import { LabelExamples } from "./label-examples"
import { PopoverExamples } from "./popover-examples"
import { ProgressExamples } from "./progress-examples"
import { RadioGroupExamples } from "./radio-group-examples"
import { ResizableExamples } from "./resizable-examples"
import { ScrollAreaExamples } from "./scroll-area-examples"
import { SelectExamples } from "./select-examples"
import { SeparatorExamples } from "./separator-examples"
import { SheetExamples } from "./sheet-examples"
import { SliderExamples } from "./slider-examples"
import { SwitchExamples } from "./switch-examples"
import { TabsExamples } from "./tabs-examples"
import { TextareaExamples } from "./textarea-examples"
import { ToastExamples } from "./toast-examples"
import { ToggleExamples } from "./toggle-examples"
import { ToggleGroupExamples } from "./toggle-group-examples"
import { TooltipExamples } from "./tooltip-examples"
import { TraceExamples } from "./trace-examples"
import "./index.css"

function Consumer() {
  const [activations, setActivations] = useState(0)

  return (
    <main className="grid justify-items-start gap-4 p-6">
      <ButtonBehavior />
      <Button onClick={() => setActivations((count) => count + 1)}>
        Count activation
      </Button>
      <output>Activations: {activations}</output>
      <ButtonExamples />
      <CheckboxForm />
      <CheckboxInvalid />
      <CheckboxTable />
    </main>
  )
}

function App() {
  switch (window.location.pathname) {
    case "/accordion":
      return <AccordionExamples />
    case "/alert-dialog":
      return <AlertDialogExamples />
    case "/avatar":
      return <AvatarExamples />
    case "/collapsible":
      return <CollapsibleExamples />
    case "/combobox":
      return <ComboboxExamples />
    case "/command":
      return <CommandExamples />
    case "/context-menu":
      return <ContextMenuExamples />
    case "/dialog":
      return <DialogExamples />
    case "/dropdown-menu":
      return <DropdownMenuExamples />
    case "/field":
      return <FieldExamples />
    case "/hover-card":
      return <HoverCardExamples />
    case "/input":
      return <InputExamples />
    case "/label":
      return <LabelExamples />
    case "/popover":
      return <PopoverExamples />
    case "/progress":
      return <ProgressExamples />
    case "/radio-group":
      return <RadioGroupExamples />
    case "/resizable":
      return <ResizableExamples />
    case "/scroll-area":
      return <ScrollAreaExamples />
    case "/select":
      return <SelectExamples />
    case "/separator":
      return <SeparatorExamples />
    case "/sheet":
      return <SheetExamples />
    case "/slider":
      return <SliderExamples />
    case "/switch":
      return <SwitchExamples />
    case "/tabs":
      return <TabsExamples />
    case "/textarea":
      return <TextareaExamples />
    case "/toast":
      return <ToastExamples />
    case "/toggle":
      return <ToggleExamples />
    case "/toggle-group":
      return <ToggleGroupExamples />
    case "/tooltip":
      return <TooltipExamples />
    case "/trace":
      return <TraceExamples />
    default:
      return <Consumer />
  }
}

createRoot(document.getElementById("root")!).render(<App />)
