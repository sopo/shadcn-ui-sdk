import { cn } from "@/lib/utils"

export type SectionHeading = {
  id: string
  title: string
}

export default function DocsHeading({
  heading,
  as: Tag = "h2",
}: {
  heading: SectionHeading
  as?: "h2" | "h3"
}) {
  return (
    <Tag
      id={heading.id}
      tabIndex={-1}
      className={cn(
        "w-fit scroll-mt-(--docs-section-offset) rounded-xs font-medium tracking-tight focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand",
        Tag === "h2" ? "text-xl" : "text-lg",
      )}
    >
      {heading.title}
    </Tag>
  )
}
