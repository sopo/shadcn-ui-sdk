"use client"

import * as React from "react"
import {
  Combobox as ComboboxPrimitive,
  ComboboxChip as ChipPrimitive,
  ComboboxChipRemove as ChipRemovePrimitive,
  ComboboxChips as ChipsPrimitive,
  ComboboxClear as ClearPrimitive,
  ComboboxContent as ContentPrimitive,
  ComboboxEmpty as EmptyPrimitive,
  ComboboxGroup as GroupPrimitive,
  ComboboxGroupLabel as GroupLabelPrimitive,
  ComboboxInput as InputPrimitive,
  ComboboxItem as ItemPrimitive,
  ComboboxItemIndicator,
  ComboboxList as ListPrimitive,
  ComboboxSeparator as SeparatorPrimitive,
  ComboboxTrigger as TriggerPrimitive,
  ComboboxValue as ValuePrimitive,
  createComboboxController,
  type ComboboxProps as PrimitiveProps,
  type ListData,
} from "@ui-sdk/react/combobox"
import { cn } from "cn"
import { CheckIcon, ChevronDownIcon, XIcon } from "lucide-react"

import { Button } from "@/components/ui/button"
import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupInput,
} from "@/components/ui/input-group"

type StyledProps<Props> = Omit<Props, "className"> & { className?: string }

type ItemGroup<Item> = { items: readonly Item[] }

type ReferenceItems<Props, Item> = Props extends unknown
  ? Omit<Props, "items"> & {
      items?: readonly (Item | ItemGroup<Item>)[]
      itemToStringLabel?: (item: Item) => string
      itemToStringValue?: (item: Item) => string
    }
  : never

type ComboboxProps<Item, Multiple extends boolean | undefined> = ReferenceItems<PrimitiveProps<Item, Multiple>, Item>

const GroupsContext = React.createContext<ReadonlyMap<string, ItemGroup<unknown>>>(new Map())
const CollectionContext = React.createContext<readonly unknown[]>([])
const PopupContext = React.createContext<boolean | undefined>(undefined)
const ComboboxContext = React.createContext<{
  controller: PrimitiveProps<unknown>["controller"]
  popupInput: React.RefObject<boolean>
  trigger: HTMLButtonElement | null
  setTrigger: (element: HTMLButtonElement | null) => void
} | null>(null)

function getItemLabel(item: unknown) {
  if (item != null && typeof item === "object" && "label" in item) return String(item.label)
  return String(item)
}

function isItemGroup<Item>(item: Item | ItemGroup<Item>): item is ItemGroup<Item> {
  return item != null && typeof item === "object" && "items" in item && Array.isArray(item.items)
}

function Combobox<Item = string, Multiple extends boolean | undefined = false>({
  items,
  itemToStringLabel,
  itemToStringValue,
  itemToLabel = itemToStringLabel ?? itemToStringValue ?? getItemLabel,
  itemToValue = itemToStringValue,
  controller,
  onOpenChange,
  onOpenChangeComplete,
  ...props
}: ComboboxProps<Item, Multiple>) {
  const { data, groups } = React.useMemo(() => {
    const groups = new Map<string, ItemGroup<unknown>>()
    const option = (value: Item) => ({ value, label: itemToLabel(value) })
    const data = items?.map((item, index) => {
      if (!isItemGroup(item)) return option(item)
      const label = String(index)
      groups.set(label, item)
      return { type: "group" as const, label, items: item.items.map(option) }
    })
    return { data, groups }
  }, [items, itemToLabel])
  const [trigger, setTrigger] = React.useState<HTMLButtonElement | null>(null)
  const [searchController] = React.useState(() => createComboboxController<Item, Multiple>())
  const popupInput = React.useRef(false)
  const restoreTrigger = React.useRef(false)
  const comboboxController = controller ?? searchController
  const primitiveProps = {
    ...props,
    items: data,
    itemToLabel,
    itemToValue,
    controller: comboboxController,
  } as PrimitiveProps<Item, Multiple>

  return (
    <GroupsContext.Provider value={groups}>
      <ComboboxContext.Provider value={{
        controller: props.query === undefined ? comboboxController : undefined,
        popupInput,
        trigger,
        setTrigger,
      }}>
        <ComboboxPrimitive<Item, Multiple>
          {...primitiveProps}
          onOpenChange={(open, details) => {
            onOpenChange?.(open, details)
            restoreTrigger.current = !open && !details.canceled && popupInput.current &&
              (details.reason === "item-press" || details.reason === "escape-key" || details.reason === "trigger-press")
          }}
          onOpenChangeComplete={(open) => {
            if (!open && restoreTrigger.current) {
              restoreTrigger.current = false
              trigger?.focus()
            }
            onOpenChangeComplete?.(open)
          }}
        />
      </ComboboxContext.Provider>
    </GroupsContext.Provider>
  )
}

type TriggerProps = StyledProps<React.ComponentProps<typeof TriggerPrimitive>>

function ComboboxTrigger({ ref, ...props }: TriggerProps) {
  const setTrigger = React.useContext(ComboboxContext)?.setTrigger
  const setRef = React.useCallback((element: HTMLButtonElement | null) => {
    setTrigger?.(element)
    if (typeof ref !== "function") {
      if (ref) ref.current = element
      return
    }
    const cleanup = ref(element)
    if (typeof cleanup === "function") {
      return () => {
        setTrigger?.(null)
        cleanup()
      }
    }
  }, [ref, setTrigger])

  return <StyledTrigger {...props} ref={setRef} />
}

function StyledTrigger({
  className,
  children,
  ...props
}: TriggerProps) {
  return (
    <TriggerPrimitive
      className={cn("[&_svg:not([class*='size-'])]:size-4", className)}
      {...props}
      children={(state) => (
        <>
          {typeof children === "function" ? children(state) : children}
          <ChevronDownIcon aria-hidden="true" className="pointer-events-none size-4 text-muted-foreground" />
        </>
      )}
    />
  )
}

type ComboboxInputProps = StyledProps<React.ComponentProps<typeof InputPrimitive>> & {
  children?: React.ReactNode
  showTrigger?: boolean
  showClear?: boolean
}

function ComboboxInput({
  className,
  children,
  disabled,
  render,
  showTrigger = true,
  showClear = false,
  ...props
}: ComboboxInputProps) {
  const popupOpen = React.useContext(PopupContext)
  const { controller, popupInput } = React.useContext(ComboboxContext) ?? {}
  const inPopup = popupOpen !== undefined
  React.useLayoutEffect(() => {
    if (!inPopup || !popupInput) return
    popupInput.current = true
    return () => { popupInput.current = false }
  }, [inPopup, popupInput])
  React.useLayoutEffect(() => {
    if (popupOpen) controller?.setQuery("")
  }, [popupOpen, controller])

  return (
    <InputGroup data-disabled={disabled || undefined} className={cn("w-auto", className)}>
      <InputPrimitive
        aria-label={props.id || props["aria-labelledby"] ? undefined : props.placeholder ?? "Search options"}
        autoFocus={popupOpen}
        disabled={disabled}
        render={render ?? ((inputProps) => <InputGroupInput {...inputProps} data-slot="input-group-control" />)}
        {...props}
      />
      {(showTrigger || showClear) && (
        <InputGroupAddon align="inline-end">
          {showTrigger && (
            <StyledTrigger
              aria-label="Show options"
              className="group-has-data-[slot=combobox-clear]/input-group:hidden"
              disabled={disabled}
              render={<InputGroupButton size="icon-xs" variant="ghost" />}
            />
          )}
          {showClear && (
            <ClearPrimitive
              aria-label="Clear selection"
              disabled={disabled}
              render={<InputGroupButton size="icon-xs" variant="ghost" />}
            >
              <XIcon aria-hidden="true" />
            </ClearPrimitive>
          )}
        </InputGroupAddon>
      )}
      {children}
    </InputGroup>
  )
}

type ContentProps = StyledProps<React.ComponentProps<typeof ContentPrimitive>>
type ComboboxContentProps = Omit<ContentProps, "anchor"> & {
  anchor?: ContentProps["anchor"] | React.RefObject<HTMLElement | null>
}

function ComboboxContent({
  className,
  side = "bottom",
  sideOffset = 6,
  align = "start",
  alignOffset = 0,
  anchor,
  children,
  ...props
}: ComboboxContentProps) {
  const trigger = React.useContext(ComboboxContext)?.trigger
  const isAnchorRef = typeof anchor === "object" && anchor !== null && "current" in anchor
  const [anchorElement, setAnchorElement] = React.useState<HTMLElement | null>(null)
  React.useLayoutEffect(() => {
    if (isAnchorRef) setAnchorElement(anchor.current)
  })

  return (
    <ContentPrimitive
      side={side}
      sideOffset={sideOffset}
      align={align}
      alignOffset={alignOffset}
      anchor={isAnchorRef ? anchorElement : anchor ?? trigger}
      data-chips={Boolean(anchor)}
      className={cn(
        "cn-menu-target cn-menu-translucent group/combobox-content max-h-(--available-height) w-(--anchor-width) max-w-(--available-width) min-w-[calc(var(--anchor-width)+--spacing(7))] origin-(--transform-origin) overflow-hidden [--combobox-available-height:var(--available-height)] rounded-md bg-popover text-popover-foreground shadow-md ring-1 ring-foreground/10 duration-100 data-[chips=true]:min-w-(--anchor-width) data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2 *:data-[slot=input-group]:m-1 *:data-[slot=input-group]:mb-0 *:data-[slot=input-group]:h-8 *:data-[slot=input-group]:border-input/30 *:data-[slot=input-group]:bg-input/30 *:data-[slot=input-group]:shadow-none data-open:animate-in data-open:fade-in-0 data-open:zoom-in-95 data-closed:animate-out data-closed:fade-out-0 data-closed:zoom-out-95",
        className,
      )}
      {...props}
      children={(state) => (
        <PopupContext.Provider value={state.open}>
          {typeof children === "function" ? children(state) : children}
        </PopupContext.Provider>
      )}
    />
  )
}

type ItemRenderer<Item> = (item: Item, index: number) => React.ReactNode
type ComboboxListProps<Item> = Omit<StyledProps<React.ComponentProps<typeof ListPrimitive>>, "children"> & {
  children?: React.ReactNode | ItemRenderer<Item>
}

function listItemValues(items: ListData<unknown>, groups: ReadonlyMap<string, ItemGroup<unknown>>): unknown[] {
  return items.flatMap<unknown>((item) => {
    if (typeof item === "string") return [item]
    if ("value" in item) return [item.value]
    if (item.type === "separator") return []

    const group = groups.get(item.label ?? "")
    return [{ ...group, items: listItemValues(item.items, groups) }]
  })
}

function ComboboxList<Item = any>({ className, children, ...props }: ComboboxListProps<Item>) {
  const groups = React.useContext(GroupsContext)

  return (
    <ListPrimitive
      className={cn(
        "no-scrollbar max-h-[min(calc(--spacing(72)---spacing(9)),calc(var(--combobox-available-height)---spacing(9)))] scroll-py-1 overflow-y-auto overscroll-contain p-1 data-empty:p-0",
        className,
      )}
      {...props}
    >
      {children == null ? undefined : (state) => {
        const items = listItemValues(state.items, groups)
        return (
          <CollectionContext.Provider value={items}>
            {typeof children === "function" ? items.map(children as ItemRenderer<unknown>) : children}
          </CollectionContext.Provider>
        )
      }}
    </ListPrimitive>
  )
}

function ComboboxGroup({
  items,
  children,
  ...props
}: React.ComponentProps<typeof GroupPrimitive> & { items?: readonly unknown[] }) {
  return (
    <GroupPrimitive {...props}>
      <CollectionContext.Provider value={items ?? []}>
        {typeof children === "function" ? children({}) : children}
      </CollectionContext.Provider>
    </GroupPrimitive>
  )
}

function ComboboxCollection<Item = any>({ children }: { children: ItemRenderer<Item> }) {
  const items = React.useContext(CollectionContext)
  return <>{items.map(children as ItemRenderer<unknown>)}</>
}

function ComboboxLabel({
  className,
  ...props
}: StyledProps<React.ComponentProps<typeof GroupLabelPrimitive>>) {
  return (
    <GroupLabelPrimitive
      data-slot="combobox-label"
      className={cn("px-2 py-1.5 text-xs text-muted-foreground", className)}
      {...props}
    />
  )
}

function ComboboxSeparator({
  className,
  ...props
}: StyledProps<React.ComponentProps<typeof SeparatorPrimitive>>) {
  return <SeparatorPrimitive className={cn("-mx-1 my-1 h-px bg-border", className)} {...props} />
}

function ComboboxItem<Item = string>({
  className,
  children,
  ...props
}: StyledProps<React.ComponentProps<typeof ItemPrimitive<Item>>>) {
  return (
    <ItemPrimitive
      className={cn(
        "relative flex w-full cursor-default items-center gap-2 rounded-sm py-1.5 pe-8 ps-2 text-sm outline-hidden select-none data-highlighted:bg-accent data-highlighted:text-accent-foreground not-data-[variant=destructive]:data-highlighted:**:text-accent-foreground data-disabled:pointer-events-none data-disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
        className,
      )}
      {...props}
      children={(state) => (
        <>
          {typeof children === "function" ? children(state) : children}
          <ComboboxItemIndicator className="pointer-events-none absolute end-2 flex size-4 items-center justify-center">
            <CheckIcon aria-hidden="true" />
          </ComboboxItemIndicator>
        </>
      )}
    />
  )
}

function ComboboxEmpty({ className, ...props }: StyledProps<React.ComponentProps<typeof EmptyPrimitive>>) {
  return (
    <EmptyPrimitive
      className={cn("w-full justify-center py-2 text-center text-sm text-muted-foreground", className)}
      {...props}
    />
  )
}

type ComboboxValueProps<Item> = Omit<React.ComponentProps<typeof ValuePrimitive>, "children"> & {
  children?: React.ReactNode | ((value: Item) => React.ReactNode)
}

function bindChipValues(children: React.ReactNode, value: unknown) {
  if (!Array.isArray(value)) return children

  const values: readonly unknown[] = value
  let index = 0
  function bind(nodes: React.ReactNode): React.ReactNode {
    return React.Children.map(nodes, (node) => {
      if (!React.isValidElement<{ children?: React.ReactNode; value?: unknown }>(node)) return node
      if (node.type === ComboboxChip) {
        const item = values[index++]
        return React.cloneElement(node, { value: node.props.value ?? item })
      }
      if (node.type === React.Fragment || typeof node.type === "string") {
        return React.cloneElement(node, { children: bind(node.props.children) })
      }
      return node
    })
  }

  return bind(children)
}

function ComboboxValue<Item = any>({ children, ...props }: ComboboxValueProps<Item>) {
  return (
    <ValuePrimitive {...props}>
      {(state) => bindChipValues(typeof children === "function" ? children(state.value as Item) : children ?? state.label, state.value)}
    </ValuePrimitive>
  )
}

function ComboboxChips({
  className,
  children,
  ...props
}: StyledProps<React.ComponentProps<typeof ChipsPrimitive>>) {
  return (
    <ChipsPrimitive
      className={cn(
        "flex min-h-9 flex-wrap items-center gap-1.5 rounded-md border border-input bg-transparent bg-clip-padding px-2.5 py-1.5 text-sm shadow-xs transition-[color,box-shadow] focus-within:border-ring focus-within:ring-3 focus-within:ring-ring/50 has-aria-invalid:border-destructive has-aria-invalid:ring-3 has-aria-invalid:ring-destructive/20 has-data-[slot=combobox-chip]:px-1.5 dark:bg-input/30 dark:has-aria-invalid:border-destructive/50 dark:has-aria-invalid:ring-destructive/40",
        className,
      )}
      {...props}
    >
      <ValuePrimitive>
        {(state) => bindChipValues(typeof children === "function" ? children({}) : children, state.value)}
      </ValuePrimitive>
    </ChipsPrimitive>
  )
}

type ComboboxChipProps<Item> = Omit<StyledProps<React.ComponentProps<typeof ChipPrimitive<Item>>>, "value"> & {
  showRemove?: boolean
  value?: Item
}

function ComboboxChip<Item = unknown>({
  className,
  children,
  showRemove = true,
  value,
  ...props
}: ComboboxChipProps<Item>) {
  return (
    <ChipPrimitive
      value={value}
      className={cn(
        "flex h-[calc(--spacing(5.5))] w-fit items-center justify-center gap-1 rounded-sm bg-muted px-1.5 text-xs font-medium whitespace-nowrap text-foreground has-disabled:pointer-events-none has-disabled:cursor-not-allowed has-disabled:opacity-50 has-data-[slot=combobox-chip-remove]:pe-0",
        className,
      )}
      {...props}
      children={(state) => (
        <>
          {typeof children === "function" ? children(state) : children ?? state.label}
          {showRemove && (
            <ChipRemovePrimitive
              aria-label={`Remove ${state.label}`}
              className="-ms-1 opacity-50 hover:opacity-100"
              render={<Button variant="ghost" size="icon-xs" />}
            >
              <XIcon aria-hidden="true" />
            </ChipRemovePrimitive>
          )}
        </>
      )}
    />
  )
}

function ComboboxChipsInput({
  className,
  ...props
}: StyledProps<React.ComponentProps<typeof InputPrimitive>>) {
  return (
    <InputPrimitive
      aria-label={props.id || props["aria-labelledby"] ? undefined : props.placeholder ?? "Add options"}
      data-slot="combobox-chip-input"
      className={cn("min-w-16 flex-1 outline-none", className)}
      {...props}
    />
  )
}

function useComboboxAnchor() {
  return React.useRef<HTMLDivElement | null>(null)
}

export {
  Combobox,
  ComboboxChip,
  ComboboxChips,
  ComboboxChipsInput,
  ComboboxCollection,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxGroup,
  ComboboxInput,
  ComboboxItem,
  ComboboxLabel,
  ComboboxList,
  ComboboxSeparator,
  ComboboxTrigger,
  ComboboxValue,
  useComboboxAnchor,
}
