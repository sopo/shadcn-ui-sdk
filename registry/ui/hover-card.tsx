"use client"

import {
  HoverCard as HoverCardPrimitive,
  HoverCardContent as HoverCardContentPrimitive,
  HoverCardTrigger as HoverCardTriggerPrimitive,
} from "@ui-sdk/react/hover-card"
import { mergeProps } from "@ui-sdk/react/primitive"
import { cn } from "cn"
import * as React from "react"
import { flushSync } from "react-dom"

type TriggerDelays = { delay?: number; closeDelay?: number }

type RootProps = React.ComponentProps<typeof HoverCardPrimitive>
type ActiveTrigger = TriggerDelays & { element: HTMLElement }
type TriggerContextValue = {
  activeTrigger: ActiveTrigger | null
  updateActiveTrigger: (trigger: ActiveTrigger) => void
}

const TriggerContext = React.createContext<TriggerContextValue | null>(null)
const controllerTriggers = new WeakMap<
  NonNullable<RootProps["controller"]>,
  TriggerContextValue["updateActiveTrigger"]
>()

function HoverCard({
  children,
  delay,
  closeDelay,
  controller,
  ...props
}: RootProps) {
  const [activeTrigger, setActiveTrigger] = React.useState<ActiveTrigger | null>(null)
  const updateActiveTrigger = React.useCallback((next: ActiveTrigger) => {
    // The primitive reads root timing during the same event that enters the trigger.
    flushSync(() => {
      setActiveTrigger((current) => (
        current?.element === next.element &&
        current.delay === next.delay &&
        current.closeDelay === next.closeDelay ? current : next
      ))
    })
  }, [])

  React.useLayoutEffect(() => {
    if (!controller) return

    controllerTriggers.set(controller, updateActiveTrigger)
    return () => {
      if (controllerTriggers.get(controller) === updateActiveTrigger) {
        controllerTriggers.delete(controller)
      }
    }
  }, [controller, updateActiveTrigger])

  return (
    <TriggerContext value={{ activeTrigger, updateActiveTrigger }}>
      <HoverCardPrimitive
        controller={controller}
        delay={activeTrigger?.delay ?? delay}
        closeDelay={activeTrigger?.closeDelay ?? closeDelay}
        {...props}
      >
        {children}
      </HoverCardPrimitive>
    </TriggerContext>
  )
}

type TriggerProps = React.ComponentProps<typeof HoverCardTriggerPrimitive> & TriggerDelays

function HoverCardTrigger({
  delay,
  closeDelay,
  controller,
  onPointerOverCapture,
  onFocusCapture,
  ...props
}: TriggerProps) {
  const triggerContext = React.useContext(TriggerContext)

  function activate(element: HTMLElement) {
    // A controller-connected trigger uses its mounted card before the nearest root.
    const connected = controller && controllerTriggers.get(controller)
    const update = connected ?? triggerContext?.updateActiveTrigger
    update?.({ element, delay, closeDelay })
  }

  return (
    <HoverCardTriggerPrimitive
      controller={controller}
      onPointerOverCapture={(event) => {
        onPointerOverCapture?.(event)
        if (!(event.relatedTarget instanceof Node && event.currentTarget.contains(event.relatedTarget))) {
          activate(event.currentTarget)
        }
      }}
      onFocusCapture={(event) => {
        onFocusCapture?.(event)
        activate(event.currentTarget)
      }}
      {...props}
    />
  )
}

const logicalSides = { "inline-start": "start", "inline-end": "end" } as const
type PrimitiveContentProps<Payload> = React.ComponentProps<typeof HoverCardContentPrimitive<Payload>>
type ContentProps<Payload> = Omit<PrimitiveContentProps<Payload>, "side"> & {
  side?: PrimitiveContentProps<Payload>["side"] | keyof typeof logicalSides
}

function HoverCardContent<Payload = unknown>({
  className,
  side = "bottom",
  sideOffset = 4,
  align = "center",
  alignOffset = 4,
  anchor,
  collisionPadding = 8,
  ...props
}: ContentProps<Payload>) {
  const placement = side === "inline-start" || side === "inline-end" ? logicalSides[side] : side
  const trigger = React.useContext(TriggerContext)?.activeTrigger?.element
  const [content, setContent] = React.useState<HTMLDivElement | null>(null)
  const [usePerpendicularSide, setUsePerpendicularSide] = React.useState(false)
  const canUsePerpendicularSide = placement !== "top" && placement !== "bottom" && anchor == null

  React.useLayoutEffect(() => {
    if (!canUsePerpendicularSide || !trigger || !content) {
      setUsePerpendicularSide(false)
      return
    }

    const updatePlacement = () => {
      if (!content.hasAttribute("data-open") || !trigger.hasAttribute("data-open")) {
        setUsePerpendicularSide(false)
        return
      }

      const bounds = trigger.getBoundingClientRect()
      const document = content.ownerDocument
      const viewport = document.defaultView?.visualViewport
      const left = viewport?.offsetLeft ?? 0
      const top = viewport?.offsetTop ?? 0
      const right = left + (viewport?.width ?? document.documentElement.clientWidth)
      const bottom = top + (viewport?.height ?? document.documentElement.clientHeight)
      const gap = sideOffset + collisionPadding
      const inlineRoom = Math.max(bounds.left - left, right - bounds.right) - gap
      const blockRoom = Math.max(bounds.top - top, bottom - bounds.bottom) - gap
      setUsePerpendicularSide(
        inlineRoom < Math.max(content.offsetWidth, content.scrollWidth)
        && blockRoom >= content.offsetHeight,
      )
    }

    // Recheck when the SDK repositions the card. It still handles flipping and alignment.
    const observer = new MutationObserver(updatePlacement)
    observer.observe(content, { attributes: true, attributeFilter: ["data-open", "style"] })
    updatePlacement()
    return () => observer.disconnect()
  }, [canUsePerpendicularSide, collisionPadding, content, sideOffset, trigger])

  return (
    <HoverCardContentPrimitive<Payload>
      side={canUsePerpendicularSide && usePerpendicularSide ? "bottom" : placement}
      sideOffset={sideOffset}
      collisionPadding={collisionPadding}
      anchor={anchor}
      align={align}
      alignOffset={alignOffset}
      className={(state) => cn(
        "max-h-(--available-height) w-64 max-w-[min(var(--available-width,100dvw),calc(100dvw-1rem))] origin-(--transform-origin) overflow-y-auto rounded-lg bg-popover p-4 text-sm text-popover-foreground shadow-md ring-1 ring-foreground/10 outline-hidden duration-100 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2 data-open:animate-in data-open:fade-in-0 data-open:zoom-in-95 data-closed:animate-out data-closed:fade-out-0 data-closed:zoom-out-95 motion-reduce:animate-none",
        typeof className === "function" ? className(state) : className,
      )}
      {...(canUsePerpendicularSide ? mergeProps(props, { ref: setContent }) : props)}
    />
  )
}

export { HoverCard, HoverCardTrigger, HoverCardContent }
