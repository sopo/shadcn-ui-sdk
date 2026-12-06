"use client"

import { useEffect, useId, useLayoutEffect, useRef, useState, type PointerEvent } from "react"
import Link from "next/link"
import {
  ArrowDownToLine,
  ArrowLeft,
  ArrowRight,
  Check,
  ChevronDown,
  Code2,
  GripVertical,
  MoveHorizontal,
  Undo2,
} from "lucide-react"
import { Button } from "@ui-sdk/react/button"
import { Input } from "@ui-sdk/react/input"
import {
  Slider,
  SliderControl,
  SliderIndicator,
  SliderThumb,
  SliderTrack,
} from "@ui-sdk/react/slider"
import { createAgent, registerTools } from "@ui-sdk/react/agent"
import {
  axisAt,
  clamp,
  edit,
  editBounds,
  layout,
  interpolateComposition,
  makeWord,
  sameComposition,
  widthAt,
  type Alphabet,
  type Composition,
  type Selection,
} from "./composition"
import { typeFoundrySource } from "../projects"
import { Poster, baseline, exportPoster } from "./poster"
import { ProofControls, type Recording } from "./proof-controls"
import { SpecimenStrip } from "./specimen-strip"
import styles from "./foundry.module.css"

const bridge = typeof window === "undefined" ? null : createAgent()
const demoPrompt =
  "Set the word to FOLD. Select letter 2 O and set Letter width to its maximum. Switch to Spacing, select gap 2 O–L and reduce Pair spacing to its minimum."
type Gesture = {
  base: Composition
  selection: Selection
  start: number
  scale: number
  started: number
  recording: Recording
  pointer?: number
}

export default function Foundry({ initialAlphabet }: { initialAlphabet: Alphabet }) {
  const [alphabet, setAlphabet] = useState(initialAlphabet)
  const [state, setState] = useState(() => makeWord("FOLD", initialAlphabet))
  const current = useRef(state)
  const [view, setView] = useState(state)
  const viewRef = useRef(state)
  const [selection, select] = useState<Selection | null>({ kind: "letter", index: 1 })
  const [draft, setDraft] = useState("FOLD")
  const [message, setMessage] = useState("")
  const [copied, setCopied] = useState(false)
  const [guide, setGuide] = useState(false)
  const [busy, setBusy] = useState(false)
  const [dragging, setDragging] = useState(false)
  const [measurement, setMeasurement] = useState<{
    word: string
    index: number
    edge: number
    width: number
  } | null>(null)
  const [mode, setMode] = useState<"edit" | "clearing" | "proof">("edit")
  const revealTimer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined)
  const editorScroll = useRef(0)
  const previousRect = useRef<DOMRect | null>(null)
  const paperButton = useRef<HTMLButtonElement>(null)
  const [wordChanged, setWordChanged] = useState(false)
  const [canUndo, setCanUndo] = useState(false)
  const history = useRef<Composition[]>([])
  const [recording, setRecording] = useState<Recording | null>(null)
  const gesture = useRef<Gesture | null>(null)
  const frame = useRef(0)
  const artId = useId()
  const svg = useRef<SVGSVGElement>(null)
  const sheet = useRef<HTMLDivElement>(null)
  const fontRequest = useRef<Promise<Alphabet> | null>(null)
  const changes = useRef(0)
  useEffect(() => {
    const remove = bridge && registerTools(bridge, { allow: (step) => !step.confirm })
    return () => {
      remove?.()
      cancelAnimationFrame(frame.current)
      clearTimeout(revealTimer.current)
      changes.current++
    }
  }, [])

  function show(next: Composition) {
    viewRef.current = next
    setView(next)
  }
  function publish(next: Composition, animate = false) {
    const g = gesture.current
    if (g) {
      const last = g.recording[g.recording.length - 1]
      if (!sameComposition(last.pose, next)) {
        g.recording.push({ time: performance.now() - g.started, pose: next })
      }
    } else if (!sameComposition(current.current, next)) {
      setRecording(null)
    }
    const start = viewRef.current
    cancelAnimationFrame(frame.current)
    if (start.word !== next.word) setWordChanged(true)
    current.current = next
    setState(next)
    if (
      !animate ||
      start.word !== next.word ||
      matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      show(next)
      return
    }
    const time = performance.now()
    const tick = (now: number) => {
      const t = 1 - (1 - clamp((now - time) / 300, 0, 1)) ** 3
      show(interpolateComposition(start, next, t))
      if (t < 1) frame.current = requestAnimationFrame(tick)
    }
    frame.current = requestAnimationFrame(tick)
  }
  useLayoutEffect(() => {
    const el = sheet.current
    const from = previousRect.current
    if (!el || !from) return
    previousRect.current = null
    if (mode === "edit") window.scrollTo({ top: editorScroll.current, behavior: "instant" })
    const to = el.getBoundingClientRect()
    const motion = matchMedia("(prefers-reduced-motion: reduce)")
    paperButton.current?.focus({ preventScroll: true })
    if (motion.matches || from.top < 0 || from.bottom > window.innerHeight || !to.width) return
    const animation = el.animate(
      [
        {
          transform: `translate(${from.left - to.left}px,${from.top - to.top}px) scale(${from.width / to.width})`,
        },
        { transform: "none" },
      ],
      { duration: 300, easing: "cubic-bezier(.22,.72,.2,1)" },
    )
    const stop = () => animation.cancel()
    motion.addEventListener("change", stop)
    return () => {
      stop()
      motion.removeEventListener("change", stop)
    }
  }, [mode])

  function toggleProof() {
    clearTimeout(revealTimer.current)
    if (mode !== "edit") {
      previousRect.current = sheet.current?.getBoundingClientRect() ?? null
      setMode("edit")
      return
    }
    finish()
    editorScroll.current = window.scrollY
    const center = () => {
      previousRect.current = sheet.current?.getBoundingClientRect() ?? null
      setMode("proof")
    }
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) center()
    else {
      setMode("clearing")
      revealTimer.current = setTimeout(center, 150)
    }
  }
  function remember(value: Composition) {
    history.current = [...history.current.slice(-99), value]
    setCanUndo(true)
  }
  function finish(cancel = false) {
    const g = gesture.current
    if (!g) return
    gesture.current = null
    setDragging(false)
    if (cancel) {
      publish(g.base)
      setRecording(recording)
    } else if (g.recording.length > 1) {
      g.recording.push({ time: performance.now() - g.started, pose: current.current })
      setRecording(g.recording)
      if (!sameComposition(g.base, current.current)) remember(g.base)
    }
  }
  function undo() {
    finish()
    const value = history.current.pop()
    if (!value) return
    changes.current++
    setBusy(false)
    setMessage("")
    if (value.word !== current.current.word) {
      select(null)
      setDraft(value.word)
    }
    publish(value, true)
    setCanUndo(Boolean(history.current.length))
  }
  async function setWord() {
    const request = ++changes.current
    const word = draft.trim().normalize("NFC")
    if (!word || /\s/u.test(word) || Array.from(word).length > 16) {
      setBusy(false)
      setMessage("Enter one word of 1–16 characters.")
      return
    }
    setMessage("")
    setBusy(true)
    try {
      let letters = alphabet
      if (Array.from(word).some((ch) => !letters[ch])) {
        fontRequest.current ??= fetch("/gallery/type-foundry/font-data").then((r) => {
          if (!r.ok) throw Error()
          return r.json()
        })
        letters = await fontRequest.current!
      }
      if (request !== changes.current) return
      if (Array.from(word).some((ch) => !letters[ch])) {
        setMessage("Use letters supported by Anybody, digits, apostrophes or hyphens.")
        return
      }
      finish()
      const next = makeWord(word, letters)
      setAlphabet(letters)
      setDraft(word)
      if (!sameComposition(current.current, next)) {
        remember(current.current)
        publish(next, true)
      }
      select({ kind: "letter", index: 0 })
    } catch {
      fontRequest.current = null
      setMessage("The typeface couldn’t load. Try Set word again.")
    } finally {
      if (changes.current === request) setBusy(false)
    }
  }
  const { letters, scale } = layout(view, alphabet)
  const active = selection && selection.index < letters.length ? selection : null
  const isGap = active?.kind === "gap"
  const target = active ? alphabet[letters[active.index].ch] : null
  const bounds = active ? editBounds(state, alphabet, active) : null
  const display = (v: number) => (isGap ? v / 20 : axisAt(target!, v))
  const sliderName = isGap ? "Pair spacing" : "Letter width"
  const value = bounds ? display(bounds.value) : 0
  const px = (v: number) => (100 * v) / 480 + "%"
  const py = (v: number) => (100 * v) / 600 + "%"
  const top = baseline - 1380 * scale
  const onLeft =
    active?.kind === "letter" && letters.length > 1 && active.index === letters.length - 1
  const edge = active
    ? letters[active.index].left +
      (onLeft ? 0 : letters[active.index].width) +
      (isGap ? view.gaps[active.index] * scale : 0)
    : 0
  function measure(base: Composition, s: Selection) {
    if (s.kind !== "letter") {
      setMeasurement(null)
      return
    }
    const glyphs = layout(base, alphabet).letters
    const letter = glyphs[s.index]
    const leftHandle = s.index > 0 && s.index === glyphs.length - 1
    setMeasurement({
      word: base.word,
      index: s.index,
      width: letter.axis,
      edge: letter.left + (leftHandle ? 0 : letter.width),
    })
  }
  function choose(s: Selection) {
    finish()
    select(s)
    setMessage("")
  }
  function begin(e: PointerEvent<HTMLButtonElement>, s: Selection) {
    if (!e.isPrimary || e.button !== 0 || !sheet.current) return
    finish()
    select(s)
    cancelAnimationFrame(frame.current)
    const base = viewRef.current
    publish(base)
    measure(base, s)
    e.currentTarget.setPointerCapture(e.pointerId)
    gesture.current = {
      base,
      selection: s,
      start: e.clientX,
      scale:
        (layout(base, alphabet).scale * sheet.current.getBoundingClientRect().width) / 480,
      started: performance.now(),
      recording: [{ time: 0, pose: base }],
      pointer: e.pointerId,
    }
    setDragging(true)
  }
  function move(e: PointerEvent<HTMLButtonElement>) {
    const g = gesture.current
    if (!g || g.pointer !== e.pointerId) return
    const { kind, index } = g.selection
    const direction =
      kind === "letter" && index === g.base.widths.length - 1 && index > 0 ? -1 : 1
    const travel = (e.clientX - g.start) / g.scale
    // A solitary letter grows around its center, moving each edge by half its width change.
    const delta = g.base.widths.length === 1 ? 2 * travel : direction * travel
    const original = kind === "letter" ? g.base.widths[index] : g.base.gaps[index]
    publish(edit(g.base, alphabet, g.selection, original + delta))
  }
  function adjust(raw: number, source: string, reason: string) {
    if (!active || !target) return
    const grouped = source !== "agent" && ["drag", "track-press"].includes(reason)
    if (!grouped) finish()
    if (grouped && !gesture.current) {
      measure(current.current, active)
      gesture.current = {
        base: current.current,
        selection: active,
        start: 0,
        scale: 1,
        started: performance.now(),
        recording: [{ time: 0, pose: current.current }],
      }
      setDragging(true)
    }
    const base = gesture.current?.base ?? current.current
    const next = edit(base, alphabet, active, isGap ? raw * 20 : widthAt(target, raw))
    if (sameComposition(current.current, next)) return
    if (!grouped) remember(current.current)
    publish(next, source === "agent")
  }
  async function download() {
    if (!svg.current) return
    try {
      await exportPoster(svg.current, current.current.word)
      setMessage("")
    } catch {
      setMessage("PNG export failed. Try exporting again.")
    }
  }
  return (
    <main
      className={styles.studio}
      data-mode={mode}
      onKeyDown={(e) => {
        if (mode !== "edit") {
          if (e.key === "Escape") {
            e.preventDefault()
            toggleProof()
          }
          return
        }
        if (
          (e.metaKey || e.ctrlKey) &&
          e.key.toLowerCase() === "z" &&
          !(e.target instanceof HTMLInputElement && e.target.type === "text")
        ) {
          e.preventDefault()
          undo()
        }
        if (e.key === "Escape") {
          finish(true)
          select(null)
        }
      }}
    >
      <header className={styles.header}>
        <div className={styles.identity}>
          <Link href="/gallery" aria-label="Back to Gallery">
            <ArrowLeft size={17} />
          </Link>
          <span className={styles.brandMark} aria-hidden="true">
            ƒ
          </span>
          <h1>Type Foundry</h1>
        </div>
        <div className={styles.actions}>
          {mode === "edit" ? (
            <Button aria-label="Undo edit" disabled={!canUndo} onClick={undo}>
              <Undo2 size={16} />
              <span>Undo</span>
            </Button>
          ) : (
            <Button onClick={toggleProof}>
              <ArrowLeft size={15} />
              Edit poster
            </Button>
          )}
          <Button className={styles.export} onClick={download}>
            <ArrowDownToLine size={15} />
            Export PNG
          </Button>
        </div>
      </header>
      <div className={styles.workspace}>
        <section className={styles.bench} aria-label="Poster editor">
          <div ref={sheet} className={styles.paper} data-dragging={dragging}>
            <div key={view.word} className={styles.art} data-enter={wordChanged}>
              <Poster
                artId={artId}
                dragging={dragging}
                svgRef={svg}
                composition={view}
                alphabet={alphabet}
              />
            </div>
            {mode === "proof" ? (
              <ProofControls
                composition={state}
                alphabet={alphabet}
                recording={recording}
                artId={artId}
                paperButton={paperButton}
                onEdit={toggleProof}
              />
            ) : (
              <button
                className={styles.clear}
                ref={paperButton}
                aria-label="Deselect and view finished poster"
                onClick={toggleProof}
              />
            )}
            <div className={styles.tools} inert={mode !== "edit"}>
              {letters.map(({ ch, left, width }, i) => (
                <button
                  key={i}
                  className={styles.letterHit}
                  aria-label={`Edit letter ${i + 1} ${ch} on poster`}
                  style={{
                    left: px(left),
                    width: px(width),
                    top: py(top),
                    height: py(baseline - top),
                  }}
                  onClick={() => choose({ kind: "letter", index: i })}
                />
              ))}
              {letters.slice(0, -1).map((l, i) => (
                <button
                  key={i}
                  className={styles.gapHit}
                  style={{
                    left: px(l.left + l.width + (view.gaps[i] * scale) / 2),
                    top: py(top),
                    height: py(baseline - top),
                  }}
                  aria-label={`Edit gap ${i + 1} on poster`}
                  onClick={() => choose({ kind: "gap", index: i })}
                />
              ))}
              {active && (
                <>
                  <div
                    className={styles.guides}
                    style={{
                      left: px(
                        isGap
                          ? letters[active.index].left + letters[active.index].width
                          : letters[active.index].left,
                      ),
                      width: px(
                        isGap ? view.gaps[active.index] * scale : letters[active.index].width,
                      ),
                      top: py(top - 5),
                      height: py(baseline - top + 10),
                    }}
                  />
                  {measurement &&
                    measurement.word === view.word &&
                    measurement.index === active.index &&
                    !isGap && (
                      <div className={styles.measurement} aria-hidden="true">
                        <i
                          className={styles.originTick}
                          style={{
                            left: px(measurement.edge),
                            top: py(top - 5),
                            height: py(baseline - top + 10),
                          }}
                        />
                        <span
                          className={styles.readout}
                          style={{
                            left: `clamp(50px,${px(edge)},calc(100% - 50px))`,
                            top: py(top - 8),
                          }}
                        >
                          {Number(measurement.width.toFixed(1))}% → {Number(value.toFixed(1))}%
                        </span>
                      </div>
                    )}
                  <button
                    className={styles.handle}
                    style={{ left: px(edge), top: py((top + baseline) / 2) }}
                    aria-label={"Drag " + sliderName.toLowerCase()}
                    onPointerDown={(e) => begin(e, active)}
                    onPointerMove={move}
                    onPointerUp={() => finish()}
                    onPointerCancel={() => finish(true)}
                    onLostPointerCapture={() => finish()}
                    onKeyDown={(e) => {
                      if (["ArrowRight", "ArrowLeft"].includes(e.key)) {
                        e.preventDefault()
                        adjust(
                          value + (e.key === "ArrowRight" ? 1 : -1) * (onLeft ? -1 : 1),
                          "keyboard",
                          "step-key",
                        )
                      }
                    }}
                  >
                    <MoveHorizontal size={17} />
                  </button>
                </>
              )}
            </div>
          </div>
          <div className={styles.benchNote} inert={mode !== "edit"}>
            <a
              href="/fonts/anybody-OFL.txt"
              target="_blank"
              rel="noreferrer"
              title="Anybody font license"
            >
              ANYBODY ↗
            </a>
            <span>4:5 · 3000 × 3750 PX</span>
          </div>
        </section>
        <aside className={styles.panel} inert={mode !== "edit"}>
          <div className={styles.intro}>
            <h2>Composition</h2>
            <p>Shape a word by pulling its letters into place.</p>
          </div>
          <form
            onSubmit={(e) => {
              e.preventDefault()
              void setWord()
            }}
            className={styles.form}
          >
            <label htmlFor="foundry-word">Your word</label>
            <div className={styles.wordRow}>
              <Input
                id="foundry-word"
                aria-label="Your word"
                value={draft}
                onValueChange={(v) => {
                  changes.current++
                  setBusy(false)
                  setDraft(v)
                  setMessage("")
                }}
                autoComplete="off"
                spellCheck={false}
              />
              <Button
                type="submit"
                disabled={busy}
                onClick={(event) => {
                  event.preventDefault()
                  return setWord()
                }}
              >
                Set word
                <ArrowRight size={14} />
              </Button>
            </div>
          </form>
          <section className={styles.editSection}>
            <div className={styles.sectionHead}>
              <h3>Shape type</h3>
              <span>{letters.length} glyphs</span>
            </div>
            <div className={styles.switches}>
              {(["letter", "gap"] as const).map((kind) => (
                <Button
                  key={kind}
                  disabled={kind === "gap" && letters.length < 2}
                  aria-pressed={active?.kind === kind}
                  onClick={() =>
                    choose({
                      kind,
                      index: Math.min(
                        active?.index ?? 0,
                        letters.length - (kind === "gap" ? 2 : 1),
                      ),
                    })
                  }
                >
                  {kind === "letter" ? "Letters" : "Spacing"}
                </Button>
              ))}
            </div>
            <div className={styles.tiles}>
              {letters.slice(0, isGap ? -1 : undefined).map(({ ch }, i) => {
                const label = isGap ? ch + "–" + letters[i + 1].ch : ch
                return (
                  <Button
                    key={i}
                    aria-label={`Select ${isGap ? "gap" : "letter"} ${i + 1} ${label}`}
                    aria-pressed={active?.index === i}
                    onClick={() => choose({ kind: isGap ? "gap" : "letter", index: i })}
                  >
                    {label}
                  </Button>
                )
              })}
            </div>
            {active && bounds && (
              <div className={styles.sliderBlock}>
                <div className={styles.sectionHead}>
                  <label>{sliderName}</label>
                  <output>
                    {Number(value.toFixed(1))}
                    {isGap ? "% em" : "%"}
                  </output>
                </div>
                <Slider
                  aria-label={sliderName}
                  min={display(bounds.min)}
                  max={display(bounds.max)}
                  value={value}
                  step={0.1}
                  disabled={bounds.max - bounds.min < 0.01}
                  onValueChange={(v, d) => adjust(Number(v), d.source, d.reason)}
                  onValueCommit={() => finish()}
                >
                  <SliderControl className={styles.control}>
                    <SliderTrack className={styles.track}>
                      <SliderIndicator className={styles.fill} />
                      <SliderThumb aria-label={sliderName} className={styles.thumb} />
                    </SliderTrack>
                  </SliderControl>
                </Slider>
                <div className={styles.ends}>
                  <span>{isGap ? "Tight" : "Condensed"}</span>
                  <span>{isGap ? "Loose" : "Expanded"}</span>
                </div>
              </div>
            )}
            <p className={styles.hint}>
              <GripVertical size={15} />
              {active
                ? "Drag the handle on the poster, or use the arrow keys."
                : "Select a letter to adjust its width."}
            </p>
          </section>
          <SpecimenStrip composition={state} alphabet={alphabet} selection={active} />
          <details
            className={styles.agent}
            open={guide}
            onToggle={(e) => setGuide(e.currentTarget.open)}
          >
            <summary>
              <Code2 size={16} /> Agent controls <ChevronDown size={15} />
            </summary>
            <p>In a WebMCP-compatible browser, ask your agent to operate the studio.</p>
            <blockquote>{demoPrompt}</blockquote>
            <button
              onClick={async () => {
                try {
                  await navigator.clipboard.writeText(demoPrompt)
                  setCopied(true)
                } catch {
                  setMessage("Select the prompt text to copy it.")
                }
              }}
            >
              {copied ? (
                <>
                  <Check size={13} />
                  Copied
                </>
              ) : (
                "Copy prompt"
              )}
            </button>
          </details>
          <a href={typeFoundrySource} className={styles.sourceLink}>
            <Code2 size={15} aria-hidden="true" /> View source on GitHub
          </a>
          <p className={styles.message} role="status">
            {message}
          </p>
        </aside>
      </div>
    </main>
  )
}
