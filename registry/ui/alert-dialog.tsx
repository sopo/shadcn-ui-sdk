"use client"

import {
  AlertDialog as AlertDialogPrimitive,
  AlertDialogBackdrop,
  AlertDialogClose,
  AlertDialogContent as AlertDialogContentPrimitive,
  AlertDialogDescription as AlertDialogDescriptionPrimitive,
  AlertDialogTitle as AlertDialogTitlePrimitive,
  AlertDialogTrigger as AlertDialogTriggerPrimitive,
} from "@ui-sdk/react/alert-dialog"
import { renderElement, type PartProps } from "@ui-sdk/react/primitive"
import { cn } from "cn"
import { createContext, useContext, useEffect, useState, type ComponentProps, type RefObject } from "react"
import { createPortal } from "react-dom"

import { Button } from "./button"

const PortalKeepMounted = createContext<boolean | undefined>(undefined)

function partClassName<State>(
  baseClassName: string,
  className?: string | ((state: State) => string | undefined),
) {
  return typeof className === "function"
    ? (state: State) => cn(baseClassName, className(state))
    : cn(baseClassName, className)
}

function AlertDialog(props: ComponentProps<typeof AlertDialogPrimitive>) {
  return (
    <PortalKeepMounted value={undefined}>
      <AlertDialogPrimitive {...props} />
    </PortalKeepMounted>
  )
}

function AlertDialogTrigger(props: ComponentProps<typeof AlertDialogTriggerPrimitive>) {
  return <AlertDialogTriggerPrimitive data-slot="alert-dialog-trigger" {...props} />
}

function AlertDialogPortal({
  container,
  keepMounted = false,
  render,
  ...props
}: PartProps<"div"> & {
  container?: HTMLElement | ShadowRoot | RefObject<HTMLElement | ShadowRoot | null> | null
  keepMounted?: boolean
}) {
  const [target, setTarget] = useState<HTMLElement | ShadowRoot | null>(null)

  useEffect(() => {
    const element = container && "current" in container ? container.current : container
    setTarget(element ?? document.body)
  }, [container])

  if (!target) return null

  return createPortal(
    <PortalKeepMounted value={keepMounted}>
      {renderElement("div", { "data-slot": "alert-dialog-portal", ...props }, render, {})}
    </PortalKeepMounted>,
    target,
  )
}

function AlertDialogOverlay({
  className,
  render,
  ...props
}: ComponentProps<typeof AlertDialogBackdrop>) {
  return (
    <AlertDialogBackdrop
      className={partClassName(
        "fixed inset-0 isolate bg-black/10 duration-100 supports-backdrop-filter:backdrop-blur-xs data-open:animate-in data-open:fade-in-0 data-closed:animate-out data-closed:fade-out-0 motion-reduce:animate-none",
        className,
      )}
      {...props}
      render={(elementProps, state) =>
        renderElement("div", { ...elementProps, "data-slot": "alert-dialog-overlay" }, render, state)
      }
    />
  )
}

function AlertDialogContent({
  className,
  size = "default",
  keepMounted,
  ...props
}: ComponentProps<typeof AlertDialogContentPrimitive> & { size?: "default" | "sm" }) {
  const portalKeepMounted = useContext(PortalKeepMounted)
  const popup = (
    <AlertDialogContentPrimitive
      data-slot="alert-dialog-content"
      data-size={size}
      keepMounted={keepMounted ?? portalKeepMounted}
      className={partClassName(
        "group/alert-dialog-content fixed inset-auto top-1/2 left-1/2 grid max-h-[calc(100%-2rem)] w-[calc(100%-2rem)] -translate-x-1/2 -translate-y-1/2 gap-6 overflow-auto rounded-xl bg-popover p-6 text-popover-foreground ring-1 ring-foreground/10 duration-100 outline-none data-[size=default]:max-w-xs data-[size=sm]:max-w-xs data-[size=default]:sm:max-w-lg data-open:animate-in data-open:fade-in-0 data-open:zoom-in-95 data-closed:animate-out data-closed:fade-out-0 data-closed:zoom-out-95 motion-reduce:animate-none",
        className,
      )}
      {...props}
    />
  )

  return portalKeepMounted === undefined ? (
    <AlertDialogPortal>
      <AlertDialogOverlay />
      {popup}
    </AlertDialogPortal>
  ) : popup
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
