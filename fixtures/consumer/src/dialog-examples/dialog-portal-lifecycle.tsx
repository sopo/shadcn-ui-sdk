import { useRef, useState } from "react"

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogOverlay,
  DialogPortal,
  DialogTitle,
  DialogTrigger,
} from "@/design/ui/dialog"

function ProjectBackdrop() {
  return <DialogOverlay className="bg-black/30" data-testid="project-backdrop" />
}

export function DialogPortalLifecycle() {
  const container = useRef<HTMLDivElement>(null)
  const [customBackdrop, setCustomBackdrop] = useState(true)

  return (
    <>
      <Dialog>
        <DialogTrigger>Inspect Project</DialogTrigger>
        <DialogPortal
          container={container}
          render={({ children, ...props }) => (
            <div {...props}>
              {customBackdrop && <ProjectBackdrop />}
              {children}
            </div>
          )}
        >
          <DialogContent>
            <DialogTitle>Project inspection</DialogTitle>
            <DialogDescription>Inspect the current project.</DialogDescription>
            <button onClick={() => setCustomBackdrop((current) => !current)}>
              Toggle custom backdrop
            </button>
          </DialogContent>
        </DialogPortal>
      </Dialog>
      <div ref={container} data-testid="project-portal-container" />
    </>
  )
}

export function DialogDelayedPortal() {
  const [showTarget, setShowTarget] = useState(false)
  const [container, setContainer] = useState<HTMLDivElement | null>(null)

  return (
    <>
      <button onClick={() => setShowTarget(true)}>Mount Project Portal</button>
      <Dialog defaultOpen>
        <DialogPortal container={container}>
          <DialogContent>
            <DialogTitle>Delayed project details</DialogTitle>
            <DialogDescription>Review project details in the loaded container.</DialogDescription>
          </DialogContent>
        </DialogPortal>
      </Dialog>
      {showTarget && <div ref={setContainer} data-testid="delayed-portal-container" />}
    </>
  )
}
