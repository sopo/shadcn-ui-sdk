"use client"

import * as React from "react"
import { MaximizeIcon, MinimizeIcon } from "lucide-react"

import { Button } from "@/design/ui/stock-button"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/design/ui/card"
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/design/ui/collapsible"
import { Field, FieldGroup, FieldLabel } from "@/design/ui/field"
import { Input } from "@/design/ui/stock-input"

export function CollapsibleSettings() {
  const [isOpen, setIsOpen] = React.useState(false)
  const id = React.useId()

  return (
    <Card className="mx-auto w-full max-w-xs" size="sm">
      <CardHeader>
        <CardTitle>Radius</CardTitle>
        <CardDescription>Set the corner radius of the element.</CardDescription>
      </CardHeader>
      <CardContent>
        <Collapsible
          open={isOpen}
          onOpenChange={setIsOpen}
          className="flex items-start gap-2"
        >
          <FieldGroup className="grid w-full grid-cols-2 gap-2">
            <Field>
              <FieldLabel htmlFor={`${id}-radius-x`} className="sr-only">
                Radius X
              </FieldLabel>
              <Input id={`${id}-radius-x`} placeholder="0" defaultValue={0} />
            </Field>
            <Field>
              <FieldLabel htmlFor={`${id}-radius-y`} className="sr-only">
                Radius Y
              </FieldLabel>
              <Input id={`${id}-radius-y`} placeholder="0" defaultValue={0} />
            </Field>
            <CollapsibleContent className="col-span-full grid grid-cols-subgrid gap-2">
              <Field>
                <FieldLabel htmlFor={`${id}-extra-radius-x`} className="sr-only">
                  Additional radius X
                </FieldLabel>
                <Input id={`${id}-extra-radius-x`} placeholder="0" defaultValue={0} />
              </Field>
              <Field>
                <FieldLabel htmlFor={`${id}-extra-radius-y`} className="sr-only">
                  Additional radius Y
                </FieldLabel>
                <Input id={`${id}-extra-radius-y`} placeholder="0" defaultValue={0} />
              </Field>
            </CollapsibleContent>
          </FieldGroup>
          <CollapsibleTrigger
            aria-label="Toggle additional radius settings"
            render={<Button variant="outline" size="icon" />}
          >
            {isOpen ? <MinimizeIcon /> : <MaximizeIcon />}
          </CollapsibleTrigger>
        </Collapsible>
      </CardContent>
    </Card>
  )
}
