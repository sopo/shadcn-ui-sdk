import { memo, useId, useLayoutEffect, useRef, useState, type Ref } from "react"
import { plateTransform, type Flight } from "./projection"
import { layout, outline, type Alphabet, type Composition } from "./composition"

// Explicit SVG colors also travel with the artwork when rasterized for PNG export.
export const printColors = {
  paper: "#ffffff",
  ink: "#171717",
  registration: "#0068d6",
  rule: "#dadde2",
} as const
const { paper, ink } = printColors
export const baseline = 389

export type PrintEffect =
  | { kind: "depth"; depth: number; angle: number; plate: number }
  | { kind: "light"; azimuth: number; relief: number }
  | { kind: "ink"; coverage: number; offset: number }

const layers = 24
const maxDelay = 80

// All outlines at the same sampled pose share a single set of glyph paths.
export const Glyphs = memo(function Glyphs({
  composition,
  alphabet,
}: {
  composition: Composition
  alphabet: Alphabet
}) {
  const { scale, letters } = layout(composition, alphabet)
  return letters.map(({ ch, left }, i) => {
    const { path, left: bearing } = outline(alphabet[ch], composition.widths[i])
    return (
      <path
        key={i}
        d={path}
        transform={`translate(${left - bearing * scale} ${baseline}) scale(${scale} ${-scale})`}
      />
    )
  })
})

type Sample = { time: number; pose: Composition }
function useTrail(composition: Composition, dragging: boolean) {
  const previous = useRef(composition)
  const samples = useRef<Sample[]>([])
  const [poses, setPoses] = useState<Composition[]>([])
  useLayoutEffect(() => {
    const motion = matchMedia("(prefers-reduced-motion: reduce)")
    let frame = 0
    const last = previous.current
    previous.current = composition
    function clear() {
      cancelAnimationFrame(frame)
      samples.current = []
      setPoses((p) => (p.length ? [] : p))
    }
    if (
      motion.matches ||
      last.word !== composition.word ||
      (!dragging && last !== composition)
    ) {
      clear()
      return
    }
    if (dragging && last !== composition) {
      const now = performance.now()
      if (!samples.current.length) samples.current.push({ time: now - maxDelay, pose: last })
      samples.current.push({ time: now, pose: composition })
    }
    if (!samples.current.length) return
    function sample(now: number) {
      const history = samples.current
      while (history.length > 1 && history[1].time <= now - maxDelay) history.shift()
      if (history.length <= 1) {
        clear()
        return
      }
      const next = Array.from({ length: layers }, (_, i) => {
        const when = now - (maxDelay * (layers - i)) / layers
        return (history.findLast((s) => s.time <= when) ?? history[0]).pose
      })
      setPoses(next)
      frame = requestAnimationFrame(sample)
    }
    sample(performance.now())
    motion.addEventListener("change", clear)
    return () => {
      cancelAnimationFrame(frame)
      motion.removeEventListener("change", clear)
    }
  }, [composition, dragging])
  return poses
}

export function Poster({
  composition,
  alphabet,
  svgRef,
  artId,
  effect,
  flight,
  dragging,
}: {
  composition: Composition
  alphabet: Alphabet
  dragging: boolean
  flight?: Flight
  effect?: PrintEffect
  artId?: string
  svgRef: Ref<SVGSVGElement>
}) {
  const id = "type-" + useId().replace(/[^a-zA-Z0-9_-]/g, "")
  const poses = useTrail(composition, dragging)
  const past = [...new Set(poses)].filter((p) => p !== composition)
  const { scale, letters } = layout(composition, alphabet)
  const depth = effect?.kind === "depth" ? effect.depth : 0
  const angle = effect?.kind === "depth" ? effect.angle : 0
  const light = effect?.kind === "light" ? effect : null
  const furniture = Math.max(0, 1 - (flight?.progress ?? 0) * 6)
  return (
    <svg
      id={artId}
      ref={svgRef}
      viewBox="0 0 480 600"
      width="480"
      height="600"
      role="img"
      aria-label={composition.word + " variable type poster"}
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        {light && (
          <filter
            id={id + "-emboss"}
            x="-8%"
            y="-16%"
            width="116%"
            height="132%"
            colorInterpolationFilters="sRGB"
          >
            <feGaussianBlur in="SourceAlpha" stdDeviation="1.5" result="heightMap" />
            <feSpecularLighting
              in="heightMap"
              surfaceScale={light.relief * 0.09}
              specularConstant={light.relief * 0.014}
              specularExponent="9"
              lightingColor="#ffffff"
              result="bevel"
            >
              <feDistantLight azimuth={light.azimuth} elevation="24" />
            </feSpecularLighting>
            <feComposite in="bevel" in2="SourceAlpha" operator="in" result="edge" />
            <feComposite in="SourceGraphic" in2="edge" operator="arithmetic" k2="1" k3="1" />
          </filter>
        )}

        {effect?.kind === "ink" && (
          <clipPath id={id + "-pass"}>
            <rect width={(480 * effect.coverage) / 100} height="600" />
          </clipPath>
        )}
        <g id={id} data-ink="">
          <Glyphs composition={composition} alphabet={alphabet} />
        </g>
        {past.map((pose, i) => (
          <g key={i} id={id + "-trail-" + i} data-trail="">
            <Glyphs composition={pose} alphabet={alphabet} />
          </g>
        ))}
      </defs>
      <rect width="480" height="600" fill={paper} />
      <g opacity={furniture} fill={ink} fontFamily="Arial, sans-serif">
        <text x="23" y="39" fontSize="18" fontWeight="700" letterSpacing="-0.9">
          Type Foundry
        </text>
        <text x="457" y="37" textAnchor="end" fontFamily="monospace" fontSize="9">
          {effect?.kind === "depth" && depth
            ? "EXPLODED TYPE"
            : light
              ? "RAKING LIGHT"
              : effect?.kind === "ink"
                ? "TWO-PLATE PROOF"
                : "VARIABLE TYPE SPECIMEN"}
        </text>
        <path d="M24 51H456M24 545H456" stroke={ink} strokeWidth="1" />
      </g>
      {Array.from({ length: layers }, (_, i) => {
        const t = (layers - i) / layers
        const blue =
          effect?.kind === "depth" &&
          (flight && flight.progress > 0 ? i === 12 : depth > 0 && effect.plate === i + 1)
        const delayed = past.indexOf(poses[i])
        return (
          <use
            key={i}
            href={delayed < 0 ? "#" + id : "#" + id + "-trail-" + delayed}
            data-plate={i + 1}
            transform={plateTransform(depth, angle, t, flight)}
            fill={paper}
            stroke={blue ? printColors.registration : ink}
            strokeWidth={(blue ? 2 : 0.95) / scale}
            strokeLinejoin="round"
            style={{ paintOrder: "stroke fill" }}
          />
        )
      })}
      {effect?.kind === "ink" && (
        <g clipPath={`url(#${id}-pass)`}>
          <use
            href={"#" + id}
            fill={printColors.registration}
            transform={`translate(${effect.offset} ${-effect.offset * 0.55})`}
          />
        </g>
      )}
      <use
        data-face=""
        href={"#" + id}
        fill={ink}
        transform={plateTransform(depth, angle, 0, flight)}
        filter={light ? `url(#${id}-emboss)` : undefined}
      />
      <g opacity={furniture} fill={ink} fontFamily="monospace" fontSize="9">
        <text x="24" y="566">
          ANYBODY / EXTRA BLACK
        </text>
        <text x="456" y="566" textAnchor="end">
          {letters.length} {letters.length === 1 ? "GLYPH" : "GLYPHS"}
        </text>
        <text x="24" y="581">
          WIDTH AXIS 50–150
        </text>
        <text x="456" y="581" textAnchor="end">
          4 : 5
        </text>
      </g>
    </svg>
  )
}

export async function exportPoster(svg: SVGSVGElement, word: string) {
  const copy = svg.cloneNode(true) as SVGSVGElement
  const inkId = copy.querySelector("[data-ink]")!.id
  copy.querySelectorAll("use").forEach((layer) => layer.setAttribute("href", "#" + inkId))
  copy.querySelectorAll("[data-trail]").forEach((group) => group.remove())
  return rasterizePrint(copy, word + "-type-foundry.png")
}

export async function downloadPrint(svg: SVGSVGElement, filename: string) {
  return rasterizePrint(svg.cloneNode(true) as SVGSVGElement, filename)
}

async function rasterizePrint(svg: SVGSVGElement, filename: string) {
  svg.setAttribute("width", "3000")
  svg.setAttribute("height", "3750")
  const blob = new Blob([new XMLSerializer().serializeToString(svg)], {
    type: "image/svg+xml;charset=utf-8",
  })
  const source = URL.createObjectURL(blob)
  try {
    const img = new Image()
    img.src = source
    await img.decode()
    const canvas = document.createElement("canvas")
    canvas.width = 3000
    canvas.height = 3750
    const ctx = canvas.getContext("2d")
    if (!ctx) throw Error("Canvas unavailable")
    ctx.drawImage(img, 0, 0)
    const png = await new Promise<Blob>((resolve, reject) =>
      canvas.toBlob((b) => (b ? resolve(b) : reject(Error("PNG unavailable"))), "image/png"),
    )
    const url = URL.createObjectURL(png)
    const link = document.createElement("a")
    link.href = url
    link.download = filename
    link.click()
    window.setTimeout(() => URL.revokeObjectURL(url), 30000)
  } finally {
    URL.revokeObjectURL(source)
  }
}
