import { expect, test } from '@playwright/test'

test('release covers carry the scroll effect', async ({ page }) => {
  await page.goto('/releases/')
  expect(await page.locator('main img[data-mosh]').count()).toBe(6)
  await page.goto('/releases/aqua-obscura/')
  expect(await page.locator('main img[data-mosh]').count()).toBe(1)
})

test('release page text sits above the effect layer', async ({ page }) => {
  await page.goto('/releases/aqua-obscura/')
  expect(await page.locator('article').evaluate((e) => getComputedStyle(e).zIndex)).toBe('20')
})

test('on the about page the scroll effect stays within the photo', async ({ page }, info) => {
  await page.goto('/about/')
  await page.waitForTimeout(4500)
  const sharp = (await import('sharp')).default
  const img = page.locator('main img[data-mosh]')
  const bottom = await img.evaluate((i) => i.getBoundingClientRect().bottom + scrollY)
  await page.evaluate((y) => scrollTo({ top: y - 600, behavior: 'instant' }), bottom)
  await page.waitForTimeout(3000)
  const vw = page.viewportSize()!.width
  await page.mouse.move(vw / 2, 300)
  for (let i = 0; i < 8; i++) {
    await page.mouse.wheel(0, 40)
    await page.waitForTimeout(16)
  }
  expect(await page.evaluate(() => document.documentElement.classList.contains('moshing'))).toBe(true)
  const box = (await img.boundingBox())!
  // the strip just below the photo: black (Discography) on desktop, white (text) on a phone
  const below = { x: Math.round(box.x), y: Math.round(box.y + box.height) + 2, width: Math.round(box.width), height: 24 }
  const { data } = await sharp(await page.screenshot({ clip: below })).greyscale().raw().toBuffer({ resolveWithObject: true })
  const bg = info.project.name === 'mobile' ? 255 : 0
  const off = Math.max(...data.map((v) => Math.abs(v - bg)))
  expect(off).toBeLessThan(16)
})
