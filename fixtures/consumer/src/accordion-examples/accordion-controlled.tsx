"use client"

import { useState } from "react"

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/design/ui/accordion"

export function AccordionControlled() {
  const [value, setValue] = useState(["billing"])

  return (
    <div className="grid w-full gap-3">
      <Accordion aria-label="Checkout addresses" value={value} onValueChange={setValue}>
        <AccordionItem value="billing">
          <AccordionTrigger>Billing address</AccordionTrigger>
          <AccordionContent>Use the address associated with your payment method.</AccordionContent>
        </AccordionItem>
        <AccordionItem value="delivery">
          <AccordionTrigger>Delivery address</AccordionTrigger>
          <AccordionContent>Choose where to send your order.</AccordionContent>
        </AccordionItem>
      </Accordion>
      <output className="text-sm text-muted-foreground">Open section: {value[0] ?? "none"}</output>
    </div>
  )
}
