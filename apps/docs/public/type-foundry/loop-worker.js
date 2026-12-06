// Classic worker: the encoder's browser distribution exposes the HME global.
let encoder
self.onmessage = async ({ data }) => {
  try {
    if (data.type === "start") {
      importScripts(data.codec)
      encoder = await HME.createH264MP4Encoder()
      encoder.width = data.width
      encoder.height = data.height
      encoder.frameRate = data.fps
      encoder.quantizationParameter = 18
      encoder.groupOfPictures = 1
      encoder.speed = 7
      encoder.initialize()
    } else if (data.type === "frame") {
      encoder.addFrameRgba(new Uint8Array(data.pixels))
    } else {
      encoder.finalize()
      const bytes = encoder.FS.readFile(encoder.outputFilename).slice()
      encoder.delete()
      self.postMessage({ bytes: bytes.buffer }, [bytes.buffer])
      return
    }
    self.postMessage({})
  } catch (error) {
    self.postMessage({ error: String(error) })
  }
}
