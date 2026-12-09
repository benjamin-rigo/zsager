import releases from '../content/releases.json'
import extras from '../content/release-extras.json'
import { mergeRelease } from './release'
import type { Release, ReleaseExtras } from './types'

export const releaseViews = (releases as Release[])
  .map((r) => mergeRelease(r, (extras as ReleaseExtras)[r.slug]))
  .sort((a, b) => b.date.localeCompare(a.date))
