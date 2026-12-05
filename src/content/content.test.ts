import { describe, expect, it } from 'vitest'
import events from './events.json'
import discography from './discography-extra.json'
import filmography from './filmography.json'
import releases from './releases.json'
import site from './site.json'

const isDay = (s: unknown) =>
  typeof s === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(s) && new Date(s).toISOString().slice(0, 10) === s
const text = (s: unknown) => typeof s === 'string' && s.trim().length > 0
const year = (n: unknown) => Number.isInteger(n) && (n as number) > 1900 && (n as number) < 2100
const keysWithin = (o: object, allowed: string[]) => Object.keys(o).filter((k) => !allowed.includes(k))

describe('events.json', () => {
  it.each(events.map((e, i) => [i, e] as const))('event %i is complete', (_, e) => {
    expect(isDay(e.date), `date "${e.date}" must be YYYY-MM-DD`).toBe(true)
    expect(text(e.title), 'title').toBe(true)
    expect(text(e.city), 'city').toBe(true)
    expect(typeof e.venue, 'venue may be empty but must exist').toBe('string')
    if ('note' in e) expect(typeof e.note).toBe('string')
    expect(keysWithin(e, ['date', 'city', 'venue', 'title', 'note'])).toEqual([])
  })
})

describe('discography-extra.json', () => {
  it.each(discography.map((r, i) => [i, r] as const))('record %i is complete', (_, r) => {
    expect(year(r.year), 'year').toBe(true)
    expect(text(r.artist) && text(r.title), 'artist and title').toBe(true)
    expect(typeof r.label === 'string' && typeof r.format === 'string' && typeof r.role === 'string').toBe(true)
  })
})

describe('filmography.json', () => {
  it.each(filmography.map((f, i) => [i, f] as const))('entry %i is complete', (_, f) => {
    expect(text(f.title) && text(f.type) && text(f.role)).toBe(true)
    expect(f.years.length > 0 && f.years.every(year), 'years').toBe(true)
  })
})

describe('releases.json', () => {
  it.each(releases.map((r, i) => [i, r] as const))('release %i is complete', (_, r) => {
    expect(text(r.title) && text(r.artist) && text(r.slug)).toBe(true)
    expect(r.url).toMatch(/^https:\/\//)
    expect(r.cover).toMatch(/^https:\/\//)
    expect(isDay(r.date.slice(0, 10)), 'date').toBe(true)
  })
})

describe('site.json', () => {
  it('has a bio with a lead sentence', () => {
    expect(site.bio.length).toBeGreaterThan(0)
    expect(site.bio.every(text)).toBe(true)
  })

  it('has a label section with text, an image and a link', () => {
    expect(text(site.label.title)).toBe(true)
    expect(site.label.text.length).toBeGreaterThan(0)
    expect(site.label.text.every(text)).toBe(true)
    expect(text(site.label.image.src) && text(site.label.image.alt), 'image src and alt').toBe(true)
    expect(site.label.href).toMatch(/^https:\/\//)
    expect(text(site.copy.checkReleases)).toBe(true)
  })

  it('has a datamosh on/off switch', () => {
    expect(typeof site.datamosh).toBe('boolean')
  })

  it('has labelled links', () => {
    for (const l of [...site.nav, ...site.links]) expect(text(l.label), JSON.stringify(l)).toBe(true)
  })
})
