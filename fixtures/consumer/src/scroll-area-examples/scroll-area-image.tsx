import type { ComponentProps } from "react"

export default function Image({ alt, ...props }: ComponentProps<"img"> & { alt: string }) {
  return <img alt={alt} {...props} />
}
