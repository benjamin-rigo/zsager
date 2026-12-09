import type { Physical, Release, ReleaseExtra, ReleaseView } from './types'

const paragraphs = (s: string) => s.split(/\r?\n\s*\r?\n/).map((p) => p.trim()).filter(Boolean)

export const mergeRelease = (r: Release, extra?: ReleaseExtra): ReleaseView => ({
  ...r,
  type: 'LP',
  credits: [],
  press: [],
  mockups: [],
  ...extra,
  description: extra?.description ?? paragraphs(r.description),
})

export type ReleaseSection = 'credits' | 'tracklist' | 'editions' | 'press'

export const releaseSections = (r: ReleaseView): ReleaseSection[] =>
  (
    [
      ['credits', r.credits],
      ['tracklist', r.tracks],
      ['editions', r.physical],
      ['press', r.press],
    ] as const
  )
    .filter(([, items]) => items.length > 0)
    .map(([name]) => name)

// the package id in the buy link stays the same when Bandcamp renames an edition
export const packageId = (buyUrl: string) => buyUrl.match(/#(p\d+)/)?.[1] ?? ''

export const editionExtras = (r: ReleaseView, p: Physical) => {
  const id = packageId(p.buyUrl)
  return { mockup: r.mockups.find((m) => m.package === id), copies: r.copies?.[id] }
}
