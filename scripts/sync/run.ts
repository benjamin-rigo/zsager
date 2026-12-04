import { existsSync, readFileSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { pathToFileURL } from 'node:url'
import type { Release, Video } from '../../src/lib/types'
import { parseAlbum, parseCatalog } from './bandcamp'
import { parseFeed } from './youtube'

export interface SyncConfig {
  bandcampUrl: string
  youtube: { playlistId: string; channels: { id: string; titleFilter?: string }[]; max: number }
}
type Fetcher = (url: string) => Promise<string>
type Outcome = 'written' | 'unchanged' | 'kept'

const FEED = 'https://www.youtube.com/feeds/videos.xml'
const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms))

async function fetchReleases(fetcher: Fetcher, config: SyncConfig, delayMs: number): Promise<Release[]> {
  const urls = parseCatalog(await fetcher(config.bandcampUrl))
  const releases: Release[] = []
  for (const url of urls) {
    releases.push(parseAlbum(await fetcher(url), url))
    if (delayMs) await sleep(delayMs)
  }
  return releases.sort((a, b) => b.date.localeCompare(a.date))
}

async function fetchVideos(fetcher: Fetcher, config: SyncConfig): Promise<Video[]> {
  const { playlistId, channels, max } = config.youtube
  if (playlistId) return parseFeed(await fetcher(`${FEED}?playlist_id=${playlistId}`)).slice(0, max)
  const all: Video[] = []
  for (const channel of channels) {
    const filter = channel.titleFilter ? new RegExp(channel.titleFilter, 'i') : null
    all.push(...parseFeed(await fetcher(`${FEED}?channel_id=${channel.id}`)).filter((v) => !filter || filter.test(v.title)))
  }
  const unique = [...new Map(all.map((v) => [v.id, v])).values()]
  return unique.sort((a, b) => b.published.localeCompare(a.published)).slice(0, max)
}

async function update(file: string, load: () => Promise<unknown[]>): Promise<Outcome> {
  let data: unknown[]
  try {
    data = await load()
  } catch (error) {
    console.warn(`sync: keeping ${file}: ${(error as Error).message}`)
    return 'kept'
  }
  if (data.length === 0) return 'kept'
  const text = JSON.stringify(data, null, 2) + '\n'
  if (existsSync(file) && readFileSync(file, 'utf8') === text) return 'unchanged'
  writeFileSync(file, text)
  return 'written'
}

export async function sync(fetcher: Fetcher, outDir: string, config: SyncConfig, delayMs = 500) {
  return {
    releases: await update(join(outDir, 'releases.json'), () => fetchReleases(fetcher, config, delayMs)),
    videos: await update(join(outDir, 'videos.json'), () => fetchVideos(fetcher, config)),
  }
}

if (import.meta.url === pathToFileURL(process.argv[1]).href) {
  const config: SyncConfig = JSON.parse(readFileSync(new URL('./config.json', import.meta.url), 'utf8'))
  const fetcher: Fetcher = async (url) => {
    const res = await fetch(url, { headers: { 'user-agent': 'Mozilla/5.0 (site sync)' } })
    if (!res.ok) throw new Error(`${res.status} ${url}`)
    return res.text()
  }
  console.log(await sync(fetcher, new URL('../../src/content/', import.meta.url).pathname, config))
}
