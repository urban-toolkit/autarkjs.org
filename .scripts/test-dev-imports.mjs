// Run against npm run dev. This catches CommonJS interop failures hidden by production bundling.
import assert from 'node:assert/strict'
import { chromium } from 'playwright-core'

const base = process.env.PLAYGROUND_URL ?? 'http://localhost:5175'
const browser = await chromium.launch({
  ...(process.env.CHROME_BIN ? { executablePath: process.env.CHROME_BIN } : { channel: 'chrome' }),
  args: ['--enable-unsafe-webgpu'],
})
try {
  const page = await browser.newPage()
  const errors = []
  page.on('pageerror', error => errors.push(error.message))
  await page.goto(base)
  await page.locator('.quickstart-preview-hints, .quickstart-preview-error').first().waitFor({ timeout: 120000 })
  assert.deepEqual(await page.locator('.quickstart-preview-error').allTextContents(), [], 'homepage module imports and map initialization')
  await page.goto(`${base}/autk-plot/chart-types.html`)
  const plots = page.locator('.code-playground')
  await plots.first().locator('svg').waitFor({ timeout: 30000 })
  assert.deepEqual(await page.locator('.code-playground__error').allTextContents(), [], 'playground imports')
  assert.deepEqual(errors, [], 'no dev-server module exceptions')
  console.log('Dev imports: homepage map and plot playground passed without CommonJS default-export failures')
} finally {
  await browser.close()
}
