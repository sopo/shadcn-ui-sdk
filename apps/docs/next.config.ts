import { fileURLToPath } from "node:url"
import type { NextConfig } from "next"

const nextConfig: NextConfig = {
  serverExternalPackages: ["fontkit"],
  async redirects() {
    return [
      { source: "/introduction", destination: "/installation", permanent: true },
    ]
  },
  turbopack: {
    root: fileURLToPath(new URL(".", import.meta.url)),
  },
}

export default nextConfig
