import { XMLParser } from 'fast-xml-parser'
import type { Video } from '../../src/lib/types'

export function parseFeed(xml: string): Video[] {
  const feed = new XMLParser({ ignoreAttributes: false }).parse(xml).feed ?? {}
  const entries = feed.entry ? [feed.entry].flat() : []
  return entries.map((e: any) => ({
    id: e['yt:videoId'],
    title: String(e.title),
    published: String(e.published).slice(0, 10),
    thumb: `https://i.ytimg.com/vi/${e['yt:videoId']}/hqdefault.jpg`,
  }))
}
