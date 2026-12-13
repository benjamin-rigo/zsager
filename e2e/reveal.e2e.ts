import { expect, test } from '@playwright/test'

const pages = ['/', '/about/', '/releases/', '/releases/aqua-obscura/', '/releases/exuvia/', '/videos/', '/audiovisual/', '/dates/']

for (const path of pages) {
  test(`every revealed element ends fully visible on ${path}`, async ({ page }) => {
    await page.goto(path)
    const height = await page.evaluate(() => document.documentElement.scrollHeight)
    for (let y = 0; y <= height; y += 400) {
      await page.mouse.wheel(0, 400)
      await page.waitForTimeout(150)
    }
    await page.evaluate(() => scrollTo(0, 0))
    // wait for every timed transition (not the scroll-linked ones) to finish
    await page.waitForFunction(() =>
      document.getAnimations().every((a) => !(a.timeline instanceof DocumentTimeline) || a.playState === 'finished'),
    )
    const hidden = await page.$$eval('[data-reveal]', (els) =>
      // a copy hidden at this width (display: none) is not shown, so it does not count
      els.filter((e) => e.checkVisibility() && Number(getComputedStyle(e).opacity) < 1).map((e) => e.className),
    )
    expect(hidden).toEqual([])
  })
}

test('an element is fully visible by the time it is a quarter screen above the bottom', async ({ page }) => {
  await page.goto('/videos/')
  const target = page.locator('.reveal-scroll').nth(1)
  await page.waitForTimeout(500)
  for (let i = 0; i < 40; i++) {
    const top = await target.evaluate((e) => e.getBoundingClientRect().top / innerHeight)
    if (top <= 0.75) break
    await page.mouse.wheel(0, 60)
    await page.waitForTimeout(30)
  }
  await page.waitForTimeout(100)
  expect(Number(await target.evaluate((e) => getComputedStyle(e).opacity))).toBe(1)
})

test('content shown on load settles within 1.2 seconds', async ({ page }) => {
  await page.goto('/releases/aqua-obscura/')
  await page.waitForTimeout(1200)
  const settling = await page.$$eval('.is-visible', (els) => els.filter((e) => Number(getComputedStyle(e).opacity) < 1).length)
  expect(settling).toBe(0)
})

test('the editions copy shown after resizing to desktop becomes visible', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 })
  await page.goto('/releases/aqua-obscura/')
  await page.setViewportSize({ width: 1440, height: 900 })
  const editions = page.getByRole('heading', { name: 'Physical editions' }).locator('xpath=..')
  await expect(editions).toHaveCSS('opacity', '1', { timeout: 2000 })
})
