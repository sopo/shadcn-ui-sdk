import { Field, FieldContent, FieldDescription, FieldError, FieldGroup, FieldLabel } from "@/design/ui/field"
import { Checkbox } from "@/design/ui/stock-checkbox"
import { Input } from "@/design/ui/stock-input"

export function FieldValidation() {
  return (
    <FieldGroup className="w-full max-w-xs">
      <Field data-invalid>
        <FieldLabel htmlFor="field-invalid-email">Email</FieldLabel>
        <Input id="field-invalid-email" type="email" defaultValue="incorrect" aria-invalid />
        <FieldDescription>Use your work email address.</FieldDescription>
        <FieldError>Enter a valid email address.</FieldError>
      </Field>
      <Field data-invalid orientation="horizontal">
        <Checkbox id="field-invalid-terms" aria-invalid />
        <FieldContent>
          <FieldLabel htmlFor="field-invalid-terms">Accept the terms</FieldLabel>
          <FieldDescription>Review the terms before continuing.</FieldDescription>
          <FieldError errors={[
            { message: "Acceptance is required." },
            undefined,
            { message: "Acceptance is required." },
            { message: "Use your organization’s agreement." },
          ]} />
        </FieldContent>
      </Field>
    </FieldGroup>
  )
}
