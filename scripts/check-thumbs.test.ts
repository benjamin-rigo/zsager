import { expect, test } from 'vitest'
import { isPlaceholder } from './check-thumbs'

test('the 120 px wide grey image YouTube sends for a missing maxres preview is a placeholder', () => {
  expect(isPlaceholder(120)).toBe(true)
  expect(isPlaceholder(1280)).toBe(false)
})
