import { expect, test } from "@playwright/test"

test("the production server serves the homepage", async ({ request }) => {
  const response = await request.get("/")

  expect(response.ok()).toBe(true)
  expect(response.headers()["content-type"]).toContain("text/html")
  expect(await response.text()).toContain("Build interfaces with UI SDK")
})

test("the old introduction URL redirects to Installation", async ({ request }) => {
  const response = await request.get("/introduction", { maxRedirects: 0 })

  expect(response.status()).toBe(308)
  expect(response.headers().location).toBe("/installation")
})

test("the served registry contains Blocks and the standalone component URLs are gone", async ({ request }) => {
  const catalog = await request.get("/r/registry.json")
  expect(catalog.ok()).toBe(true)
  expect(catalog.headers()["content-type"]).toContain("application/json")
  const data = await catalog.json()
  expect(data.name).toBe("ui-sdk")
  expect(data.items).toBeInstanceOf(Array)
  for (const item of data.items) {
    expect(item.type).toBe("registry:block")
    expect((await request.get(`/r/${item.name}.json`)).ok()).toBe(true)
  }

  for (const path of ["/button", "/select", "/sheet", "/r/button.json", "/r/select.json", "/r/sheet.json"]) {
    expect((await request.get(path)).status(), path).toBe(404)
  }
})
