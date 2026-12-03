"use client"

import type * as React from "react"
import {
  Command as CommandPrimitive,
  CommandEmpty as EmptyPrimitive,
  CommandGroup as GroupPrimitive,
  CommandGroupLabel,
  CommandInput as InputPrimitive,
  CommandItem as ItemPrimitive,
  CommandList as ListPrimitive,
  CommandSeparator as SeparatorPrimitive,
  CommandShortcut as ShortcutPrimitive,
} from "@ui-sdk/react/command"
import { cn } from "cn"
import { CheckIcon, SearchIcon } from "lucide-react"

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from "@/components/ui/input-group"

type StyledProps<Props> = Omit<Props, "className"> & { className?: string }

function Command({
  className,
  loop = false,
  ...props
}: StyledProps<React.ComponentProps<typeof CommandPrimitive>>) {
  return (
    <CommandPrimitive
      className={cn(
        "flex size-full flex-col overflow-hidden rounded-xl! bg-popover p-1 text-popover-foreground",
        className,
      )}
      loop={loop}
      {...props}
    />
  )
}

type CommandDialogProps = Omit<React.ComponentProps<typeof Dialog>, "children"> & {
  title?: string
  description?: string
  className?: string
  showCloseButton?: boolean
  children: React.ReactNode
}

function CommandDialog({
  title = "Command Palette",
  description = "Search for a command to run...",
  className,
  showCloseButton = false,
  children,
  ...props
}: CommandDialogProps) {
  return (
    <Dialog {...props}>
      <DialogContent
        className={cn("top-1/3 translate-y-0 overflow-hidden rounded-xl! p-0", className)}
        showCloseButton={showCloseButton}
      >
        <DialogHeader className="sr-only">
          <DialogTitle>{title}</DialogTitle>
          <DialogDescription>{description}</DialogDescription>
        </DialogHeader>
        {children}
      </DialogContent>
    </Dialog>
  )
}

function CommandInput({
  className,
  disabled,
  render,
  ...props
}: StyledProps<React.ComponentProps<typeof InputPrimitive>>) {
  return (
    <div data-slot="command-input-wrapper" className="p-1 pb-0">
      <InputGroup
        data-disabled={disabled || undefined}
        className="h-8! rounded-lg! border-input/30 bg-input/30 shadow-none! has-[>input:focus-visible]:border-ring has-[>input:focus-visible]:ring-3 has-[>input:focus-visible]:ring-ring/50"
      >
        <InputPrimitive
          aria-label={props.id || props["aria-labelledby"] ? undefined : props.placeholder || "Search commands"}
          className={cn("h-full px-0 pe-2 text-sm outline-hidden", className)}
          disabled={disabled}
          render={render ?? <InputGroupInput />}
          {...props}
        />
        <InputGroupAddon className="rtl:pr-2 rtl:pl-0">
          <SearchIcon aria-hidden="true" className="opacity-50" />
        </InputGroupAddon>
      </InputGroup>
    </div>
  )
}

function CommandList({
  className,
  ...props
}: StyledProps<React.ComponentProps<typeof ListPrimitive>>) {
  return (
    <ListPrimitive
      className={cn(
        "no-scrollbar max-h-72 scroll-py-1 overflow-x-hidden overflow-y-auto outline-none",
        className,
      )}
      {...props}
    />
  )
}

function CommandEmpty({
  className,
  ...props
}: StyledProps<React.ComponentProps<typeof EmptyPrimitive>>) {
  return <EmptyPrimitive className={cn("py-6 text-center text-sm", className)} {...props} />
}

type CommandGroupProps = Omit<StyledProps<React.ComponentProps<typeof GroupPrimitive>>, "children"> & {
  children?: React.ReactNode
  heading?: React.ReactNode
}

function CommandGroup({ className, children, heading, ...props }: CommandGroupProps) {
  return (
    <GroupPrimitive className={cn("overflow-hidden p-1 text-foreground", className)} {...props}>
      {heading != null && (
        <CommandGroupLabel className="px-2 py-1.5 text-xs font-medium text-muted-foreground">
          {heading}
        </CommandGroupLabel>
      )}
      {children}
    </GroupPrimitive>
  )
}

function CommandSeparator({
  className,
  ...props
}: StyledProps<React.ComponentProps<typeof SeparatorPrimitive>>) {
  return <SeparatorPrimitive className={cn("-mx-1 h-px w-auto bg-border", className)} {...props} />
}

function CommandItem({
  className,
  children,
  ...props
}: StyledProps<React.ComponentProps<typeof ItemPrimitive>>) {
  return (
    <ItemPrimitive
      className={cn(
        "group/command-item relative flex cursor-default items-center gap-2 rounded-sm px-2 py-1.5 text-sm outline-hidden select-none in-data-[slot=dialog-content]:rounded-lg! data-disabled:pointer-events-none data-disabled:opacity-50 data-highlighted:bg-muted data-highlighted:text-foreground [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4 data-highlighted:**:[svg]:text-foreground",
        className,
      )}
      {...props}
    >
      {(state) => (
        <>
          {typeof children === "function" ? children(state) : children}
          <CheckIcon
            aria-hidden="true"
            className="ms-auto opacity-0 group-has-data-[slot=command-shortcut]/command-item:hidden group-data-[checked=true]/command-item:opacity-100"
          />
        </>
      )}
    </ItemPrimitive>
  )
}

function CommandShortcut({
  className,
  ...props
}: StyledProps<React.ComponentProps<typeof ShortcutPrimitive>>) {
  return (
    <ShortcutPrimitive
      className={cn(
        "ms-auto text-xs tracking-widest text-muted-foreground group-data-highlighted/command-item:text-foreground",
        className,
      )}
      {...props}
    />
  )
}

export {
  Command,
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandSeparator,
  CommandShortcut,
}
