import { useRef, useState } from "react"
import { ArrowDownToLine, Layers, Blend, Droplets, Sun, Plus, X } from "lucide-react"
import { Button } from "@ui-sdk/react/button"
import {
  sameComposition,
  type Alphabet,
  type Composition,
  type Selection,
} from "./composition"
import { downloadPrint } from "./poster"
import { SpecimenSheet, stripRows, number, type Capture } from "./specimen-sheet"
import { PrintStudy, type Study } from "./print-study"
import styles from "./foundry.module.css"

export function SpecimenStrip({
  composition,
  alphabet,
  selection,
}: {
  composition: Composition
  alphabet: Alphabet
  selection: Selection | null
}) {
  const [byWord, setByWord] = useState(new Map<string, Capture[]>())
  const [study, setStudy] = useState<Study | null>(null)
  const [error, setError] = useState("")
  const dialog = useRef<HTMLDialogElement>(null)
  const sheet = useRef<SVGSVGElement>(null)
  const word = composition.word
  const captures = byWord.get(word) ?? []
  const sources = captures.filter((c) => !c.inBetween)
  const kept = captures.find((c) => c.inBetween)
  const captured = captures.some((c) => sameComposition(c.pose, composition))
  function change(next: Capture[]) {
    setByWord((previous) => new Map(previous).set(word, next))
  }
  const rows = stripRows(captures, alphabet)
  return (
    <>
      <section className={styles.stripSection} aria-label="Print studies">
        <h3>Print studies</h3>
        <div className={styles.studyLaunch}>
          <Button onClick={() => setStudy("depth")}>
            <Layers size={16} /> Exploded Type
          </Button>
          <Button onClick={() => setStudy("ink")}>
            <Droplets size={16} /> Ink passes
          </Button>
          <Button onClick={() => setStudy("light")}>
            <Sun size={16} /> Raking light
          </Button>
        </div>
      </section>
      <section className={styles.stripSection} aria-label="Specimen strip">
        <div className={styles.sectionHead}>
          <h3>Specimen strip</h3>
          <span aria-live="polite">
            {sources.length} / 3{kept ? " + 1" : ""}
          </span>
        </div>
        <div className={styles.stripActions}>
          <Button
            disabled={captured || sources.length >= 3}
            onClick={() =>
              change([
                ...sources,
                { pose: composition, selection: selection ?? { kind: "letter", index: 0 } },
                ...(kept ? [kept] : []),
              ])
            }
          >
            <Plus size={14} /> Capture variation
          </Button>
          <Button
            disabled={!captures.length}
            onClick={() => {
              setError("")
              dialog.current?.showModal()
            }}
          >
            View strip
          </Button>
          <Button
            title="Capture two variations to morph between them"
            disabled={sources.length < 2}
            onClick={() => setStudy("morph")}
          >
            <Blend size={14} /> Morph strip
          </Button>
        </div>
        {captures.length > 0 && (
          <ul className={styles.captures}>
            {rows.map((row, i) => (
              <li key={i}>
                <span>
                  {captures[i].inBetween ? "Mix" : number(i)} · {row.label} ·{" "}
                  {row.gap ?? row.width}
                </span>
                <button
                  aria-label={`Remove variation ${i + 1}`}
                  onClick={() => change(captures.filter((_, index) => index !== i))}
                >
                  <X size={12} />
                </button>
              </li>
            ))}
          </ul>
        )}
        <dialog
          ref={dialog}
          className={styles.stripDialog}
          aria-label={word + " specimen strip"}
          onKeyDown={(e) => e.stopPropagation()}
        >
          <div className={styles.stripHeader}>
            <Button onClick={() => dialog.current?.close()}>
              <X size={14} /> Close strip
            </Button>
            <Button
              onClick={async () => {
                if (!sheet.current) return
                try {
                  await downloadPrint(sheet.current, word + "-specimen-strip.png")
                  setError("")
                } catch {
                  setError("Couldn’t export this strip. Try again.")
                }
              }}
            >
              <ArrowDownToLine size={15} /> Export strip
            </Button>
          </div>
          {error && <p role="status">{error}</p>}
          <SpecimenSheet captures={captures} alphabet={alphabet} word={word} svgRef={sheet} />
        </dialog>
      </section>
      {study && (study !== "morph" || sources.length >= 2) && (
        <PrintStudy
          key={word + study}
          study={study}
          composition={composition}
          alphabet={alphabet}
          captures={captures}
          sources={sources.map((c) => c.pose)}
          kept={kept?.pose}
          onCapture={(pose, i) =>
            change([...sources, { pose, selection: sources[i].selection, inBetween: true }])
          }
          onClose={() => setStudy(null)}
        />
      )}
    </>
  )
}
