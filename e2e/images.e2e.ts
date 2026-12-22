import { expect, test } from '@playwright/test'

for (const path of ['/', '/releases/', '/audiovisual/', '/dates/']) {
  test(`${path}: photos cannot be saved from the menu, dragged out or selected`, async ({ page }) => {
    await page.goto(path)
    const img = page.locator('main img').first()
    await expect(img).toBeAttached()
    const blocked = (type: string) =>
      img.evaluate((e, t) => !e.dispatchEvent(new MouseEvent(t, { bubbles: true, cancelable: true })), type)
    expect(await blocked('contextmenu')).toBe(true)
    expect(await blocked('dragstart')).toBe(true)
    expect(await img.evaluate((e) => getComputedStyle(e).userSelect || getComputedStyle(e).webkitUserSelect)).toBe('none')
  })
}

test('text keeps its own context menu, so copying text and links still works', async ({ page }) => {
  await page.goto('/about/')
  const open = await page
    .locator('main .text-links a')
    .first()
    .evaluate((e) => e.dispatchEvent(new MouseEvent('contextmenu', { bubbles: true, cancelable: true })))
  expect(open).toBe(true)
})
