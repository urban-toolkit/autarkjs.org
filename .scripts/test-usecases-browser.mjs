// Build and start preview first. Exercises real bundled apps, not mocks.
import assert from 'node:assert/strict'
import { chromium } from 'playwright-core'

const base = process.env.PLAYGROUND_URL ?? 'http://localhost:4173'
const browser = await chromium.launch({
  ...(process.env.CHROME_BIN ? { executablePath: process.env.CHROME_BIN } : { channel: 'chrome' }),
  args: ['--enable-unsafe-webgpu'],
})
try {
  for (const app of ['provenance', 'urbane', 'niteroi', 'pulse', 'shadows']) {
    const page = await browser.newPage({ viewport: { width: 1440, height: 960 } })
    const errors = []
    page.on('pageerror', error => errors.push(error.message))
    await page.goto(`${base}/usecases/apps/src/${app}/main.html`)
    await page.waitForFunction(() => {
      const overlay = document.querySelector('#loading-overlay')
      return overlay.classList.contains('hidden') || overlay.classList.contains('error')
    }, undefined, { timeout: 240000 })
    assert.equal(await page.locator('#loading-overlay').evaluate(el => el.classList.contains('error')), false, await page.locator('#loading-overlay').innerText())
    assert.ok(await page.locator('.autkMark').count() > 0, `${app} draws real data`)
    if (app === 'provenance') {
      assert.equal(await page.locator('#charts > .card').count(), 24)
      await page.locator('#reducer').selectOption('avg')
      await page.locator('#clear').click()
      await page.locator('.try-button').click()
      await page.locator('#plab-run').click()
      await page.locator('#plab-plot-box svg.autk-plot').waitFor()
      assert.equal(await page.locator('#plab-message.error').count(), 0)
      await page.locator('#tab-transform').click()
      await page.locator('#lab-run').click()
      await page.locator('#lab-plot-box svg.autk-plot').waitFor()
      assert.equal(await page.locator('#lab-message.error').count(), 0)
    }
    if (app === 'urbane') {
      assert.equal(await page.locator('.masthead').count(), 0, 'Urbane relies on the site header')
      await page.locator('#csvTab').click()
      await page.locator('#csvFile').setInputFiles({
        name: 'observations.csv', mimeType: 'text/csv',
        buffer: Buffer.from('latitude,longitude,value\n40.714,-73.998,10\n40.715,-73.997,20\n'),
      })
      await page.locator('#csvLabel').fill('RC observations')
      await page.locator('#csvPreview').click()
      await page.locator('#csvApply').click()
      await page.locator('#csvReport').getByText(/Added RC observations at both levels/).waitFor({ timeout: 120000 })
      await page.locator('#activeTab').click()
      assert.match(await page.locator('#axisChoices').innerText(), /RC observations/i)
      await page.locator('#plotBodyTable tbody tr').filter({ hasText: 'Chinatown' }).first().click()
      await page.locator('#levelBtn').click()
      await page.waitForFunction(() => document.querySelector('#buildingsLoadingStatus').textContent === 'Buildings ready.', undefined, { timeout: 120000 })
      await page.locator('#plotBodyTable tbody tr').first().click()
      await page.locator('#proposalBtn').click()
      await page.locator('#proposalForm').waitFor()
      await page.locator('#impactAnalysis').selectOption('sky')
      await page.locator('#computeImpact').click()
      await page.locator('[data-view="difference"]').click({ timeout: 120000 })
      assert.equal(await page.locator('[data-view="difference"]').getAttribute('aria-pressed'), 'true')
      assert.match(await page.locator('#impactMetrics').innerText(), /Analyzed/)
      await page.locator('[data-view="existing"]').click()
      await page.locator('#levelBtn').click()
      await page.locator('#dataPanel').waitFor()
    }
    if (app === 'niteroi') {
      await page.locator('#yearSelect').selectOption({ index: 1 })
      await page.locator('#angleToggle').uncheck()
      if (!await page.locator('#plotPanel').isVisible()) await page.locator('#plotToggle').click()
      const overlay = page.locator('#plotBody rect.overlay').first()
      await overlay.scrollIntoViewIfNeeded()
      const box = await overlay.boundingBox()
      await page.mouse.move(box.x + box.width * 0.2, box.y + box.height * 0.2)
      await page.mouse.down()
      await page.mouse.move(box.x + box.width * 0.8, box.y + box.height * 0.8, { steps: 8 })
      await page.mouse.up()
      await page.locator('#linePlotBody .autkMark').first().waitFor()
    }
    if (app === 'pulse') {
      assert.equal(await page.locator('#mapCanvas0, #mapCanvas1').count(), 2)
      await page.locator('#resolutionTabs button').first().click()
      assert.ok(await page.locator('#rankHostHour .autkMark').count() > 0, 'Pulse Monitor draws rank data')
    }
    if (app === 'shadows') {
      await page.locator('#modeArea').click()
      await page.locator('#inspectorDrawer[data-open="true"]').waitFor()
      assert.equal(await page.locator('#areaView').isVisible(), true)
      await page.locator('#modeScenario').click()
      assert.equal(await page.locator('#scenarioView').isVisible(), true)
    }
    assert.equal(await page.locator('#interaction-error').count(), 0, `${app}: no interaction failures`)
    assert.deepEqual(errors, [], `${app}: no browser exceptions`)
    console.log(`${app}: loading, rendering, and interaction checks passed`)
    await page.close()
  }
} finally {
  await browser.close()
}
