"use client"

import { useRef, useState } from "react"

import { Field, FieldDescription, FieldGroup, FieldLabel } from "@/design/ui/field"
import { Input } from "@/design/ui/input"
import { Button } from "@/design/ui/stock-button"

export function InputForm() {
  const [email, setEmail] = useState("draft@example.com")
  const [submitted, setSubmitted] = useState("")
  const input = useRef<HTMLInputElement>(null)

  return (
    <form
      aria-label="Contact form"
      onSubmit={(event) => {
        event.preventDefault()
        setSubmitted(String(new FormData(event.currentTarget).get("email") ?? ""))
      }}
    >
      <FieldGroup>
        <Field>
          <FieldLabel htmlFor="contact-email">Email</FieldLabel>
          <Input
            ref={input}
            id="contact-email"
            name="email"
            type="email"
            autoComplete="email"
            aria-describedby="contact-email-description"
            required
            render={<input inputMode="email" />}
            value={email}
            onChange={(event) => setEmail(event.currentTarget.value)}
          />
          <FieldDescription id="contact-email-description">
            Use the address where you want to receive replies.
          </FieldDescription>
        </Field>
        <Field orientation="horizontal" className="flex-wrap">
          <Button type="submit">Save email</Button>
          <Button type="button" variant="outline" onClick={() => input.current?.focus()}>
            Focus email
          </Button>
        </Field>
        <output>{submitted || "No email submitted"}</output>
      </FieldGroup>
    </form>
  )
}
