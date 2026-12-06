import {
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
  type PointerEvent,
} from "react"
import { Button } from "@ui-sdk/react/button"
import { ArrowDownToLine, Crosshair, Layers, Plus, X } from "lucide-react"
import {
  clamp,
  interpolateComposition,
  sameComposition,
  type Alphabet,
  type Composition,
} from "./composition"
import { downloadPrint, Glyphs, Poster, type PrintEffect } from "./poster"
import { findCounters, type Counter } from "./counters"
import { FlightLanding } from "./flight-landing"
import type { Capture } from "./specimen-sheet"
import styles from "./foundry.module.css"

export type Study = "depth" | "ink" | "morph" | "light"
const titles = {
  light: "Raking light",
  depth: "Exploded Type",
  ink: "Ink passes",
  morph: "Morph strip",
}
const instructions = {
  light:
    "Drag across the print to turn the light. Increase relief to catch the bevel along each letter.",
  depth:
    "Pull up on the letters to separate the plates. Drag sideways to turn the stack. Hold inside a letter opening and release to land on the strip.",
  ink: "Sweep across the word to lay down blue ink. Drag vertically to offset the plate.",
  morph: "Scrub between your captured variations to find a new cut of the word.",
}

function Dial({
  name,
  value,
  unit,
  min = 0,
  disabled = false,
  max,
  onChange,
}: {
  name: string
  value: number
  unit: string
  disabled?: boolean
  min?: number
  max: number
  onChange: (v: number) => void
}) {
  return (
    <label className={styles.studyDial}>
      <span>
        {name}
        <output>
          {value}
          {unit}
        </output>
      </span>
      <input
        type="range"
        disabled={disabled}
        min={min}
        max={max}
        step={1}
        value={value}
        aria-label={name}
        aria-valuetext={value + unit}
        onChange={(e) => onChange(Number(e.target.value))}
      />
    </label>
  )
}

export function PrintStudy({
  study,
  alphabet,
  composition,
  captures,
  sources,
  kept,
  onCapture,
  onClose,
}: {
  study: Study
  alphabet: Alphabet
  composition: Composition
  captures: Capture[]
  sources: Composition[]
  kept?: Composition
  onCapture: (pose: Composition, sourceIndex: number) => void
  onClose: () => void
}) {
  const dialog = useRef<HTMLDialogElement>(null)
  const svg = useRef<SVGSVGElement>(null)
  const frame = useRef(0)
  const [depth, setDepth] = useState(0)
  const [angle, setAngle] = useState(24)
  const [plate, setPlate] = useState(12)
  const [coverage, setCoverage] = useState(56)
  const [offset, setOffset] = useState(8)
  const [position, setPosition] = useState(50)
  const [error, setError] = useState("")
  const [azimuth, setAzimuth] = useState(32)
  const [relief, setRelief] = useState(76)
  const counters = useMemo(
    () =>
      study === "depth" && typeof document !== "undefined"
        ? findCounters(composition, alphabet)
        : [],
    [study, composition, alphabet],
  )
  const [counterIndex, setCounterIndex] = useState(0)
  const [flight, setFlight] = useState<{
    counter: Counter
    progress: number
    landed: boolean
  } | null>(null)
  const sheet = useRef<SVGSVGElement>(null)
  const hold = useRef<ReturnType<typeof setTimeout> | undefined>(undefined)
  const flying = useRef(false)
  const released = useRef(false)
  const resumeFlight = useRef<(() => void) | null>(null)
  const exportTask = useRef<AbortController | null>(null)
  const [encoding, setEncoding] = useState<number | null>(null)
  const drag = useRef<{
    id: number
    x: number
    y: number
    depth: number
    angle: number
    offset: number
  } | null>(null)

  useLayoutEffect(() => {
    dialog.current?.showModal()
  }, [])
  useEffect(
    () => () => {
      cancelAnimationFrame(frame.current)
      clearTimeout(hold.current)
      exportTask.current?.abort()
    },
    [],
  )
  const sourceIndex =
    study === "morph" ? Math.min(Math.floor(position / 100), sources.length - 2) : 0
  const pose =
    study === "morph"
      ? interpolateComposition(
          sources[sourceIndex],
          sources[sourceIndex + 1],
          position / 100 - sourceIndex,
        )
      : composition
  const duplicate =
    study === "morph" &&
    (sources.some((s) => sameComposition(s, pose)) || (kept && sameComposition(kept, pose)))
  const effect: PrintEffect | undefined =
    study === "depth"
      ? { kind: "depth", depth, angle, plate }
      : study === "ink"
        ? { kind: "ink", coverage, offset }
        : study === "light"
          ? { kind: "light", azimuth, relief }
          : undefined

  function fly(counter: Counter, automatic: boolean) {
    cancelAnimationFrame(frame.current)
    clearTimeout(hold.current)
    flying.current = true
    released.current = automatic
    resumeFlight.current = null
    let last = performance.now(),
      elapsed = 0
    const motion = matchMedia("(prefers-reduced-motion: reduce)")
    function tick(now: number) {
      const limit = released.current ? 1 : 0.74
      elapsed = Math.min(limit * 1550, elapsed + Math.max(0, now - last))
      last = now
      const t = elapsed / 1550
      const progress = motion.matches ? 0 : t * t * (3 - 2 * t)
      const landed = released.current && (motion.matches || t >= 1)
      setFlight({ counter, progress, landed })
      if (landed) {
        flying.current = false
        drag.current = null
        resumeFlight.current = null
        return
      }
      if (!released.current && (motion.matches || t >= limit)) {
        resumeFlight.current = () => {
          last = performance.now()
          tick(last)
        }
      } else frame.current = requestAnimationFrame(tick)
    }
    tick(last)
  }
  function release(id: number, canceled = false) {
    if (drag.current?.id !== id) return
    clearTimeout(hold.current)
    drag.current = null
    if (!flying.current) return
    if (canceled) {
      cancelAnimationFrame(frame.current)
      flying.current = false
      resumeFlight.current = null
      setFlight(null)
      return
    }
    released.current = true
    resumeFlight.current?.()
  }
  async function loop() {
    if (exportTask.current || !svg.current) return
    const task = new AbortController()
    const source = svg.current
    exportTask.current = task
    setEncoding(0)
    setError("")
    try {
      const { exportLoop } = await import("./export-loop")
      const blob = await exportLoop(
        source,
        depth || 88,
        angle,
        plate,
        task.signal,
        setEncoding,
      )
      task.signal.throwIfAborted()
      const link = document.createElement("a"),
        url = URL.createObjectURL(blob)
      link.href = url
      link.download = composition.word + "-loop.mp4"
      link.click()
      window.setTimeout(() => URL.revokeObjectURL(url), 30000)
    } catch {
      if (!task.signal.aborted) setError("Couldn’t export the loop. Try again.")
    } finally {
      exportTask.current = null
      if (!task.signal.aborted) setEncoding(null)
    }
  }
  function move(e: PointerEvent<HTMLDivElement>) {
    const g = drag.current
    if (!g || g.id !== e.pointerId || flying.current || flight?.landed) return
    if (Math.hypot(e.clientX - g.x, e.clientY - g.y) > 5) clearTimeout(hold.current)
    const box = e.currentTarget.getBoundingClientRect()
    const x = (e.clientX - box.left) / box.width
    const dy = (g.y - e.clientY) / box.height
    if (study === "depth") {
      setDepth(Math.round(clamp(g.depth + dy * 260, 0, 100)))
      setAngle(Math.round(clamp(g.angle + ((e.clientX - g.x) / box.width) * 190, -70, 70)))
      const slice = document.elementFromPoint(e.clientX, e.clientY)?.closest("[data-plate]")
      if (slice) setPlate(Number(slice.getAttribute("data-plate")))
    } else if (study === "ink") {
      setCoverage(Math.round(clamp(x, 0, 1) * 100))
      setOffset(Math.round(clamp(g.offset + dy * 42, -20, 20)))
    } else if (study === "light") {
      const y = (e.clientY - box.top) / box.height
      setAzimuth(Math.round(((Math.atan2(y - 0.5, x - 0.5) * 180) / Math.PI + 360) % 360))
    } else {
      setPosition(Math.round(clamp(x, 0, 1) * (sources.length - 1) * 100))
    }
  }
  function flatten() {
    cancelAnimationFrame(frame.current)
    const motion = matchMedia("(prefers-reduced-motion: reduce)")
    const start = performance.now()
    function tick(now: number) {
      const t = motion.matches ? 1 : clamp((now - start) / 340, 0, 1)
      setDepth(Math.round(depth * (1 - t) ** 3))
      if (t < 1) frame.current = requestAnimationFrame(tick)
    }
    tick(start)
  }
  async function save() {
    const print = flight?.landed ? sheet.current : svg.current
    if (!print) return
    const suffix = {
      depth: "exploded",
      ink: "ink-pass",
      morph: "morph",
      light: "raking-light",
    }[study]
    try {
      await downloadPrint(
        print,
        composition.word + "-" + (flight?.landed ? "specimen-strip" : suffix) + ".png",
      )
      setError("")
    } catch {
      setError("Couldn’t save this print. Try again.")
    }
  }
  return (
    <dialog
      ref={dialog}
      className={styles.studyDialog}
      aria-label={titles[study]}
      onClose={onClose}
      onKeyDown={(e) => e.stopPropagation()}
    >
      <div className={styles.studyHeader}>
        <h2>{titles[study]}</h2>
        <Button aria-label="Close study" onClick={() => dialog.current?.close()}>
          <X size={18} />
        </Button>
      </div>
      <div className={styles.studyBody}>
        <div className={styles.studyBench}>
          <div
            className={styles.studyPaper}
            data-study={study}
            data-flight={flight ? (flight.landed ? "landed" : "inside") : undefined}
            onPointerDown={(e) => {
              if (!e.isPrimary || e.button !== 0 || flight || encoding !== null) return
              cancelAnimationFrame(frame.current)
              drag.current = {
                id: e.pointerId,
                x: e.clientX,
                y: e.clientY,
                depth,
                angle,
                offset,
              }
              e.currentTarget.setPointerCapture(e.pointerId)
              if (study === "depth") {
                const matrix = svg.current
                  ?.querySelector<SVGUseElement>("[data-face]")
                  ?.getScreenCTM()
                if (matrix) {
                  const hit = new DOMPoint(e.clientX, e.clientY).matrixTransform(
                    matrix.inverse(),
                  )
                  const i = counters.findIndex((c) => c.contains(hit))
                  if (i >= 0) {
                    setCounterIndex(i)
                    hold.current = setTimeout(() => fly(counters[i], false), 200)
                  }
                }
              }
              move(e)
            }}
            onPointerMove={move}
            onPointerUp={(e) => release(e.pointerId)}
            onPointerCancel={(e) => release(e.pointerId, true)}
            onLostPointerCapture={(e) => release(e.pointerId, true)}
          >
            {flight?.landed ? (
              <FlightLanding
                pose={composition}
                captures={captures}
                counter={flight.counter}
                alphabet={alphabet}
                sheet={sheet}
              />
            ) : (
              <Poster
                composition={pose}
                alphabet={alphabet}
                dragging={false}
                svgRef={svg}
                effect={effect}
                flight={
                  flight
                    ? { target: flight.counter.target, progress: flight.progress }
                    : undefined
                }
              />
            )}
            {study === "ink" && coverage > 0 && coverage < 100 && (
              <div
                aria-hidden="true"
                className={styles.passGuide}
                style={{ left: coverage + "%" }}
              />
            )}
          </div>
        </div>
        <div className={styles.studyInspector}>
          <p>
            {flight && !flight.landed && !released.current
              ? "Release to land on the specimen strip."
              : flight?.landed
                ? `Landed on the ${flight.counter.letter} in the specimen strip.`
                : instructions[study]}
          </p>
          {study === "depth" && !flight?.landed && (
            <>
              <Dial
                name="Plate separation"
                disabled={!!flight || encoding !== null}
                unit="%"
                max={100}
                value={depth}
                onChange={(v) => {
                  cancelAnimationFrame(frame.current)
                  setDepth(v)
                }}
              />
              <Dial
                name="Viewing angle"
                disabled={!!flight || encoding !== null}
                unit="°"
                min={-70}
                max={70}
                value={angle}
                onChange={setAngle}
              />
              <Dial
                name="Selected plate"
                disabled={!!flight || encoding !== null}
                unit=" / 24"
                min={1}
                max={24}
                value={plate}
                onChange={setPlate}
              />
              {counters.length > 0 && (
                <>
                  {counters.length > 1 && (
                    <label className={styles.opening}>
                      Opening
                      <select
                        aria-label="Opening"
                        disabled={!!flight || encoding !== null}
                        value={counterIndex}
                        onChange={(e) => setCounterIndex(Number(e.target.value))}
                      >
                        {counters.map((c, i) => (
                          <option key={i} value={i}>
                            {c.letter} · letter {c.index + 1}, opening {c.opening + 1}
                          </option>
                        ))}
                      </select>
                    </label>
                  )}
                  <Button
                    disabled={!!flight || encoding !== null}
                    onClick={() => fly(counters[counterIndex], true)}
                  >
                    Fly through {counters[counterIndex].letter}
                  </Button>
                </>
              )}
              {!counters.length && <p>This word has no enclosed opening to fly through.</p>}
              <Button disabled={!!flight || encoding !== null} onClick={loop}>
                {encoding === null ? "Export seamless loop" : `Exporting loop · ${encoding}%`}
              </Button>
              <Button disabled={!depth || !!flight || encoding !== null} onClick={flatten}>
                <Layers size={15} /> Flatten
              </Button>
            </>
          )}
          {flight?.landed && (
            <Button
              onClick={() => {
                flying.current = false
                setFlight(null)
              }}
            >
              Back to plates
            </Button>
          )}
          {study === "light" && (
            <>
              <Dial
                name="Light direction"
                unit="°"
                max={359}
                value={azimuth}
                onChange={setAzimuth}
              />
              <Dial
                name="Emboss relief"
                unit="%"
                max={100}
                value={relief}
                onChange={setRelief}
              />
            </>
          )}
          {study === "ink" && (
            <>
              <Dial
                name="Ink coverage"
                unit="%"
                max={100}
                value={coverage}
                onChange={setCoverage}
              />
              <Dial
                name="Plate offset"
                unit=" units"
                min={-20}
                max={20}
                value={offset}
                onChange={setOffset}
              />
              <Button disabled={!offset} onClick={() => setOffset(0)}>
                <Crosshair size={15} /> Snap to register
              </Button>
            </>
          )}
          {study === "morph" && (
            <>
              <div className={styles.sourceCuts}>
                {sources.map((source, i) => (
                  <button
                    key={i}
                    aria-label={"Go to variation " + (i + 1)}
                    aria-pressed={position === 100 * i}
                    onClick={() => setPosition(i * 100)}
                  >
                    <svg aria-hidden="true" viewBox="0 180 480 250">
                      <Glyphs composition={source} alphabet={alphabet} />
                    </svg>
                    <span>{String(i + 1).padStart(2, "0")}</span>
                  </button>
                ))}
              </div>
              <Dial
                name="Morph position"
                unit="%"
                value={Math.round(position / (sources.length - 1))}
                max={100}
                onChange={(v) => setPosition(v * (sources.length - 1))}
              />
              <Button disabled={!!duplicate} onClick={() => onCapture(pose, sourceIndex)}>
                <Plus size={15} />
                {kept && sameComposition(kept, pose)
                  ? "In-between captured"
                  : kept
                    ? "Replace in-between"
                    : "Capture in-between"}
              </Button>
            </>
          )}
          <Button
            className={styles.studySave}
            disabled={!!flight && !flight.landed}
            onClick={save}
          >
            <ArrowDownToLine size={15} />
            {flight?.landed
              ? "Export strip"
              : study === "depth"
                ? "Capture angle"
                : "Export print"}
          </Button>
          {error && <p role="status">{error}</p>}
        </div>
      </div>
    </dialog>
  )
}
