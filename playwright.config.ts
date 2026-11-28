import { defineConfig } from "@playwright/test"

export default defineConfig({
  testDir: "./tests",
  timeout: 120_000,
  use: {
    channel: process.env.PLAYWRIGHT_CHROMIUM_CHANNEL,
  },
})
