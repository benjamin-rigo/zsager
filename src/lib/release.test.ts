import { expect, test } from 'vitest'
import { editionExtras, mergeRelease, packageId, releaseSections } from './release'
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

test('keeps the order tracklist, credits, editions, press', () => {
  const full = { ...view, credits: [{ role: 'Mastered by', name: 'X' }], physical: [physical], press: [{ quote: 'Q', source: 'S' }] }
  expect(releaseSections(full)).toEqual(['tracklist', 'credits', 'editions', 'press'])
})

test('packageId reads the Bandcamp package id from the buy link', () => {
  expect(packageId('https://zsagerbalazs.bandcamp.com/album/aqua-obscura#p533817789-buy')).toBe('p533817789')
  expect(packageId('https://x')).toBe('')
})

test('an edition finds its mockup and copies by package id, even after Bandcamp renames it', () => {
  const renamed = { ...physical, name: 'Renamed on Bandcamp', buyUrl: 'https://zsagerbalazs.bandcamp.com/album/x#p42-buy' }
  const r = mergeRelease({ ...base, physical: [renamed] }, {
    type: 'LP', credits: [], press: [], mockups: [{ package: 'p42', image: '/m.jpg', alt: 'M' }], copies: { p42: 100 },
  })
  expect(editionExtras(r, renamed)).toEqual({ mockup: { package: 'p42', image: '/m.jpg', alt: 'M' }, copies: 100 })
})

test('a single whose only track is the title gets no tracklist', () => {
  const single = { ...view, title: 'Exuvia', tracks: ['Exuvia'] }
  expect(releaseSections(single)).not.toContain('tracklist')
})
