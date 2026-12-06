import { useLayoutEffect, useMemo, type RefObject } from "react"
import {
  edit,
  editBounds,
  sameComposition,
  type Alphabet,
  type Composition,
} from "./composition"
import { findCounters, type Counter } from "./counters"
import { SpecimenSheet, type Capture } from "./specimen-sheet"

export function FlightLanding({
  pose,
  alphabet,
  captures,
  counter,
  sheet,
}: {
  pose: Composition
  alphabet: Alphabet
  captures: Capture[]
  counter: Counter
  sheet: RefObject<SVGSVGElement | null>
}) {
  const rows = useMemo(() => {
    if (captures.length) return captures
    // With no saved specimens, proof the current cut against the two achievable extremes.
    const selection = { kind: "letter" as const, index: counter.index }
    const bounds = editBounds(pose, alphabet, selection)
    const variants = [
      edit(pose, alphabet, selection, bounds.min),
      pose,
      edit(pose, alphabet, selection, bounds.max),
    ]
    return variants
      .filter((p, i) => !variants.slice(0, i).some((v) => sameComposition(p, v)))
      .map((p) => ({ pose: p, selection }))
  }, [captures, pose, alphabet, counter.index])
  useLayoutEffect(() => {
    const svg = sheet.current
    const motion = matchMedia("(prefers-reduced-motion: reduce)")
    if (!svg || motion.matches) return
    const row = Math.max(
      0,
      rows.findIndex((r) => sameComposition(r.pose, pose)),
    )
    const glyph = rows[row].pose
    const target = sameComposition(glyph, pose)
      ? counter
      : findCounters(glyph, alphabet).find(
          (c) => c.index === counter.index && c.opening === counter.opening,
        )
    const matrix = svg
      .querySelector<SVGGElement>(`[data-impression-row="${row}"]`)
      ?.getScreenCTM()
    if (!matrix || !target) return
    const p = new DOMPoint(target.target.x, target.target.y).matrixTransform(matrix)
    const box = svg.getBoundingClientRect()
    const x = p.x - box.left,
      y = p.y - box.top
    svg.style.transformOrigin = x + "px " + y + "px"
    const animation = svg.animate(
      [
        { transform: `translate(${box.width / 2 - x}px,${box.height / 2 - y}px) scale(100)` },
        { transform: "none" },
      ],
      { duration: 1000, easing: "cubic-bezier(.13,.76,.2,1)" },
    )
    const stop = () => animation.cancel()
    motion.addEventListener("change", stop)
    return () => {
      stop()
      motion.removeEventListener("change", stop)
    }
  }, [rows, counter, sheet, alphabet, pose])
  return <SpecimenSheet svgRef={sheet} word={pose.word} alphabet={alphabet} captures={rows} />
}
