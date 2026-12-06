import { expect, test } from "@playwright/test"
import { readFile } from "node:fs/promises"

test("the edge follows a drag, neighbors share the change, and one undo restores the proof", async ({
  page,
}) => {
  await page.goto("/gallery")
  const source = page.getByRole("link", { name: "View source on GitHub" })
  const sourceUrl = "https://github.com/sopo/shadcn-ui-sdk/tree/main/apps/docs/app/gallery/type-foundry"
  await expect(source).toHaveAttribute("href", sourceUrl)
  const screenshot = page.getByRole("img", { name: /Type Foundry editor showing/ })
  await expect(screenshot).toBeVisible()
  await expect.poll(() => screenshot.evaluate((node) => (node as HTMLImageElement).naturalWidth)).toBeGreaterThan(0)
  await expect(page.locator("video")).toHaveCount(0)
  await page.getByRole("link", { name: "Open studio" }).click()
  await expect(source).toHaveAttribute("href", sourceUrl)
  const letters = page.locator("svg[role=img] [data-ink] path")
  const geometry = () =>
    letters.evaluateAll((nodes) =>
      nodes.map((el) => [el.getAttribute("d"), el.getAttribute("transform")]),
    )
  await expect(letters).toHaveCount(4)
  const before = await geometry()
  const handle = page.getByRole("button", { name: "Drag letter width" })
  const rect = await handle.boundingBox()
  if (!rect) throw Error("Missing width handle")
  const x = rect.x + rect.width / 2,
    y = rect.y + rect.height / 2
  await page.mouse.move(x, y)
  await page.mouse.down()
  await page.mouse.move(x + 22, y, { steps: 5 })
  await page.mouse.up()
  const after = await geometry()
  expect(after[0]).toEqual(before[0])
  for (const i of [1, 2, 3]) expect(after[i]).not.toEqual(before[i])
  expect((await handle.boundingBox())!.x).toBeCloseTo(rect.x + 22, 0)
  await page.getByRole("button", { name: "Undo edit" }).click()
  await expect.poll(geometry).toEqual(before)
  await expect(page.getByRole("button", { name: "Undo edit" })).toBeDisabled()
})

test("portrait proof supports accented words, spacing, undo and a print-size PNG", async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 })
  await page.goto("/gallery/type-foundry")
  const word = page.getByRole("textbox", { name: "Your word" })
  await word.fill("E\u0301te\u0301")
  await word.press("Enter")
  await expect(page.getByRole("img", { name: "Été variable type poster" })).toBeVisible()
  await page.getByRole("button", { name: "Spacing", exact: true }).click()
  const spacing = page.getByRole("slider", { name: "Pair spacing" })
  await spacing.press("End")
  const edited = await spacing.inputValue()
  await word.fill("WAVE")
  await word.press("Enter")
  await expect(page.getByRole("img", { name: "WAVE variable type poster" })).toBeVisible()
  await page.getByRole("button", { name: "Undo edit" }).click()
  await expect(word).toHaveValue("Été")
  await page.getByRole("button", { name: "Spacing", exact: true }).click()
  await expect(spacing).toHaveValue(edited)
  const download = page.waitForEvent("download")
  await page.getByRole("button", { name: "Export PNG" }).click()
  const png = await download
  expect(png.suggestedFilename()).toBe("Été-type-foundry.png")
  const bytes = await readFile((await png.path())!)
  expect([bytes.readUInt32BE(16), bytes.readUInt32BE(20)]).toEqual([3000, 3750])
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(390)
})

test("an agent can widen O and tighten the following pair using the studio controls", async ({
  page,
}) => {
  type Tool = { name: string; execute: (value: unknown) => Promise<unknown> }
  await page.addInitScript(() => {
    const tools: Record<string, Tool> = {}
    Object.assign(window, { foundryTools: tools })
    Object.defineProperty(document, "modelContext", {
      value: {
        async registerTool(tool: Tool) {
          tools[tool.name] = tool
        },
        async unregisterTool(name: string) {
          delete tools[name]
        },
      },
    })
  })
  await page.goto("/gallery/type-foundry")
  await expect
    .poll(() =>
      page.evaluate(
        () =>
          "foundryTools" in window && "act" in (window.foundryTools as Record<string, Tool>),
      ),
    )
    .toBe(true)
  const result = await page.evaluate(async () => {
    const tools = Reflect.get(window, "foundryTools") as Record<string, Tool>
    return tools.act.execute({
      steps: [
        { ref: "Your word", action: "setValue", args: ["WAVE"] },
        { ref: "Set word", action: "press" },
        { ref: "Select letter 2 A", action: "press" },
        { ref: "Your word", action: "setValue", args: ["FOLD"] },
        { ref: "Set word", action: "press" },
        { ref: "Select letter 2 O", action: "press" },
        { ref: "Letter width", action: "setValue", args: [145] },
        { ref: "Spacing", action: "press" },
        { ref: "Select gap 2 O–L", action: "press" },
        { ref: "Pair spacing", action: "setValue", args: [1] },
      ],
    })
  })
  expect(result).toMatchObject({ ok: true })
  await expect(page.getByRole("slider", { name: "Pair spacing" })).toHaveValue("1")
  await page.getByRole("button", { name: "Letters", exact: true }).click()
  expect(
    Number(await page.getByRole("slider", { name: "Letter width" }).inputValue()),
  ).toBeCloseTo(145)
})

for (const reduced of [false, true]) {
  test(`width trail, measurement and centered proof with reduced motion ${reduced ? "on" : "off"}`, async ({
    page,
  }) => {
    await page.emulateMedia({ reducedMotion: reduced ? "reduce" : "no-preference" })
    await page.setViewportSize(
      reduced ? { width: 390, height: 844 } : { width: 1280, height: 800 },
    )
    await page.goto("/gallery/type-foundry")
    const poster = page.getByRole("img", { name: "FOLD variable type poster" })
    const handle = page.getByRole("button", { name: "Drag letter width" })
    const before = await handle.boundingBox()
    if (!before) throw Error("Missing handle")
    const x = before.x + before.width / 2,
      y = before.y + before.height / 2
    // A frame can settle before Playwright's next poll. Observe the actual SVG updates.
    await poster.evaluate((svg) => {
      const observer = new MutationObserver(() => {
        if (
          svg.querySelector("[data-trail]") &&
          new Set(Array.from(svg.querySelectorAll("use"), (el) => el.getAttribute("href")))
            .size > 1
        ) {
          svg.setAttribute("data-observed-lag", "true")
          observer.disconnect()
        }
      })
      observer.observe(svg, {
        childList: true,
        subtree: true,
        attributes: true,
        attributeFilter: ["href"],
      })
    })
    await page.mouse.move(x, y)
    await page.mouse.down()
    await page.mouse.move(x + 18, y, { steps: 6 })
    const readout = page.getByText(/^100% → \d+(?:\.\d+)?%$/)
    await expect(readout).toBeVisible()
    expect(await readout.textContent()).not.toBe("100% → 100%")
    if (reduced) await expect(poster).not.toHaveAttribute("data-observed-lag", "true")
    else await expect(poster).toHaveAttribute("data-observed-lag", "true")
    const tick = page.locator('i[class*="originTick"]')
    expect((await tick.boundingBox())!.x).toBeCloseTo(x, 0)
    await page.mouse.up()
    await expect(poster.locator("[data-trail]")).toHaveCount(0)
    await expect(readout.locator("..")).toHaveCSS("opacity", "0")
    const width = await page.getByRole("slider", { name: "Letter width" }).inputValue()
    const reveal = page.getByRole("button", { name: "Deselect and view finished poster" })
    await reveal.click({ position: { x: 16, y: 20 } })
    await expect(page.getByRole("button", { name: "Edit poster", exact: true })).toBeVisible()
    await expect(page.getByRole("textbox", { name: "Your word" })).toHaveCount(0)
    const header = page.getByRole("banner")
    await header.getByRole("link", { name: "Gallery" }).click({ trial: true })
    await expect
      .poll(async () => {
        const rect = await poster.boundingBox()
        const banner = await header.boundingBox()
        const viewport = page.viewportSize()!
        return (
          rect && banner &&
          rect.y >= banner.y + banner.height &&
          rect.y + rect.height <= viewport.height &&
          Math.abs(rect.x + rect.width / 2 - viewport.width / 2) < 1 &&
          Math.abs(rect.y + rect.height / 2 - (viewport.height + banner.y + banner.height) / 2) < 1
        )
      })
      .toBe(true)
    if (reduced)
      expect(
        await poster.evaluate(
          (svg) => svg.closest("main")!.getAnimations({ subtree: true }).length,
        ),
      ).toBe(0)
    await page.keyboard.press("Escape")
    await expect(page.getByRole("slider", { name: "Letter width" })).toHaveValue(width)
  })
}

for (const reduced of [false, true]) {
  test(`revisit the last drag and compare the original proof (reduced motion ${reduced})`, async ({
    page,
  }) => {
    await page.emulateMedia({ reducedMotion: reduced ? "reduce" : "no-preference" })
    if (reduced) await page.setViewportSize({ width: 390, height: 844 })
    await page.goto("/gallery/type-foundry")
    const ink = page.locator("[data-ink] path:nth-child(2)")
    const original = await ink.getAttribute("d")
    const handle = page.getByRole("button", { name: "Drag letter width" })
    const box = (await handle.boundingBox())!
    const x = box.x + box.width / 2
    const y = box.y + box.height / 2
    await page.mouse.move(x, y)
    await page.mouse.down()
    await page.mouse.move(x + 20, y, { steps: 4 })
    const peak = await ink.getAttribute("d")
    // Hold this exact pose long enough to observe the pause during playback.
    await page.waitForTimeout(400)
    await page.mouse.move(x + 10, y, { steps: 2 })
    await page.mouse.up()
    const final = await ink.getAttribute("d")
    expect(peak).not.toEqual(final)
    await page
      .getByRole("button", { name: "Deselect and view finished poster" })
      .click({ position: { x: 8, y: 8 } })
    const replay = page.getByRole("button", {
      name: reduced ? "Scrub gesture" : "Replay gesture",
    })
    await replay.click()
    if (reduced) {
      const scrub = page.getByRole("slider", { name: "Gesture position" })
      await expect(ink.last()).toHaveAttribute("d", original!)
      await scrub.press("End")
      await expect(ink.last()).toHaveAttribute("d", final!)
      await page.getByRole("button", { name: "Stop", exact: true }).click()
    } else {
      await expect(ink.last()).toHaveAttribute("d", peak!)
      await expect(replay).toBeVisible()
    }
    await expect(ink).toHaveCount(1)
    await expect(ink).toHaveAttribute("d", final!)
    await page.getByRole("button", { name: "Before / after" }).click()
    const split = page.getByRole("slider", { name: "Before and after divider" })
    await expect(split).toHaveValue("50")
    await expect(ink.last()).toHaveAttribute("d", original!)
    const area = (await split.boundingBox())!
    await split.click({ position: { x: area.width * 0.75, y: area.height * 0.65 } })
    expect(Number(await split.inputValue())).toBeGreaterThan(70)
    await split.press("Home")
    await expect(split).toHaveAttribute("aria-valuetext", "0% original, 100% edited")
    await split.press("Escape")
    await page.getByRole("button", { name: "Undo edit" }).click()
    await expect(ink).toHaveAttribute("d", original!)
    await page
      .getByRole("button", { name: "Deselect and view finished poster" })
      .click({ position: { x: 8, y: 8 } })
    await expect(replay).toBeDisabled()
    await expect(page.getByRole("button", { name: "Before / after" })).toBeDisabled()
  })
}

test("inspect the vector print by holding, then move the loupe by keyboard", async ({
  page,
}) => {
  await page.goto("/gallery/type-foundry")
  await page
    .getByRole("button", { name: "Deselect and view finished poster" })
    .click({ position: { x: 8, y: 8 } })
  const surface = page.getByRole("button", { name: "Return to editing" })
  await surface.waitFor()
  await surface.evaluate((el) =>
    Promise.all(
      el
        .closest("main")!
        .getAnimations({ subtree: true })
        .map((a) => a.finished.catch(() => {})),
    ),
  )
  const rect = (await surface.boundingBox())!
  const x = rect.x + rect.width * 0.45,
    y = rect.y + rect.height * 0.48
  await page.mouse.move(x, y)
  await page.mouse.down()
  const lens = page.getByRole("img", { name: "3× printer’s loupe" })
  await expect(lens).toBeVisible()
  const lensArt = lens.locator("use")
  const source = await lensArt.getAttribute("href")
  expect(
    await page.getByRole("img", { name: "FOLD variable type poster" }).getAttribute("id"),
  ).toBe(source!.slice(1))
  const before = await lensArt.getAttribute("transform")
  await page.mouse.move(x + 16, y + 12)
  await expect(lensArt).not.toHaveAttribute("transform", before!)
  await page.mouse.up()
  await expect(lens).toHaveCount(0)
  await expect(surface).toBeVisible()
  await page.getByRole("button", { name: "Loupe", exact: true }).click()
  const keys = page.getByRole("button", { name: "Move loupe with arrow keys" })
  await expect(keys).toBeFocused()
  const centered = await lensArt.getAttribute("transform")
  await keys.press("ArrowLeft")
  await expect(lensArt).not.toHaveAttribute("transform", centered!)
  await keys.press("Escape")
  await expect(lens).toHaveCount(0)
  await surface.click({ position: { x: 8, y: 8 } })
  await expect(page.getByRole("textbox", { name: "Your word" })).toBeVisible()
})

test("capture three settings per word, reveal and export the aligned specimen strip", async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 })
  await page.emulateMedia({ reducedMotion: "reduce" })
  await page.goto("/gallery/type-foundry")
  const capture = page.getByRole("button", { name: "Capture variation" })
  const view = page.getByRole("button", { name: "View strip" })
  await expect(view).toBeDisabled()
  await capture.click()
  await expect(capture).toBeDisabled()
  const width = page.getByRole("slider", { name: "Letter width" })
  await width.press("Home")
  await capture.click()
  await width.press("End")
  await capture.click()
  const word = page.getByRole("textbox", { name: "Your word" })
  await word.fill("WAVE")
  await word.press("Enter")
  await expect(view).toBeDisabled()
  await word.fill("FOLD")
  await word.press("Enter")
  await view.click()
  const strip = page.getByRole("dialog", { name: "FOLD specimen strip" })
  await expect(strip).toBeVisible()
  const rows = strip.locator("svg[role=img] > g > g[aria-label]")
  await expect(rows).toHaveCount(3)
  const widths = await rows.locator("text").allTextContents()
  expect(widths).toEqual(expect.arrayContaining(["100%", "50%", "150%"]))
  const lefts = await rows
    .locator("g:first-of-type > path:first-child")
    .evaluateAll((nodes) => nodes.map((n) => n.getBoundingClientRect().left))
  expect(lefts).toHaveLength(3)
  expect(Math.max(...lefts) - Math.min(...lefts)).toBeLessThan(1)
  const download = page.waitForEvent("download")
  await strip.getByRole("button", { name: "Export strip" }).click()
  const png = await download
  expect(png.suggestedFilename()).toBe("FOLD-specimen-strip.png")
  const bytes = await readFile((await png.path())!)
  expect([bytes.readUInt32BE(16), bytes.readUInt32BE(20)]).toEqual([3000, 3750])
  await page.keyboard.press("Escape")
  await expect(view).toBeFocused()
  await page.getByRole("button", { name: "Remove variation 2" }).click()
  await expect(page.getByRole("button", { name: /Remove variation/ })).toHaveCount(2)
})

test("pull the plates apart, capture the angle, flatten and register the ink", async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 })
  await page.emulateMedia({ reducedMotion: "reduce" })
  await page.goto("/gallery/type-foundry")
  await page.getByRole("button", { name: "Exploded Type" }).click()
  const study = page.getByRole("dialog", { name: "Exploded Type" })
  const poster = study.getByRole("img")
  const firstPlate = poster.locator('[data-plate="1"]')
  const flat = await firstPlate.getAttribute("transform")
  const box = (await poster.boundingBox())!
  const x = box.x + box.width / 2,
    y = box.y + box.height * 0.62
  await page.mouse.move(x, y)
  await page.mouse.down()
  await page.mouse.move(x + 40, y - 78, { steps: 8 })
  await page.mouse.up()
  await expect(firstPlate).not.toHaveAttribute("transform", flat!)
  const selected = study.getByRole("slider", { name: "Selected plate" })
  await selected.press("Home")
  await expect(firstPlate).toHaveAttribute("stroke", "#0068d6")
  const angleDownload = page.waitForEvent("download")
  await study.getByRole("button", { name: "Capture angle" }).click()
  expect((await angleDownload).suggestedFilename()).toBe("FOLD-exploded.png")
  await study.getByRole("button", { name: "Flatten" }).click()
  await expect(firstPlate).toHaveAttribute("transform", flat!)
  await page.keyboard.press("Escape")
  await page.getByRole("button", { name: "Ink passes" }).click()
  const press = page.getByRole("dialog", { name: "Ink passes" })
  const coverage = press.getByRole("slider", { name: "Ink coverage" })
  await coverage.press("End")
  await expect(press.locator("clipPath rect")).toHaveAttribute("width", "480")
  await press.getByRole("button", { name: "Snap to register" }).click()
  await expect(press.getByRole("slider", { name: "Plate offset" })).toHaveValue("0")
  await coverage.press("Home")
  await expect(press.locator("clipPath rect")).toHaveAttribute("width", "0")
  const inkDownload = page.waitForEvent("download")
  await press.getByRole("button", { name: "Export print" }).click()
  expect((await inkDownload).suggestedFilename()).toBe("FOLD-ink-pass.png")
})

test("morph three captures and keep a fourth editable strip slot for the in-between", async ({
  page,
}) => {
  await page.goto("/gallery/type-foundry")
  const capture = page.getByRole("button", { name: "Capture variation" })
  const morph = page.getByRole("button", { name: "Morph strip" })
  await expect(morph).toBeDisabled()
  const width = page.getByRole("slider", { name: "Letter width" })
  await width.press("Home")
  await capture.click()
  await width.press("End")
  await capture.click()
  await width.press("ArrowLeft")
  await capture.click()
  await morph.click()
  const dialog = page.getByRole("dialog", { name: "Morph strip" })
  const shape = dialog.locator("[data-ink] path").nth(1)
  const halfway = await shape.getAttribute("d")
  await dialog.getByRole("button", { name: "Go to variation 1" }).click()
  await expect(shape).not.toHaveAttribute("d", halfway!)
  await expect(dialog.getByRole("button", { name: "Capture in-between" })).toBeDisabled()
  const slider = dialog.getByRole("slider", { name: "Morph position" })
  await slider.press("ArrowRight")
  await dialog.getByRole("button", { name: "Capture in-between" }).click()
  await expect(dialog.getByRole("button", { name: "In-between captured" })).toBeDisabled()
  await slider.press("ArrowRight")
  await dialog.getByRole("button", { name: "Replace in-between" }).click()
  await page.keyboard.press("Escape")
  await page.getByRole("button", { name: "View strip" }).click()
  const strip = page.getByRole("dialog", { name: "FOLD specimen strip" })
  await expect(strip.locator("svg[role=img] > g > g[aria-label]")).toHaveCount(4)
  await expect(strip.getByText(/MIX \//)).toBeVisible()
  const download = page.waitForEvent("download")
  await strip.getByRole("button", { name: "Export strip" }).click()
  expect((await download).suggestedFilename()).toBe("FOLD-specimen-strip.png")
})

test("raking light changes direction, relief and the exported print", async ({ page }) => {
  await page.goto("/gallery/type-foundry")
  await page.getByRole("button", { name: "Raking light" }).click()
  const study = page.getByRole("dialog", { name: "Raking light" })
  const exportImage = async () => {
    const pending = page.waitForEvent("download")
    await study.getByRole("button", { name: "Export print" }).click()
    const download = await pending
    expect(download.suggestedFilename()).toBe("FOLD-raking-light.png")
    return readFile((await download.path())!)
  }
  const first = await exportImage()
  await study.getByRole("slider", { name: "Light direction" }).press("End")
  await expect(study.locator("feDistantLight")).toHaveAttribute("azimuth", "359")
  expect(first.equals(await exportImage())).toBe(false)
  await study.getByRole("slider", { name: "Emboss relief" }).press("Home")
  await expect(study.locator("feSpecularLighting")).toHaveAttribute("surfaceScale", "0")
})

test("hold inside the actual O, then release to the matched strip with reduced motion", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "reduce" })
  await page.setViewportSize({ width: 390, height: 844 })
  await page.goto("/gallery/type-foundry")
  await page.getByRole("button", { name: "Exploded Type" }).click()
  const dialog = page.getByRole("dialog", { name: "Exploded Type" })
  await dialog.getByRole("slider", { name: "Plate separation" }).press("End")
  const point = await dialog.locator("svg[role=img]").evaluate((svg) => {
    const glyph = svg.querySelectorAll<SVGPathElement>("[data-ink] path")[1]
    const bounds = glyph.getBBox()
    const face = svg.querySelector<SVGUseElement>("[data-face]")!
    const pos = new DOMPoint(
      bounds.x + bounds.width / 2,
      bounds.y + bounds.height / 2,
    ).matrixTransform(
      face.getScreenCTM()!.multiply(glyph.transform.baseVal.consolidate()!.matrix),
    )
    return { x: pos.x, y: pos.y }
  })
  await page.mouse.move(point.x, point.y)
  await page.mouse.down()
  await expect(dialog.locator('[data-flight="inside"]')).toBeVisible()
  await page.mouse.up()
  await expect(dialog.getByRole("img", { name: "FOLD captured variations" })).toBeVisible()
  expect(await dialog.locator("[data-impression-row]").count()).toBe(3)
  await dialog.getByRole("button", { name: "Back to plates" }).click()
  await dialog.getByLabel("Opening", { exact: true }).selectOption("1")
  await dialog.getByRole("button", { name: "Fly through D" }).press("Enter")
  await expect(dialog.getByText("Landed on the D in the specimen strip.")).toBeVisible()
})

test("export the edited word as a local MP4 loop", async ({ page }) => {
  await page.goto("/gallery/type-foundry")
  await page.getByRole("button", { name: "Exploded Type" }).click()
  const dialog = page.getByRole("dialog", { name: "Exploded Type" })
  const download = page.waitForEvent("download")
  await dialog.getByRole("button", { name: "Export seamless loop" }).click()
  const file = await download
  expect(file.suggestedFilename()).toBe("FOLD-loop.mp4")
  const bytes = await readFile((await file.path())!)
  expect(bytes.subarray(4, 8).toString()).toBe("ftyp")
  expect(bytes.includes(Buffer.from("avc1"))).toBe(true)
})
