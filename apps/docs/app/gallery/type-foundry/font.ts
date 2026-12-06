import { readFileSync } from "node:fs"
import { join } from "node:path"
import { create } from "fontkit"
import type { Alphabet } from "./composition"

const commands = {
  moveTo: "M",
  lineTo: "L",
  quadraticCurveTo: "Q",
  bezierCurveTo: "C",
  closePath: "Z",
}
export function readAlphabet(only?: string): Alphabet {
  const alphabet: Alphabet = {}
  const subsets = only ? ["latin"] : ["latin", "latin-ext", "vietnamese"]
  for (const subset of subsets) {
    const path = join(
      process.cwd(),
      "node_modules/@fontsource-variable/anybody/files",
      "anybody-" + subset + "-standard-normal.woff2",
    )
    const font = create(readFileSync(path))
    if (!("getVariation" in font)) throw Error("Expected one variable typeface")
    const faces = [50, 100, 150].map((wdth) => font.getVariation({ wdth, wght: 860 }))
    for (const code of font.characterSet) {
      const char = String.fromCodePoint(code)
      if (alphabet[char] || (only && !only.includes(char)) || !/^[\p{L}\p{N}'’-]$/u.test(char))
        continue
      const glyphs = faces.map((face) => face.glyphForCodePoint(code))
      const signatures = glyphs.map((g) =>
        g.path.commands.map((c) => commands[c.command]).join(""),
      )
      if (!signatures[0] || !signatures.every((s) => s === signatures[0])) continue
      alphabet[char] = {
        commands: signatures[0],
        masters: glyphs.map((g) => ({
          left: g.bbox.minX,
          width: g.bbox.width,
          points: g.path.commands.flatMap((c) => c.args),
        })),
      }
    }
  }
  return alphabet
}
