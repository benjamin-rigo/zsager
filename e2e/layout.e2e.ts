import { expect, test } from '@playwright/test'

const pages = ['/', '/about/', '/releases/', '/releases/aqua-obscura/', '/releases/exuvia/', '/videos/', '/audiovisual/', '/dates/']

for (const path of pages) {
  test(`the page ends with the footer on ${path}`, async ({ page }) => {
    await page.goto(path)
    await page.mouse.wheel(0, 400)
    await page.waitForTimeout(500)
    const { end, footer } = await page.evaluate(() => ({
      end: document.documentElement.scrollHeight,
      footer: Math.round(document.querySelector('footer')!.getBoundingClientRect().bottom + scrollY),
    }))
    expect(end).toBe(footer)
  })
}
