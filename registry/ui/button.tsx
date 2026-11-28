"use client"

import type { ComponentProps } from "react"
import { Button as ButtonPrimitive } from "@ui-sdk/react/button"

function Button(props: ComponentProps<typeof ButtonPrimitive>) {
  return <ButtonPrimitive {...props} />
}

export { Button }
