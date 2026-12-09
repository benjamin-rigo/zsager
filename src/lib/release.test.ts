import { expect, test } from 'vitest'
import { mergeRelease, releaseSections } from './release'
import type { Release } from './types'

const base: Release = {
  slug: 'x', url: 'https://zsagerbalazs.bandcamp.com/album/x', title: 'X', artist: 'Zságer Balázs',
  date: '2026-01-01', cover: 'https://f4.bcbits.com/img/a1_10.jpg', description: 'Bandcamp text.\r\n\r\nSecond.', tracks: ['A'], physical: [],
}

test('without an extra it falls back to LP, empty lists and the Bandcamp description', () => {
  expect(mergeRelease(base)).toMatchObject({ type: 'LP', credits: [], press: [], mockups: [], description: ['Bandcamp text.', 'Second.'] })
})

test('the extra description wins over Bandcamp', () => {
  expect(mergeRelease(base, { type: 'EP', description: ['Ours.'], credits: [], press: [], mockups: [] }).description).toEqual(['Ours.'])
})

const view = mergeRelease(base)
const physical = { format: 'vinyl' as const, name: 'LP', price: 25, currency: 'EUR', inStock: true, buyUrl: 'https://x' }

test('omits empty sections', () => {
  expect(releaseSections(view)).toEqual(['tracklist'])
})

test('keeps the order credits, tracklist, editions, press', () => {
  const full = { ...view, credits: [{ role: 'Mastered by', name: 'X' }], physical: [physical], press: [{ quote: 'Q', source: 'S' }] }
  expect(releaseSections(full)).toEqual(['credits', 'tracklist', 'editions', 'press'])
})
