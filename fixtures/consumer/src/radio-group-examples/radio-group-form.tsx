"use client"

import { useId, useState } from "react"

import {
  Field,
  FieldContent,
  FieldDescription,
  FieldLabel,
  FieldLegend,
  FieldSet,
  FieldTitle,
} from "@/design/ui/field"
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
      <FieldSet aria-describedby={`${id}-description`}>
        <FieldLegend id={`${id}-legend`} variant="label">Delivery speed</FieldLegend>
        <FieldDescription id={`${id}-description`}>
          Choose how quickly your order arrives.
        </FieldDescription>
        <RadioGroup
          name="delivery"
          value={speed}
          onValueChange={setSpeed}
          aria-labelledby={`${id}-legend`}
        >
          <FieldLabel htmlFor={`${id}-standard`}>
            <Field orientation="horizontal">
              <FieldContent>
                <FieldTitle>Standard</FieldTitle>
              </FieldContent>
              <RadioGroupItem id={`${id}-standard`} value="standard" />
            </Field>
          </FieldLabel>
          <FieldLabel htmlFor={`${id}-express`}>
            <Field orientation="horizontal">
              <FieldContent>
                <FieldTitle id={`${id}-express-title`}>Express</FieldTitle>
                <FieldDescription id={`${id}-express-description`}>
                  Arrives in 2 business days.
                </FieldDescription>
              </FieldContent>
              <RadioGroupItem
                id={`${id}-express`}
                value="express"
                aria-labelledby={`${id}-express-title`}
                aria-describedby={`${id}-express-description`}
              />
            </Field>
          </FieldLabel>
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
