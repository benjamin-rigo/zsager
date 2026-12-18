import { expect, test } from '@playwright/test'

test('every audiovisual work has a video, and a Vimeo one plays in place', async ({ page }) => {
  await page.goto('/audiovisual/')
  const works = page.locator('main article')
  const players = page.locator('main article a[data-embed]')
  await expect(players).toHaveCount(await works.count())
  const vimeo = page.locator('main a[data-embed*="player.vimeo.com"]').first()
  await vimeo.scrollIntoViewIfNeeded()
  await vimeo.click()
  await expect(page.locator('main iframe[src*="player.vimeo.com"]')).toHaveCount(1)
})
