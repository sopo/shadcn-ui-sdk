"use client"

import { useState } from "react"
import { BluetoothIcon, Trash2Icon } from "lucide-react"

import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogMedia,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/design/ui/alert-dialog"
import { Button } from "@/design/ui/stock-button"

const confirmations = {
  accessory: {
    trigger: "Connect Accessory",
    title: "Connect this accessory?",
    description: "Allow this Bluetooth accessory to connect to your device.",
    action: "Connect",
    result: "Accessory connected",
    Icon: BluetoothIcon,
    variant: "default",
  },
  chat: {
    trigger: "Delete Chat",
    title: "Delete this chat?",
    description: "This will permanently delete this conversation.",
    action: "Delete",
    result: "Chat deleted",
    Icon: Trash2Icon,
    variant: "destructive",
  },
} as const

export function AlertDialogConfirmation({ type = "chat" }: { type?: keyof typeof confirmations }) {
  const [open, setOpen] = useState(false)
  const [confirmed, setConfirmed] = useState(false)
  const { trigger, title, description, action, result, Icon, variant } = confirmations[type]

  return (
    <div className="flex flex-col items-start gap-2">
      <AlertDialog open={open} onOpenChange={setOpen}>
        <AlertDialogTrigger render={<Button variant="outline" />}>{trigger}</AlertDialogTrigger>
        <AlertDialogContent size="sm">
          <AlertDialogHeader>
            <AlertDialogMedia>
              <Icon />
            </AlertDialogMedia>
            <AlertDialogTitle>{title}</AlertDialogTitle>
            <AlertDialogDescription>{description}</AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction
              variant={variant}
              onClick={() => {
                setConfirmed(true)
                setOpen(false)
              }}
            >
              {action}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
      <output>{confirmed ? result : "Awaiting confirmation"}</output>
    </div>
  )
}
