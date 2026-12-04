"use client"

import {
  Children, createContext, isValidElement, useContext, useEffect, useMemo, useRef, useState,
  type ComponentProps, type PointerEvent, type ReactNode,
} from "react"
import { mergeProps, renderElement, type PartProps } from "@ui-sdk/react/primitive"
import {
  Select as SelectPrimitive,
  SelectContent as ContentPrimitive,
  SelectGroup as GroupPrimitive,
  SelectGroupLabel as GroupLabelPrimitive,
  SelectItem as ItemPrimitive,
  SelectItemIndicator,
  SelectItemText,
  SelectList,
  SelectSeparator as SeparatorPrimitive,
  SelectTrigger as TriggerPrimitive,
  SelectValue as ValuePrimitive,
  type SelectProps,
} from "@ui-sdk/react/select"
import { cn } from "cn"
import { CheckIcon, ChevronDownIcon, ChevronUpIcon } from "lucide-react"

type StyledProps<Props> = Omit<Props, "className"> & { className?: string }

const PlaceholderContext = createContext<string | undefined>(undefined)
const ScrollContext = createContext<{
  list: HTMLDivElement | null
  up: boolean
  down: boolean
} | null>(null)

function hasNullOption(children: ReactNode): boolean {
  return Children.toArray(children).some((child) => {
    if (!isValidElement<{ children?: ReactNode; value?: unknown }>(child) || child.type === Select) {
      return false
    }
    return child.type === SelectItem ? child.props.value === null : hasNullOption(child.props.children)
  })
}

function Select<Item = string, Multiple extends boolean | undefined = false>(
  props: SelectProps<Item, Multiple>,
) {
  const { items, emptyLabel } = useMemo(() => {
    const emptyItem = props.items?.find((item) =>
      typeof item === "object" && item !== null && "value" in item && item.value === null,
    )
    if (!emptyItem || typeof emptyItem !== "object" || !("value" in emptyItem)) {
      return { items: props.items }
    }
    // Keep the empty value in the keyboard collection only when the list renders that option.
    const items = hasNullOption(props.children) ? props.items : props.items?.filter((item) => item !== emptyItem)
    return { items, emptyLabel: emptyItem.label }
  }, [props.children, props.items])
  const placeholder = props.placeholder ?? emptyLabel

  return (
    <PlaceholderContext value={placeholder}>
      <SelectPrimitive<Item, Multiple> {...props} items={items} placeholder={placeholder} />
    </PlaceholderContext>
  )
}

function SelectGroup({ className, ...props }: StyledProps<ComponentProps<typeof GroupPrimitive>>) {
  return (
    <GroupPrimitive
      data-slot="select-group"
      className={cn("scroll-my-1 p-1", className)}
      {...props}
    />
  )
}

type ValueProps = Omit<StyledProps<ComponentProps<typeof ValuePrimitive>>, "children"> & {
  // SelectValue cannot infer the value type from its parent Select.
  children?: ReactNode | ((value: any) => ReactNode)
}

function SelectValue({ className, children, ...props }: ValueProps) {
  return (
    <ValuePrimitive
      data-slot="select-value"
      className={cn("flex flex-1 text-start", className)}
      {...props}
    >
      {typeof children === "function" ? (state) => children(state.value) : children}
    </ValuePrimitive>
  )
}

function SelectTrigger({
  className,
  size = "default",
  children,
  ...props
}: StyledProps<ComponentProps<typeof TriggerPrimitive>> & { size?: "sm" | "default" }) {
  const placeholder = useContext(PlaceholderContext)
  const value = Children.toArray(typeof children === "function" ? null : children)
    .find((child) => isValidElement<{ placeholder?: string }>(child) && child.type === SelectValue)
  const valuePlaceholder = isValidElement<{ placeholder?: string }>(value) ? value.props.placeholder : undefined

  return (
    <TriggerPrimitive
      data-slot="select-trigger"
      data-size={size}
      aria-label={props.id || props.render ? undefined : valuePlaceholder ?? placeholder}
      className={cn(
        "flex w-fit items-center justify-between gap-1.5 rounded-md border border-input bg-transparent py-2 pe-2 ps-2.5 text-sm whitespace-nowrap shadow-xs transition-[color,box-shadow] outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 disabled:cursor-not-allowed disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-3 aria-invalid:ring-destructive/20 data-placeholder:text-muted-foreground data-[size=default]:h-9 data-[size=sm]:h-8 *:data-[slot=select-value]:line-clamp-1 *:data-[slot=select-value]:flex *:data-[slot=select-value]:items-center *:data-[slot=select-value]:gap-1.5 dark:bg-input/30 dark:hover:bg-input/50 dark:aria-invalid:border-destructive/50 dark:aria-invalid:ring-destructive/40 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
        className,
      )}
      {...props}
    >
      {(state) => (
        <>
          {typeof children === "function" ? children(state) : children}
          <ChevronDownIcon aria-hidden className="pointer-events-none size-4 text-muted-foreground" />
        </>
      )}
    </TriggerPrimitive>
  )
}

type ContentProps = StyledProps<ComponentProps<typeof ContentPrimitive>>
type ContentSide = Exclude<ContentProps["side"], "start" | "end"> | "inline-start" | "inline-end"

function SelectContent({
  className,
  children,
  side = "bottom",
  sideOffset = 4,
  align = "center",
  alignOffset = 0,
  alignItemWithTrigger = true,
  ...props
}: Omit<ContentProps, "side"> & { side?: ContentSide }) {
  const positionSide = side === "inline-start" ? "start" : side === "inline-end" ? "end" : side

  return (
    <ContentPrimitive
      side={positionSide}
      sideOffset={sideOffset}
      align={align}
      alignOffset={alignOffset}
      alignItemWithTrigger={alignItemWithTrigger}
      data-slot="select-content"
      data-align-trigger={alignItemWithTrigger}
      className={cn(
        "isolate flex max-h-(--available-height) w-(--anchor-width) min-w-36 origin-(--transform-origin) flex-col overflow-hidden rounded-md border-0 bg-popover p-0 text-popover-foreground shadow-md ring-1 ring-foreground/10 outline-hidden duration-100 data-[align-trigger=true]:animate-none data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2 data-open:animate-in data-open:fade-in-0 data-open:zoom-in-95 data-closed:animate-out data-closed:fade-out-0 data-closed:zoom-out-95 motion-reduce:animate-none",
        className,
      )}
      {...props}
    >
      <SelectOptions>{children}</SelectOptions>
    </ContentPrimitive>
  )
}

function SelectOptions({ children }: Pick<ContentProps, "children">) {
  const [list, setList] = useState<HTMLDivElement | null>(null)
  const [scroll, setScroll] = useState({ up: false, down: false })

  useEffect(() => {
    if (!list) return

    const update = () => {
      const { scrollTop, scrollHeight, clientHeight } = list
      const up = clientHeight > 0 && scrollTop > 1
      const down = clientHeight > 0 && scrollTop + clientHeight < scrollHeight - 1
      setScroll((current) => current.up === up && current.down === down ? current : { up, down })
    }

    const size = new ResizeObserver(update)
    size.observe(list)
    const content = new MutationObserver(update)
    content.observe(list, { childList: true, subtree: true, characterData: true })
    list.addEventListener("scroll", update)
    update()

    return () => {
      size.disconnect()
      content.disconnect()
      list.removeEventListener("scroll", update)
    }
  }, [list])

  return (
    <ScrollContext value={{ list, ...scroll }}>
      <SelectScrollUpButton />
      <SelectList
        ref={setList}
        className="min-h-0 overflow-x-hidden overflow-y-auto overscroll-contain [scrollbar-width:none]"
      >
        {children}
      </SelectList>
      <SelectScrollDownButton />
    </ScrollContext>
  )
}

function SelectLabel({ className, ...props }: StyledProps<ComponentProps<typeof GroupLabelPrimitive>>) {
  return (
    <GroupLabelPrimitive
      data-slot="select-label"
      className={cn("px-2 py-1.5 text-xs text-muted-foreground", className)}
      {...props}
    />
  )
}

function SelectItem<Item = string>({
  className,
  children,
  ...props
}: StyledProps<ComponentProps<typeof ItemPrimitive<Item>>>) {
  return (
    <ItemPrimitive
      data-slot="select-item"
      label={typeof children === "string" ? children : undefined}
      className={cn(
        "relative flex w-full cursor-default items-center gap-2 rounded-sm py-1.5 pe-8 ps-2 text-sm outline-hidden select-none data-highlighted:bg-accent data-highlighted:text-accent-foreground data-disabled:pointer-events-none data-disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
        className,
      )}
      {...props}
    >
      {(state) => {
        const content = typeof children === "function" ? children(state) : children

        return (
          <>
            <SelectItemText className="flex flex-1 shrink-0 items-center gap-2 whitespace-nowrap">
              {content == null || typeof content === "string" ? content : () => content}
            </SelectItemText>
            <SelectItemIndicator className="pointer-events-none absolute end-2 flex size-4 items-center justify-center">
              <CheckIcon aria-hidden />
            </SelectItemIndicator>
          </>
        )
      }}
    </ItemPrimitive>
  )
}

function SelectSeparator({ className, ...props }: StyledProps<ComponentProps<typeof SeparatorPrimitive>>) {
  return (
    <SeparatorPrimitive
      data-slot="select-separator"
      className={cn("pointer-events-none -mx-1 my-1 h-px bg-border", className)}
      {...props}
    />
  )
}

type ScrollButtonProps = StyledProps<PartProps<"div">> & { keepMounted?: boolean }

function SelectScrollButton({
  direction,
  className,
  render,
  keepMounted = false,
  ...props
}: ScrollButtonProps & { direction: "up" | "down" }) {
  const scroll = useContext(ScrollContext)
  const list = scroll?.list
  const visible = scroll?.[direction] ?? false
  const frame = useRef<number | undefined>(undefined)
  const scrollUp = direction === "up"

  useEffect(() => () => {
    if (frame.current !== undefined) cancelAnimationFrame(frame.current)
  }, [list, visible])

  if (!visible && !keepMounted) return null

  const Icon = scrollUp ? ChevronUpIcon : ChevronDownIcon

  return renderElement("div", mergeProps({
    "aria-hidden": true,
    "data-slot": `select-scroll-${direction}-button`,
    "data-direction": direction,
    "data-visible": visible ? "" : undefined,
    hidden: !visible,
    className: cn(
      "z-10 w-full shrink-0 cursor-default items-center justify-center bg-popover py-1 pointer-fine:data-visible:flex [&_svg:not([class*='size-'])]:size-4",
      "hidden",
      className,
    ),
    onPointerEnter(event: PointerEvent<HTMLDivElement>) {
      if (event.pointerType === "touch" || !list) return
      const scroll = () => {
        const previous = list.scrollTop
        list.scrollTop += scrollUp ? -6 : 6
        if (list.scrollTop !== previous && list.clientHeight > 0) {
          frame.current = requestAnimationFrame(scroll)
        }
      }
      scroll()
    },
    onPointerLeave() {
      if (frame.current !== undefined) cancelAnimationFrame(frame.current)
    },
    onPointerDown(event: PointerEvent<HTMLDivElement>) {
      event.preventDefault()
    },
    children: <Icon aria-hidden />,
  }, props), render, {})
}

function SelectScrollUpButton(props: ScrollButtonProps) {
  return <SelectScrollButton direction="up" {...props} />
}

function SelectScrollDownButton(props: ScrollButtonProps) {
  return <SelectScrollButton direction="down" {...props} />
}

export {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectScrollDownButton,
  SelectScrollUpButton,
  SelectSeparator,
  SelectTrigger,
  SelectValue,
}
