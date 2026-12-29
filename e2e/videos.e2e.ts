import { expect, test } from '@playwright/test'

test('every video title on the videos page carries its year in brackets', async ({ page }) => {
  await page.goto('/videos/')
  const titles = await page.locator('main article h3').allTextContents()
  expect(titles.length).toBeGreaterThan(5)
  for (const t of titles) expect(t.trim()).toMatch(/ \((19|20)\d\d\)$/)
})

test('a video shows the year of the recording where the upload is later', async ({ page }) => {
  await page.goto('/videos/')
  await expect(page.locator('main').getByText('Aqua Obscura live feat. Дeva at Trafó (2024)')).toBeVisible()
})
