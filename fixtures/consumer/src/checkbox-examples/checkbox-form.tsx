"use client"

import { useState } from "react"

import { Checkbox } from "@/design/ui/checkbox"
import { Field, FieldContent, FieldDescription, FieldGroup, FieldLabel } from "@/design/ui/field"

function CheckboxForm() {
  const [checked, setChecked] = useState(false)
  const [submission, setSubmission] = useState("")

  return (
    <form
      className="grid justify-items-start gap-4"
      onSubmit={(event) => {
        event.preventDefault()
        const entries = [...new FormData(event.currentTarget)]
        setSubmission(entries.map(([name, value]) => `${name}=${value}`).join("&"))
      }}
    >
      <FieldGroup>
        <Field orientation="horizontal">
          <Checkbox
            id="product-updates"
            name="updates"
            value="monthly"
            checked={checked}
            onCheckedChange={setChecked}
            aria-describedby="product-updates-description"
          />
          <FieldContent>
            <FieldLabel htmlFor="product-updates">Receive product updates</FieldLabel>
            <FieldDescription id="product-updates-description">
              Receive a monthly email about new features.
            </FieldDescription>
          </FieldContent>
        </Field>
      </FieldGroup>
      <button
        type="submit"
        className="rounded-md bg-primary px-3 py-2 text-sm font-medium text-primary-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
      >
        Save preferences
      </button>
      <output className="text-sm text-muted-foreground">{submission}</output>
    </form>
  )
}

export { CheckboxForm }
