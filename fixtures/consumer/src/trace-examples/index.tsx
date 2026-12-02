import { TraceCollapsibleDemo } from "./trace-collapsible"
import { TraceDescriptionDemo } from "./trace-description"
import { TraceDialog } from "./trace-dialog"
import { TraceLink } from "./trace-link"
import { TraceOpen } from "./trace-open"
import { TraceSheet } from "./trace-sheet"
import { TraceStatic } from "./trace-static"
import { TraceStatus } from "./trace-status"
import { TraceTurn } from "./trace-turn"

const examples = [
  { name: "Trace Line", Component: TraceStatic },
  { name: "Status", Component: TraceStatus },
  { name: "Description", Component: TraceDescriptionDemo },
  { name: "Collapsible", Component: TraceCollapsibleDemo },
  { name: "Open State", Component: TraceOpen },
  { name: "Link", Component: TraceLink },
  { name: "Dialog", Component: TraceDialog },
  { name: "Sheet", Component: TraceSheet },
  { name: "Whole Turn", Component: TraceTurn },
]

export function TraceExamples() {
  return (
    <main className="grid gap-6 p-6">
      {examples.map(({ name, Component }) => (
        <section key={name} aria-label={name}>
          <Component />
        </section>
      ))}
    </main>
  )
}
