import CopyButton from "./copy-button"

export default function Bash({ code }: { code: string }) {
  return (
    <div className="flex items-center justify-between gap-2 rounded-xl bg-primary/4 py-3 pr-3 pl-4">
      <pre className="min-w-0 overflow-x-auto font-mono text-sm">
        <code>{code}</code>
      </pre>
      <CopyButton code={code} label="Copy command" />
    </div>
  )
}
