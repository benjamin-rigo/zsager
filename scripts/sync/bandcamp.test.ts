import { readFileSync } from 'node:fs'
import { describe, expect, test } from 'vitest'
import { parseAlbum, parseCatalog } from './bandcamp'

const fixture = (name: string) => readFileSync(new URL(`./fixtures/${name}`, import.meta.url), 'utf8')
const AQUA_URL = 'https://freesequence.bandcamp.com/album/zs-ger-bal-zs-aqua-obscura'
const TERN_URL = 'https://freesequence.bandcamp.com/album/planctophob-tern'

describe('parseCatalog', () => {
  test('lists every album once as an absolute url', () => {
    const urls = parseCatalog(fixture('music.html'), 'https://freesequence.bandcamp.com')
    expect(new Set(urls).size).toBe(urls.length)
    expect(urls.length).toBeGreaterThan(30)
    expect(urls).toContain(AQUA_URL)
    expect(urls.every((u) => u.startsWith('https://freesequence.bandcamp.com/'))).toBe(true)
  })
})

describe('parseCatalog on an artist page', () => {
  test('keeps single-track releases and uses the given origin', () => {
    const html = '<a href="/album/aqua-obscura">a</a><a href="/track/exuvia?from=x">b</a><a href="/album/aqua-obscura">c</a>'
    expect(parseCatalog(html, 'https://zsagerbalazs.bandcamp.com')).toEqual([
      'https://zsagerbalazs.bandcamp.com/album/aqua-obscura',
      'https://zsagerbalazs.bandcamp.com/track/exuvia',
    ])
  })
})

describe('parseAlbum', () => {
  test('a single-track page lists its own title as the track', () => {
    const ld = { name: 'Exuvia', byArtist: { name: 'Zságer Balázs' }, datePublished: '10 Oct 2025 00:00:00 GMT', image: 'https://f4.bcbits.com/img/a1_10.jpg' }
    const html = `<script type="application/ld+json">${JSON.stringify(ld)}</script>`
    expect(parseAlbum(html, 'https://zsagerbalazs.bandcamp.com/track/exuvia').tracks).toEqual(['Exuvia'])
  })

  test('album with vinyl and cassette', () => {
    const r = parseAlbum(fixture('album-aqua-obscura.html'), AQUA_URL)
    expect(r.artist).toBe('Zságer Balázs')
    expect(r.slug).toBe('zs-ger-bal-zs-aqua-obscura')
    expect(r.physical).toHaveLength(2)
    expect(r.physical).toEqual(
      expect.arrayContaining([
        expect.objectContaining({ format: 'vinyl', price: 25, currency: 'EUR', inStock: true }),
        expect.objectContaining({ format: 'cassette', price: 8, inStock: true }),
      ]),
    )
    expect(r.physical.every((p) => p.buyUrl.startsWith(AQUA_URL + '#p'))).toBe(true)
  })

  test('digital-only album has no physical items', () => {
    const r = parseAlbum(fixture('album-planctophob-tern.html'), TERN_URL)
    expect(r.physical).toEqual([])
    expect(r.date).toBe('2026-11-06')
    expect(r.tracks).toHaveLength(4)
    expect(r.cover).toMatch(/^https:\/\/f4\.bcbits\.com\/img\/.+\.jpg$/)
    expect(r.description.length).toBeGreaterThan(0)
  })

  test('SoldOut maps to inStock false', () => {
    const html = fixture('album-aqua-obscura.html').replace(/"availability":\s*"InStock"/, '"availability": "SoldOut"')
    const r = parseAlbum(html, AQUA_URL)
    expect(r.physical.filter((p) => !p.inStock)).toHaveLength(1)
  })

  test('missing description becomes empty string', () => {
    const html = fixture('album-planctophob-tern.html').replace(/"description":\s*"(?:[^"\\]|\\.)*",?/g, '')
    expect(parseAlbum(html, TERN_URL).description).toBe('')
  })
})
