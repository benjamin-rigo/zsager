import { expect, test } from '@playwright/test'

const pages = [
  { path: '/collaborations/', name: 'Collaborations', lead: 'scenius is the talent of a whole community', videos: 4 },
  { path: '/transcendent-waves/', name: 'Transcendent Waves', lead: 'Contemporary ambient ritual', videos: 4 },
]

test('the menu lists all eight pages, and every one of them answers', async ({ page, request }) => {
  await page.goto('/')
  const links = page.locator('header nav a')
  await expect(links).toHaveText(['About', 'Releases', 'Videos', 'Audiovisual', 'Photography', 'Collaborations', 'Transcendent Waves', 'Dates'])
  for (const href of await links.evaluateAll((as) => as.map((a) => (a as HTMLAnchorElement).href)))
    expect((await request.get(href)).status(), href).toBe(200)
})

for (const p of pages) {
  test(`the ${p.name} page has its text, photo and videos`, async ({ page }) => {
    await page.goto(p.path)
    await expect(page.locator('main h1')).toHaveText(p.name)
    await expect(page.getByText(p.lead)).toBeVisible()
    await expect(page.locator('main img[data-mosh]')).toBeVisible()
    await expect(page.locator('main a[data-embed]')).toHaveCount(p.videos)
    await expect(page.locator('header nav a[aria-current="page"]')).toHaveText(p.name)
  })
}

test('the about text links to the Transcendent Waves page', async ({ page }) => {
  await page.goto('/about/')
  await expect(page.locator('main a[href$="/transcendent-waves/"]')).toHaveCount(1)
})
