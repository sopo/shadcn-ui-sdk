import { useEffect, useId, useRef, useState, type PointerEvent, type RefObject } from "react"
import { clamp } from "./composition"
import { printColors } from "./poster"
import styles from "./foundry.module.css"

type Point = { x: number; y: number }
const center = { x: 240, y: 280 }

export function PrintersLoupe({
  artId,
  buttonRef,
  enabled,
  pinned,
  onClose,
  onEdit,
}: {
  artId: string
  buttonRef: RefObject<HTMLButtonElement | null>
  enabled: boolean
  pinned: boolean
  onClose: () => void
  onEdit: () => void
}) {
  const clip = useId()
  const [point, setPoint] = useState<Point | null>(null)
  const press = useRef<{ point: Point; inspected: boolean; id: number } | null>(null)
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined)
  const skipClick = useRef(false)
  useEffect(() => () => clearTimeout(timer.current), [])
  useEffect(() => {
    if (pinned) buttonRef.current?.focus({ preventScroll: true })
  }, [pinned, buttonRef])

  function position(event: PointerEvent<HTMLButtonElement>) {
    const box = event.currentTarget.getBoundingClientRect()
    return {
      x: clamp(((event.clientX - box.left) * 480) / box.width, 0, 480),
      y: clamp(((event.clientY - box.top) * 600) / box.height, 0, 600),
    }
  }
  function end(event: PointerEvent<HTMLButtonElement>) {
    if (event.pointerId !== press.current?.id) return
    clearTimeout(timer.current)
    skipClick.current = press.current.inspected
    press.current = null
    setPoint(null)
    if (pinned) onClose()
  }
  function closeLoupe() {
    setPoint(null)
    onClose()
  }
  const sample = point ?? (pinned ? center : null)
  const cx = sample ? clamp(sample.x, 71, 409) : 0
  const cy = sample ? (sample.y < 150 ? sample.y + 78 : sample.y - 78) : 0
  return (
    <>
      <button
        ref={buttonRef}
        className={styles.clear}
        data-inspect={enabled}
        aria-label={pinned ? "Move loupe with arrow keys" : "Return to editing"}
        title={enabled ? "Hold to inspect the print" : undefined}
        onContextMenu={(e) => {
          if (enabled) e.preventDefault()
        }}
        onPointerDown={(e) => {
          skipClick.current = false
          if (!enabled || !e.isPrimary || e.button !== 0) return
          const action = { point: position(e), inspected: pinned, id: e.pointerId }
          press.current = action
          e.currentTarget.setPointerCapture(e.pointerId)
          if (pinned) setPoint(action.point)
          else
            timer.current = setTimeout(() => {
              action.inspected = true
              setPoint(action.point)
            }, 190)
        }}
        onPointerMove={(e) => {
          const action = press.current
          if (!action || action.id !== e.pointerId) return
          action.point = position(e)
          if (action.inspected) setPoint(action.point)
        }}
        onPointerUp={end}
        onPointerCancel={end}
        onLostPointerCapture={end}
        onBlur={() => {
          clearTimeout(timer.current)
          press.current = null
          setPoint(null)
        }}
        onClick={(e) => {
          if (skipClick.current && e.detail !== 0) {
            skipClick.current = false
            return
          }
          if (pinned) closeLoupe()
          else onEdit()
        }}
        onKeyDown={(e) => {
          if (!pinned) return
          if (e.key === "Escape") {
            e.stopPropagation()
            closeLoupe()
            return
          }
          const distance = e.shiftKey ? 24 : 5
          const offset: Record<string, [number, number]> = {
            ArrowLeft: [-distance, 0],
            ArrowRight: [distance, 0],
            ArrowUp: [0, -distance],
            ArrowDown: [0, distance],
          }
          const delta = offset[e.key]
          if (!delta) return
          e.preventDefault()
          setPoint((p) => ({
            x: clamp((p ?? center).x + delta[0], 0, 480),
            y: clamp((p ?? center).y + delta[1], 0, 600),
          }))
        }}
      />
      {enabled && sample && (
        <svg
          className={styles.loupe}
          viewBox="0 0 480 600"
          aria-label="3× printer’s loupe"
          role="img"
        >
          <defs>
            <clipPath id={clip}>
              <circle cx={cx} cy={cy} r="60" />
            </clipPath>
          </defs>
          <path d={`M${cx} ${cy} L${sample.x} ${sample.y}`} stroke={printColors.registration} strokeWidth="1" />
          <circle cx={sample.x} cy={sample.y} r="4" fill="none" stroke={printColors.registration} />
          <circle cx={cx} cy={cy} r="66" fill={printColors.ink} stroke={printColors.paper} strokeWidth="1.5" />
          <g clipPath={`url(#${clip})`}>
            <circle cx={cx} cy={cy} r="60" fill={printColors.paper} />
            <use
              href={"#" + artId}
              width="480"
              height="600"
              transform={`translate(${cx} ${cy}) scale(3) translate(${-sample.x} ${-sample.y})`}
            />
          </g>
          <path
            d={`M${cx - 8} ${cy}h5m6 0h5M${cx} ${cy - 8}v5m0 6v5`}
            fill="none"
            stroke={printColors.registration}
            strokeWidth=".8"
          />
          <rect x={cx - 14} y={cy + 54} width="28" height="14" rx="2" fill={printColors.ink} />
          <text
            x={cx}
            y={cy + 64}
            textAnchor="middle"
            fontFamily="monospace"
            fontSize="10"
            fill={printColors.paper}
          >
            3×
          </text>
        </svg>
      )}
    </>
  )
}
