import { Button } from "@/design/ui/stock-button"
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/design/ui/tooltip"

export function TooltipDemo() {
  return (
    <Tooltip>
      <TooltipTrigger render={<Button variant="outline" />}>
        Hover
      </TooltipTrigger>
      <TooltipContent>
        <p>Add to library</p>
      </TooltipContent>
    </Tooltip>
  )
}
