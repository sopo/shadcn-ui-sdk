"use client"

import { useState } from "react"

import { Field, FieldLabel } from "@/design/ui/field"
import { Switch } from "@/design/ui/switch"

export function SwitchForm() {
  const [checked, setChecked] = useState(false)
  const [submitted, setSubmitted] = useState("")

  return (
    <form
      aria-label="Notification preferences"
      className="flex flex-col gap-4"
      onSubmit={(event) => {
        event.preventDefault()
        const value = new FormData(event.currentTarget).get("updates")
        setSubmitted(typeof value === "string" ? value : "No updates")
      }}
    >
      <Field orientation="horizontal">
        <Switch
          id="switch-product-updates"
          name="updates"
          value="weekly"
          checked={checked}
          onCheckedChange={setChecked}
        />
        <FieldLabel htmlFor="switch-product-updates">Product updates</FieldLabel>
      </Field>
      <Field orientation="horizontal">
        <Switch id="switch-security-alerts" name="security" defaultChecked />
        <FieldLabel htmlFor="switch-security-alerts">Security alerts</FieldLabel>
      </Field>
      <div className="flex gap-3">
        <button type="submit">Save</button>
        <button type="button" onClick={() => setChecked(false)}>
          Turn off product updates
        </button>
        <button type="reset">Reset</button>
      </div>
      <output>{submitted}</output>
    </form>
  )
}
