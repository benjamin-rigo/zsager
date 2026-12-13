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
