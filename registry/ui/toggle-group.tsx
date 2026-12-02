"use client"

import { createContext, useContext, type ComponentProps, type CSSProperties } from "react"
import { renderElement } from "@ui-sdk/react/primitive"
import {
  Toggle as TogglePrimitive,
  ToggleGroup as ToggleGroupPrimitive,
  type ToggleGroupState,
  type ToggleState,
} from "@ui-sdk/react/toggle"
import type { VariantProps } from "class-variance-authority"
import { cn } from "cn"

import { toggleVariants } from "@/components/ui/toggle"

type ToggleStyles = VariantProps<typeof toggleVariants>
type ToggleGroupProps<Value extends string> = Omit<
  Parameters<typeof ToggleGroupPrimitive<Value>>[0],
  "value" | "defaultValue"
> &
  ToggleStyles & {
    value?: readonly Value[]
    defaultValue?: readonly Value[]
    type?: "single" | "multiple"
    loopFocus?: boolean
    spacing?: number
  }

const ToggleGroupContext = createContext<ToggleStyles & { spacing: number }>({ spacing: 2 })

const groupStyles =
  "group/toggle-group flex w-fit items-center gap-[--spacing(var(--gap))] rounded-md data-[spacing=0]:data-[variant=outline]:shadow-xs data-[orientation=vertical]:flex-col data-[orientation=vertical]:items-stretch"

const itemStyles = [
  "shrink-0 focus:z-10",
  "data-[spacing=0]:rounded-none data-[spacing=0]:px-2 data-[spacing=0]:shadow-none",
  "data-[spacing=0]:has-data-[icon=inline-end]:pe-1.5 data-[spacing=0]:has-data-[icon=inline-start]:ps-1.5",
  "data-[spacing=0]:data-[orientation=horizontal]:first:rounded-s-md data-[spacing=0]:data-[orientation=horizontal]:last:rounded-e-md",
  "data-[spacing=0]:data-[orientation=vertical]:first:rounded-t-md data-[spacing=0]:data-[orientation=vertical]:last:rounded-b-md",
  "data-[spacing=0]:data-[orientation=horizontal]:data-[variant=outline]:[&:where([data-variant=outline]+*)]:border-s-0",
  "data-[spacing=0]:data-[orientation=vertical]:data-[variant=outline]:[&:where([data-variant=outline]+*)]:border-t-0",
]

function ToggleGroup<Value extends string = string>({
  className,
  style,
  type,
  multiple = type === "multiple",
  loopFocus,
  loop = loopFocus,
  spacing = 2,
  size = "default",
  variant = "default",
  value,
  defaultValue,
  ...props
}: ToggleGroupProps<Value>) {
  const spacingStyle: CSSProperties & { "--gap": number } = { "--gap": spacing }

  return (
    <ToggleGroupContext.Provider value={{ size, variant, spacing }}>
      <ToggleGroupPrimitive<Value>
        data-slot="toggle-group"
        data-variant={variant}
        data-size={size}
        data-spacing={spacing}
        className={
          typeof className === "function"
            ? (state: ToggleGroupState<Value>) => cn(groupStyles, className(state))
            : cn(groupStyles, className)
        }
        style={
          typeof style === "function"
            ? (state: ToggleGroupState<Value>) => ({ ...spacingStyle, ...style(state) })
            : { ...spacingStyle, ...style }
        }
        value={value && Array.from(value)}
        defaultValue={defaultValue && Array.from(defaultValue)}
        multiple={multiple}
        loop={loop}
        {...props}
      />
    </ToggleGroupContext.Provider>
  )
}

function ToggleGroupItem({
  className,
  render,
  size,
  variant,
  ...props
}: ComponentProps<typeof TogglePrimitive> & ToggleStyles) {
  const context = useContext(ToggleGroupContext)
  const resolvedSize = size ?? context.size ?? "default"
  const resolvedVariant = variant ?? context.variant ?? "default"
  const styles = toggleVariants({ size: resolvedSize, variant: resolvedVariant })

  return (
    <TogglePrimitive
      render={(elementProps, state) =>
        renderElement("button", { ...elementProps, "data-slot": "toggle-group-item" }, render, state)
      }
      data-variant={resolvedVariant}
      data-size={resolvedSize}
      data-spacing={context.spacing}
      className={
        typeof className === "function"
          ? (state: ToggleState) => cn(styles, itemStyles, className(state))
          : cn(styles, itemStyles, className)
      }
      {...props}
    />
  )
}

export { ToggleGroup, ToggleGroupItem }
