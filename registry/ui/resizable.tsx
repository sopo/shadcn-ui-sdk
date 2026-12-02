"use client"

import { mergeProps } from "@ui-sdk/react/primitive"
import {
  Resizable as GroupPrimitive,
  ResizableHandle as HandlePrimitive,
  ResizablePanel as PanelPrimitive,
  type ResizableLayoutChangeDetails,
  type ResizableSize,
} from "@ui-sdk/react/resizable"
import { cn } from "cn"
import { useLayoutEffect, useRef, useState, type ComponentProps } from "react"

function mergeClassName<State>(
  styles: string,
  className: string | ((state: State) => string | undefined) | undefined,
) {
  return typeof className === "function"
    ? (state: State) => cn(styles, className(state))
    : cn(styles, className)
}

type Layout = Record<string, number>
type GroupProps = Omit<ComponentProps<typeof GroupPrimitive>, "step" | "largeStep" | "onLayoutChange"> & {
  step?: number
  largeStep?: number
  onLayoutChange?: (layout: Layout) => void
  onLayoutChanged?: (layout: Layout, details: { isUserInteraction: boolean }) => void
}

const panelSizeProperty = "--resizable-panel-size"

function panelLayout(group: HTMLDivElement, sizes?: number[]): Layout | undefined {
  // The primitive writes a live size to each registered panel.
  const panels = group.querySelectorAll<HTMLDivElement>(`:scope > [style*="${panelSizeProperty}:"]`)
  if (!panels.length || (sizes && sizes.length !== panels.length)) return

  const entries: [string, number][] = []
  for (const [index, panel] of panels.entries()) {
    const size = sizes?.[index] ?? Number.parseFloat(panel.style.getPropertyValue(panelSizeProperty))
    if (!panel.id || !Number.isFinite(size)) return
    entries.push([panel.id, size])
  }
  return Object.fromEntries(entries)
}

function isUserInteraction(source: ResizableLayoutChangeDetails["source"]) {
  return source === "mouse" || source === "touch" || source === "pen" || source === "keyboard"
}

function ResizablePanelGroup({
  className,
  ref,
  step = 5,
  largeStep = step,
  onLayoutChange,
  onLayoutChanged,
  onLayoutCommit,
  ...props
}: GroupProps) {
  const group = useRef<HTMLDivElement>(null)
  const reportedLayout = useRef(false)

  useLayoutEffect(() => {
    const element = group.current
    if (!element || reportedLayout.current || (!onLayoutChange && !onLayoutChanged)) return

    // The primitive measures its initial layout without emitting a change event.
    const reportInitialLayout = () => {
      if (reportedLayout.current) return true
      const layout = panelLayout(element)
      if (!layout) return false
      reportedLayout.current = true
      onLayoutChange?.(layout)
      onLayoutChanged?.(layout, { isUserInteraction: false })
      return true
    }

    if (reportInitialLayout()) return
    const observer = new MutationObserver(() => {
      if (reportInitialLayout()) observer.disconnect()
    })
    observer.observe(element, { attributes: true, attributeFilter: ["style"], subtree: true })
    return () => observer.disconnect()
  }, [onLayoutChange, onLayoutChanged])

  return (
    <GroupPrimitive
      data-slot="resizable-panel-group"
      className={mergeClassName("flex h-full w-full", className)}
      ref={mergeProps({ ref: group }, { ref }).ref}
      step={step}
      largeStep={largeStep}
      onLayoutChange={onLayoutChange || onLayoutChanged ? (sizes, details) => {
        const layout = group.current && panelLayout(group.current, sizes)
        if (!layout) return
        reportedLayout.current = true
        onLayoutChange?.(layout)
        if (details.reason !== "drag") {
          onLayoutChanged?.(layout, { isUserInteraction: isUserInteraction(details.source) })
        }
      } : undefined}
      onLayoutCommit={onLayoutCommit || onLayoutChanged ? (sizes, details) => {
        onLayoutCommit?.(sizes, details)
        if (!onLayoutChanged || details.reason !== "drag") return
        const layout = group.current && panelLayout(group.current, sizes)
        if (layout) {
          onLayoutChanged(layout, { isUserInteraction: isUserInteraction(details.source) })
        }
      } : undefined}
      {...props}
    />
  )
}

type PanelSize = number | string
type PanelProps = Omit<
  ComponentProps<typeof PanelPrimitive>,
  "defaultSize" | "minSize" | "maxSize" | "collapsedSize"
> & {
  defaultSize?: PanelSize
  minSize?: PanelSize
  maxSize?: PanelSize
  collapsedSize?: PanelSize
}

type RelativeUnits = Record<"em" | "vh" | "vw", number>

const sizePattern = /^([+-]?(?:\d+\.?\d*|\.\d+)(?:e[+-]?\d+)?)(%|px|rem|em|vh|vw)?$/i

function normalizeSize(size: PanelSize | undefined, units?: RelativeUnits): ResizableSize | undefined {
  if (typeof size === "number") return `${size}px`
  const match = size?.trim().match(sizePattern)
  if (!match) return

  const magnitude = Number(match[1])
  const unit = match[2]?.toLowerCase()
  switch (unit) {
    case "px":
      return `${magnitude}px`
    case "rem":
      return `${magnitude}rem`
    case "em":
    case "vh":
    case "vw":
      return units ? `${magnitude * units[unit]}px` : undefined
    default:
      return `${magnitude}%`
  }
}

// Percentage flex bases become auto in vertical groups sized by min-height alone.
const verticalSizing = "[&[data-orientation=vertical][style*='--resizable-panel-size:']]:basis-0! [&[data-orientation=vertical][style*='--resizable-panel-size:']]:grow-[max(0,tan(atan2(var(--resizable-panel-size),1%)))]!"

function ResizablePanel({
  className,
  style,
  ref,
  defaultSize,
  minSize,
  maxSize,
  collapsedSize,
  ...props
}: PanelProps) {
  const panel = useRef<HTMLDivElement>(null)
  const [units, setUnits] = useState<RelativeUnits>()
  const needsMeasurement = [defaultSize, minSize, maxSize, collapsedSize].some((size) =>
    typeof size === "string" && /(?:[^r]em|vh|vw)$/i.test(size.trim()),
  )

  useLayoutEffect(() => {
    const element = panel.current
    const view = element?.ownerDocument.defaultView
    if (!needsMeasurement || !element || !view) return

    const measure = () => {
      const next = {
        em: Number.parseFloat(view.getComputedStyle(element).fontSize),
        vh: view.innerHeight / 100,
        vw: view.innerWidth / 100,
      }
      setUnits((current) =>
        current?.em === next.em && current.vh === next.vh && current.vw === next.vw ? current : next,
      )
    }

    measure()
    view.addEventListener("resize", measure)
    return () => view.removeEventListener("resize", measure)
  }, [className, needsMeasurement, style])

  return (
    <PanelPrimitive
      data-slot="resizable-panel"
      className={mergeClassName(`overflow-auto ${verticalSizing}`, className)}
      style={style}
      ref={needsMeasurement ? mergeProps({ ref: panel }, { ref }).ref : ref}
      defaultSize={normalizeSize(defaultSize, units)}
      minSize={normalizeSize(minSize, units)}
      maxSize={normalizeSize(maxSize, units)}
      collapsedSize={normalizeSize(collapsedSize, units)}
      {...props}
    />
  )
}

function ResizableHandle({
  withHandle,
  className,
  children,
  ...props
}: ComponentProps<typeof HandlePrimitive> & { withHandle?: boolean }) {
  return (
    <HandlePrimitive
      data-slot="resizable-handle"
      aria-label={props["aria-labelledby"] ? undefined : "Resize panels"}
      className={mergeClassName(
        "relative flex w-px items-center justify-center bg-border ring-offset-background after:absolute after:inset-y-0 after:left-1/2 after:w-1 after:-translate-x-1/2 focus-visible:ring-1 focus-visible:ring-ring focus-visible:outline-hidden aria-[orientation=horizontal]:h-px aria-[orientation=horizontal]:w-full aria-[orientation=horizontal]:after:left-0 aria-[orientation=horizontal]:after:h-1 aria-[orientation=horizontal]:after:w-full aria-[orientation=horizontal]:after:translate-x-0 aria-[orientation=horizontal]:after:-translate-y-1/2 [&[aria-orientation=horizontal]>div]:rotate-90",
        className,
      )}
      {...props}
    >
      {withHandle ? (
        <div aria-hidden="true" className="z-10 flex h-6 w-1 shrink-0 rounded-lg bg-border" />
      ) : children}
    </HandlePrimitive>
  )
}

export { ResizableHandle, ResizablePanel, ResizablePanelGroup }
