import type { PhysicalFormat, Release } from './types'

export interface DiscographyRow {
  year: number | null
  artist: string
  title: string
  label: string
  format: string
  role: string
  url?: string
}

const FORMAT_LABEL: Record<PhysicalFormat, string> = { vinyl: 'Vinyl', cassette: 'Cassette', cd: 'CD', other: 'Other' }

// the label's feed also carries other artists; Zságer's own releases name him in the artist field
export const OWN_ARTIST = /Zs[aá]ger/i

export const ownReleases = (releases: Release[]) => releases.filter((r) => OWN_ARTIST.test(r.artist))

export const releaseFormats = (r: Release) => [...r.physical.map((p) => FORMAT_LABEL[p.format]), 'Digital'].join(', ')

const stripArtist = (title: string, artist: string) =>
  title.startsWith(artist) ? title.slice(artist.length).replace(/^\s*[-–]\s*/, '') : title

export function buildDiscography(releases: Release[], extra: DiscographyRow[], artistMatch: RegExp): DiscographyRow[] {
  const fromBandcamp = releases
    .filter((r) => artistMatch.test(r.artist))
    .map((r) => ({
      year: Number(r.date.slice(0, 4)),
      artist: r.artist,
      title: stripArtist(r.title, r.artist),
      label: 'Free Sequence',
      format: releaseFormats(r),
      role: 'Composer, producer',
      url: r.url,
    }))
  return [...fromBandcamp, ...extra].sort((a, b) => (b.year ?? -Infinity) - (a.year ?? -Infinity))
}
