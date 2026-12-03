import LabelDemo from "./label-demo"
import { labelExamples } from "./label-examples"

export function LabelExamples() {
  return (
    <main className="grid max-w-md gap-8 p-6">
      <section aria-label="Label preview">
        <LabelDemo />
      </section>
      {labelExamples.map(({ id, title, Component }) => (
        <section key={id} aria-label={title}>
          <Component />
        </section>
      ))}
    </main>
  )
}
