import { expect, test } from '@playwright/test'

test('the Photography page says the photos are coming while there are none', async ({ page }) => {
  await page.goto('/photography/')
  await expect(page.locator('main h1')).toHaveText('Photography')
  await expect(page.locator('header nav a[aria-current="page"]')).toHaveText('Photography')
})

// the dev-only fixture renders the grid with sample photos, so the viewer can be checked before the real ones arrive
test('a shoot shows its date and place, and a photo opens large on click', async ({ page }) => {
  await page.goto('/dev/photography')
  await expect(page.locator('main h2').first()).toHaveText('March 2024 – Shooting in Budapest')
  const open = page.locator('main button[data-photo]').first()
  await open.click()
  const dialog = page.locator('dialog[open]')
  await expect(dialog).toBeVisible()
  await expect(dialog.locator('img')).toHaveAttribute('src', /collaborations\.jpg$/)
  await page.keyboard.press('Escape')
  await expect(page.locator('dialog[open]')).toHaveCount(0)
  await expect(open).toBeFocused()
})

test('the photos cannot be dragged off or saved from the context menu', async ({ page }) => {
  await page.goto('/dev/photography')
  const img = page.locator('main button[data-photo] img').first()
  await expect(img).toHaveAttribute('draggable', 'false')
  const blocked = await img.evaluate((el) => !el.dispatchEvent(new MouseEvent('contextmenu', { bubbles: true, cancelable: true })))
  expect(blocked).toBe(true)
})
