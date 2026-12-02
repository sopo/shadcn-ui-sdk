"use client"

import * as React from "react"
import { createPortal } from "react-dom"
import { toastRegion, type ToastRegionState, type ToastState } from "@ui-sdk/core/toast"
import { createOverlays, OverlayHost } from "@ui-sdk/react/overlays"
import { mergeProps, renderElement, usePart, type PartProps } from "@ui-sdk/react/primitive"
import {
  createToaster,
  ToastRegion,
  type ToastAction as ToastActionPrimitive,
  type ToastClose as ToastClosePrimitive,
  type ToastData,
  type ToastOptions,
} from "@ui-sdk/react/toast"
import { cn } from "cn"
import {
  CircleCheckIcon,
  InfoIcon,
  LoaderCircleIcon,
  OctagonXIcon,
  TriangleAlertIcon,
  XIcon,
} from "lucide-react"

import { Button } from "@/components/ui/button"

type ToastOptionsInput<Data extends object = object> = {
  id?: string
  title?: React.ReactNode
  description?: React.ReactNode
  type?: string
  timeout?: number
  priority?: "low" | "high"
  onClose?: () => void
  actionProps?: React.ComponentPropsWithoutRef<"button">
  data?: Data
}

type ToastUpdate<Data extends object> = Omit<ToastOptionsInput<Data>, "id">
type ToastObject<Data extends object = object> = ToastUpdate<Data> & { id: string }
type ToastMessage<Data extends object> = string | ToastUpdate<Data>
type PromiseOptions<Value, Data extends object> = {
  loading: ToastMessage<Data>
  success: ToastMessage<Data> | ((value: Value) => ToastMessage<Data>)
  error: ToastMessage<Data> | ((error: unknown) => ToastMessage<Data>)
}

const defaultTimeout = 5000
const emptyToasts: readonly ToastData<React.ReactNode>[] = []
const managers = new WeakMap<object, ReturnType<typeof createQueue>>()

function createQueue() {
  const overlays = createOverlays()
  const queue = createToaster({ overlays })
  return { overlays, queue, timeout: defaultTimeout }
}

function toastRecord<Data extends object>(item: ToastData<unknown>): ToastObject<Data> {
  return { ...(item.data as ToastUpdate<Data>), id: item.id }
}

function toOptions<Data extends object>(
  record: ToastOptionsInput<Data>,
  timeout: number,
): ToastOptions<React.ReactNode> {
  const { id, title, description, type, priority, onClose, actionProps } = record
  const knownType =
    type === "success" || type === "info" || type === "warning" ||
    type === "error" || type === "loading"
      ? type
      : "default"
  const duration = knownType === "loading" ? 0 : record.timeout ?? timeout
  return {
    id,
    title,
    description,
    type: knownType,
    priority: priority === "high" ? "assertive" : "polite",
    duration: duration === 0 ? Infinity : duration,
    action: actionProps ? { label: actionProps.children, dismiss: false } : undefined,
    onDismiss: onClose,
    data: record,
  }
}

function resolveToastMessage<Data extends object>(message: ToastMessage<Data>): ToastUpdate<Data> {
  return typeof message === "string" ? { description: message } : message
}

function createToastManager<Data extends object = object>() {
  const entry = createQueue()
  const { queue } = entry
  const manager = {
    add<T extends Data = Data>(options: ToastOptionsInput<T>) {
      const current = options.id && queue.toasts().find((item) => item.id === options.id)
      const record = current ? { ...toastRecord<T>(current), ...options } : options
      return queue(toOptions(record, entry.timeout))
    },
    close(id?: string) {
      queue.dismiss(id)
    },
    update<T extends Data = Data>(
      id: string,
      updates: ToastUpdate<T> | ((previous: ToastObject<T>) => ToastUpdate<T>),
    ) {
      const current = queue.toasts().find((item) => item.id === id)
      if (!current) return
      const previous = toastRecord<T>(current)
      const options = typeof updates === "function" ? updates(previous) : updates
      queue.update(id, toOptions({ ...previous, ...options }, entry.timeout))
    },
    promise<Value, T extends Data = Data>(
      promise: Promise<Value>,
      options: PromiseOptions<Value, T>,
    ) {
      const { loading, success, error } = options
      function settle(message: ToastMessage<T>, type: "success" | "error") {
        const result = resolveToastMessage(message)
        const current = queue.toasts().find((item) => item.id === id)
        return toOptions({
          ...(current && toastRecord<T>(current)),
          ...result,
          type,
          timeout: result.timeout,
        }, entry.timeout)
      }

      const id: string = queue.promise(promise, {
        loading: toOptions({ ...resolveToastMessage(loading), type: "loading" }, entry.timeout),
        success: (value) => settle(typeof success === "function" ? success(value) : success, "success"),
        error: (reason) => settle(typeof error === "function" ? error(reason) : error, "error"),
      })
      return promise
    },
  }
  managers.set(manager, entry)
  return manager
}

const toast = createToastManager()
type ToastManager = typeof toast

type ToastProviderProps = {
  children?: React.ReactNode
  toastManager?: ToastManager
  timeout?: number
  limit?: number
}

const ToastContext = React.createContext<{ manager: ToastManager; limit: number } | null>(null)
const CurrentToastContext = React.createContext<ToastObject | null>(null)
const ViewportToastsContext = React.createContext<ToastRegionState["toasts"] | null>(null)

function useToastContext() {
  const context = React.use(ToastContext)
  if (!context) throw new Error("Toast parts must be used inside ToastProvider.")
  return context
}

function useCurrentToast() {
  const item = React.use(CurrentToastContext)
  if (!item) throw new Error("Toast parts must be used inside Toast.")
  return item
}

function getQueue(manager: ToastManager) {
  const entry = managers.get(manager)
  if (!entry) throw new Error("Use createToastManager() to create a manager for ToastProvider.")
  return entry
}

function ToastProvider({ children, toastManager, timeout = defaultTimeout, limit = 3 }: ToastProviderProps) {
  const [localManager] = React.useState(() => createToastManager())
  const manager = toastManager ?? localManager
  React.useLayoutEffect(() => {
    const entry = getQueue(manager)
    entry.timeout = timeout
    return () => {
      entry.timeout = defaultTimeout
    }
  }, [manager, timeout])
  return (
    <ToastContext.Provider value={{ manager, limit }}>
      <ViewportToastsContext.Provider value={null}>{children}</ViewportToastsContext.Provider>
    </ToastContext.Provider>
  )
}

function useToastManager<Data extends object = object>() {
  const { manager } = useToastContext()
  const { queue } = getQueue(manager)
  const items = React.useSyncExternalStore(queue.subscribe, queue.toasts, () => emptyToasts)
  // The viewport keeps closing items in the SDK region until their animation ends.
  const viewportItems = React.use(ViewportToastsContext)
  return {
    toasts: viewportItems
      ? viewportItems.map(({ toast }) => toastRecord<Data>(toast))
      : items.map((item) => toastRecord<Data>(item)),
    add: manager.add<Data>,
    close: manager.close,
    update: manager.update<Data>,
    promise: <Value,>(promise: Promise<Value>, options: PromiseOptions<Value, Data>) =>
      manager.promise(promise, options),
  }
}

type ToastPortalProps = PartProps<"div"> & {
  container?: HTMLElement | ShadowRoot | React.RefObject<HTMLElement | ShadowRoot | null> | null
}

const ToastPortalContext = React.createContext<HTMLElement | null | undefined>(undefined)

function ToastPortal({ children, container, render, ...props }: ToastPortalProps) {
  const [element, setElement] = React.useState<HTMLDivElement | null>(null)
  const [target, setTarget] = React.useState<HTMLElement | ShadowRoot | null>(null)
  React.useLayoutEffect(() => {
    const parent = container && "current" in container ? container.current : container
    setTarget(parent ?? document.body)
  }, [container])
  return target && createPortal(
    renderElement("div", mergeProps({ "data-slot": "toast-portal", ...props }, {
      ref: setElement,
      children: (
        <ToastPortalContext.Provider value={element}>
          {typeof children === "function" ? children({}) : children}
        </ToastPortalContext.Provider>
      ),
    }), render, {}),
    target,
  )
}

type ToastViewportProps = Omit<React.ComponentProps<typeof ToastRegion>, "children" | "toaster" | "maxVisible" | "container" | "ref"> & {
  children?: React.ReactNode
  ref?: React.Ref<HTMLDivElement>
}

const viewportClassName = cn(
  "group/toast-viewport pointer-events-none fixed inset-x-4 bottom-[calc(1rem+var(--keyboard-inset,0px))] mx-auto h-(--toast-front-height) w-auto max-w-sm overflow-visible outline-none sm:w-full",
  "[--toast-direction:-1] data-[side=top]:top-4 data-[side=top]:bottom-auto data-[side=top]:[--toast-direction:1]",
  "sm:data-[align=end]:start-auto sm:data-[align=start]:end-auto data-expanded:h-[calc(var(--toast-stack-height)+(var(--toast-count)-1)*0.75rem)]",
  "[&>ol]:m-0 [&>ol]:list-none [&>ol]:p-0",
)

function ToastViewport({ children, className, render, ...props }: ToastViewportProps) {
  const { manager, limit } = useToastContext()
  const { queue } = getQueue(manager)
  const container = React.use(ToastPortalContext)
  if (container === null) return null

  return (
    <ToastRegion
      toaster={queue}
      maxVisible={limit}
      container={container}
      className={(state) => cn(viewportClassName, typeof className === "function" ? className(state) : className)}
      {...props}
      render={(elementProps, state) => renderElement("div", {
        ...elementProps,
        children: <ViewportToastsContext.Provider value={state.toasts}>{children}</ViewportToastsContext.Provider>,
      }, render, state)}
    >
      {() => null}
    </ToastRegion>
  )
}

type ToastProps = PartProps<"div", ToastState> & { toast: ToastObject }

function Toast({ toast: item, className, ...props }: ToastProps) {
  const viewport = React.use(ViewportToastsContext)
  const element = usePart(toastRegion, "root", { id: item.id }, {
    ...{ "data-slot": "toast", "data-type": item.type ?? "default" },
    className: (state) => cn(
      "group/toast pointer-events-auto absolute inset-x-0 bottom-0 z-[calc(1000-var(--toast-index))] w-full origin-bottom rounded-2xl border bg-popover text-popover-foreground shadow-lg outline-none select-none focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50",
      "group-data-[side=top]/toast-viewport:top-0 group-data-[side=top]/toast-viewport:bottom-auto group-data-[side=top]/toast-viewport:origin-top",
      "[--gap:0.75rem] [--scale:calc(max(0,1-var(--toast-index)*0.1))] [--peek:calc(var(--toast-index)*var(--gap)+(1-var(--scale))*var(--toast-front-height))]",
      "h-(--toast-front-height) [transform:translateX(var(--toast-swipe-x,0px))_translateY(calc(var(--toast-direction)*var(--peek)+var(--toast-swipe-y,0px)))_scale(var(--scale))] [transition:transform_500ms_cubic-bezier(0.22,1,0.36,1),translate_500ms_cubic-bezier(0.22,1,0.36,1),opacity_500ms,height_150ms]",
      "data-expanded:h-(--toast-height) data-expanded:[transform:translateX(var(--toast-swipe-x,0px))_translateY(calc(var(--toast-direction)*(var(--toast-offset)+var(--toast-index)*var(--gap))+var(--toast-swipe-y,0px)))]",
      "data-starting-style:translate-y-[calc(-150%*var(--toast-direction))] data-starting-style:opacity-0 data-ending-style:translate-y-[calc(-150%*var(--toast-direction))] data-ending-style:opacity-0 data-swiping:transition-none motion-reduce:transition-none",
      "data-ending-style:data-[swipe-direction=left]:translate-x-[-150%] data-ending-style:data-[swipe-direction=left]:translate-y-0 data-ending-style:data-[swipe-direction=right]:translate-x-[150%] data-ending-style:data-[swipe-direction=right]:translate-y-0",
      typeof className === "function" ? className(state) : className,
    ),
    ...props,
  }, viewport ? "div" : "li")
  return <CurrentToastContext.Provider value={item}>{element}</CurrentToastContext.Provider>
}

function ToastContent({ className, render, children, ...props }: PartProps<"div">) {
  return renderElement("div", {
    "data-slot": "toast-content",
    className: cn(
      "flex items-center gap-3 p-4 transition-opacity duration-250 ease-[cubic-bezier(0.22,1,0.36,1)] group-not-data-front/toast:opacity-0 group-data-expanded/toast:opacity-100",
      typeof className === "function" ? className({}) : className,
    ),
    children,
    ...props,
  }, render, {})
}

function ToastTitle({ className, children, ...props }: PartProps<"div">) {
  const item = useCurrentToast()
  const content = children ?? item.title
  const element = usePart(toastRegion, "title", { id: item.id }, {
    className: (state) => cn("text-sm font-medium", typeof className === "function" ? className(state) : className),
    children: content,
    ...props,
  })
  return content == null ? null : element
}

function ToastDescription({ className, children, ...props }: PartProps<"div">) {
  const item = useCurrentToast()
  const content = children ?? item.description
  const element = usePart(toastRegion, "description", { id: item.id }, {
    className: (state) => cn("text-sm text-muted-foreground", typeof className === "function" ? className(state) : className),
    children: content,
    ...props,
  })
  return content == null ? null : element
}

function ToastAction({
  className,
  children,
  onAction,
  dismiss,
  render = <Button variant="outline" size="sm" />,
  ...props
}: React.ComponentProps<typeof ToastActionPrimitive>) {
  const item = useCurrentToast()
  const id = React.useId()
  const { className: actionClassName, children: actionChildren, ...actionProps } = item.actionProps ?? {}
  const content = actionChildren ?? children
  const element = usePart(toastRegion, "action", {
    id,
    toast: item.id,
    onAction,
    dismiss: dismiss ?? (onAction ? undefined : false),
  }, {
    type: "button",
    render,
    className: (state) => cn("shrink-0", actionClassName, typeof className === "function" ? className(state) : className),
    children: content,
    ...actionProps,
    ...props,
  }, "button")
  return content != null || onAction ? element : null
}

function ToastClose({
  action,
  className,
  children,
  render = <Button variant="ghost" size="icon-sm" />,
  ...props
}: React.ComponentProps<typeof ToastClosePrimitive>) {
  const item = useCurrentToast()
  const id = React.useId()
  return usePart(toastRegion, "close", { id, toast: item.id, action }, {
    type: "button",
    "aria-label": "Close toast",
    render,
    className: (state) => cn("relative shrink-0 text-muted-foreground after:absolute after:-inset-2 after:content-[''] hover:text-foreground", typeof className === "function" ? className(state) : className),
    children: children ?? <XIcon aria-hidden="true" />,
    ...props,
  }, "button")
}

const icons = {
  success: CircleCheckIcon,
  info: InfoIcon,
  warning: TriangleAlertIcon,
  error: OctagonXIcon,
  loading: LoaderCircleIcon,
}

function ToastIcon({ type }: { type: string | undefined }) {
  const Icon = type && Object.hasOwn(icons, type) ? icons[type as keyof typeof icons] : null
  return Icon && (
    <span data-slot="toast-icon" className="shrink-0 [&_svg]:pointer-events-none [&_svg]:size-4">
      <Icon aria-hidden="true" className={cn(type === "error" && "text-destructive", type === "loading" && "animate-spin motion-reduce:animate-none")} />
    </span>
  )
}

function ToastListItem({ item }: { item: ToastObject }) {
  return (
    <Toast toast={item}>
      <ToastContent>
        <ToastIcon type={item.type} />
        <div className="flex min-w-0 flex-1 flex-col gap-1">
          <ToastTitle />
          <ToastDescription />
        </div>
        <ToastAction />
        <ToastClose />
      </ToastContent>
    </Toast>
  )
}

function ToasterHost() {
  const { manager, limit } = useToastContext()
  const { overlays } = getQueue(manager)
  const container = React.use(ToastPortalContext)
  if (container === null) return null
  const viewport = {
    className: viewportClassName,
    maxVisible: limit,
    container,
    children: (item: ToastData<React.ReactNode>) => <ToastListItem item={toastRecord(item)} />,
  }
  return <OverlayHost overlays={overlays} toast={viewport} />
}

function Toaster({ children, toastManager = toast, ...props }: ToastProviderProps) {
  return (
    <ToastProvider toastManager={toastManager} {...props}>
      {children}
      <ToastPortal>
        <ToasterHost />
      </ToastPortal>
    </ToastProvider>
  )
}

export {
  Toaster,
  Toast,
  ToastAction,
  ToastClose,
  ToastContent,
  ToastDescription,
  ToastPortal,
  ToastProvider,
  ToastTitle,
  ToastViewport,
  createToastManager,
  toast,
  useToastManager,
}
