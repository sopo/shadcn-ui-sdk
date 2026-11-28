"use client"

import { themes, type Language } from "prism-react-renderer"
import { useId, useState } from "react"
import { CodeBlock } from "react-code-block"

import { cn } from "@/lib/utils"

import CopyButton from "./copy-button"

type CodeProps = {
  code: string
  expandable?: boolean
  filename?: string
  language?: Language
}

export default function Code({
  code,
  expandable = false,
  filename,
  language = "tsx",
}: CodeProps) {
  const [expanded, setExpanded] = useState(false)
  const codeId = useId()
  const collapsed = expandable && !expanded

  return (
    <CodeBlock code={code} language={language} theme={themes.vsLight}>
      <div className="relative min-w-0 overflow-hidden rounded-xl border border-border bg-muted/40">
        <div className="flex min-h-12 items-center justify-between gap-2 border-b border-border px-3">
          <span className="truncate font-mono text-xs text-muted-foreground">
            {filename}
          </span>
          <CopyButton code={code} label="Copy code" />
        </div>
        <CodeBlock.Code
          id={codeId}
          tabIndex={0}
          aria-label={filename ?? "Source code"}
          className={cn(
            "overflow-auto p-4",
            collapsed && "max-h-52 overflow-y-hidden",
          )}
        >
          <div className="table-row">
            <CodeBlock.LineNumber className="table-cell select-none pr-4 text-right text-xs text-muted-foreground" />
            <CodeBlock.LineContent className="table-cell text-sm">
              <CodeBlock.Token />
            </CodeBlock.LineContent>
          </div>
        </CodeBlock.Code>
        {collapsed && (
          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-linear-to-t from-background to-transparent" />
        )}
        {expandable && (
          <div
            className={cn(
              "flex justify-center py-3",
              collapsed && "absolute inset-x-0 bottom-0",
            )}
          >
            <button
              type="button"
              aria-controls={codeId}
              aria-expanded={expanded}
              className="cursor-pointer rounded-full border border-border bg-background px-4 py-1.5 text-sm font-medium hover:bg-muted"
              onClick={() => setExpanded((value) => !value)}
            >
              {expanded ? "Collapse" : "Expand"}
            </button>
          </div>
        )}
      </div>
    </CodeBlock>
  )
}
