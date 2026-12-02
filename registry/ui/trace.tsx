"use client"

import {
  Collapsible as CollapsiblePrimitive,
  CollapsiblePanel,
  CollapsibleTrigger as CollapsibleTriggerPrimitive,
} from "@ui-sdk/react/collapsible"
import { renderElement } from "@ui-sdk/react/primitive"
import { cn } from "cn"
import { ChevronRightIcon } from "lucide-react"
import type { ComponentProps } from "react"

function Trace({ className, ...props }: ComponentProps<"div">) {
  return (
    <div
      data-slot="trace"
      className={cn(
        "flex w-full min-w-0 flex-col gap-2 *:has-[>[data-slot=trace-line]]:flex *:has-[>[data-slot=trace-line]]:w-fit *:has-[>[data-slot=trace-line]]:max-w-full *:has-[>[data-slot=trace-line]]:min-w-0 *:has-[>[data-slot=trace-line]]:rounded-md *:has-[>[data-slot=trace-line]]:text-left *:has-[>[data-slot=trace-line]]:outline-none *:has-[>[data-slot=trace-line]]:focus-visible:ring-3 *:has-[>[data-slot=trace-line]]:focus-visible:ring-ring/50",
        className,
      )}
      {...props}
    />
  )
}

function TraceLine({
  className,
  status,
  ...props
}: ComponentProps<"span"> & {
  status?: "running" | "error" | "pending"
}) {
  return (
    <span
      data-slot="trace-line"
      data-status={status}
      className={cn(
        "flex w-fit max-w-full min-w-0 items-center gap-2 text-sm text-muted-foreground transition-colors in-[a,button]:cursor-pointer in-[a:hover,button:hover]:text-foreground data-[status=error]:text-destructive data-[status=error]:in-[a:hover,button:hover]:text-destructive data-[status=pending]:opacity-60 motion-safe:data-[status=running]:*:data-[slot=trace-title]:shimmer",
        className,
      )}
      {...props}
    />
  )
}

function TraceIcon({ className, ...props }: ComponentProps<"span">) {
  return (
    <span
      data-slot="trace-icon"
      aria-hidden="true"
      className={cn(
        "flex size-4 shrink-0 items-center justify-center [&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-4 [[data-slot=trace-title]~&]:-ml-1",
        className,
      )}
      {...props}
    />
  )
}

function TraceTitle({ className, ...props }: ComponentProps<"span">) {
  return (
    <span
      data-slot="trace-title"
      className={cn("min-w-0 truncate", className)}
      {...props}
    />
  )
}

function TraceDescription({ className, ...props }: ComponentProps<"span">) {
  return (
    <span
      data-slot="trace-description"
      className={cn("shrink-0 text-muted-foreground/70 tabular-nums", className)}
      {...props}
    />
  )
}

type CollapsibleProps = ComponentProps<typeof CollapsiblePrimitive>
type TraceCollapsibleProps = Omit<CollapsibleProps, "open"> &
  (
    | { open?: undefined }
    | { open: boolean; onOpenChange: NonNullable<CollapsibleProps["onOpenChange"]> }
  )

function TraceCollapsible({
  "data-slot": slot = "trace-collapsible",
  className,
  render,
  ...props
}: TraceCollapsibleProps & { "data-slot"?: string }) {
  return (
    <CollapsiblePrimitive
      className={(state) =>
        cn("flex w-full min-w-0 flex-col", typeof className === "function" ? className(state) : className)
      }
      {...props}
      render={(elementProps, state) =>
        renderElement("div", { ...elementProps, "data-slot": slot }, render, state)
      }
    />
  )
}

function TraceCollapsibleTrigger({
  "data-slot": slot = "trace-collapsible-trigger",
  className,
  children,
  nativeButton = true,
  render,
  ...props
}: ComponentProps<typeof CollapsibleTriggerPrimitive> & {
  "data-slot"?: string
  nativeButton?: boolean
}) {
  return (
    <CollapsibleTriggerPrimitive
      className={(state) =>
        cn(
          "group/trace-collapsible-trigger flex w-fit max-w-full min-w-0 cursor-pointer items-center gap-1 rounded-md text-left text-muted-foreground transition-colors outline-none hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50 has-[[data-status=error]]:text-destructive",
          typeof className === "function" ? className(state) : className,
        )
      }
      {...props}
      render={(elementProps, state) =>
        renderElement(
          "button",
          {
            ...elementProps,
            type: !nativeButton && render ? props.type : elementProps.type,
            "data-slot": slot,
            "data-panel-open": state.open ? "" : undefined,
          },
          render,
          state,
        )
      }
    >
      {(state) => (
        <>
          {typeof children === "function" ? children(state) : children}
          <TraceIcon className="motion-safe:transition-transform group-aria-expanded/trace-collapsible-trigger:rotate-90">
            <ChevronRightIcon />
          </TraceIcon>
        </>
      )}
    </CollapsibleTriggerPrimitive>
  )
}

function TraceCollapsibleContent({
  "data-slot": slot = "trace-collapsible-content",
  className,
  children,
  render,
  ...props
}: ComponentProps<typeof CollapsiblePanel> & { "data-slot"?: string }) {
  return (
    <CollapsiblePanel
      className="h-(--collapsible-panel-height) min-w-0 overflow-hidden motion-safe:transition-[height] motion-safe:duration-200 data-ending-style:h-0 data-starting-style:h-0"
      {...props}
      render={(elementProps, state) =>
        renderElement("div", { ...elementProps, "data-slot": slot }, render, state)
      }
    >
      {(state) => (
        <div
          data-slot="trace-collapsible-content-inner"
          className={cn(
            "mt-2 mb-1 ml-[calc(--spacing(2)-1px)] min-w-0 border-l pr-1 pl-4 leading-relaxed wrap-break-word text-muted-foreground",
            typeof className === "function" ? className(state) : className,
          )}
        >
          {typeof children === "function" ? children(state) : children}
        </div>
      )}
    </CollapsiblePanel>
  )
}

export {
  Trace,
  TraceLine,
  TraceIcon,
  TraceTitle,
  TraceDescription,
  TraceCollapsible,
  TraceCollapsibleTrigger,
  TraceCollapsibleContent,
}
