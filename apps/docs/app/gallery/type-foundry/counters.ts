import { layout, outline, type Alphabet, type Composition } from "./composition"
import type { Point } from "./projection"

export type Counter = {
  letter: string
  opening: number
  index: number
  target: Point
  contains: (point: Point) => boolean
}

// Test the interpolated glyph contours, including both openings of a B or an 8.
export function findCounters(pose: Composition, alphabet: Alphabet): Counter[] {
  const ctx = document.createElement("canvas").getContext("2d")
  if (!ctx) return []
  const { letters, scale } = layout(pose, alphabet)
  const counters: Counter[] = []
  letters.forEach(({ ch, left }, index) => {
    const glyph = outline(alphabet[ch], pose.widths[index])
    const ink = new Path2D(glyph.path)
    const contours = glyph.path.match(/M[^M]+/g) ?? []
    let opening = 0
    for (const contour of contours) {
      const path = new Path2D(contour)
      const coords = contour.match(/-?\d+(?:\.\d+)?/g)!.map(Number)
      const xs = coords.filter((_, i) => i % 2 === 0),
        ys = coords.filter((_, i) => i % 2 === 1)
      const xMin = Math.min(...xs),
        yMin = Math.min(...ys)
      const width = Math.max(...xs) - xMin,
        height = Math.max(...ys) - yMin
      // A hole has unpainted interior throughout. An exterior contour also encloses ink.
      let best: Point | undefined,
        score = Infinity,
        exterior = false
      for (let i = 0; i < 13 && !exterior; i++)
        for (let j = 0; j < 13; j++) {
          const x = xMin + ((i + 0.5) * width) / 13,
            y = yMin + ((j + 0.5) * height) / 13
          if (!ctx.isPointInPath(path, x, y)) continue
          if (ctx.isPointInPath(ink, x, y)) {
            exterior = true
            break
          }
          const distance = (i - 6) ** 2 + (j - 6) ** 2
          if (distance < score) {
            best = { x, y }
            score = distance
          }
        }
      if (!best || exterior) continue
      const origin = left - glyph.left * scale
      counters.push({
        letter: ch,
        index,
        opening: opening++,
        target: { x: origin + best.x * scale, y: 389 - best.y * scale },
        contains: (p) => ctx.isPointInPath(path, (p.x - origin) / scale, (389 - p.y) / scale),
      })
    }
  })
  return counters
}
