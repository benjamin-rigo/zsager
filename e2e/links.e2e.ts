import { expect, test } from '@playwright/test'

test('the links in the about text lead to live pages and are bold, not underlined', async ({ page, request }) => {
  await page.goto('/about/')
  const links = page.locator('main section').first().locator('p a')
  expect(await links.count()).toBeGreaterThanOrEqual(9)
  for (const a of await links.all()) {
    expect(await a.evaluate((e) => getComputedStyle(e).textDecorationLine)).toBe('none')
    expect(await a.evaluate((e) => getComputedStyle(e).fontWeight)).toBe('700')
    const href = (await a.getAttribute('href'))!
    if (href.startsWith('/')) expect((await request.get(href)).status(), href).toBe(200)
    else expect(await a.getAttribute('target')).toBe('_blank')
  }
})
