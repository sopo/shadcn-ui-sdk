"use client"

import { useRef, useState } from "react"

import { Field, FieldDescription, FieldLabel } from "@/design/ui/field"
import { Button } from "@/design/ui/stock-button"
import { Textarea } from "@/design/ui/textarea"

export function TextareaForm() {
  const [feedback, setFeedback] = useState("Draft feedback")
  const [submitted, setSubmitted] = useState("")
  const textarea = useRef<HTMLTextAreaElement>(null)

  return (
    <form
      aria-label="Feedback form"
      className="grid w-full gap-4"
      onSubmit={(event) => {
        event.preventDefault()
        setSubmitted(String(new FormData(event.currentTarget).get("feedback") ?? ""))
      }}
    >
      <Field>
        <FieldLabel htmlFor="textarea-feedback">Feedback</FieldLabel>
        <Textarea
          id="textarea-feedback"
          aria-describedby="textarea-feedback-description"
          ref={textarea}
          name="feedback"
          rows={4}
          required
          value={feedback}
          onChange={(event) => setFeedback(event.currentTarget.value)}
        />
        <FieldDescription id="textarea-feedback-description">
          Share your feedback in as many lines as you need.
        </FieldDescription>
      </Field>
      <div className="flex flex-wrap gap-2">
        <Button type="submit">Send feedback</Button>
        <Button type="button" variant="outline" onClick={() => textarea.current?.focus()}>
          Focus feedback
        </Button>
        <Button type="button" variant="outline" onClick={() => setFeedback("")}>
          Clear feedback
        </Button>
      </div>
      <output className="whitespace-pre-wrap">{submitted || "No feedback submitted"}</output>
    </form>
  )
}
