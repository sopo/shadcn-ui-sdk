import { ResizableControlled } from "./resizable-controlled"
import { ResizableDemo } from "./resizable-demo"
import { ResizableHorizontal } from "./resizable-horizontal"
import { ResizableNested } from "./resizable-nested"
import { ResizableRtlExample } from "./resizable-rtl-example"
import { ResizableSizing } from "./resizable-sizing"
import { ResizableVertical } from "./resizable-vertical"
import { ResizableHandleDemo } from "./resizable-with-handle"

export function ResizableExamples() {
  return (
    <main className="grid gap-6 p-6">
      <section aria-label="Resizable demo" className="w-full max-w-sm">
        <ResizableDemo />
      </section>
      <section aria-label="Horizontal" className="w-full max-w-sm">
        <ResizableHorizontal />
      </section>
      <section aria-label="Vertical" className="w-full max-w-sm">
        <div>
          <ResizableVertical />
        </div>
      </section>
      <section aria-label="With Handle" className="w-full max-w-sm">
        <ResizableHandleDemo />
      </section>
      <section aria-label="Nested" className="w-full max-w-sm">
        <ResizableNested />
      </section>
      <section aria-label="Controlled" className="w-full max-w-sm">
        <ResizableControlled />
      </section>
      <section aria-label="RTL" className="w-full max-w-sm">
        <ResizableRtlExample />
      </section>
      <section aria-label="Sizing">
        <ResizableSizing />
      </section>
    </main>
  )
}
