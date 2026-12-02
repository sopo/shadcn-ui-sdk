"use client"

import type { ComponentProps } from "react"
import { renderElement } from "@ui-sdk/react/primitive"
import {
  Tabs as TabsPrimitive,
  TabsList as TabsListPrimitive,
  TabsPanel as TabsPanelPrimitive,
  TabsTab as TabsTabPrimitive,
} from "@ui-sdk/react/tabs"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "cn"

const rootStyles = "group/tabs flex gap-2 data-[orientation=horizontal]:flex-col"

const tabsListVariants = cva(
  "group/tabs-list inline-flex w-fit items-center justify-center rounded-lg p-[3px] text-muted-foreground group-data-[orientation=horizontal]/tabs:h-9 group-data-[orientation=vertical]/tabs:h-fit group-data-[orientation=vertical]/tabs:flex-col data-[variant=line]:rounded-none",
  {
    variants: {
      variant: {
        default: "bg-muted",
        line: "gap-1 bg-transparent",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  },
)

const triggerStyles = [
  "relative inline-flex h-[calc(100%-1px)] flex-1 items-center justify-center gap-1.5 rounded-md border border-transparent px-2 py-1 text-sm font-medium whitespace-nowrap text-foreground/60 transition-all",
  "data-[orientation=vertical]:w-full data-[orientation=vertical]:justify-start",
  "hover:text-foreground focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50 focus-visible:outline-1 focus-visible:outline-ring",
  "disabled:pointer-events-none disabled:opacity-50 aria-disabled:pointer-events-none aria-disabled:opacity-50 dark:text-muted-foreground dark:hover:text-foreground",
  "has-data-[icon=inline-end]:pe-1.5 has-data-[icon=inline-start]:ps-1.5 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
  "group-data-[variant=default]/tabs-list:data-[selected]:shadow-sm group-data-[variant=line]/tabs-list:data-[selected]:shadow-none",
  "group-data-[variant=line]/tabs-list:bg-transparent group-data-[variant=line]/tabs-list:data-[selected]:bg-transparent dark:group-data-[variant=line]/tabs-list:data-[selected]:border-transparent dark:group-data-[variant=line]/tabs-list:data-[selected]:bg-transparent",
  "data-[selected]:bg-background data-[selected]:text-foreground dark:data-[selected]:border-input dark:data-[selected]:bg-input/30 dark:data-[selected]:text-foreground",
  "after:absolute after:bg-foreground after:opacity-0 after:transition-opacity data-[orientation=horizontal]:after:inset-x-0 data-[orientation=horizontal]:after:-bottom-[5px] data-[orientation=horizontal]:after:h-0.5",
  "data-[orientation=vertical]:after:inset-y-0 data-[orientation=vertical]:after:-end-1 data-[orientation=vertical]:after:w-0.5 group-data-[variant=line]/tabs-list:data-[selected]:after:opacity-100",
]

const contentStyles = "flex-1 text-sm outline-none"

function Tabs<Value extends string = string>({
  className,
  activation = "manual",
  ...props
}: Parameters<typeof TabsPrimitive<Value>>[0]) {
  return (
    <TabsPrimitive<Value>
      data-slot="tabs"
      activation={activation}
      className={typeof className === "function"
        ? (state) => cn(rootStyles, className(state))
        : cn(rootStyles, className)}
      {...props}
    />
  )
}

function TabsList({
  className,
  variant = "default",
  ...props
}: ComponentProps<typeof TabsListPrimitive> & VariantProps<typeof tabsListVariants>) {
  const styles = tabsListVariants({ variant })

  return (
    <TabsListPrimitive
      data-slot="tabs-list"
      data-variant={variant}
      className={typeof className === "function"
        ? (state) => cn(styles, className(state))
        : cn(styles, className)}
      {...props}
    />
  )
}

function TabsTrigger({ className, render, ...props }: ComponentProps<typeof TabsTabPrimitive>) {
  return (
    <TabsTabPrimitive
      className={typeof className === "function"
        ? (state) => cn(triggerStyles, className(state))
        : cn(triggerStyles, className)}
      {...props}
      render={(elementProps, state) =>
        renderElement("button", {
          ...elementProps,
          "data-slot": "tabs-trigger",
          "data-active": state.selected ? "" : undefined,
        }, render, state)
      }
    />
  )
}

function TabsContent({ className, render, ...props }: ComponentProps<typeof TabsPanelPrimitive>) {
  return (
    <TabsPanelPrimitive
      className={typeof className === "function"
        ? (state) => cn(contentStyles, className(state))
        : cn(contentStyles, className)}
      {...props}
      render={(elementProps, state) =>
        renderElement("div", { ...elementProps, "data-slot": "tabs-content" }, render, state)
      }
    />
  )
}

export { Tabs, TabsList, TabsTrigger, TabsContent, tabsListVariants }
