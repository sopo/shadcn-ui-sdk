import {
  HoverCard,
  HoverCardContent,
  HoverCardTrigger,
} from "@/design/ui/hover-card"

export function HoverCardLink() {
  return (
    <HoverCard>
      <HoverCardTrigger
        href="https://nextjs.org/docs"
        className="font-medium underline underline-offset-4"
        delay={240}
        closeDelay={500}
      >
        Next.js
      </HoverCardTrigger>
      <HoverCardContent>Next.js documentation</HoverCardContent>
    </HoverCard>
  )
}
