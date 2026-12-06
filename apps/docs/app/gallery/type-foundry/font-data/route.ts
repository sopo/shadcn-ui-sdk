import { readAlphabet } from "../font"

export const dynamic = "force-static"
export function GET() {
  return Response.json(readAlphabet())
}
