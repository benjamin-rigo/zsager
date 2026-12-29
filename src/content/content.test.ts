import { existsSync } from 'node:fs'
import { describe, expect, it } from 'vitest'
import { packageId } from '../lib/release'
import { groupVideos } from '../lib/videos'
import type { AvWork, Release, ReleaseExtras } from '../lib/types'
import events from './events.json'
import discography from './discography.json'
import filmography from './filmography.json'
import prizes from './prizes.json'
import releases from './releases.json'
import extras from './release-extras.json'
import videos from './videos.json'
import groups from './video-groups.json'
import av from './audiovisual.json'
import site from './site.json'
import projects from './projects.json'

const isDay = (s: unknown) =>
  typeof s === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(s) && new Date(s).toISOString().slice(0, 10) === s
const text = (s: unknown) => typeof s === 'string' && s.trim().length > 0
const year = (n: unknown) => Number.isInteger(n) && (n as number) > 1900 && (n as number) < 2100
const keysWithin = (o: object, allowed: string[]) => Object.keys(o).filter((k) => !allowed.includes(k))

describe('events.json', () => {
  it.each(events.map((e, i) => [i, e] as const))('event %i is complete', (_, e) => {
    expect(isDay(e.date), `date "${e.date}" must be YYYY-MM-DD`).toBe(true)
    expect(text(e.title), 'title').toBe(true)
    expect(text(e.venue), 'venue').toBe(true)
    if ('city' in e) expect(text(e.city), 'city').toBe(true)
    if ('note' in e) expect(typeof e.note).toBe('string')
    expect(keysWithin(e, ['date', 'city', 'venue', 'title', 'note'])).toEqual([])
  })

  it('writes names out in full and keeps the city apart from the venue', () => {
    for (const e of events) {
      expect(`${e.title} ${e.venue}`, e.date).not.toMatch(/@|\bTW\b|\bMZH\b/)
      if ('city' in e) expect(e.venue, e.date).not.toContain(`, ${e.city}`)
    }
  })

  it('lists the dates announced for early 2027', () => {
    const at = (date: string) => events.find((e) => e.date === date)
    expect(at('2027-02-20')).toMatchObject({ title: 'Live w/ Aiwa', venue: 'Kőbánya Underground', city: 'Budapest' })
    expect(at('2027-02-12')).toMatchObject({ title: 'Transcendent Waves AV Edition', venue: 'Magyar Zene Háza', city: 'Budapest' })
    expect(at('2027-01-14')).toMatchObject({ title: 'Kontur Electronic Music Festival', venue: 'Koh Phangan' })
  })
})

describe('discography.json', () => {
  it.each(discography.map((r, i) => [i, r] as const))('record %i is complete', (_, r) => {
    expect(year(r.year), 'year').toBe(true)
    expect(text(r.artist) && text(r.title), 'artist and title').toBe(true)
    expect(text(r.label), 'label').toBe(true)
    expect(typeof r.format === 'string' && typeof r.role === 'string').toBe(true)
  })

  it('lists every record once', () => {
    const keys = discography.map((r) => `${r.year} ${r.artist} ${r.title}`)
    expect(new Set(keys).size).toBe(keys.length)
  })
})

describe('filmography.json', () => {
  it.each(filmography.map((f, i) => [i, f] as const))('entry %i is complete', (_, f) => {
    expect(text(f.title) && text(f.type) && text(f.role)).toBe(true)
    expect(f.years.length > 0 && f.years.every(year), 'years').toBe(true)
  })

  it('has the 17 films of Filmography.pdf', () => {
    expect(filmography).toHaveLength(17)
  })
})

describe('prizes.json', () => {
  it.each(prizes.map((p, i) => [i, p] as const))('prize %i is complete', (_, p) => {
    expect(year(p.year) && text(p.title), 'year and title').toBe(true)
    expect(text(p.result) || text(p.work), 'result or work').toBe(true)
  })

  it('has the 17 prizes of Prizes.docx', () => {
    expect(prizes).toHaveLength(17)
  })
})

describe('releases.json', () => {
  // a new release must not break the tests: these are the ones that may never go missing
  it("keeps the six own releases from Zságer's Bandcamp", () => {
    expect(releases.map((r) => r.title)).toEqual(
      expect.arrayContaining(['Aqua Obscura', 'Eternal Beta Mode', 'Exuvia', 'Kráter Session', 'Sacral Design', 'Transcendent Waves at Inota']),
    )
  })

  it('links to the Free Sequence Bandcamp where the release is there, otherwise to his own', () => {
    for (const r of releases) {
      const host = r.slug === 'kr-ter-session' ? 'zsagerbalazs' : 'freesequence'
      expect(r.url, r.slug).toMatch(new RegExp(`^https://${host}\\.bandcamp\\.com/`))
      for (const p of r.physical) expect(p.buyUrl, r.slug).toMatch(new RegExp(`^https://${host}\\.bandcamp\\.com/`))
    }
  })

  it.each(releases.map((r, i) => [i, r] as const))('release %i is complete', (_, r) => {
    expect(text(r.title) && text(r.artist) && text(r.slug)).toBe(true)
    expect(r.url).toMatch(/^https:\/\//)
    expect(r.cover).toMatch(/^https:\/\//)
    expect(isDay(r.date.slice(0, 10)), 'date').toBe(true)
  })
})

describe('release-extras.json', () => {
  it('has an extra for every release and none for unknown slugs', () => {
    expect(Object.keys(extras).sort()).toEqual(releases.map((r) => r.slug).sort())
  })

  it.each(Object.entries(extras as ReleaseExtras))('extra %s is complete', (slug, x) => {
    expect(['LP', 'EP', 'Single', 'Live']).toContain(x.type)
    for (const p of x.press) expect(text(p.quote) && text(p.source), JSON.stringify(p)).toBe(true)
    for (const c of x.credits) expect(text(c.role) && text(c.name), JSON.stringify(c)).toBe(true)
    const ids = (releases as Release[]).filter((r) => r.slug === slug).flatMap((r) => r.physical.map((p) => packageId(p.buyUrl)))
    for (const m of x.mockups) expect(ids).toContain(m.package)
    for (const id of Object.keys(x.copies ?? {})) expect(ids).toContain(id)
  })

  it('points every mockup and audiovisual image at a file in public', () => {
    const images = [...Object.values(extras as ReleaseExtras).flatMap((x) => x.mockups.map((m) => m.image)), ...(av as AvWork[]).flatMap((w) => (w.image ? [w.image] : []))]
    for (const path of images) expect(existsSync('public' + path), path).toBe(true)
  })
})

describe('videos', () => {
  it('has unique 11-character ids', () => {
    const ids = videos.map((v) => v.id)
    for (const id of ids) expect(id).toMatch(/^[\w-]{11}$/)
    expect(new Set(ids).size).toBe(ids.length)
  })

  it('has the three older videos that the feed no longer returns', () => {
    const ids = videos.map((v) => v.id)
    for (const id of ['ckIEIB9EG0w', '-PZRxB7GIms', 'OrrwtmcxdRI']) expect(ids).toContain(id)
  })

  it('groups only ids that exist in videos.json', () => {
    const ids = videos.map((v) => v.id)
    for (const id of [...groups.music, ...groups.live, ...groups.audiovisual, ...groups.lowres, ...Object.keys(groups.titles)]) expect(ids).toContain(id)
  })

  it('shows the 6 music and 5 live videos of Videos.docx', () => {
    const g = groupVideos(videos, groups)
    expect(g.music).toHaveLength(6)
    expect(g.live).toHaveLength(5)
    for (const v of [...g.music, ...g.live, ...g.audiovisual]) expect(text(groups.titles[v.id as keyof typeof groups.titles]), v.id).toBe(true)
  })
})

describe('audiovisual.json', () => {
  it('has the six works, each complete', () => {
    expect(av).toHaveLength(6)
    for (const w of av) {
      expect(text(w.title) && text(w.venue) && year(w.year), JSON.stringify(w)).toBe(true)
      if ('video' in w) expect(videos.map((v) => v.id)).toContain(w.video)
    }
  })
})

describe('site.json', () => {
  it('has a bio with a lead sentence', () => {
    expect(site.bio.length).toBeGreaterThan(0)
    expect(site.bio.every(text)).toBe(true)
  })

  it('uses the decided email', () => {
    expect(site.email).toBe('zsagerbalazs@gmail.com')
  })

  it('lists the footer links in order', () => {
    expect(site.links.map((l) => l.label)).toEqual(['Instagram', 'Facebook', 'TikTok', 'Bandcamp', 'Spotify', 'YouTube'])
    for (const l of site.links) expect(l.href).toMatch(/^https:\/\//)
  })

  it('has the eight pages in the menu', () => {
    expect(site.nav.map((n) => n.href)).toEqual(['/about', '/releases', '/videos', '/audiovisual', '/photography', '/collaborations', '/transcendent-waves', '/dates'])
  })

  it('has a datamosh on/off switch', () => {
    expect(typeof site.datamosh).toBe('boolean')
  })

  it('has labelled links', () => {
    for (const l of [...site.nav, ...site.links]) expect(text(l.label), JSON.stringify(l)).toBe(true)
  })
})

describe('typography', () => {
  it('uses no italics: links are marked by bold alone', () => {
    expect(JSON.stringify([site, projects])).not.toMatch(/<(em|i)>/)
  })
})

describe('about', () => {
  it('opens with the tagline from the 2026 bio', () => {
    expect(site.bio[0]).toBe('⁓ explorer of inner landscapes ⁓')
  })
})
