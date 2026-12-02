// Build and start preview first. Requires Chrome with WebGPU.
import assert from 'node:assert/strict'
import { chromium } from 'playwright-core'

const base = process.env.PLAYGROUND_URL ?? 'http://localhost:4173'
const browser = await chromium.launch({
  ...(process.env.CHROME_BIN ? { executablePath: process.env.CHROME_BIN } : { channel: 'chrome' }),
  args: ['--enable-unsafe-webgpu'],
})
try {
  const page = await browser.newPage({ viewport: { width: 1440, height: 960 } })
  await page.context().grantPermissions(['clipboard-read', 'clipboard-write'])
  const errors = []
  page.on('pageerror', error => errors.push(error.message))
  await page.goto(`${base}/autk-db/named-selections.html`)
  const sql = page.locator('.code-playground').first()
  await sql.getByRole('button', { name: 'Run', exact: true }).click()
  await sql.locator('.playground-card__state').getByText(/Done in|Run failed/).waitFor({ timeout: 60000 })
  assert.equal(await sql.locator('.code-playground__error').count(), 0)
  await sql.getByText('Array(2)', { exact: true }).waitFor()

  await page.goto(`${base}/autk-map/selections.html`)
  const editor = page.locator('.code-playground').first()
  await editor.getByRole('button', { name: 'Copy', exact: true }).click()
  const source = await page.evaluate(() => navigator.clipboard.readText())
  await editor.locator('.cm-content').fill(`${source}\nglobalThis.__rcMap = map; globalThis.__rcDestroyCount ??= 0; const destroy = map.destroy.bind(map); map.destroy = () => { globalThis.__rcDestroyCount++; destroy(); };`)
  await editor.getByRole('button', { name: 'Run', exact: true }).click()
  await editor.locator('[data-selection-tool="rectangle"]').waitFor({ timeout: 60000 })
  await editor.locator('[data-selection-tool="rectangle"]').click()
  const canvas = editor.locator('canvas')
  await canvas.scrollIntoViewIfNeeded()
  const box = await canvas.boundingBox()
  await page.mouse.move(box.x + box.width * 0.35, box.y + box.height * 0.3)
  await page.mouse.down()
  await page.mouse.move(box.x + box.width * 0.55, box.y + box.height * 0.55, { steps: 8 })
  await page.mouse.up()
  await page.waitForFunction(() => globalThis.__rcMap.namedSelections.length === 2)
  await editor.locator('[data-selection-action="undo"]').click()
  await page.waitForFunction(() => globalThis.__rcMap.namedSelections.length === 1)
  const config = await page.evaluate(() => {
    const map = globalThis.__rcMap
    map.updateUi({ legend: true })
    const point = map.screenToLonLat(map.canvas.clientWidth / 2, map.canvas.clientHeight / 2)
    return { ui: map.uiConfig, roundTrip: point && map.lonLatToScreen(...point), width: map.canvas.clientWidth, height: map.canvas.clientHeight }
  })
  assert.deepEqual(config.ui, { menu: true, legend: true, selection: true })
  assert.ok(config.roundTrip && Math.abs(config.roundTrip[0] - config.width / 2) < 2 && Math.abs(config.roundTrip[1] - config.height / 2) < 2)
  await editor.getByRole('button', { name: 'Run', exact: true }).click()
  await page.waitForFunction(() => globalThis.__rcDestroyCount === 1)
  await editor.locator('.playground-card__state').getByText(/Done in/).waitFor()

  await page.goto(`${base}/gallery/examples/a09.html`)
  const frame = page.frameLocator('.gallery-example-frame')
  await page.locator('.gallery-example-frame').scrollIntoViewIfNeeded()
  await frame.locator('#trip-summary').getByText(/trips.*1 flow/).waitFor({ timeout: 60000 })
  const rectangle = frame.locator('[data-selection-tool="rectangle"]')
  await rectangle.waitFor()
  await rectangle.click()
  assert.deepEqual(await rectangle.evaluate(button => ({
    background: getComputedStyle(button).backgroundColor, color: getComputedStyle(button).color, pressed: button.getAttribute('aria-pressed'),
  })), { background: 'rgb(18, 106, 130)', color: 'rgb(255, 255, 255)', pressed: 'true' }, 'active map tool keeps its accent background and white icon')
  await rectangle.click()
  assert.ok(await frame.locator('#duration-plot .autkMark').count() > 0)
  const overlay = frame.locator('#hourly-plot rect.overlay').first()
  await overlay.scrollIntoViewIfNeeded()
  const brush = await overlay.boundingBox()
  await page.mouse.move(brush.x + brush.width * 0.2, brush.y + brush.height / 2)
  await page.mouse.down()
  await page.mouse.move(brush.x + brush.width * 0.5, brush.y + brush.height / 2, { steps: 8 })
  await page.mouse.up()
  await frame.locator('#hourly-status').getByText(/Filtered to/).waitFor()
  assert.deepEqual(errors, [])
  console.log('RC workflows: region SQL, native drawing/undo, projection, UI patches, rerun cleanup, and A09 linked brushing passed')
} finally {
  await browser.close()
}
