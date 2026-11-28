import { expect, test } from "@playwright/test"

test("the production server serves the introduction", async ({ request }) => {
  const response = await request.get("/")

  expect(response.ok()).toBe(true)
  expect(new URL(response.url()).pathname).toBe("/introduction")
  expect(response.headers()["content-type"]).toContain("text/html")
  expect(await response.text()).toContain("<h1")
})
