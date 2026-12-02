"use client"

import { bindPersistentLayer } from "@ui-sdk/core"
import {
  createMenuController,
  Menu,
  MenuCheckboxItem,
  MenuContent,
  MenuGroup as DropdownMenuGroup,
  MenuGroupLabel,
  MenuItem,
  MenuItemIndicator,
  MenuRadioGroup as DropdownMenuRadioGroup,
  MenuRadioItem,
  MenuSeparator,
  MenuShortcut,
  MenuSub,
  MenuSubTrigger,
  MenuTrigger,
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
  useRef,
  useState,
  type ComponentProps,
  type PropsWithChildren,
  type RefObject,
} from "react"
import { createPortal } from "react-dom"

type MenuProps = ComponentProps<typeof Menu>
type MenuContentProps = ComponentProps<typeof MenuContent>
type ContentProps = Omit<MenuContentProps, "side"> & {
  side?: MenuContentProps["side"] | "inline-start" | "inline-end"
  "data-slot"?: string
}
type PortalOptions = Pick<MenuContentProps, "container" | "keepMounted">
type PortalContainer = HTMLElement | ShadowRoot
type PortalContainerRef = RefObject<PortalContainer | null>
type ItemOptions = { inset?: boolean; closeOnClick?: boolean }
type OpenChangeDetails = Parameters<NonNullable<MenuProps["onOpenChange"]>>[1]

const MenuContext = createContext<Pick<MenuProps, "controller" | "dismissible" | "onDismissAttempt"> & {
  focusReturnPopup?: RefObject<HTMLDivElement | null>
}>({})
const defaultPortalOptions: PortalOptions = {}
const PortalContext = createContext(defaultPortalOptions)

const contentClassName =
  "max-h-(--available-height) origin-(--transform-origin) overflow-x-hidden overflow-y-auto rounded-md bg-popover p-1 text-popover-foreground ring-1 ring-foreground/10 outline-none motion-safe:transition-[opacity,scale] motion-safe:duration-100 motion-safe:data-starting-style:scale-95 motion-safe:data-starting-style:opacity-0 motion-safe:data-ending-style:scale-95 motion-safe:data-ending-style:opacity-0"
const itemClassName =
  "relative flex cursor-default items-center gap-2 rounded-sm px-2 py-1.5 text-sm outline-none select-none data-highlighted:bg-accent data-highlighted:text-accent-foreground data-inset:ps-8 data-disabled:pointer-events-none data-disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4"
const indicatorClassName =
  "pointer-events-none absolute end-2 flex items-center justify-center"

function partClassName<State>(
  baseClassName: string,
  className?: string | ((state: State) => string | undefined),
) {
  return typeof className === "function"
    ? (state: State) => cn(baseClassName, className(state))
    : cn(baseClassName, className)
}

function menuCanReturnFocus(popup: HTMLDivElement) {
  const { activeElement, body } = popup.ownerDocument
  if (!activeElement || activeElement === body || popup.contains(activeElement)) return true
  const root = popup.getRootNode()
  return root instanceof ShadowRoot && popup.contains(root.activeElement)
}

function DropdownMenu({
  modal = true,
  loopFocus,
  loop = loopFocus,
  controller,
  dismissible,
  onDismissAttempt,
  onOpenChange,
  onOpenChangeComplete,
  ...props
}: MenuProps & { loopFocus?: boolean }) {
  const [localController] = useState(() => createMenuController())
  const menuController = controller ?? localController
  const focusReturnPopup = useRef<HTMLDivElement>(null)
  const outsideDismissal = useRef<{ popup: HTMLDivElement; details: OpenChangeDetails } | null>(null)

  return (
    <MenuContext value={{ controller: menuController, dismissible, onDismissAttempt, focusReturnPopup }}>
      <Menu
        modal={modal}
        loop={loop}
        controller={menuController}
        dismissible={dismissible}
        onDismissAttempt={onDismissAttempt}
        onOpenChange={(open, details) => {
          outsideDismissal.current = null
          const popup = focusReturnPopup.current
          if (!open && modal === true && details.reason === "outside-press" && details.event &&
            popup && menuCanReturnFocus(popup)) {
            outsideDismissal.current = { popup, details }
          }

          onOpenChange?.(open, details)
          if (details.canceled && outsideDismissal.current?.details === details) {
            outsideDismissal.current = null
          }
        }}
        onOpenChangeComplete={(open) => {
          const dismissal = outsideDismissal.current
          if (!open) outsideDismissal.current = null
          onOpenChangeComplete?.(open)

          // The SDK leaves focus alone after an outside press, even when a modal menu consumed it.
          if (!open && dismissal && !dismissal.details.canceled && !menuController.isOpen() &&
            menuCanReturnFocus(dismissal.popup)) {
            menuController.focus()
          }
        }}
        {...props}
      />
    </MenuContext>
  )
}

function DropdownMenuTrigger({
  controller,
  onKeyDown,
  ...props
}: ComponentProps<typeof MenuTrigger>) {
  const menu = useContext(MenuContext)
  const menuController = controller ?? menu.controller

  return (
    <MenuTrigger
      controller={controller}
      onKeyDown={(event) => {
        onKeyDown?.(event)
        if (
          event.key !== "Escape" ||
          event.currentTarget.getAttribute("aria-expanded") !== "true" ||
          !event.currentTarget.closest('[role="dialog"], dialog') ||
          !menuController
        ) return

        // A pointer-opened menu still has focus on its trigger inside the dialog.
        event.stopPropagation()
        if (event.defaultPrevented) return

        const details = { reason: "escape-key" as const, event: event.nativeEvent }
        if (menu.dismissible === false) menu.onDismissAttempt?.(details)
        else menuController.close(details)
      }}
      {...props}
    />
  )
}

function DropdownMenuPortal({
  children,
  container,
  keepMounted,
}: PropsWithChildren<{
  container?: PortalContainer | PortalContainerRef | null
  keepMounted?: boolean
}>) {
  const [resolved, setResolved] = useState<{ ref: PortalContainerRef; node: PortalContainer | null }>()
  let portalContainer: PortalContainer | null | undefined
  if (container && "current" in container) {
    portalContainer = resolved?.ref === container ? resolved.node : null
  } else {
    portalContainer = container
  }

  // Resolve after the host ref is attached, before displaying the popup.
  useLayoutEffect(() => {
    if (!container || !("current" in container)) return
    const node = container.current
    if (resolved?.ref !== container || resolved.node !== node) {
      setResolved({ ref: container, node })
    }
  })

  return (
    <PortalContext value={{ container: portalContainer, keepMounted }}>
      {children}
    </PortalContext>
  )
}

function DropdownMenuPopup({
  align = "start",
  alignOffset = 0,
  side = "bottom",
  sideOffset = 4,
  onKeyDown,
  container,
  children,
  keepMounted,
  render,
  popupSlot,
  "data-slot": dataSlot = popupSlot,
  ...props
}: ContentProps & { popupSlot: "dropdown-menu-content" | "dropdown-menu-sub-content" }) {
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
        // A containing Dialog should handle Escape after its menu has closed.
        if (event.key === "Escape") event.stopPropagation()
      }}
      container={target}
      keepMounted={keepMounted ?? portal.keepMounted}
      render={(elementProps, state) => {
        const popupProps = { ...elementProps, "data-slot": dataSlot }
        // SDK sheet submenus drill into their parent and need to stay inline.
        if (target && state.nested && state.presentation === "popover") {
          // Preserve root modality by keeping only the open submenu accessible in its host.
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

function DropdownMenuContent({
  className,
  finalFocus,
  keepMounted,
  ref,
  ...props
}: ContentProps) {
  const portal = useContext(PortalContext)
  const { focusReturnPopup } = useContext(MenuContext)
  const returnFocusRef = finalFocus === undefined || finalFocus === "trigger" ? focusReturnPopup : undefined
  // Keep the popup in a dialog’s focus scope while the menu returns focus.
  const [insideDialog, setInsideDialog] = useState(false)
  const detectDialog = useCallback((element: HTMLDivElement | null) => {
    if (element) setInsideDialog(Boolean(element.closest('[role="dialog"], dialog')))
  }, [])

  return (
    <DropdownMenuPopup
      popupSlot="dropdown-menu-content"
      className={partClassName(cn(contentClassName, "w-(--anchor-width) min-w-32 shadow-md"), className)}
      finalFocus={finalFocus}
      ref={mergeProps({ ref: detectDialog }, { ref: returnFocusRef }, { ref }).ref}
      keepMounted={keepMounted ?? portal.keepMounted ?? insideDialog}
      {...props}
    />
  )
}

function DropdownMenuLabel({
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

function DropdownMenuItem({
  className,
  inset,
  variant = "default",
  closeOnClick,
  closeOnSelect = closeOnClick,
  onClick,
  onSelect,
  ...props
}: ComponentProps<typeof MenuItem> & ItemOptions & { variant?: "default" | "destructive" }) {
  return (
    <MenuItem
      data-inset={inset || undefined}
      data-variant={variant}
      closeOnSelect={closeOnSelect}
      onClick={onClick}
      onSelect={(event) => {
        // Base UI also invokes onClick when a plain item is activated by keyboard.
        if (onClick && event.type === "keydown" && event.target instanceof HTMLElement) {
          const item = event.target.closest<HTMLElement>('[role="menuitem"]')
          if (item && item.tagName !== "A") {
            event.preventDefault()
            item.click()
            return
          }
        }
        return onSelect?.(event)
      }}
      className={partClassName(
        cn(
          "group/dropdown-menu-item",
          itemClassName,
          "not-data-[variant=destructive]:data-highlighted:**:text-accent-foreground data-[variant=destructive]:text-destructive data-[variant=destructive]:data-highlighted:bg-destructive/10 data-[variant=destructive]:data-highlighted:text-destructive data-[variant=destructive]:*:[svg]:text-destructive dark:data-[variant=destructive]:data-highlighted:bg-destructive/20",
        ),
        className,
      )}
      {...props}
    />
  )
}

function DropdownMenuCheckboxItem({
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
          <MenuItemIndicator className={indicatorClassName} aria-hidden="true">
            <CheckIcon />
          </MenuItemIndicator>
          {typeof children === "function" ? children(state) : children}
        </>
      )}
    </MenuCheckboxItem>
  )
}

function DropdownMenuRadioItem({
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
          <MenuItemIndicator className={indicatorClassName} aria-hidden="true">
            <CheckIcon />
          </MenuItemIndicator>
          {typeof children === "function" ? children(state) : children}
        </>
      )}
    </MenuRadioItem>
  )
}

function DropdownMenuSeparator({ className, ...props }: ComponentProps<typeof MenuSeparator>) {
  return (
    <MenuSeparator
      className={partClassName("-mx-1 my-1 h-px bg-border", className)}
      {...props}
    />
  )
}

function DropdownMenuShortcut({ className, ...props }: ComponentProps<typeof MenuShortcut>) {
  return (
    <MenuShortcut
      className={partClassName(
        "ms-auto text-xs tracking-widest text-muted-foreground group-data-highlighted/dropdown-menu-item:text-accent-foreground",
        className,
      )}
      {...props}
    />
  )
}

function DropdownMenuSub({
  loopFocus,
  loop = loopFocus,
  ...props
}: ComponentProps<typeof MenuSub> & { loopFocus?: boolean }) {
  return <MenuSub loop={loop} {...props} />
}

function DropdownMenuSubTrigger({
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

function DropdownMenuSubContent({
  alignOffset = -3,
  side = "inline-end",
  sideOffset = 0,
  className,
  ...props
}: ContentProps) {
  return (
    <DropdownMenuPopup
      popupSlot="dropdown-menu-sub-content"
      alignOffset={alignOffset}
      side={side}
      sideOffset={sideOffset}
      className={partClassName(cn(contentClassName, "w-auto min-w-24 shadow-lg"), className)}
      {...props}
    />
  )
}

export {
  DropdownMenu,
  DropdownMenuPortal,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuLabel,
  DropdownMenuItem,
  DropdownMenuCheckboxItem,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuSeparator,
  DropdownMenuShortcut,
  DropdownMenuSub,
  DropdownMenuSubTrigger,
  DropdownMenuSubContent,
}
