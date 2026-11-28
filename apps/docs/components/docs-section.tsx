import type { PropsWithChildren } from "react"

export default function DocsSection({ children }: PropsWithChildren) {
  return <section className="flex flex-col gap-6">{children}</section>
}
