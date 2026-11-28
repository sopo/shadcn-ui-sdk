import { fileURLToPath } from "node:url"
import type { NextConfig } from "next"

const nextConfig: NextConfig = {
  turbopack: {
    root: fileURLToPath(new URL(".", import.meta.url)),
  },
  async redirects() {
    return [
      {
        source: "/",
        destination: "/introduction",
        permanent: false,
      },
    ]
  },
}

export default nextConfig
