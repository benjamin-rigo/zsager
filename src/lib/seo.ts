import site from '../content/site.json'
import type { Event } from './events'
import type { ReleaseView } from './types'

const pages = site.seo.pages as Record<string, string>

/** The page's own description, by its path without the base ("/about"), else the site's. */
export const pageDescription = (path: string) => pages[path.replace(/\/$/, '') || '/'] ?? site.description

/** Search snippets cut off near 160 characters: end at a word, with an ellipsis. */
export const clip = (text: string, max = 160) => {
  const plain = text.replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim()
  if (plain.length <= max) return plain
  return plain.slice(0, max - 1).replace(/\s+\S*$/, '') + '…'
}

export const artistLd = (url: string, image: string) => ({
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: site.name,
  url,
  image,
  description: site.description,
  jobTitle: 'Producer, live performer, label founder',
  homeLocation: { '@type': 'Place', name: 'Budapest' },
  sameAs: site.links.map((l) => l.href).filter(Boolean),
})

export const albumLd = (r: ReleaseView, url: string) => ({
  '@context': 'https://schema.org',
  '@type': 'MusicAlbum',
  name: r.title,
  url,
  image: r.cover,
  datePublished: r.date,
  byArtist: { '@type': 'Person', name: r.artist },
  numTracks: r.tracks.length,
  sameAs: r.url,
})

export const eventLd = (e: Event) => ({
  '@context': 'https://schema.org',
  '@type': 'MusicEvent',
  name: e.title,
  startDate: e.date,
  eventStatus: 'https://schema.org/EventScheduled',
  location: { '@type': 'Place', name: e.venue, ...(e.city && { address: e.city }) },
  performer: { '@type': 'Person', name: site.name },
})
