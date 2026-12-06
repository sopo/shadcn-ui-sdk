import { plateTransform } from "./projection"
import { printColors } from "./poster"

export async function exportLoop(
  svg: SVGSVGElement,
  peak: number,
  angle: number,
  selected: number,
  signal: AbortSignal,
  progress: (p: number) => void,
) {
  const copy = svg.cloneNode(true) as SVGSVGElement
  const canvas = document.createElement("canvas")
  canvas.width = 720
  canvas.height = 900
  copy.setAttribute("width", "720")
  copy.setAttribute("height", "900")
  const context = canvas.getContext("2d", { willReadFrequently: true })
  if (!context) throw Error("Canvas unavailable")
  const plates = Array.from(copy.querySelectorAll("use[data-plate]"))
  const baseWidth = Number(plates[selected === 1 ? 1 : 0].getAttribute("stroke-width"))
  const face = copy.querySelector("[data-face]")!
  const serializer = new XMLSerializer()
  const worker = new Worker("/type-foundry/loop-worker.js")
  function send(data: object, transfer: Transferable[] = []) {
    signal.throwIfAborted()
    return new Promise<{ bytes?: ArrayBuffer }>((resolve, reject) => {
      const aborted = () => reject(new DOMException("Export canceled", "AbortError"))
      signal.addEventListener("abort", aborted, { once: true })
      worker.onmessage = ({ data }) => {
        signal.removeEventListener("abort", aborted)
        if (data.error) reject(Error(data.error))
        else resolve(data)
      }
      worker.onerror = (e) => {
        signal.removeEventListener("abort", aborted)
        reject(Error(e.message))
      }
      worker.postMessage(data, transfer)
    })
  }
  try {
    await send({
      type: "start",
      width: canvas.width,
      height: canvas.height,
      fps: 30,
      codec: new URL("h264-mp4-encoder/embuild/dist/h264-mp4-encoder.web.js", import.meta.url)
        .href,
    })
    const frames = 120
    for (let i = 0; i < frames; i++) {
      signal.throwIfAborted()
      const pulse = (1 - Math.cos((2 * Math.PI * i) / (frames - 1))) / 2
      const depth = peak * pulse
      plates.forEach((plate, j) => {
        const highlighted = depth > 0 && j + 1 === selected
        plate.setAttribute("stroke-width", String(baseWidth * (highlighted ? 2 / 0.95 : 1)))
        plate.setAttribute("transform", plateTransform(depth, angle, (24 - j) / 24))
        plate.setAttribute("stroke", highlighted ? printColors.registration : printColors.ink)
      })
      face.setAttribute("transform", plateTransform(depth, angle, 0))
      const url = URL.createObjectURL(
        new Blob([serializer.serializeToString(copy)], {
          type: "image/svg+xml;charset=utf-8",
        }),
      )
      try {
        const image = new Image()
        image.src = url
        await image.decode()
        context.drawImage(image, 0, 0)
      } finally {
        URL.revokeObjectURL(url)
      }
      const pixels = context.getImageData(0, 0, canvas.width, canvas.height).data.buffer
      await send({ type: "frame", pixels }, [pixels])
      progress(Math.round(((i + 1) * 100) / frames))
    }
    const { bytes } = await send({ type: "finish" })
    if (!bytes) throw Error("Empty movie")
    return new Blob([bytes], { type: "video/mp4" })
  } finally {
    worker.terminate()
  }
}
