import { useEffect, useMemo, useState, useSyncExternalStore, type RefObject } from "react"
import { Columns2, MoveHorizontal, RotateCcw, ScanSearch, Square } from "lucide-react"
import { Button } from "@ui-sdk/react/button"
import { makeWord, type Alphabet, type Composition } from "./composition"
import { PrintersLoupe } from "./printers-loupe"
import { Poster } from "./poster"
import styles from "./foundry.module.css"

export type Recording = { time: number; pose: Composition }[]

const motionQuery = "(prefers-reduced-motion: reduce)"
function subscribeMotion(notify: () => void) {
  const media = matchMedia(motionQuery)
  media.addEventListener("change", notify)
  return () => media.removeEventListener("change", notify)
}
const reducedMotion = () => matchMedia(motionQuery).matches

export function ProofControls({
  composition,
  alphabet,
  recording,
  artId,
  paperButton,
  onEdit,
}: {
  composition: Composition
  alphabet: Alphabet
  artId: string
  paperButton: RefObject<HTMLButtonElement | null>
  onEdit: () => void
  recording: Recording | null
}) {
  const [mode, setMode] = useState<"idle" | "replay" | "compare" | "loupe">("idle")
  const [sample, setSample] = useState(0)
  const [split, setSplit] = useState(50)
  const reduced = useSyncExternalStore(subscribeMotion, reducedMotion, () => false)
  const original = useMemo(
    () => makeWord(composition.word, alphabet),
    [composition.word, alphabet],
  )
  const edited =
    composition.widths.some((n, i) => Math.abs(n - original.widths[i]) > 0.001) ||
    composition.gaps.some((n, i) => Math.abs(n - original.gaps[i]) > 0.001)

  useEffect(() => {
    if (mode !== "replay" || reduced || !recording) return
    let frame = 0
    let index = 0
    const frames = recording
    const start = performance.now()
    function tick(now: number) {
      const elapsed = now - start
      while (index + 1 < frames.length && frames[index + 1].time <= elapsed) index++
      setSample(index)
      if (elapsed >= frames[frames.length - 1].time + 80) setMode("idle")
      else frame = requestAnimationFrame(tick)
    }
    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [mode, reduced, recording])

  return (
    <>
      <PrintersLoupe
        artId={artId}
        buttonRef={paperButton}
        enabled={mode === "idle" || mode === "loupe"}
        pinned={mode === "loupe"}
        onClose={() => setMode("idle")}
        onEdit={onEdit}
      />
      {mode === "replay" && recording && (
        <div className={styles.proofLayer} aria-hidden="true">
          <Poster
            composition={recording[sample].pose}
            alphabet={alphabet}
            dragging={!reduced}
            svgRef={null}
          />
        </div>
      )}
      {mode === "compare" && (
        <div className={styles.comparison}>
          <div
            className={styles.proofLayer}
            aria-hidden="true"
            style={{ clipPath: `inset(0 ${100 - split}% 0 0)` }}
          >
            <Poster
              composition={original}
              alphabet={alphabet}
              dragging={false}
              svgRef={null}
            />
          </div>
          <div className={styles.proofLabels} aria-hidden="true">
            <span style={{ visibility: split < 18 ? "hidden" : "visible" }}>Before</span>
            <span style={{ visibility: split > 82 ? "hidden" : "visible" }}>After</span>
          </div>
          <div className={styles.divider} aria-hidden="true" style={{ left: split + "%" }}>
            <MoveHorizontal size={22} />
          </div>
          <input
            className={styles.splitInput}
            type="range"
            min={0}
            max={100}
            value={split}
            aria-label="Before and after divider"
            aria-valuetext={`${split}% original, ${100 - split}% edited`}
            onChange={(e) => setSplit(Number(e.target.value))}
          />
        </div>
      )}
      <div className={styles.proofBar} role="group" aria-label="Proof controls">
        <Button
          disabled={!recording}
          aria-pressed={mode === "replay"}
          title={
            recording ? "Review the last drag" : "Drag a letter or gap to record a gesture"
          }
          onClick={() => {
            setSample(0)
            setMode(mode === "replay" ? "idle" : "replay")
          }}
        >
          {mode === "replay" ? <Square size={13} /> : <RotateCcw size={14} />}
          {mode === "replay" ? "Stop" : reduced ? "Scrub gesture" : "Replay gesture"}
        </Button>
        {mode === "replay" && reduced && recording && (
          <input
            type="range"
            min={0}
            max={recording.length - 1}
            value={sample}
            aria-label="Gesture position"
            onChange={(e) => setSample(Number(e.target.value))}
          />
        )}
        <Button
          disabled={!edited}
          aria-pressed={mode === "compare"}
          onClick={() => {
            setSplit(50)
            setMode(mode === "compare" ? "idle" : "compare")
          }}
        >
          <Columns2 size={14} /> Before / after
        </Button>
        <Button
          aria-pressed={mode === "loupe"}
          onClick={() => setMode(mode === "loupe" ? "idle" : "loupe")}
          title="Hold on the paper or move with arrow keys"
        >
          <ScanSearch size={14} /> Loupe
        </Button>
      </div>
    </>
  )
}
