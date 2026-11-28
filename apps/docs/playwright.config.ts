import { defineConfig } from "@playwright/test"

const port = Number(process.env.PLAYWRIGHT_DOCS_PORT ?? 3100)
const baseURL = `http://127.0.0.1:${port}`

export default defineConfig({
  testDir: "./tests",
  use: {
    baseURL,
    channel: process.env.PLAYWRIGHT_CHROMIUM_CHANNEL,
  },
  webServer: {
    command: `pnpm run start --hostname 127.0.0.1 --port ${port}`,
    url: baseURL,
  },
})
