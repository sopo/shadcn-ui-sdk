"use client"

import { dialog } from "@ui-sdk/core/dialog"
import {
  Dialog as DialogPrimitive,
  type DialogBackdropState,
  DialogClose as DialogClosePrimitive,
  DialogContent as DialogContentPrimitive,
  DialogDescription as DialogDescriptionPrimitive,
  DialogTitle as DialogTitlePrimitive,
  DialogTrigger as DialogTriggerPrimitive,
} from "@ui-sdk/react/dialog"
import { mergeProps, renderElement, usePart, type PartProps } from "@ui-sdk/react/primitive"
import { cn } from "cn"
import { XIcon } from "lucide-react"
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useId,
  useLayoutEffect,
  useState,
  type ComponentProps,
  type RefObject,
} from "react"
import { createPortal } from "react-dom"

import { Button } from "@/components/ui/button"

type PortalContainer = Element | DocumentFragment

const ContainerContext = createContext<PortalContainer | null>(null)
const PortalContext = createContext<{
  portalElement: HTMLDivElement | null
  keepMounted: boolean
  hasOverlay: boolean
  registerOverlay: () => () => void
} | null>(null)

function partClassName<State>(
  baseClassName: string,
  className?: string | ((state: State) => string | undefined),
) {
  return typeof className === "function"
    ? (state: State) => cn(baseClassName, className(state))
    : cn(baseClassName, className)
}

function Dialog({ container, ...props }: ComponentProps<typeof DialogPrimitive>) {
  return (
    <ContainerContext value={container ?? null}>
      <PortalContext value={null}>
        <DialogPrimitive {...props} />
      </PortalContext>
    </ContainerContext>
  )
}

function DialogTrigger(props: ComponentProps<typeof DialogTriggerPrimitive>) {
  return <DialogTriggerPrimitive data-slot="dialog-trigger" {...props} />
}

function DialogPortal({
  container,
  keepMounted = false,
  children,
  render,
  ...props
}: PartProps<"div"> & {
  container?: PortalContainer | RefObject<PortalContainer | null> | null
  keepMounted?: boolean
}) {
  const defaultContainer = useContext(ContainerContext)
  const [target, setTarget] = useState<PortalContainer | null>(null)
  const [portalElement, setPortalElement] = useState<HTMLDivElement | null>(null)
  const [overlayCount, setOverlayCount] = useState(0)
  const registerOverlay = useCallback(() => {
    setOverlayCount((count) => count + 1)
    return () => setOverlayCount((count) => count - 1)
  }, [])
  const presenceId = useId()

  useEffect(() => {
    const requestedTarget = container && "current" in container ? container.current : container
    setTarget(container === null ? null : requestedTarget ?? defaultContainer ?? document.body)
  }, [container, defaultContainer])

  // Use the SDK's popup presence so the portal stays mounted through exit animations.
  const presence = usePart(dialog, "content", { id: presenceId }, { render: () => <></> })
  if (container === null || !target || (!keepMounted && !presence)) return null

  const content = typeof children === "function" ? children({}) : children
  return createPortal(
    <PortalContext value={{ portalElement, keepMounted, hasOverlay: overlayCount > 0, registerOverlay }}>
      {renderElement(
        "div",
        mergeProps({ "data-slot": "dialog-portal", ref: setPortalElement, children: content }, props),
        render,
        {},
      )}
    </PortalContext>,
    target,
  )
}

function DialogClose(props: ComponentProps<typeof DialogClosePrimitive>) {
  return <DialogClosePrimitive data-slot="dialog-close" {...props} />
}

type DialogOverlayProps = PartProps<"div", DialogBackdropState> & { forceRender?: boolean }

function DialogOverlay(props: DialogOverlayProps) {
  const registerOverlay = useContext(PortalContext)?.registerOverlay
  useLayoutEffect(() => registerOverlay?.(), [registerOverlay])

  return <DialogBackdrop {...props} />
}

function DialogBackdrop({
  className,
  forceRender = false,
  render,
  ...props
}: DialogOverlayProps) {
  return usePart(dialog, "backdrop", {}, {
    className: partClassName(
      "fixed inset-0 isolate z-50 bg-black/10 duration-100 supports-backdrop-filter:backdrop-blur-xs data-open:animate-in data-open:fade-in-0 data-closed:animate-out data-closed:fade-out-0 motion-reduce:animate-none",
      className,
    ),
    ...props,
    render: (elementProps, state) =>
      state.nested && !forceRender
        ? <></>
        : renderElement("div", { ...elementProps, "data-slot": "dialog-overlay" }, render, state),
  })
}

function DialogPopup({ container, keepMounted, ...props }: ComponentProps<typeof DialogContentPrimitive>) {
  const portal = useContext(PortalContext)
  if (!portal?.portalElement) return null

  return (
    <DialogContentPrimitive
      container={container ?? portal.portalElement}
      keepMounted={keepMounted ?? portal.keepMounted}
      {...props}
    />
  )
}

function DialogContent({
  className,
  children,
  showCloseButton = true,
  container,
  keepMounted,
  ...props
}: ComponentProps<typeof DialogContentPrimitive> & { showCloseButton?: boolean }) {
  const portal = useContext(PortalContext)
  const popup = (
    <DialogPopup
      data-slot="dialog-content"
      className={partClassName(
        "fixed inset-auto top-1/2 left-1/2 z-50 flex max-h-[calc(100dvh-2rem)] w-full max-w-[calc(100%-2rem)] -translate-x-1/2 -translate-y-1/2 flex-col gap-6 overflow-y-auto rounded-xl bg-popover p-6 text-sm text-popover-foreground ring-1 ring-foreground/10 duration-100 outline-none sm:max-w-md data-open:animate-in data-open:fade-in-0 data-open:zoom-in-95 data-closed:animate-out data-closed:fade-out-0 data-closed:zoom-out-95 motion-reduce:animate-none",
        className,
      )}
      container={portal ? container : undefined}
      keepMounted={keepMounted}
      {...props}
    >
      {(state) => (
        <>
          {typeof children === "function" ? children(state) : children}
          {showCloseButton && (
            <DialogClose render={<Button variant="ghost" className="absolute inset-e-4 top-4" size="icon-sm" />}>
              <XIcon aria-hidden="true" />
              <span className="sr-only">Close</span>
            </DialogClose>
          )}
        </>
      )}
    </DialogPopup>
  )
  const layer = (
    <>
      {(!portal || (portal.portalElement && !portal.hasOverlay)) && <DialogBackdrop />}
      {popup}
    </>
  )
  return portal ? layer : (
    <DialogPortal container={container ?? undefined} keepMounted={keepMounted}>
      {layer}
    </DialogPortal>
  )
}

function DialogHeader({ className, ...props }: ComponentProps<"div">) {
  return <div data-slot="dialog-header" className={cn("flex shrink-0 flex-col gap-2", className)} {...props} />
}

function DialogFooter({
  className,
  children,
  showCloseButton = false,
  ...props
}: ComponentProps<"div"> & { showCloseButton?: boolean }) {
  return (
    <div
      data-slot="dialog-footer"
      className={cn("flex shrink-0 flex-col-reverse gap-2 sm:flex-row sm:justify-end", className)}
      {...props}
    >
      {children}
      {showCloseButton && <DialogClose render={<Button variant="outline">Close</Button>} />}
    </div>
  )
}

function DialogTitle({ className, ...props }: ComponentProps<typeof DialogTitlePrimitive>) {
  return (
    <DialogTitlePrimitive
      data-slot="dialog-title"
      className={partClassName("font-heading leading-none font-medium", className)}
      {...props}
    />
  )
}

function DialogDescription({ className, ...props }: ComponentProps<typeof DialogDescriptionPrimitive>) {
  return (
    <DialogDescriptionPrimitive
      data-slot="dialog-description"
      className={partClassName(
        "text-sm text-muted-foreground *:[a]:underline *:[a]:underline-offset-3 *:[a]:hover:text-foreground",
        className,
      )}
      {...props}
    />
  )
}

export {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogOverlay,
  DialogPortal,
  DialogTitle,
  DialogTrigger,
}
