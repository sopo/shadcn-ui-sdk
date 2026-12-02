"use client"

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
  useEffect,
  useId,
  useState,
  type ComponentProps,
  type PropsWithChildren,
  type RefObject,
} from "react"

type MenuProps = ComponentProps<typeof Menu>
type MenuContentProps = ComponentProps<typeof MenuContent>
type ContentProps = Omit<MenuContentProps, "side"> & {
  side?: MenuContentProps["side"] | "inline-start" | "inline-end"
}
type PortalOptions = Pick<MenuContentProps, "container" | "keepMounted">
type PortalContainer = HTMLElement | ShadowRoot
type ItemOptions = { inset?: boolean; closeOnClick?: boolean }

const MenuContext = createContext<Pick<MenuProps, "controller" | "dismissible" | "onDismissAttempt">>({})
const PortalContext = createContext<PortalOptions>({})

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

function DropdownMenu({
  modal = true,
  loopFocus,
  loop = loopFocus,
  controller,
  dismissible,
  onDismissAttempt,
  ...props
}: MenuProps & { loopFocus?: boolean }) {
  const [localController] = useState(() => createMenuController())
  const menuController = controller ?? localController

  return (
    <MenuContext value={{ controller: menuController, dismissible, onDismissAttempt }}>
      <Menu
        modal={modal}
        loop={loop}
        controller={menuController}
        dismissible={dismissible}
        onDismissAttempt={onDismissAttempt}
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
  container?: PortalContainer | RefObject<PortalContainer | null> | null
  keepMounted?: boolean
}>) {
  const [target, setTarget] = useState<PortalContainer | null>(null)
  const portalContainer = container && "current" in container ? target : container

  useEffect(() => {
    if (container && "current" in container) setTarget(container.current)
  }, [container])

  // Let MenuContent place the popup in its top layer and retain submenu focus scope.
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
  ...props
}: ContentProps) {
  const portal = useContext(PortalContext)
  const position = side === "inline-start" ? "start" : side === "inline-end" ? "end" : side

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
      {...portal}
      {...props}
    />
  )
}

function DropdownMenuContent({
  className,
  keepMounted,
  ref,
  render,
  ...props
}: ContentProps) {
  const portal = useContext(PortalContext)
  // Keep the popup in a dialog’s focus scope while the menu returns focus.
  const [insideDialog, setInsideDialog] = useState(false)
  const detectDialog = useCallback((element: HTMLDivElement | null) => {
    if (element) setInsideDialog(Boolean(element.closest('[role="dialog"], dialog')))
  }, [])

  return (
    <DropdownMenuPopup
      className={partClassName(cn(contentClassName, "w-(--anchor-width) min-w-32 shadow-md"), className)}
      ref={mergeProps({ ref: detectDialog }, { ref }).ref}
      keepMounted={keepMounted ?? portal.keepMounted ?? insideDialog}
      render={(elementProps, state) =>
        renderElement("div", { ...elementProps, "data-slot": "dropdown-menu-content" }, render, state)
      }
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
