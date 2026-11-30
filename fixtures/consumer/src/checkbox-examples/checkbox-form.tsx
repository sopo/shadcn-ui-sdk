"use client"

import { useState } from "react"

import { Checkbox } from "@/design/ui/checkbox"
import { Field, FieldContent, FieldDescription, FieldGroup, FieldLabel } from "@/design/ui/field"

function CheckboxForm() {
  const [checked, setChecked] = useState(false)

  return (
    <form className="w-72 max-w-full" onSubmit={(event) => event.preventDefault()}>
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
    </form>
  )
}

export { CheckboxForm }
