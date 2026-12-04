"use client"

import {
  Dialog as DialogPrimitive,
  DialogBackdrop,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogTitle,
  DialogTrigger,
} from "@ui-sdk/react/dialog"
import { cn } from "cn"
import { XIcon } from "lucide-react"
import type { ComponentProps } from "react"

import { Button } from "@/components/ui/button"

const sideClasses = {
  top: "inset-x-0 top-0 h-auto w-full border-b data-starting-style:-translate-y-10 data-ending-style:-translate-y-10",
  right: "inset-y-0 right-0 h-full w-3/4 border-l sm:max-w-sm data-starting-style:translate-x-10 data-ending-style:translate-x-10",
  bottom: "inset-x-0 bottom-0 h-auto w-full border-t data-starting-style:translate-y-10 data-ending-style:translate-y-10",
  left: "inset-y-0 left-0 h-full w-3/4 border-r sm:max-w-sm data-starting-style:-translate-x-10 data-ending-style:-translate-x-10",
}

function partClassName<State>(
  baseClassName: string,
  className?: string | ((state: State) => string | undefined),
) {
  return typeof className === "function"
    ? (state: State) => cn(baseClassName, className(state))
    : cn(baseClassName, className)
}

function Sheet(props: ComponentProps<typeof DialogPrimitive>) {
  return <DialogPrimitive {...props} />
}

function SheetTrigger(props: ComponentProps<typeof DialogTrigger>) {
  return <DialogTrigger data-slot="sheet-trigger" {...props} />
}

function SheetClose(props: ComponentProps<typeof DialogClose>) {
  return <DialogClose data-slot="sheet-close" {...props} />
}

function SheetContent({
  className,
  children,
  side = "right",
  showCloseButton = true,
  ...props
}: ComponentProps<typeof DialogContent> & {
  side?: keyof typeof sideClasses
  showCloseButton?: boolean
}) {
  return (
    <>
      <DialogBackdrop
        data-slot="sheet-overlay"
        className="fixed inset-0 bg-black/10 transition-opacity duration-150 supports-backdrop-filter:backdrop-blur-xs data-starting-style:opacity-0 data-ending-style:opacity-0 motion-reduce:transition-none"
      />
      <DialogContent
        data-slot="sheet-content"
        data-side={side}
        className={partClassName(
          cn(
            "fixed inset-auto m-0 flex flex-col gap-4 bg-popover bg-clip-padding text-sm text-popover-foreground shadow-lg transition duration-200 ease-in-out outline-none data-starting-style:opacity-0 data-ending-style:opacity-0 motion-reduce:transition-none",
            sideClasses[side],
          ),
          className,
        )}
        {...props}
      >
        {(state) => (
          <>
            {typeof children === "function" ? children(state) : children}
            {showCloseButton && (
              <SheetClose render={<Button variant="ghost" className="absolute inset-e-4 top-4" size="icon-sm" />}>
                <XIcon aria-hidden="true" />
                <span className="sr-only">Close</span>
              </SheetClose>
            )}
          </>
        )}
      </DialogContent>
    </>
  )
}

function SheetHeader({ className, ...props }: ComponentProps<"div">) {
  return <div data-slot="sheet-header" className={cn("flex flex-col gap-1.5 p-4", className)} {...props} />
}

function SheetFooter({ className, ...props }: ComponentProps<"div">) {
  return <div data-slot="sheet-footer" className={cn("mt-auto flex flex-col gap-2 p-4", className)} {...props} />
}

function SheetTitle({ className, ...props }: ComponentProps<typeof DialogTitle>) {
  return (
    <DialogTitle
      data-slot="sheet-title"
      className={partClassName("font-heading font-medium text-foreground", className)}
      {...props}
    />
  )
}

function SheetDescription({ className, ...props }: ComponentProps<typeof DialogDescription>) {
  return (
    <DialogDescription
      data-slot="sheet-description"
      className={partClassName("text-sm text-muted-foreground", className)}
      {...props}
    />
  )
}

export { Sheet, SheetTrigger, SheetClose, SheetContent, SheetHeader, SheetFooter, SheetTitle, SheetDescription }
