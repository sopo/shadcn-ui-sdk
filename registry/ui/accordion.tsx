"use client"

import {
  Accordion as AccordionPrimitive,
  AccordionHeader,
  AccordionItem as AccordionItemPrimitive,
  AccordionPanel,
  AccordionTrigger as AccordionTriggerPrimitive,
} from "@ui-sdk/react/accordion"
import { renderElement } from "@ui-sdk/react/primitive"
import { cn } from "cn"
import { ChevronDownIcon, ChevronUpIcon } from "lucide-react"
import { cloneElement, isValidElement, type ComponentProps } from "react"

function mergeClassName<State>(
  styles: string,
  className: string | ((state: State) => string | undefined) | undefined,
) {
  return typeof className === "function"
    ? (state: State) => cn(styles, className(state))
    : cn(styles, className)
}

function Accordion<Value extends string>({
  className,
  ...props
}: ComponentProps<typeof AccordionPrimitive<Value>>) {
  return (
    <AccordionPrimitive<Value>
      data-slot="accordion"
      className={mergeClassName("flex w-full flex-col", className)}
      {...props}
    />
  )
}

function AccordionItem({
  className,
  ...props
}: ComponentProps<typeof AccordionItemPrimitive<string>>) {
  return (
    <AccordionItemPrimitive
      data-slot="accordion-item"
      className={mergeClassName("not-last:border-b", className)}
      {...props}
    />
  )
}

function AccordionTrigger({
  className,
  children,
  render,
  ...props
}: ComponentProps<typeof AccordionTriggerPrimitive>) {
  // Register a custom trigger ID before the primitive links the panel.
  const renderId = isValidElement<{ id?: string }>(render) ? render.props.id : undefined

  return (
    <AccordionHeader className="flex">
      <AccordionTriggerPrimitive
        data-slot="accordion-trigger"
        className={mergeClassName(
          "group/accordion-trigger relative flex min-w-0 flex-1 items-start justify-between gap-2 rounded-md border border-transparent py-4 text-start text-sm font-medium transition-all outline-none hover:underline focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:after:border-ring aria-disabled:pointer-events-none aria-disabled:opacity-50 **:data-[slot=accordion-trigger-icon]:ms-auto **:data-[slot=accordion-trigger-icon]:size-4 **:data-[slot=accordion-trigger-icon]:text-muted-foreground",
          className,
        )}
        {...props}
        id={renderId ?? props.id}
        render={(elementProps, state) => {
          const element = renderElement("button", elementProps, render, state)
          return element.type === "button" && state.disabled
            ? cloneElement(element, { disabled: true })
            : element
        }}
      >
        {(state) => (
          <>
            {typeof children === "function" ? children(state) : children}
            <ChevronDownIcon
              aria-hidden="true"
              data-slot="accordion-trigger-icon"
              className="pointer-events-none shrink-0 group-aria-expanded/accordion-trigger:hidden"
            />
            <ChevronUpIcon
              aria-hidden="true"
              data-slot="accordion-trigger-icon"
              className="pointer-events-none hidden shrink-0 group-aria-expanded/accordion-trigger:inline"
            />
          </>
        )}
      </AccordionTriggerPrimitive>
    </AccordionHeader>
  )
}

function AccordionContent({
  className,
  children,
  render,
  ...props
}: ComponentProps<typeof AccordionPanel>) {
  return (
    <AccordionPanel
      className="h-(--accordion-panel-height) overflow-hidden text-sm motion-safe:transition-[height] motion-safe:duration-200 data-ending-style:h-0 data-starting-style:h-0"
      {...props}
      render={(elementProps, state) =>
        renderElement("div", { ...elementProps, "data-slot": "accordion-content" }, render, state)
      }
    >
      {(state) => (
        <div
          className={cn(
            "pt-0 pb-4 [&_a]:underline [&_a]:underline-offset-3 [&_a]:hover:text-foreground [&_p:not(:last-child)]:mb-4",
            typeof className === "function" ? className(state) : className,
          )}
        >
          {typeof children === "function" ? children(state) : children}
        </div>
      )}
    </AccordionPanel>
  )
}

export { Accordion, AccordionContent, AccordionItem, AccordionTrigger }
