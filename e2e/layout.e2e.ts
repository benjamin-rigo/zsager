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

for (const path of ['/releases/', '/releases/aqua-obscura/', '/releases/exuvia/', '/videos/', '/audiovisual/', '/dates/']) {
  test(`the header runs seamlessly into the page on ${path}`, async ({ page }) => {
    await page.goto(path)
    const [header, below] = await page.evaluate(() => {
      const bg = (el: Element | null): string => {
        for (; el; el = el.parentElement) {
          const c = getComputedStyle(el).backgroundColor
          if (c !== 'rgba(0, 0, 0, 0)') return c
        }
        return ''
      }
      const h = document.querySelector('header')!
      return [bg(h), bg(document.elementFromPoint(4, h.getBoundingClientRect().bottom + 4))]
    })
    expect(below).toBe(header)
  })
}
