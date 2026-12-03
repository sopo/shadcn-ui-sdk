import { CommandActions } from "./command-actions"
import { CommandBasic } from "./command-basic"
import { CommandDemo } from "./command-demo"
import { CommandWithGroups } from "./command-groups"
import { CommandRtlExample } from "./command-rtl-example"
import { CommandManyItems } from "./command-scrollable"
import { CommandWithShortcuts } from "./command-shortcuts"

const examples = [
  { name: "Command demo", Component: CommandDemo },
  { name: "Basic", Component: CommandBasic },
  { name: "Shortcuts", Component: CommandWithShortcuts },
  { name: "Groups", Component: CommandWithGroups },
  { name: "Scrollable", Component: CommandManyItems },
  { name: "Run an action", Component: CommandActions },
  { name: "RTL", Component: CommandRtlExample },
]

export function CommandExamples() {
  return (
    <main className="grid w-full max-w-sm gap-6 p-6">
      {examples.map(({ name, Component }) => (
        <section key={name} aria-label={name}>
          <Component />
        </section>
      ))}
    </main>
  )
}
