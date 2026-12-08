import type { Release, ReleaseExtra, ReleaseView } from './types'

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
