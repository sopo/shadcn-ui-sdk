import { useState } from "react"
import { Button } from "@/design/ui/button"

export function ButtonBehavior() {
  const [unavailableRuns, setUnavailableRuns] = useState(0)
  const [saveAttempts, setSaveAttempts] = useState(0)

  function save() {
    setSaveAttempts((count) => count + 1)
    return new Promise<void>((resolve) => setTimeout(resolve, 2500))
  }

  return (
    <>
      <Button disabled onClick={() => setUnavailableRuns((count) => count + 1)}>
        Unavailable action
      </Button>
      <p>Unavailable action runs: {unavailableRuns}</p>
      <div className="flex items-center gap-2">
        <Button className="peer" onClick={save} pendingAnnouncement="Saving changes">
          Save changes
        </Button>
        <span aria-hidden="true" className="hidden peer-data-pending:inline">
          Saving…
        </span>
      </div>
      <p>Save attempts: {saveAttempts}</p>
    </>
  )
}
