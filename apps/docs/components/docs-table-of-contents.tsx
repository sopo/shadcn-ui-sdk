"use client"

import { useEffect, useRef, useState } from "react"

import { cn } from "@/lib/utils"

import type { SectionHeading } from "./docs-heading"

export type ContentsHeading = SectionHeading & {
  children?: readonly SectionHeading[]
}

const label = "On This Page"

function ContentsLinks({
  headings,
  activeId,
  nested = false,
}: {
  headings: readonly ContentsHeading[]
  activeId?: string
  nested?: boolean
}) {
  return (
    <ul className={cn("flex flex-col gap-2", nested && "mt-2 ps-4")}>
      {headings.map(({ id, title, children }) => (
        <li key={id}>
          <a
            href={`#${id}`}
            aria-current={id === activeId ? "location" : undefined}
            className="block rounded-xs text-[0.8rem] leading-5 wrap-anywhere text-muted-foreground transition-colors hover:text-foreground focus-visible:-outline-offset-2 aria-[current=location]:font-medium aria-[current=location]:text-foreground"
          >
            {title}
          </a>
          {children?.length ? (
            <ContentsLinks
              headings={children}
              activeId={activeId}
              nested
            />
          ) : null}
        </li>
      ))}
    </ul>
  )
}

export default function DocsTableOfContents({
  headings,
}: {
  headings: readonly ContentsHeading[]
}) {
  const navigation = useRef<HTMLElement>(null)
  const [activeId, setActiveId] = useState<string>()

  useEffect(() => {
    const targets = headings
      .flatMap((heading) => [heading, ...(heading.children ?? [])])
      .map(({ id }) => document.getElementById(id))
      .filter((target) => target !== null)
    const firstHeading = targets[0]
    const article = firstHeading?.closest("article")
    if (!article) return

    let frame: number | undefined

    function update() {
      frame = undefined
      if (!navigation.current?.getClientRects().length) return

      const { scrollTop, scrollHeight, clientHeight } = document.documentElement
      const atBottom = scrollTop > 0 && scrollHeight - clientHeight - scrollTop <= 1
      if (atBottom) {
        setActiveId(targets.at(-1)?.id)
        return
      }

      const readingPosition = parseFloat(getComputedStyle(firstHeading).scrollMarginTop) + 1
      const current = targets.findLast(
        (heading) => heading.getBoundingClientRect().top <= readingPosition,
      )
      setActiveId(current?.id)
    }

    function scheduleUpdate() {
      frame ??= window.requestAnimationFrame(update)
    }

    const observer = new ResizeObserver(scheduleUpdate)
    observer.observe(article)
    window.addEventListener("scroll", scheduleUpdate, { passive: true })
    window.addEventListener("resize", scheduleUpdate)

    return () => {
      observer.disconnect()
      window.removeEventListener("scroll", scheduleUpdate)
      window.removeEventListener("resize", scheduleUpdate)
      if (frame !== undefined) window.cancelAnimationFrame(frame)
    }
  }, [headings])

  return (
    <nav
      ref={navigation}
      aria-label={label}
      className="sticky top-[calc(var(--header-height)+1px)] z-30 ml-auto hidden h-[90svh] max-h-[calc(100svh-var(--header-height)-1px)] w-(--sidebar-width) flex-col gap-4 self-start overflow-hidden overscroll-none px-4 pb-8 xl:flex"
    >
      <p className="shrink-0 text-xs font-medium text-muted-foreground">{label}</p>
      <div className="min-h-0 overflow-y-auto overscroll-none">
        <ContentsLinks headings={headings} activeId={activeId} />
      </div>
    </nav>
  )
}
