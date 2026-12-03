"use client"

import { bindPersistentLayer } from "@ui-sdk/core"
import {
  Menu,
  MenuCheckboxItem,
  MenuContent,
  MenuContextTrigger,
  MenuGroup as ContextMenuGroup,
  MenuGroupLabel,
  MenuItem,
  MenuItemIndicator,
  MenuRadioGroup as ContextMenuRadioGroup,
  MenuRadioItem,
  MenuSeparator,
  MenuShortcut,
  MenuSub,
  MenuSubTrigger,
} from "@ui-sdk/react/menu"
import { mergeProps, renderElement } from "@ui-sdk/react/primitive"
import { cn } from "cn"
import { CheckIcon, ChevronRightIcon } from "lucide-react"
import {
  createContext,
  useCallback,
  useContext,
  useId,
  useLayoutEffect,
  useState,
  type ComponentProps,
  type PropsWithChildren,
  type RefObject,
} from "react"
import { createPortal } from "react-dom"

type MenuProps = ComponentProps<typeof Menu>
type TriggerProps = Omit<ComponentProps<typeof MenuContextTrigger>, "tabIndex"> & {
  tabIndex?: number
}
type MenuContentProps = ComponentProps<typeof MenuContent>
type ContentProps = Omit<MenuContentProps, "align" | "alignOffset" | "side" | "sideOffset"> & {
  align?: MenuContentProps["align"]
  alignOffset?: number
  side?: MenuContentProps["side"] | "inline-start" | "inline-end"
  sideOffset?: number
  "data-slot"?: string
}
type PortalOptions = Pick<MenuContentProps, "container" | "keepMounted">
type PortalContainer = HTMLElement | ShadowRoot
type PortalContainerRef = RefObject<PortalContainer | null>
type ItemOptions = { inset?: boolean; closeOnClick?: boolean }

const defaultPortalOptions: PortalOptions = {}
const PortalContext = createContext(defaultPortalOptions)

const contentClassName =
  "max-h-(--available-height) origin-(--transform-origin) overflow-x-hidden overflow-y-auto rounded-md bg-popover p-1 text-popover-foreground ring-1 ring-foreground/10 outline-none motion-safe:transition-[opacity,scale] motion-safe:duration-100 motion-safe:data-starting-style:scale-95 motion-safe:data-starting-style:opacity-0 motion-safe:data-ending-style:scale-95 motion-safe:data-ending-style:opacity-0"
const itemClassName =
  "relative flex cursor-default items-center gap-2 rounded-sm px-2 py-1.5 text-sm outline-none select-none data-highlighted:bg-accent data-highlighted:text-accent-foreground data-inset:ps-8 data-disabled:pointer-events-none data-disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4"

function partClassName<State>(
  baseClassName: string,
  className?: string | ((state: State) => string | undefined),
) {
  return typeof className === "function"
    ? (state: State) => cn(baseClassName, className(state))
    : cn(baseClassName, className)
}

function ContextMenu({ loopFocus, loop = loopFocus, ...props }: MenuProps & { loopFocus?: boolean }) {
  return <Menu loop={loop} {...props} />
}

function ContextMenuTrigger({
  className,
  tabIndex = 0,
  disabled,
  onKeyDown,
  ...props
}: TriggerProps) {
  return (
    <MenuContextTrigger
      className={partClassName("select-none", className)}
      tabIndex={tabIndex}
      disabled={disabled}
      onKeyDown={(event) => {
        onKeyDown?.(event)
        const opensContextMenu = event.key === "ContextMenu" || (event.shiftKey && event.key === "F10")
        if (disabled || event.defaultPrevented || !opensContextMenu) return

        const view = event.currentTarget.ownerDocument.defaultView
        if (!view) return
        event.preventDefault()
        // Some browsers do not emit a contextmenu event for Shift+F10.
        event.target.dispatchEvent(new view.MouseEvent("contextmenu", {
          bubbles: true,
          cancelable: true,
          composed: true,
          button: 0,
        }))
      }}
      {...props}
    />
  )
}

function ContextMenuPortal({
  children,
  container,
  keepMounted,
}: PropsWithChildren<{
  container?: PortalContainer | PortalContainerRef | null
  keepMounted?: boolean
}>) {
  const [resolved, setResolved] = useState<{
    source: PortalContainerRef | undefined
    node: PortalContainer | null
  }>()
  const needsResolution = container === undefined || (container !== null && "current" in container)
  let portalContainer: PortalContainer | null = null
  if (!needsResolution) {
    portalContainer = container
  } else if (resolved && resolved.source === container) {
    portalContainer = resolved.node
  }

  // Resolve after the DOM and any custom host ref are available.
  useLayoutEffect(() => {
    if (!needsResolution) return
    const node = container === undefined ? document.body : container.current
    if (!resolved || resolved.source !== container || resolved.node !== node) {
      setResolved({ source: container, node })
    }
  })

  return (
    <PortalContext value={{ container: portalContainer, keepMounted }}>
      {children}
    </PortalContext>
  )
}

function ContextMenuPopup({
  align = "start",
  alignOffset = 4,
  side = "right",
  sideOffset = 0,
  onKeyDown,
  container,
  children,
  keepMounted,
  render,
  popupSlot,
  "data-slot": dataSlot = popupSlot,
  ...props
}: ContentProps & { popupSlot: "context-menu-content" | "context-menu-sub-content" }) {
  const portal = useContext(PortalContext)
  const target = container === undefined ? portal.container : container ?? undefined
  const position = side === "inline-start" ? "start" : side === "inline-end" ? "end" : side
  const keepAccessible = useCallback((element: HTMLDivElement | null) => {
    if (element) return bindPersistentLayer(element)
  }, [])

  if (target === null) return null

  return (
    <MenuContent
      align={align}
      alignOffset={alignOffset}
      side={position}
      sideOffset={sideOffset}
      onKeyDown={(event) => {
        onKeyDown?.(event)
        if (event.key === "Escape") event.stopPropagation()
      }}
      container={target}
      keepMounted={keepMounted ?? portal.keepMounted}
      render={(elementProps, state) => {
        const popupProps = { ...elementProps, "data-slot": dataSlot }
        // Keep explicit submenu portals inside the menu's modal layer.
        if (target && state.nested) {
          const portalProps = state.open ? mergeProps({ ref: keepAccessible }, popupProps) : popupProps
          return createPortal(renderElement("div", portalProps, render, state), target)
        }
        return renderElement("div", popupProps, render, state)
      }}
      {...props}
    >
      {(state) => (
        <PortalContext value={defaultPortalOptions}>
          {typeof children === "function" ? children(state) : children}
        </PortalContext>
      )}
    </MenuContent>
  )
}

function ContextMenuContent({ className, ...props }: ContentProps) {
  return (
    <ContextMenuPopup
      popupSlot="context-menu-content"
      className={partClassName(cn(contentClassName, "min-w-36 shadow-md"), className)}
      {...props}
    />
  )
}

function ContextMenuLabel({
  className,
  inset,
  ...props
}: ComponentProps<typeof MenuGroupLabel> & { inset?: boolean }) {
  return (
    <MenuGroupLabel
      data-inset={inset || undefined}
      className={partClassName(
        "px-2 py-1.5 text-xs font-medium text-muted-foreground data-inset:ps-8",
        className,
      )}
      {...props}
    />
  )
}

function ContextMenuItem({
  className,
  inset,
  variant = "default",
  closeOnClick,
  closeOnSelect = closeOnClick,
  onClick,
  onSelect,
  render,
  ...props
}: ComponentProps<typeof MenuItem> & ItemOptions & { variant?: "default" | "destructive" }) {
  return (
    <MenuItem
      data-inset={inset || undefined}
      data-variant={variant}
      closeOnSelect={closeOnSelect}
      onClick={onClick}
      render={render}
      onSelect={(event) => {
        // Use the click path so keyboard activation reaches handlers on the rendered element.
        if ((onClick || render) && event.type === "keydown" && event.target instanceof HTMLElement) {
          const item = event.target.closest<HTMLElement>('[role="menuitem"]')
          if (item && !item.matches("a[href]")) {
            event.preventDefault()
            item.click()
            return
          }
        }
        return onSelect?.(event)
      }}
      className={partClassName(
        cn(
          "group/context-menu-item",
          itemClassName,
          "not-data-[variant=destructive]:data-highlighted:**:text-accent-foreground data-[variant=destructive]:text-destructive data-[variant=destructive]:data-highlighted:bg-destructive/10 data-[variant=destructive]:data-highlighted:text-destructive data-[variant=destructive]:*:[svg]:text-destructive dark:data-[variant=destructive]:data-highlighted:bg-destructive/20",
        ),
        className,
      )}
      {...props}
    />
  )
}

function ContextMenuCheckIndicator() {
  return (
    <MenuItemIndicator
      className="pointer-events-none absolute end-2 flex items-center justify-center"
      aria-hidden="true"
    >
      <CheckIcon />
    </MenuItemIndicator>
  )
}

function ContextMenuCheckboxItem({
  className,
  children,
  inset,
  value,
  closeOnClick,
  closeOnSelect = closeOnClick,
  ...props
}: Omit<ComponentProps<typeof MenuCheckboxItem>, "value"> & ItemOptions & { value?: string }) {
  const id = useId()

  return (
    <MenuCheckboxItem
      data-inset={inset || undefined}
      value={value ?? id}
      closeOnSelect={closeOnSelect}
      className={partClassName(cn(itemClassName, "pe-8"), className)}
      {...props}
    >
      {(state) => (
        <>
          <ContextMenuCheckIndicator />
          {typeof children === "function" ? children(state) : children}
        </>
      )}
    </MenuCheckboxItem>
  )
}

function ContextMenuRadioItem({
  className,
  children,
  inset,
  closeOnClick,
  closeOnSelect = closeOnClick,
  ...props
}: ComponentProps<typeof MenuRadioItem> & ItemOptions) {
  return (
    <MenuRadioItem
      data-inset={inset || undefined}
      closeOnSelect={closeOnSelect}
      className={partClassName(cn(itemClassName, "pe-8"), className)}
      {...props}
    >
      {(state) => (
        <>
          <ContextMenuCheckIndicator />
          {typeof children === "function" ? children(state) : children}
        </>
      )}
    </MenuRadioItem>
  )
}

function ContextMenuSeparator({ className, ...props }: ComponentProps<typeof MenuSeparator>) {
  return (
    <MenuSeparator
      className={partClassName("-mx-1 my-1 h-px bg-border", className)}
      {...props}
    />
  )
}

function ContextMenuShortcut({ className, ...props }: ComponentProps<typeof MenuShortcut>) {
  return (
    <MenuShortcut
      className={partClassName(
        "ms-auto text-xs tracking-widest text-muted-foreground group-data-highlighted/context-menu-item:text-accent-foreground",
        className,
      )}
      {...props}
    />
  )
}

function ContextMenuSub({
  loopFocus,
  loop = loopFocus,
  ...props
}: ComponentProps<typeof MenuSub> & { loopFocus?: boolean }) {
  return <MenuSub loop={loop} {...props} />
}

function ContextMenuSubTrigger({
  className,
  children,
  inset,
  ...props
}: ComponentProps<typeof MenuSubTrigger> & { inset?: boolean }) {
  return (
    <MenuSubTrigger
      data-inset={inset || undefined}
      className={partClassName(
        cn(
          itemClassName,
          "data-open:bg-accent data-open:text-accent-foreground data-highlighted:**:text-accent-foreground",
        ),
        className,
      )}
      {...props}
    >
      {(state) => (
        <>
          {typeof children === "function" ? children(state) : children}
          <ChevronRightIcon aria-hidden="true" className="ms-auto rtl:rotate-180" />
        </>
      )}
    </MenuSubTrigger>
  )
}

function ContextMenuSubContent({
  alignOffset = 4,
  side = "inline-end",
  sideOffset = 0,
  className,
  ...props
}: ContentProps) {
  return (
    <ContextMenuPopup
      popupSlot="context-menu-sub-content"
      alignOffset={alignOffset}
      side={side}
      sideOffset={sideOffset}
      className={partClassName(cn(contentClassName, "min-w-36 shadow-lg"), className)}
      {...props}
    />
  )
}

export {
  ContextMenu,
  ContextMenuPortal,
  ContextMenuTrigger,
  ContextMenuContent,
  ContextMenuGroup,
  ContextMenuLabel,
  ContextMenuItem,
  ContextMenuCheckboxItem,
  ContextMenuRadioGroup,
  ContextMenuRadioItem,
  ContextMenuSeparator,
  ContextMenuShortcut,
  ContextMenuSub,
  ContextMenuSubTrigger,
  ContextMenuSubContent,
}
