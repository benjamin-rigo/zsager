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

test('on wide screens the release title starts level with the cover', async ({ page }, info) => {
  test.skip(info.project.name !== 'desktop')
  for (const width of [1024, 1440]) {
    await page.setViewportSize({ width, height: 900 })
    await page.goto('/releases/aqua-obscura/')
    const [cover, title] = await page.evaluate(() => [
      document.querySelector('article img')!.getBoundingClientRect().top,
      document.querySelector('article h1')!.closest('[data-reveal]')!.getBoundingClientRect().top,
    ])
    expect(Math.round(title)).toBe(Math.round(cover))
  }
})

test('footer social links are named icons with a 40px target', async ({ page }) => {
  await page.goto('/')
  const links = page.locator('footer ul a')
  await expect(links).toHaveCount(6)
  for (const a of await links.all()) {
    await expect(a).toHaveAccessibleName(/\S/)
    await expect(a.locator('svg')).toHaveCount(1)
    const box = (await a.boundingBox())!
    expect(box.width).toBeGreaterThanOrEqual(40)
    expect(box.height).toBeGreaterThanOrEqual(40)
  }
})
