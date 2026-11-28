import { expect, test } from "@playwright/test"

test("the production server serves the homepage", async ({ request }) => {
  const response = await request.get("/")

  expect(response.ok()).toBe(true)
  expect(new URL(response.url()).pathname).toBe("/")
  expect(response.headers()["content-type"]).toContain("text/html")
  expect(await response.text()).toContain("Get Started")
})

test("the old introduction URL redirects to Installation", async ({ request }) => {
  const response = await request.get("/introduction", { maxRedirects: 0 })

  expect(response.status()).toBe(308)
  expect(response.headers().location).toBe("/installation")
})

test("the production server serves the registry catalog and Button item", async ({ request }) => {
  const catalog = await request.get("/r/registry.json")
  expect(catalog.status()).toBe(200)
  expect(catalog.headers()["content-type"]).toContain("application/json")
  expect(await catalog.json()).toMatchObject({
    name: "ui-sdk",
    items: expect.arrayContaining([expect.objectContaining({ name: "button", type: "registry:ui" })]),
  })

  const button = await request.get("/r/button.json")
  expect(button.status()).toBe(200)
  expect(button.headers()["content-type"]).toContain("application/json")
  expect(await button.json()).toMatchObject({
    name: "button",
    type: "registry:ui",
    files: expect.arrayContaining([expect.objectContaining({
      target: "@ui/button.tsx",
      content: expect.stringContaining("@ui-sdk/react/button"),
    })]),
  })
})
