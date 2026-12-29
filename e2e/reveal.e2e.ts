import { expect, test } from '@playwright/test'

const pages = ['/', '/about/', '/releases/', '/releases/aqua-obscura/', '/releases/exuvia/', '/videos/', '/audiovisual/', '/collaborations/', '/transcendent-waves/', '/dates/']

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
    // the home intro runs for seconds and may start after the check above, so poll until it ends
    const hidden = () =>
      page.$$eval('[data-reveal]', (els) =>
        // a copy hidden at this width (display: none) is not shown, so it does not count
        els.filter((e) => e.checkVisibility() && Number(getComputedStyle(e).opacity) < 1).map((e) => e.className),
      )
    await expect.poll(hidden, { timeout: 10_000 }).toEqual([])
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
  const editions = page.getByRole('heading', { name: 'Physical editions' })
  await expect(editions).toHaveCSS('opacity', '1', { timeout: 2000 })
})

test('the dates appear row by row, not as one block per year', async ({ page }) => {
  // tall enough for several rows below the opening photo
  await page.setViewportSize({ width: page.viewportSize()!.width, height: 1200 })
  await page.goto('/dates/')
  await page.waitForTimeout(300)
  const rows = page.locator('main li')
  await expect(rows.first()).toHaveAttribute('data-reveal')
  const delays = await rows.evaluateAll((els) =>
    els.filter((e) => e.classList.contains('is-visible')).slice(0, 3).map((e) => parseFloat(getComputedStyle(e).transitionDelay)),
  )
  expect(delays.length).toBe(3)
  for (let i = 1; i < delays.length; i++) expect(delays[i]).toBeGreaterThan(delays[i - 1])
})

for (const arrival of ['load', 'navigation'] as const) {
  test(`the home intro enters slowly on ${arrival}`, async ({ page }) => {
    if (arrival === 'navigation') {
      await page.goto('/about/')
      await page.getByRole('link', { name: 'Zságer Balázs' }).first().click()
      await page.waitForURL(/\/$/)
    } else await page.goto('/')
    const portrait = page.locator('main [data-reveal="slow"]').filter({ has: page.locator('img') })
    const text = page.locator('main p[data-reveal="slow"]')
    expect(parseFloat(await portrait.evaluate((e) => getComputedStyle(e).transitionDuration))).toBeGreaterThanOrEqual(4)
    const lag = await text.evaluate((e) => parseFloat(getComputedStyle(e).transitionDelay))
    // the text follows the portrait almost at once (decisions 2026-12-14: 1.6 s, then 1 s felt late), still after it
    expect(lag).toBeGreaterThan(0)
    expect(lag).toBeLessThanOrEqual(0.3)
  })
}

test('the dates on screen at load are all shown within 1.5 seconds', async ({ page }) => {
  await page.goto('/dates/')
  await page.waitForTimeout(1500)
  const faint = await page.$$eval('main li[data-reveal]', (els) =>
    // rows wholly on screen; one peeking in at the bottom edge enters with the scroll
    els.filter((e) => e.getBoundingClientRect().bottom < innerHeight && Number(getComputedStyle(e).opacity) < 1).length,
  )
  expect(faint).toBe(0)
})

test('after a fast scroll the dates in the upper part of the screen show at once', async ({ page }) => {
  await page.goto('/dates/')
  await page.waitForTimeout(1500)
  await page.evaluate(() => scrollTo({ top: 3000, behavior: 'instant' }))
  await page.waitForTimeout(300)
  const faint = await page.$$eval('main li[data-reveal]', (els) =>
    els.filter((e) => {
      const r = e.getBoundingClientRect()
      return r.top > 0 && r.bottom < innerHeight * 0.75 && Number(getComputedStyle(e).opacity) < 1
    }).length,
  )
  expect(faint).toBe(0)
})

for (const path of ['/', '/about/']) {
  test(`the photo enters from the right only on wider screens on ${path}`, async ({ page }, info) => {
    await page.goto(path)
    const photo = page.locator('main [data-reveal-from="right"]')
    const x = await photo.evaluate((e) => getComputedStyle(e).getPropertyValue('--reveal-x').trim())
    // on a phone the photo spans the full width, so a sideways entrance reads as a glitch: it rises like the rest
    if (info.project.name === 'mobile') expect(['', '0', '0px']).toContain(x)
    else expect(x).not.toMatch(/^(0|0px)?$/)
  })
}
