"use client"

import {
  Collapsible as CollapsiblePrimitive,
  CollapsiblePanel,
  CollapsibleTrigger as CollapsibleTriggerPrimitive,
} from "@ui-sdk/react/collapsible"
import { renderElement } from "@ui-sdk/react/primitive"
import type { ComponentProps } from "react"

function Collapsible(props: ComponentProps<typeof CollapsiblePrimitive>) {
  return <CollapsiblePrimitive data-slot="collapsible" {...props} />
}

function CollapsibleTrigger({
  render,
  ...props
}: ComponentProps<typeof CollapsibleTriggerPrimitive>) {
  return (
    <CollapsibleTriggerPrimitive
      {...props}
      render={(elementProps, state) =>
        renderElement(
          "button",
          {
            ...elementProps,
            "data-panel-open": state.open ? "" : undefined,
            "data-state": state.open ? "open" : "closed",
          },
          render,
          state,
        )
      }
    />
  )
}

function CollapsibleContent({ render, ...props }: ComponentProps<typeof CollapsiblePanel>) {
  return (
    <CollapsiblePanel
      {...props}
      render={(elementProps, state) =>
        renderElement("div", { ...elementProps, "data-slot": "collapsible-content" }, render, state)
      }
    />
  )
}

export { Collapsible, CollapsibleContent, CollapsibleTrigger }
