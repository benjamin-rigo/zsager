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

test('while scrolling up, the effect covers the photo edge, so no pale line shows below it', async ({ page }, info) => {
  test.skip(info.project.name === 'mobile', 'the photo sits beside the text from md up')
  await page.goto('/transcendent-waves/')
  await page.waitForTimeout(4500)
  const img = page.locator('main img[data-mosh]')
  const bottom = await img.evaluate((i) => i.getBoundingClientRect().bottom + scrollY)
  await page.evaluate((y) => scrollTo({ top: y - 300, behavior: 'instant' }), bottom)
  await page.waitForTimeout(3000)
  await page.mouse.move(200, 300)
  for (let i = 0; i < 6; i++) {
    await page.mouse.wheel(0, -30)
    await page.waitForTimeout(16)
  }
  // read in the frame the effect just drew: the canvas row right below the photo edge must still be opaque,
  // or the upscaled canvas blends the page's white through it
  const alpha = await page.evaluate(
    () =>
      new Promise<number[]>((done) =>
        requestAnimationFrame(() => {
          const c = document.querySelector<HTMLCanvasElement>('body > div > canvas')!
          const gl = c.getContext('webgl')!
          const r = document.querySelector('main img[data-mosh]')!.getBoundingClientRect()
          const top = parseFloat(c.style.translate.split(' ')[1])
          const edge = r.bottom + scrollY - top
          const px = new Uint8Array(4)
          const out = []
          for (const y of [Math.floor(edge - 0.5), Math.ceil(edge)]) {
            gl.readPixels(Math.round(r.left + r.width / 2), c.height - 1 - y, 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, px)
            out.push(px[3])
          }
          done(out)
        }),
      ),
  )
  expect(await page.evaluate(() => document.documentElement.classList.contains('moshing'))).toBe(true)
  expect(alpha).toEqual([255, 255])
})
