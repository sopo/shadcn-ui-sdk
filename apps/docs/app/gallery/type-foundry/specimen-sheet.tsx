import type { Ref } from "react"
import { layout, type Alphabet, type Composition, type Selection } from "./composition"
import { baseline, Glyphs, printColors } from "./poster"
import styles from "./foundry.module.css"

export type Capture = { pose: Composition; selection: Selection; inBetween?: boolean }
export const number = (i: number) => String(i + 1).padStart(2, "0")
const percentage = (value: number) => Number(value.toFixed(1)) + "%"

export function stripRows(captures: Capture[], alphabet: Alphabet) {
  return captures.map((c) => {
    const { letters, scale } = layout(c.pose, alphabet)
    const { kind, index } = c.selection
    const l = letters[index]
    const gap = kind === "gap"
    return {
      pose: c.pose,
      scale,
      left: letters[0].left,
      label: gap ? l.ch + "–" + letters[index + 1].ch : l.ch + " · " + number(index),
      width: percentage(l.axis),
      gap: gap ? percentage(c.pose.gaps[index] / 20) + " em" : null,
      units: (letters.at(-1)!.left + letters.at(-1)!.width - letters[0].left) / scale,
    }
  })
}

export function SpecimenSheet({
  captures,
  alphabet,
  word,
  svgRef,
}: {
  captures: Capture[]
  alphabet: Alphabet
  word: string
  svgRef: Ref<SVGSVGElement>
}) {
  const rows = stripRows(captures, alphabet)
  const fourth = captures.length === 4
  const unit = Math.min(fourth ? 0.044 : 0.057, ...rows.map((row) => 314 / row.units))
  return (
    <svg
      className={styles.stripPrint}
      ref={svgRef}
      viewBox="0 0 480 600"
      width="480"
      height="600"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label={word + " captured variations"}
    >
      <rect width="480" height="600" fill={printColors.paper} />
      <g fill={printColors.ink} fontFamily="monospace" fontSize="10">
        <text x="24" y="32">
          TYPE FOUNDRY
        </text>
        <text x="456" y="32" textAnchor="end">
          ANYBODY / EXTRA BLACK
        </text>
        <text x="23" y="69" fontFamily="Georgia,serif" fontSize="34" letterSpacing="-1.5">
          Specimen strip
        </text>
        <text x="456" y="67" textAnchor="end">
          {captures.filter((c) => !c.inBetween).length} / 3
          {captures.some((c) => c.inBetween) ? " + 1" : ""}
        </text>
        <path d="M24 83H456M24 550H456" stroke={printColors.ink} />
        {rows.map((row, i) => {
          const y = fourth ? 166 + 110 * i : 192 + 148 * i
          const zoom = unit / row.scale
          return (
            <g key={i} aria-label={`Variation ${i + 1}, ${row.label}, width ${row.width}`}>
              <path
                d={`M24 ${y}H345`}
                stroke={printColors.registration}
                opacity=".35"
                strokeDasharray="2 3"
              />
              <g
                data-impression-row={i}
                transform={`translate(24 ${y}) scale(${zoom}) translate(${-row.left} ${-baseline})`}
              >
                <Glyphs composition={row.pose} alphabet={alphabet} />
              </g>
              <g transform={`translate(362 ${y - 53})`}>
                <text fill={printColors.registration}>
                  {captures[i].inBetween ? "MIX" : number(i)} / {row.label}
                </text>
                <text y="25" fontFamily="Georgia,serif" fontSize="21">
                  {row.width}
                </text>
                <text y="40" fontSize="8">
                  GLYPH WIDTH
                </text>
                {row.gap && (
                  <text y="55" fontSize="8">
                    GAP {row.gap}
                  </text>
                )}
              </g>
              {i < rows.length - 1 && (
                <path d={`M24 ${y + 40}H456`} stroke={printColors.rule} />
              )}
            </g>
          )
        })}
        <text x="24" y="575">
          WIDTH STUDIES
        </text>
        <text x="456" y="575" textAnchor="end">
          {word}
        </text>
      </g>
    </svg>
  )
}
