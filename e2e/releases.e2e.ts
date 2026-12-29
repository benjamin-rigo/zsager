import { expect, test } from '@playwright/test'

test('the Inota release shows the cassette mockup and credits the artwork and the recording', async ({ page }) => {
  await page.goto('/releases/transcendent-waves-at-inota/')
  await expect(page.locator('main li img[src*="mockups"]').locator('visible=true')).toBeVisible()
  const facts = page.locator('main').getByText('Szandra Mészáros').locator('visible=true')
  await expect(facts).toHaveCount(1)
  await expect(page.locator('main').getByText('2024 at Inota Festival').locator('visible=true')).toHaveCount(1)
})

test('quotes about a release are headed Reviews', async ({ page }) => {
  await page.goto('/releases/aqua-obscura/')
  await expect(page.getByRole('heading', { name: 'Reviews', level: 2 })).toBeVisible()
})

test('the Kráter Session page carries its video', async ({ page }) => {
  await page.goto('/releases/kr-ter-session/')
  await expect(page.locator('main a[data-video="np4Mvksg70g"]').locator('visible=true')).toHaveCount(1)
})

test('the releases page ends with the full discography', async ({ page }) => {
  await page.goto('/releases/')
  await expect(page.getByRole('heading', { name: 'Discography', level: 2 })).toBeVisible()
  expect(await page.locator('main section').last().locator('li, tr').count()).toBeGreaterThan(20)
})

test('the Sacral Design page has the God is Granular video', async ({ page }) => {
  await page.goto('/releases/sacral-design/')
  await expect(page.locator('main a[data-video="JMrWNW7l_7E"]').locator('visible=true')).toHaveCount(1)
})

test('a release can be heard on Bandcamp, and on Spotify where it is out there', async ({ page }) => {
  await page.goto('/releases/aqua-obscura/')
  await expect(page.locator('main article a', { hasText: /^\s*Listen on/ })).toHaveText(['Listen on Bandcamp', 'Listen on Spotify'])
  await page.goto('/releases/kr-ter-session/')
  await expect(page.locator('main article a', { hasText: /^\s*Listen on/ })).toHaveText(['Listen on Bandcamp'])
})
