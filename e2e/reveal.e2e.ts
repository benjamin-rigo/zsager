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
    await page.waitForTimeout(1500)
    const hidden = await page.$$eval('[data-reveal]', (els) =>
      els.filter((e) => Number(getComputedStyle(e).opacity) < 1).map((e) => e.className),
    )
    expect(hidden).toEqual([])
  })
}
