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

test('the home portrait keeps the original photo framing', async ({ page }) => {
  await page.goto('/')
  const img = page.locator('main img[data-mosh]')
  await expect(img).toHaveJSProperty('complete', true)
  const ratio = await img.evaluate((i: HTMLImageElement) => i.naturalWidth / i.naturalHeight)
  expect(ratio).toBeCloseTo(5504 / 6847, 2)
})

test('on desktop the physical editions sit under the release description', async ({ page }, info) => {
  test.skip(info.project.name !== 'desktop')
  await page.goto('/releases/aqua-obscura/')
  const editions = page.getByRole('heading', { name: 'Physical editions' })
  await expect(editions).toHaveCount(1)
  const [lead, listen, heading] = await Promise.all([
    page.locator('article .text-lead').first().boundingBox(),
    page.getByRole('link', { name: /listen on bandcamp/i }).boundingBox(),
    editions.boundingBox(),
  ])
  expect(heading!.x).toBeCloseTo(lead!.x, 0)
  expect(heading!.y).toBeGreaterThan(listen!.y + listen!.height)
})

test('on desktop the tracklist and credits sit under the cover', async ({ page }, info) => {
  test.skip(info.project.name !== 'desktop')
  await page.goto('/releases/aqua-obscura/')
  const cover = (await page.getByRole('img', { name: /cover/ }).boundingBox())!
  for (const name of ['Tracklist', 'Credits']) {
    const heading = page.getByRole('heading', { name })
    await expect(heading).toHaveCount(1)
    const box = (await heading.boundingBox())!
    expect(box.y, name).toBeGreaterThan(cover.y + cover.height)
    expect(box.x + box.width, name).toBeLessThanOrEqual(cover.x + cover.width)
  }
})

test('the credits follow the tracklist at group distance, not half a column away', async ({ page }, info) => {
  test.skip(info.project.name !== 'desktop')
  await page.goto('/releases/aqua-obscura/')
  const gap = await page.evaluate(() => {
    const visible = [...document.querySelectorAll('section')].filter((s) => s.checkVisibility())
    const tracklist = visible.find((s) => s.querySelector('h2')?.textContent === 'Tracklist')!
    const credits = visible.find((s) => s.querySelector('h2')?.textContent === 'Credits')!
    const textRight = Math.max(...[...tracklist.querySelectorAll('h2, li')].map((el) => {
      const range = document.createRange()
      range.selectNodeContents(el)
      return range.getBoundingClientRect().right
    }))
    const group = parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--group'))
    return { gap: credits.getBoundingClientRect().left - textRight, group }
  })
  expect(gap.gap).toBeLessThanOrEqual(gap.group + 1)
})

test('on mobile the tracklist follows the listen button', async ({ page }, info) => {
  test.skip(info.project.name !== 'mobile')
  await page.goto('/releases/aqua-obscura/')
  const tracklist = page.getByRole('heading', { name: 'Tracklist' })
  await expect(tracklist).toHaveCount(1)
  const listen = (await page.getByRole('link', { name: /listen on bandcamp/i }).boundingBox())!
  expect((await tracklist.boundingBox())!.y).toBeGreaterThan(listen.y + listen.height)
})

test('on mobile the physical editions follow the credits', async ({ page }, info) => {
  test.skip(info.project.name !== 'mobile')
  await page.goto('/releases/aqua-obscura/')
  const editions = page.getByRole('heading', { name: 'Physical editions' })
  await expect(editions).toHaveCount(1)
  const credits = await page.getByRole('heading', { name: 'Credits' }).boundingBox()
  expect((await editions.boundingBox())!.y).toBeGreaterThan(credits!.y)
})

test('the home menu sits on the light background above the portrait head', async ({ page }) => {
  await page.goto('/')
  await page.addStyleTag({ content: 'astro-dev-toolbar{display:none!important}' })
  await page.waitForTimeout(4000)
  const sharp = (await import('sharp')).default
  // share of dark pixels in each menu link's box: the text alone gives about the same for every link, dark hair behind one raises it
  const shares: Record<string, number> = {}
  for (const link of await page.locator('header nav a').all()) {
    const { data } = await sharp(await link.screenshot()).greyscale().raw().toBuffer({ resolveWithObject: true })
    shares[(await link.textContent())!.trim()] = data.filter((v) => v < 80).length / data.length
  }
  const values = Object.values(shares)
  expect(Math.max(...values), JSON.stringify(shares)).toBeLessThan(Math.min(...values) * 2)
})

test('video thumbnails show no black bars at their edges', async ({ page }) => {
  await page.goto('/videos/')
  const sharp = (await import('sharp')).default
  // these thumbnails carry letterbox bars or hairlines from YouTube; the card must crop them away.
  // the brightest pixel of an edge line: 0-16 on a bar, 24+ on dark footage
  const sides: Record<string, ('top' | 'bottom' | 'left' | 'right')[]> = {
    'Solar Body': ['top', 'bottom'],
    'God is Granular': ['top', 'bottom', 'left', 'right'],
    'Live at Ozora': ['top', 'bottom'],
    'Esik Eső feat. Дeva': ['top', 'bottom'],
  }
  const found: Record<string, number> = {}
  for (const [title, edges] of Object.entries(sides)) {
    const link = page.locator(`a[data-title="${title}"]`)
    await link.scrollIntoViewIfNeeded()
    await page.evaluate(() => document.querySelectorAll('[data-reveal]').forEach((e) => e.classList.add('is-visible', 'is-revealed')))
    await expect(link.locator('img')).toHaveJSProperty('complete', true)
    await page.waitForTimeout(1200)
    const { data, info } = await sharp(await link.screenshot()).greyscale().raw().toBuffer({ resolveWithObject: true })
    const { width: w, height: h } = info
    const line = (i: number, horizontal: boolean) =>
      Math.max(...Array.from({ length: horizontal ? w : h }, (_, k) => data[horizontal ? i * w + k : k * w + i]))
    for (const edge of edges) {
      const i = { top: 0, bottom: h - 1, left: 0, right: w - 1 }[edge]
      found[`${title} ${edge}`] = line(i, edge === 'top' || edge === 'bottom')
    }
  }
  expect(Object.entries(found).filter(([, v]) => v <= 20), JSON.stringify(found)).toEqual([])
})

test('the footer icons are outlines, not filled shapes', async ({ page }) => {
  await page.goto('/')
  const icons = page.locator('footer ul svg')
  await expect(icons).toHaveCount(6)
  const styles = await icons.evaluateAll((els) => els.map((e) => [getComputedStyle(e).fill, getComputedStyle(e).stroke]))
  for (const [fill, stroke] of styles) {
    expect(fill).toBe('none')
    expect(stroke).not.toBe('none')
  }
})

test('on desktop the releases show four covers in a row', async ({ page }, info) => {
  test.skip(info.project.name !== 'desktop')
  await page.goto('/releases/')
  const tops = await page.locator('main article').evaluateAll((els) => els.map((e) => Math.round(e.getBoundingClientRect().top)))
  expect(tops.filter((t) => t === tops[0]).length).toBe(4)
})

for (const path of ['/', '/about/']) {
  test(`the menu stays readable over the photo on ${path}`, async ({ page }) => {
    const sharp = (await import('sharp')).default
    const lin = (c: number) => ((c /= 255) <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4)
    for (const width of [1440, 1024, 768, 390]) {
      await page.setViewportSize({ width, height: 900 })
      await page.goto(path)
      await page.evaluate(() => document.querySelectorAll('[data-reveal]').forEach((e) => e.classList.add('is-visible', 'is-revealed')))
      // hide the link text so only the background behind it is measured
      await page.addStyleTag({ content: '*{transition:none!important} header a{color:transparent!important;text-decoration-color:transparent!important}' })
      await page.waitForTimeout(300)
      for (const link of await page.locator('header a:visible').all()) {
        const { data } = await sharp(await link.screenshot()).removeAlpha().raw().toBuffer({ resolveWithObject: true })
        const l: number[] = []
        for (let i = 0; i < data.length; i += 3) l.push(0.2126 * lin(data[i]) + 0.7152 * lin(data[i + 1]) + 0.0722 * lin(data[i + 2]))
        l.sort((a, b) => a - b)
        // contrast of black text against the darkest 5% of the background
        const contrast = (l[Math.floor(l.length * 0.05)] + 0.05) / 0.05
        expect(contrast, `${await link.textContent()} at ${width}`).toBeGreaterThanOrEqual(4.5)
      }
    }
  })
}
