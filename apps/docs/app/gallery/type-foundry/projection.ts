// Coordinates are in the poster's 480 × 600 viewBox; t runs from face to back plate.
export type Point = { x: number; y: number }
export type Flight = { target: Point; progress: number }

export function plateTransform(depth: number, angle: number, t: number, flight?: Flight) {
  const h = depth / 100
  const side = Math.sin((angle * Math.PI) / 180)
  const a = 1 - h * (0.18 + 0.25 * Math.abs(side)),
    b = 0.17 * side * h
  const c = -0.18 * side * h,
    d = 1 - 0.54 * h
  const size = 1 - 0.18 * t
  const x = 240 * (1 - size) + 16 * t - 240
  const y = 389 * (1 - size) - 125 * t - 300
  let dx = 240 + a * x + c * y + (t - 0.5) * 144 * side * h
  let dy = 300 + b * x + d * y + (82 - 178 * t) * h
  let zoom = 1
  if (flight && flight.progress > 0) {
    const { target, progress } = flight
    const distance = 1 + 0.8 * t
    const remaining = distance - 1.84 * progress
    if (remaining <= 0.01) return "scale(0)"
    zoom = distance / remaining
    const lock = Math.min(1, progress * 2.8)
    const ease = lock * lock * (3 - 2 * lock)
    const cx = 240 + ease * (dx + size * (a * target.x + c * target.y) - 240)
    const cy = 300 + ease * (dy + size * (b * target.x + d * target.y) - 300)
    dx = 240 + (dx - cx) * zoom
    dy = 300 + (dy - cy) * zoom
  }
  const s = size * zoom
  return `matrix(${a * s} ${b * s} ${c * s} ${d * s} ${dx} ${dy})`
}
