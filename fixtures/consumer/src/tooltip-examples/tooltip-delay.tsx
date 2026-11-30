import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/design/ui/tooltip"

export function TooltipDelay() {
  return (
    <TooltipProvider delay={1000} closeDelay={500}>
      <div className="flex gap-4">
        <button type="button">Before hints</button>
        <Tooltip>
          <TooltipTrigger>First hint</TooltipTrigger>
          <TooltipContent>First description</TooltipContent>
        </Tooltip>
        <Tooltip>
          <TooltipTrigger>Second hint</TooltipTrigger>
          <TooltipContent>Second description</TooltipContent>
        </Tooltip>
      </div>
    </TooltipProvider>
  )
}
