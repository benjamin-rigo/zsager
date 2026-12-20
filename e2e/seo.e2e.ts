import { expect, test } from '@playwright/test'

const pages = ['/', '/about/', '/releases/', '/releases/aqua-obscura/', '/videos/', '/audiovisual/', '/photography/', '/collaborations/', '/transcendent-waves/', '/dates/']

const head = (page: import('@playwright/test').Page) =>
  page.evaluate(() => {
    const meta = (k: string) => document.querySelector(`meta[name="${k}"], meta[property="${k}"]`)?.getAttribute('content') ?? ''
    return {
      title: document.title,
      description: meta('description'),
      canonical: document.querySelector('link[rel="canonical"]')?.getAttribute('href') ?? '',
      ogTitle: meta('og:title'),
      ogImage: meta('og:image'),
      ogUrl: meta('og:url'),
      card: meta('twitter:card'),
      icon: document.querySelector('link[rel="icon"]')?.getAttribute('href') ?? '',
      ld: [...document.querySelectorAll('script[type="application/ld+json"]')].map((s) => JSON.parse(s.textContent!)),
    }
  })

test('every page has its own title and description, a canonical url and a share preview', async ({ page, request }) => {
  const titles = new Set<string>()
  const descriptions = new Set<string>()
  for (const path of pages) {
    await page.goto(path)
    const h = await head(page)
    titles.add(h.title)
    descriptions.add(h.description)
    expect(h.description.length, path).toBeGreaterThanOrEqual(50)
    expect(h.description.length, path).toBeLessThanOrEqual(160)
    expect(h.canonical, path).toMatch(new RegExp(`^https://[^/]+.*${path.replace(/\//g, '\\/')}$`))
    expect(h.ogUrl, path).toBe(h.canonical)
    expect(h.ogTitle, path).toBeTruthy()
    expect(h.ogImage, path).toMatch(/^https:\/\//)
    expect(h.card, path).toBe('summary_large_image')
    expect(h.icon, path).toBeTruthy()
  }
  expect(titles.size).toBe(pages.length)
  expect(descriptions.size).toBe(pages.length)
  await page.goto('/')
  expect((await request.get((await head(page)).icon)).status()).toBe(200)
})

test('search engines get structured data: the artist, the album, the upcoming events', async ({ page }) => {
  await page.goto('/')
  const home = (await head(page)).ld
  expect(home.find((d) => d['@type'] === 'Person')).toMatchObject({ name: 'Zságer Balázs' })
  expect(home.find((d) => d['@type'] === 'Person').sameAs.length).toBeGreaterThan(3)
  await page.goto('/releases/aqua-obscura/')
  expect((await head(page)).ld.find((d) => d['@type'] === 'MusicAlbum')).toMatchObject({ name: 'Aqua Obscura', byArtist: { name: 'Zságer Balázs' } })
  await page.goto('/dates/')
  const events = (await head(page)).ld.filter((d) => d['@type'] === 'MusicEvent')
  expect(events.length).toBeGreaterThan(0)
  for (const e of events) {
    expect(e.startDate).toMatch(/^\d{4}-\d{2}-\d{2}$/)
    expect(e.location.name).toBeTruthy()
  }
})

test('the sitemap lists every page, and robots.txt points to it', async ({ request }) => {
  const robots = await (await request.get('/robots.txt')).text()
  expect(robots).toMatch(/Sitemap: https:\/\/.+\/sitemap\.xml/)
  const xml = await (await request.get('/sitemap.xml')).text()
  const urls = [...xml.matchAll(/<loc>(.+?)<\/loc>/g)].map((m) => new URL(m[1]).pathname)
  for (const path of pages) expect(urls, path).toContain(path)
  expect(urls.some((u) => u.startsWith('/dev'))).toBe(false)
  for (const u of urls) expect((await request.get(u)).status(), u).toBe(200)
})

test('an unknown address shows the site 404 page with a way home', async ({ page }) => {
  const res = await page.goto('/no-such-page/')
  expect(res!.status()).toBe(404)
  await expect(page.locator('main h1')).toBeVisible()
  await expect(page.locator('main a[href$="/"]').first()).toBeVisible()
  expect(await page.locator('meta[name="robots"]').getAttribute('content')).toBe('noindex')
})
