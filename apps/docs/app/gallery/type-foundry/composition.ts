export type Master = { points: number[]; left: number; width: number }
export type Letter = { commands: string; masters: Master[] }
export type Alphabet = Record<string, Letter>
export type Composition = { word: string; widths: number[]; gaps: number[] }
export type Selection = { kind: "letter" | "gap"; index: number }

export const defaultGap = 76
export const clamp = (value: number, min: number, max: number) =>
  Math.max(min, Math.min(max, value))
const sum = (values: number[]) => values.reduce((a, b) => a + b, 0)

export function makeWord(word: string, alphabet: Alphabet): Composition {
  const letters = Array.from(word)
  return {
    word,
    widths: letters.map((ch) => alphabet[ch].masters[1].width),
    gaps: letters.slice(1).map(() => defaultGap),
  }
}

export function axisAt(letter: Letter, width: number) {
  const [low, normal, high] = letter.masters
  return width < normal.width
    ? 100 - (50 * (normal.width - width)) / (normal.width - low.width || 1)
    : 100 + (50 * (width - normal.width)) / (high.width - normal.width || 1)
}
export function widthAt(letter: Letter, axis: number) {
  const [a, b] = axis < 100 ? letter.masters : letter.masters.slice(1)
  return a.width + ((b.width - a.width) * (axis - (axis < 100 ? 50 : 100))) / 50
}
export function outline(letter: Letter, width: number) {
  const [a, b] = width < letter.masters[1].width ? letter.masters : letter.masters.slice(1)
  const mix = clamp((width - a.width) / (b.width - a.width || 1), 0, 1)
  const coords = a.points.map((v, i) => Math.round((v + (b.points[i] - v) * mix) * 10) / 10)
  let offset = 0
  const path = Array.from(letter.commands, (command) => {
    const count = command === "Z" ? 0 : command === "Q" ? 4 : command === "C" ? 6 : 2
    offset += count
    return command + coords.slice(offset - count, offset).join(" ")
  }).join("")
  return { path, left: a.left + (b.left - a.left) * mix }
}

export function editBounds(state: Composition, alphabet: Alphabet, selection: Selection) {
  const { kind, index } = selection
  const letters = Array.from(state.word)
  const lastLetter = kind === "letter" && index === letters.length - 1
  const donors = letters.map((_, i) => i).filter((i) => (lastLetter ? i < index : i > index))
  const shrink = donors.map((i) => state.widths[i] - alphabet[letters[i]].masters[0].width)
  const grow = donors.map((i) => alphabet[letters[i]].masters[2].width - state.widths[i])
  const value = kind === "letter" ? state.widths[index] : state.gaps[index]
  const min = kind === "letter" ? alphabet[letters[index]].masters[0].width : 12
  const max = kind === "letter" ? alphabet[letters[index]].masters[2].width : 450
  return {
    donors,
    shrink,
    grow,
    value,
    min: donors.length ? Math.max(min, value - sum(grow)) : min,
    max: donors.length ? Math.min(max, value + sum(shrink)) : max,
  }
}

export function edit(
  state: Composition,
  alphabet: Alphabet,
  selection: Selection,
  desired: number,
): Composition {
  const { donors, shrink, grow, value, min, max } = editBounds(state, alphabet, selection)
  const delta = clamp(desired, min, max) - value
  if (Math.abs(delta) < 0.001) return state
  const widths = [...state.widths],
    gaps = [...state.gaps]
  const capacity = delta > 0 ? shrink : grow
  const total = sum(capacity)
  donors.forEach((i, j) => {
    if (total) widths[i] -= (delta * capacity[j]) / total
  })
  if (selection.kind === "letter") widths[selection.index] += delta
  else gaps[selection.index] += delta
  return { ...state, widths, gaps }
}

export function layout(state: Composition, alphabet: Alphabet) {
  const chars = Array.from(state.word)
  const total = sum(state.widths) + sum(state.gaps)
  const scale = Math.min(
    0.115,
    432 / (chars.length === 1 ? alphabet[chars[0]].masters[2].width : total),
  )
  let x = (480 - total * scale) / 2
  return {
    scale,
    letters: chars.map((ch, i) => {
      const left = x
      const width = state.widths[i] * scale
      x += width + (state.gaps[i] ?? 0) * scale
      return { ch, left, width, axis: axisAt(alphabet[ch], state.widths[i]) }
    }),
  }
}

export const sameComposition = (a: Composition, b: Composition) =>
  a.word === b.word &&
  a.widths.every((n, i) => Math.abs(n - b.widths[i]) < 0.001) &&
  a.gaps.every((n, i) => Math.abs(n - b.gaps[i]) < 0.001)

export function interpolateComposition(
  a: Composition,
  b: Composition,
  t: number,
): Composition {
  if (t === 0) return a
  if (t === 1) return b
  return {
    word: a.word,
    widths: a.widths.map((v, i) => v + (b.widths[i] - v) * t),
    gaps: a.gaps.map((v, i) => v + (b.gaps[i] - v) * t),
  }
}
