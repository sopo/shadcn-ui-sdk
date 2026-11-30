import { ButtonBehavior } from "./button-behavior"
import { useState } from "react"
import { createRoot } from "react-dom/client"
import { Button } from "@/design/ui/button"
import { ButtonExamples } from "./button-examples"
import { CheckboxForm } from "./checkbox-examples/checkbox-form"
import { CheckboxInvalid } from "./checkbox-examples/checkbox-invalid"
import { CheckboxTable } from "./checkbox-examples/checkbox-table"
import { TooltipExamples } from "./tooltip-examples"
import "./index.css"

function Consumer() {
  const [activations, setActivations] = useState(0)

  return (
    <main className="grid justify-items-start gap-4 p-6">
      <ButtonBehavior />
      <Button onClick={() => setActivations((count) => count + 1)}>
        Count activation
      </Button>
      <output>Activations: {activations}</output>
      <ButtonExamples />
      <CheckboxForm />
      <CheckboxInvalid />
      <CheckboxTable />
    </main>
  )
}

const App = window.location.pathname === "/tooltip" ? TooltipExamples : Consumer
createRoot(document.getElementById("root")!).render(<App />)
