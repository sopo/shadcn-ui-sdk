import { Tooltip, TooltipContent, TooltipTrigger } from "@/design/ui/tooltip"

import { TooltipDelay } from "./tooltip-delay"
import { TooltipDemo } from "./tooltip-demo"
import { TooltipDisabled } from "./tooltip-disabled"
import { TooltipKeyboard } from "./tooltip-keyboard"
import { TooltipLanguageExample } from "./tooltip-rtl"
import { TooltipSides } from "./tooltip-sides"

export function TooltipExamples() {
  return (
    <main className="grid justify-items-start gap-4 p-6">
      <TooltipDemo />
      <TooltipDelay />
      <TooltipKeyboard />
      <TooltipDisabled />
      <section aria-label="Tooltip positioning" className="grid w-full justify-items-center gap-12 py-12">
        <TooltipSides />
        <Tooltip>
          <TooltipTrigger>Offset</TooltipTrigger>
          <TooltipContent side="bottom" sideOffset={12} align="start" alignOffset={6}>
            Offset description
          </TooltipContent>
        </Tooltip>
        <TooltipLanguageExample />
      </section>
    </main>
  )
}
