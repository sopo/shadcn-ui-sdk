import { ProgressControlled } from "./progress-controlled"
import ProgressDemo from "./progress-demo"
import { ProgressFileUploadList } from "./progress-file-upload-list"
import { ProgressWithLabel } from "./progress-label"
import { ProgressRtlExample } from "./progress-rtl-example"
import { ProgressUpload } from "./progress-upload"

const examples = [
  ["Progress demo", ProgressDemo],
  ["Label", ProgressWithLabel],
  ["Controlled", ProgressControlled],
  ["File Upload List", ProgressFileUploadList],
  ["RTL", ProgressRtlExample],
  ["Upload", ProgressUpload],
] as const

export function ProgressExamples() {
  return (
    <main className="grid gap-8 p-6">
      {examples.map(([label, Example]) => (
        <section key={label} aria-label={label} className="w-full max-w-md"><Example /></section>
      ))}
    </main>
  )
}
