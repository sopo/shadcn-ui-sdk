"use client"

import { alertDialog } from "@ui-sdk/core/alert-dialog"
import {
  AlertDialog as AlertDialogPrimitive,
  AlertDialogBackdrop,
  AlertDialogClose,
  AlertDialogContent as AlertDialogContentPrimitive,
  AlertDialogDescription as AlertDialogDescriptionPrimitive,
  AlertDialogTitle as AlertDialogTitlePrimitive,
  AlertDialogTrigger as AlertDialogTriggerPrimitive,
} from "@ui-sdk/react/alert-dialog"
import { mergeProps, renderElement, usePart, type PartProps } from "@ui-sdk/react/primitive"
import { cn } from "cn"
import {
  Children,
  createContext,
  Fragment,
  isValidElement,
  useContext,
  useEffect,
  useId,
  useState,
  type ComponentProps,
  type ReactNode,
  type RefObject,
} from "react"
import { createPortal } from "react-dom"

import { Button } from "./button"

const ContainerContext = createContext<ComponentProps<typeof AlertDialogPrimitive>["container"]>(null)

const PortalContext = createContext<{
  element: HTMLDivElement | null
  keepMounted: boolean
  hasOverlay: boolean
} | null>(null)

function partClassName<State>(
  baseClassName: string,
  className?: string | ((state: State) => string | undefined),
) {
  return typeof className === "function"
    ? (state: State) => cn(baseClassName, className(state))
    : cn(baseClassName, className)
}

function AlertDialog({ container, ...props }: ComponentProps<typeof AlertDialogPrimitive>) {
  return (
    <ContainerContext value={container}>
      <PortalContext value={null}>
        <AlertDialogPrimitive container={container} {...props} />
      </PortalContext>
    </ContainerContext>
  )
}

function AlertDialogTrigger(props: ComponentProps<typeof AlertDialogTriggerPrimitive>) {
  return <AlertDialogTriggerPrimitive data-slot="alert-dialog-trigger" {...props} />
}

function containsOverlay(children: ReactNode): boolean {
  return Children.toArray(children).some((child) => {
    if (!isValidElement<{ children?: ReactNode }>(child)) return false
    if (child.type === AlertDialogOverlay) return true

    const wrapsChildren = child.type === Fragment || typeof child.type === "string"
    return wrapsChildren && containsOverlay(child.props.children)
  })
}

function AlertDialogPortal({
  children,
  container,
  keepMounted = false,
  render,
  ...props
}: PartProps<"div"> & {
  container?: HTMLElement | ShadowRoot | RefObject<HTMLElement | ShadowRoot | null> | null
  keepMounted?: boolean
}) {
  const defaultContainer = useContext(ContainerContext)
  const [target, setTarget] = useState<Element | DocumentFragment | null>(null)
  const [element, setElement] = useState<HTMLDivElement | null>(null)
  const presenceId = useId()

  useEffect(() => {
    const element = container && "current" in container ? container.current : container
    setTarget(element ?? defaultContainer ?? document.body)
  }, [container, defaultContainer])

  // Follow the SDK's popup presence, including the exit animation.
  const presence = usePart(alertDialog, "content", { id: presenceId }, { render: () => <></> })
  if (!target || (!keepMounted && !presence)) return null

  const content = typeof children === "function" ? children({}) : children

  return createPortal(
    <PortalContext value={{ element, keepMounted, hasOverlay: containsOverlay(content) }}>
      {renderElement(
        "div",
        mergeProps({ "data-slot": "alert-dialog-portal", ref: setElement, children: content }, props),
        render,
        {},
      )}
    </PortalContext>,
    target,
  )
}

function AlertDialogOverlay({
  className,
  forceRender = false,
  render,
  ...props
}: ComponentProps<typeof AlertDialogBackdrop> & { forceRender?: boolean }) {
  return usePart(alertDialog, "backdrop", {}, {
    className: partClassName(
      "fixed inset-0 isolate bg-black/10 duration-100 supports-backdrop-filter:backdrop-blur-xs data-open:animate-in data-open:fade-in-0 data-closed:animate-out data-closed:fade-out-0 motion-reduce:animate-none",
      className,
    ),
    ...props,
    render: (elementProps, state) =>
      state.nested && !forceRender
        ? <></>
        : renderElement("div", { ...elementProps, "data-slot": "alert-dialog-overlay" }, render, state),
  })
}

function AlertDialogPopup({
  container,
  keepMounted,
  ...props
}: ComponentProps<typeof AlertDialogContentPrimitive>) {
  const portal = useContext(PortalContext)
  if (!portal?.element) return null

  return (
    <AlertDialogContentPrimitive
      container={container ?? portal.element}
      keepMounted={keepMounted ?? portal.keepMounted}
      {...props}
    />
  )
}

function AlertDialogContent({
  className,
  size = "default",
  keepMounted,
  ...props
}: ComponentProps<typeof AlertDialogContentPrimitive> & { size?: "default" | "sm" }) {
  const portal = useContext(PortalContext)
  const popup = (
    <AlertDialogPopup
      data-slot="alert-dialog-content"
      data-size={size}
      keepMounted={keepMounted}
      className={partClassName(
        "group/alert-dialog-content fixed inset-auto top-1/2 left-1/2 grid max-h-[calc(100%-2rem)] w-[calc(100%-2rem)] -translate-x-1/2 -translate-y-1/2 gap-6 overflow-auto rounded-xl bg-popover p-6 text-popover-foreground ring-1 ring-foreground/10 duration-100 outline-none data-[size=default]:max-w-xs data-[size=sm]:max-w-xs data-[size=default]:sm:max-w-lg data-open:animate-in data-open:fade-in-0 data-open:zoom-in-95 data-closed:animate-out data-closed:fade-out-0 data-closed:zoom-out-95 motion-reduce:animate-none",
        className,
      )}
      {...props}
    />
  )

  if (portal?.hasOverlay) return popup

  const layer = (
    <>
      <AlertDialogOverlay />
      {popup}
    </>
  )
  return portal ? layer : <AlertDialogPortal keepMounted={keepMounted}>{layer}</AlertDialogPortal>
}

function AlertDialogHeader({ className, ...props }: ComponentProps<"div">) {
  return (
    <div
      data-slot="alert-dialog-header"
      className={cn(
        "grid grid-rows-[auto_1fr] place-items-center gap-1.5 text-center has-data-[slot=alert-dialog-media]:grid-rows-[auto_auto_1fr] has-data-[slot=alert-dialog-media]:gap-x-6 sm:group-data-[size=default]/alert-dialog-content:place-items-start sm:group-data-[size=default]/alert-dialog-content:text-start sm:group-data-[size=default]/alert-dialog-content:has-data-[slot=alert-dialog-media]:grid-rows-[auto_1fr]",
        className,
      )}
      {...props}
    />
  )
}

function AlertDialogFooter({ className, ...props }: ComponentProps<"div">) {
  return (
    <div
      data-slot="alert-dialog-footer"
      className={cn(
        "flex flex-col-reverse gap-2 group-data-[size=sm]/alert-dialog-content:grid group-data-[size=sm]/alert-dialog-content:grid-cols-2 sm:flex-row sm:justify-end",
        className,
      )}
      {...props}
    />
  )
}

function AlertDialogMedia({ className, ...props }: ComponentProps<"div">) {
  return (
    <div
      data-slot="alert-dialog-media"
      className={cn(
        "mb-2 inline-flex size-16 items-center justify-center rounded-md bg-muted sm:group-data-[size=default]/alert-dialog-content:row-span-2 *:[svg:not([class*='size-'])]:size-8",
        className,
      )}
      {...props}
    />
  )
}

function AlertDialogTitle({
  className,
  ...props
}: ComponentProps<typeof AlertDialogTitlePrimitive>) {
  return (
    <AlertDialogTitlePrimitive
      data-slot="alert-dialog-title"
      className={partClassName(
        "font-heading text-lg font-medium sm:group-data-[size=default]/alert-dialog-content:group-has-data-[slot=alert-dialog-media]/alert-dialog-content:col-start-2",
        className,
      )}
      {...props}
    />
  )
}

function AlertDialogDescription({
  className,
  ...props
}: ComponentProps<typeof AlertDialogDescriptionPrimitive>) {
  return (
    <AlertDialogDescriptionPrimitive
      data-slot="alert-dialog-description"
      className={partClassName(
        "text-sm text-balance text-muted-foreground md:text-pretty *:[a]:underline *:[a]:underline-offset-3 *:[a]:hover:text-foreground",
        className,
      )}
      {...props}
    />
  )
}

function AlertDialogAction(props: ComponentProps<typeof Button>) {
  return <Button data-slot="alert-dialog-action" {...props} />
}

function AlertDialogCancel({
  variant = "outline",
  size = "default",
  ...props
}: ComponentProps<typeof AlertDialogClose> & Pick<ComponentProps<typeof Button>, "variant" | "size">) {
  return (
    <AlertDialogClose
      data-slot="alert-dialog-cancel"
      render={<Button variant={variant} size={size} />}
      {...props}
    />
  )
}

export {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogMedia,
  AlertDialogOverlay,
  AlertDialogPortal,
  AlertDialogTitle,
  AlertDialogTrigger,
}
