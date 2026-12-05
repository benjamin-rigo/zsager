import { expect, test } from 'vitest'
import releases from '../content/releases.json'
import { buildDiscography, ownReleases, type DiscographyRow } from './discography'
import type { Release } from './types'

const extra: DiscographyRow[] = [
  { year: 2019, artist: 'Žagar', title: 'Woods, Spirits & Sorcery', label: 'Zagarmusic', format: 'Album', role: 'Composer, producer' },
  { year: null, artist: 'Žagar', title: 'Undated', label: '', format: 'Album', role: '' },
]
const rows = buildDiscography(releases as Release[], extra, /Zs[aá]ger/i)

test('keeps only releases matching the artist', () => {
  expect(rows.some((r) => r.artist === 'Planctophob')).toBe(false)
  expect(rows.some((r) => r.title === 'Aqua Obscura')).toBe(true)
})

test('bandcamp row has year, label, formats, link and title without artist prefix', () => {
  const aqua = rows.find((r) => r.title === 'Aqua Obscura')!
  expect(aqua).toMatchObject({
    year: 2024,
    artist: 'Zságer Balázs',
    label: 'Free Sequence',
    format: 'Cassette, Vinyl, Digital',
    role: 'Composer, producer',
    url: 'https://freesequence.bandcamp.com/album/zs-ger-bal-zs-aqua-obscura',
  })
})

test('digital-only release says Digital', () => {
  expect(rows.find((r) => r.title === 'Sacral Design')!.format).toBe('Digital')
})

test('newest year first, undated last', () => {
  const years = rows.map((r) => r.year)
  expect(years[0]).toBe(2026)
  expect(years.at(-1)).toBeNull()
  const dated = years.filter((y): y is number => y !== null)
  expect(dated).toEqual([...dated].sort((a, b) => b - a))
})

test('own releases are the ones credited to Zságer, newest first as in the feed', () => {
  const own = ownReleases(releases as Release[])
  expect(own.map((r) => r.slug)).toEqual([
    'zs-ger-bal-zs-eternal-beta-mode',
    'transcendent-waves-at-inota',
    'zs-ger-bal-zs-sacral-design',
    'zs-ger-bal-zs-aqua-obscura',
  ])
})
