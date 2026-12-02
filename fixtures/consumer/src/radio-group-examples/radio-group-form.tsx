"use client"

import { useId, useState } from "react"

import { Field, FieldContent, FieldDescription, FieldLabel, FieldLegend, FieldSet } from "@/design/ui/field"
import { RadioGroup, RadioGroupItem } from "@/design/ui/radio-group"

export function RadioGroupForm() {
  const id = useId()
  const [speed, setSpeed] = useState<"standard" | "express" | null>("standard")
  const [submitted, setSubmitted] = useState("")

  return (
    <form
      aria-label="Delivery preferences"
      className="flex flex-col gap-4"
      onSubmit={(event) => {
        event.preventDefault()
        const delivery = new FormData(event.currentTarget).get("delivery")
        setSubmitted(typeof delivery === "string" ? delivery : "No delivery selected")
      }}
    >
      <FieldSet>
        <FieldLegend id={`${id}-legend`} variant="label">Delivery speed</FieldLegend>
        <FieldDescription id={`${id}-description`}>
          Choose how quickly your order arrives.
        </FieldDescription>
        <RadioGroup
          name="delivery"
          value={speed}
          onValueChange={setSpeed}
          aria-labelledby={`${id}-legend`}
          aria-describedby={`${id}-description`}
        >
          <Field orientation="horizontal">
            <RadioGroupItem id={`${id}-standard`} value="standard" />
            <FieldLabel htmlFor={`${id}-standard`}>Standard</FieldLabel>
          </Field>
          <Field orientation="horizontal">
            <RadioGroupItem
              id={`${id}-express`}
              value="express"
              aria-describedby={`${id}-express-description`}
            />
            <FieldContent>
              <FieldLabel htmlFor={`${id}-express`}>Express</FieldLabel>
              <FieldDescription id={`${id}-express-description`}>
                Arrives in 2 business days.
              </FieldDescription>
            </FieldContent>
          </Field>
        </RadioGroup>
      </FieldSet>
      <div className="flex flex-wrap gap-3">
        <button type="submit" className="rounded-md bg-primary px-3 py-1.5 text-primary-foreground">Save</button>
        <button type="button" className="rounded-md border px-3 py-1.5" onClick={() => setSpeed("standard")}>
          Select standard
        </button>
      </div>
      <output>{submitted}</output>
    </form>
  )
}
