import "@fontsource-variable/geist-mono"
import type { Metadata } from "next"
import Foundry from "./foundry"
import { readAlphabet } from "./font"

export const metadata: Metadata = {
  title: "Type Foundry",
  description: "Shape a variable-width word and print it as a poster.",
}
export default function Page() {
  return <Foundry initialAlphabet={readAlphabet("FOLD")} />
}
