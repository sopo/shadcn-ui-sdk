import { HoverCardControllerExample } from "./hover-card-controller"
import { HoverCardDemo } from "./hover-card-demo"
import { HoverCardLink } from "./hover-card-link"
import { HoverCardRtlExample } from "./hover-card-rtl-example"
import { HoverCardSides } from "./hover-card-sides"

const examples = [
  ["Link with Delays", HoverCardLink],
  ["Basic", HoverCardDemo],
  ["Sides", HoverCardSides],
  ["RTL", HoverCardRtlExample],
  ["Controller", HoverCardControllerExample],
] as const

export function HoverCardExamples() {
  return (
    <main className="grid justify-items-center gap-8 p-6">
      {examples.map(([name, Example]) => (
        <section key={name} aria-label={name}>
          <Example />
        </section>
      ))}
    </main>
  )
}
