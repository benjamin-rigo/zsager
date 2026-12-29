import { expect, test } from '@playwright/test'

const pages = ['/', '/about/', '/releases/', '/releases/aqua-obscura/', '/releases/exuvia/', '/videos/', '/audiovisual/', '/collaborations/', '/transcendent-waves/', '/dates/']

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

for (const path of ['/releases/', '/releases/aqua-obscura/', '/releases/exuvia/', '/videos/', '/audiovisual/', '/collaborations/', '/transcendent-waves/', '/dates/']) {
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

test('the home portrait keeps the original photo framing', async ({ page }, info) => {
  await page.goto('/')
  const img = page.locator('main img[data-mosh]')
  await expect(img).toHaveJSProperty('complete', true)
  const ratio = await img.evaluate((i: HTMLImageElement) => i.naturalWidth / i.naturalHeight)
  if (info.project.name !== 'mobile') {
    expect(ratio).toBeCloseTo(5504 / 6847, 2)
    return
  }
  // mobile: the photo extended upwards, shown whole so the two-row menu stays on the light background
  expect(ratio).toBeCloseTo(1600 / 2190, 2)
  const box = (await img.boundingBox())!
  expect(box.width / box.height).toBeCloseTo(ratio, 2)
})

test('on desktop the physical editions sit under the release description', async ({ page }, info) => {
  test.skip(info.project.name !== 'desktop')
  await page.goto('/releases/aqua-obscura/')
  const editions = page.getByRole('heading', { name: 'Physical editions' })
  await expect(editions).toHaveCount(1)
  const [lead, listen, heading] = await Promise.all([
    page.locator('main div:has(> h1) + div p').first().boundingBox(),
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
    const link = page.locator(`a[data-title^="${title} ("]`)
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

test('the header-height token matches the real header at every width', async ({ page }) => {
  for (const width of [360, 390, 480, 600, 700, 768, 900, 1024, 1280, 1440]) {
    await page.setViewportSize({ width, height: 900 })
    await page.goto('/dates/')
    const [real, token] = await page.evaluate(() => {
      const probe = document.createElement('div')
      probe.style.height = 'var(--header-height)'
      document.body.append(probe)
      return [document.querySelector('body > header')!.getBoundingClientRect().height, probe.getBoundingClientRect().height]
    })
    expect(Math.abs(real - token), `${width}px: header ${real}, token ${token}`).toBeLessThan(1)
  }
})

test('the home intro is balanced, and from 1440 px each sentence starts a new line', async ({ page }) => {
  const intro = page.locator('main p').first()
  const lines = () =>
    intro.evaluate((el) => {
      const r = document.createRange()
      const out: string[] = []
      let cur = ''
      let top: number | null = null
      const walk = document.createTreeWalker(el, NodeFilter.SHOW_TEXT)
      for (let t = walk.nextNode() as Text | null; t; t = walk.nextNode() as Text | null) {
        for (let i = 0; i < t.length; i++) {
          r.setStart(t, i)
          r.setEnd(t, i + 1)
          const y = Math.round(r.getClientRects()[0]?.top ?? top ?? 0)
          if (top !== null && y > top + 2) {
            out.push(cur.trim())
            cur = ''
          }
          top = y
          cur += t.data[i]
        }
      }
      out.push(cur.trim())
      return out
    })
  for (const width of [390, 1024, 1280]) {
    await page.setViewportSize({ width, height: 900 })
    await page.goto('/')
    await expect(intro).toHaveCSS('text-wrap-style', 'balance')
  }
  await page.setViewportSize({ width: 1440, height: 900 })
  await page.goto('/')
  expect(await lines()).toEqual([
    'Zságer Balázs is a Budapest-based producer, live performer and label founder.',
    'His work moves between electronica, ambient and soundtrack.',
  ])
})

for (const path of ['/about/', '/collaborations/', '/transcendent-waves/']) {
  test(`${path} shows its whole text, without Read more`, async ({ page }) => {
  await page.goto(path)
  const intro = page.locator('main section').first()
  await expect(intro.locator('details')).toHaveCount(0)
  const paragraphs = intro.locator('p')
  expect(await paragraphs.count()).toBeGreaterThan(1)
  for (const p of await paragraphs.all()) await expect(p).toBeVisible()
})
}

test('the footer carries the 2027 copyright', async ({ page }) => {
  await page.goto('/')
  await expect(page.locator('footer')).toContainText('© 2027 Zságer Balázs')
})

test('the dates page is dark, with an inverted header', async ({ page }) => {
  await page.goto('/dates/')
  await expect(page.locator('body > header')).toHaveAttribute('data-surface', 'dark')
  await expect(page.locator('body > header')).toHaveCSS('background-color', 'rgb(0, 0, 0)')
  await expect(page.locator('main section').first()).toHaveCSS('background-color', 'rgb(0, 0, 0)')
})

test('the footer reads copyright, mail, press kit', async ({ page }) => {
  await page.goto('/')
  const items = page.locator('footer > div').first().locator('> *')
  await expect(items).toHaveText(['© 2027 Zságer Balázs', 'zsagerbalazs@gmail.com', 'Press kit'])
  await expect(items.last()).toHaveAttribute('href', /^https:\/\/drive\.google\.com\//)
})

test('the dates page opens with a full-width photo, then the nearest date', async ({ page }) => {
  await page.goto('/dates/')
  const photo = page.locator('main img[data-dates-photo]')
  await expect(photo).toHaveCount(1)
  const box = (await photo.boundingBox())!
  const [width, title, header] = await page.evaluate(() => [
    document.documentElement.clientWidth,
    document.querySelector('main h1')!.getBoundingClientRect().top,
    document.querySelector('body > header')!.getBoundingClientRect().bottom,
  ])
  expect(Math.round(box.x)).toBe(0)
  expect(Math.round(box.width)).toBe(width)
  expect(Math.abs(box.y - header)).toBeLessThan(1)
  expect(title).toBeGreaterThan(box.y + box.height)
  const upcoming = await page.locator('main h2', { hasText: 'Upcoming' }).locator('+ ul time').evaluateAll((ts) => ts.map((t) => t.getAttribute('datetime')!))
  expect(upcoming).toEqual([...upcoming].sort())
})

test('the about tables sit one section gap apart, and the soundtracks link leads to the films', async ({ page }) => {
  await page.goto('/about/')
  await expect(page.locator('main section .text-links a', { hasText: 'soundtracks' })).toHaveAttribute('href', /\/about\/#filmography$/)
  await expect(page.locator('#filmography h2')).toHaveText('Filmography')
  const gaps = await page.evaluate(() => {
    const lists = [...document.querySelectorAll('main section ul')].map((u) => u.getBoundingClientRect())
    const heads = [...document.querySelectorAll('main section h2')].map((h) => h.getBoundingClientRect())
    const probe = document.createElement('div')
    probe.style.height = 'var(--section)'
    document.body.append(probe)
    const section = probe.getBoundingClientRect().height
    return heads.slice(1).map((h, i) => Math.round(h.top - lists[i].bottom - section))
  })
  expect(gaps).toEqual([0, 0])
})

test('running text has the airy line height (24 px, 28 px from lg)', async ({ page }, info) => {
  for (const path of ['/about/', '/collaborations/']) {
    await page.goto(path)
    const p = page.locator('main section').first().locator('p').nth(1)
    await expect(p).toHaveCSS('line-height', info.project.name === 'desktop' ? '28px' : '24px')
  }
})

test('one wrapping rule everywhere: titles balance, running text avoids a lone last word, units stay whole', async ({ page }) => {
  await page.goto('/collaborations/')
  const wrap = (sel: string) => page.locator(sel).first().evaluate((e) => getComputedStyle(e).textWrapStyle)
  expect(await wrap('main p.text-title')).toBe('balance')
  expect(await wrap('main h3')).toBe('balance')
  expect(await wrap('main .text-links p')).toBe('pretty')
  await page.goto('/releases/')
  expect(await wrap('main li > *')).toBe('balance')
  await page.goto('/dates/')
  expect(await page.locator('main time').first().evaluate((e) => getComputedStyle(e).whiteSpaceCollapse + ' ' + getComputedStyle(e).textWrapMode)).toBe('collapse nowrap')
})

test('a date never breaks across two lines', async ({ page }) => {
  for (const width of [1024, 768, 390, 360]) {
    await page.setViewportSize({ width, height: 900 })
    await page.goto('/dates/')
    // a grid cell stretches to its row, so count the text's own line boxes instead of the cell height
    const lines = await page.locator('main time').evaluateAll((ts) =>
      ts.map((t) => { const r = document.createRange(); r.selectNodeContents(t); return new Set([...r.getClientRects()].map((x) => Math.round(x.top))).size }),
    )
    for (const n of lines) expect(n, `${width}`).toBe(1)
  }
})

test('the intro text has one measure on every intro page, never running up to the photo', async ({ page }, info) => {
  test.skip(info.project.name === 'mobile', 'side by side from md up')
  for (const width of [1440, 1024, 768]) {
    await page.setViewportSize({ width, height: 900 })
    const widths: number[] = []
    for (const path of ['/about/', '/collaborations/', '/transcendent-waves/']) {
      await page.goto(path)
      const intro = page.locator('main section').first()
      const text = (await intro.locator('p').last().boundingBox())!
      const photo = (await intro.locator('img').boundingBox())!
      const ch = await intro.locator('p').last().evaluate((p) => {
        const s = document.createElement('span'); s.textContent = '0'; p.append(s); const w = s.getBoundingClientRect().width; s.remove(); return w
      })
      widths.push(Math.round(text.width))
      expect(text.width, `${path} ${width}`).toBeLessThanOrEqual(65 * ch + 1)
      expect(photo.x - (text.x + text.width), `${path} ${width} air`).toBeGreaterThanOrEqual(48)
    }
    expect(Math.max(...widths) - Math.min(...widths), `${width} ${widths}`).toBeLessThanOrEqual(1)
  }
})

test('no text link underlines on hover; only the current menu item is underlined', async ({ page }, info) => {
  test.skip(info.project.name === 'mobile', 'hover needs a mouse')
  await page.goto('/about/')
  const line = async (sel: string, hover = true) => {
    const a = page.locator(sel).first()
    if (hover) await a.hover()
    return a.evaluate((e) => getComputedStyle(e).textDecorationLine)
  }
  for (const sel of ['main .text-links a', 'header nav a:not([aria-current])', 'footer a[href^="mailto:"]']) {
    expect(await line(sel), sel).toBe('none')
  }
  expect(await line('header nav a[aria-current="page"]', false)).toBe('underline')
})

test('on a phone the discography and filmography rows start with the title', async ({ page }, info) => {
  test.skip(info.project.name !== 'mobile', 'the order only changes on a phone')
  await page.goto('/about/')
  for (const [table, title] of [
    ['discography', 'Átjáró (Idegen – Various Artists)'],
    ['filmography', ''],
  ] as const) {
    const row = page.locator(`main section:has(h2:text-is("${table === 'discography' ? 'Discography' : 'Filmography'}")) li`).first()
    const first = await row.evaluate((li) => {
      const kids = ([...li.children] as HTMLElement[]).filter((k) => k.getBoundingClientRect().height > 0)
      return kids.sort((a, b) => a.getBoundingClientRect().top - b.getBoundingClientRect().top)[0].textContent!.trim()
    })
    if (title) expect(first, table).toBe(title)
    else expect(first, table).not.toMatch(/^\d{4}/)
  }
})

test('the release description is running text, the size of the other paragraphs', async ({ page }) => {
  await page.goto('/releases/aqua-obscura/')
  const d = page.locator('main div:has(> h1) + div p').first()
  const [size, lead] = await d.evaluate((e) => {
    const s = getComputedStyle(e)
    return [s.fontSize, s.lineHeight]
  })
  await page.goto('/about/')
  const about = await page.locator('main .text-links p').first().evaluate((e) => {
    const s = getComputedStyle(e)
    return [s.fontSize, s.lineHeight]
  })
  expect([size, lead]).toEqual(about)
})

test('release page sections reveal their heading and content separately, like the other sections', async ({ page }) => {
  await page.goto('/releases/aqua-obscura/')
  const whole = await page.locator('main section:has(> h2)[data-reveal]').count()
  const heads = await page.locator('main section > h2[data-reveal]').count()
  expect(whole).toBe(0)
  expect(heads).toBeGreaterThan(0)
})
