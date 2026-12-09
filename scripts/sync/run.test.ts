import { mkdtempSync, readFileSync, statSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { expect, test } from 'vitest'
import { sync, type SyncConfig } from './run'

const fixture = (name: string) => readFileSync(new URL(`./fixtures/${name}`, import.meta.url), 'utf8')
const config: SyncConfig = {
  bandcampUrl: 'https://freesequence.bandcamp.com/music',
  youtube: { playlistId: '', channels: [{ id: 'A' }, { id: 'B', titleFilter: 'Alaktalan' }] },
}
const fake = async (url: string) => {
  if (url.endsWith('/music')) return fixture('music.html')
  if (url.includes('aqua-obscura')) return fixture('album-aqua-obscura.html')
  if (/\/(album|track)\//.test(url)) return fixture('album-planctophob-tern.html')
  if (url.includes('feeds/videos.xml')) return fixture('feed-zagarmusic.xml')
  throw new Error(`unexpected ${url}`)
}
const outDir = () => mkdtempSync(join(tmpdir(), 'zsager-sync-'))
const read = (dir: string, f: string) => JSON.parse(readFileSync(join(dir, f), 'utf8'))

test('writes releases newest first and videos', async () => {
  const dir = outDir()
  expect(await sync(fake, dir, config, 0)).toEqual({ releases: 'written', videos: 'written' })
  const releases = read(dir, 'releases.json')
  expect(releases.length).toBeGreaterThan(30)
  const dates = releases.map((r: { date: string }) => r.date)
  expect(dates).toEqual([...dates].sort().reverse())
})

test('keeps existing files when the network fails', async () => {
  const dir = outDir()
  writeFileSync(join(dir, 'releases.json'), '[{"old":true}]')
  writeFileSync(join(dir, 'videos.json'), '[{"old":true}]')
  const result = await sync(async () => { throw new Error('offline') }, dir, config, 0)
  expect(result).toEqual({ releases: 'kept', videos: 'kept' })
  expect(read(dir, 'releases.json')).toEqual([{ old: true }])
  expect(read(dir, 'videos.json')).toEqual([{ old: true }])
})

test('keeps existing releases when the catalog is empty', async () => {
  const dir = outDir()
  writeFileSync(join(dir, 'releases.json'), '[{"old":true}]')
  const empty = async (url: string) => (url.endsWith('/music') ? '<html></html>' : fake(url))
  expect((await sync(empty, dir, config, 0)).releases).toBe('kept')
  expect(read(dir, 'releases.json')).toEqual([{ old: true }])
})

test('second run with same data leaves files untouched', async () => {
  const dir = outDir()
  await sync(fake, dir, config, 0)
  const before = statSync(join(dir, 'releases.json')).mtimeMs
  expect(await sync(fake, dir, config, 0)).toEqual({ releases: 'unchanged', videos: 'unchanged' })
  expect(statSync(join(dir, 'releases.json')).mtimeMs).toBe(before)
})

test('title filter applies only to its own channel, duplicates removed', async () => {
  const dir = outDir()
  await sync(fake, dir, config, 0)
  const videos = read(dir, 'videos.json')
  const all = fixture('feed-zagarmusic.xml').match(/<yt:videoId>/g)!.length
  expect(videos).toHaveLength(all)
  expect(new Set(videos.map((v: { id: string }) => v.id)).size).toBe(videos.length)
})

test('playlist replaces channels when set', async () => {
  const dir = outDir()
  const urls: string[] = []
  const spy = async (url: string) => { urls.push(url); return fake(url) }
  await sync(spy, dir, { ...config, youtube: { ...config.youtube, playlistId: 'PL123' } }, 0)
  const feeds = urls.filter((u) => u.includes('feeds/videos.xml'))
  expect(feeds).toEqual(['https://www.youtube.com/feeds/videos.xml?playlist_id=PL123'])
})

test('videos the feed no longer returns stay, changed titles update', async () => {
  const dir = outDir()
  const old = { id: 'old-video-1', title: 'Old', published: '2020-06-05', thumb: 'https://i.ytimg.com/vi/old-video-1/hqdefault.jpg' }
  await sync(fake, dir, config, 0)
  const first = read(dir, 'videos.json')
  const renamed = { ...first[0], title: 'Stale title' }
  writeFileSync(join(dir, 'videos.json'), JSON.stringify([renamed, ...first.slice(1), old]))
  await sync(fake, dir, config, 0)
  const videos = read(dir, 'videos.json')
  expect(videos.at(-1)).toEqual(old)
  expect(videos[0].title).toBe(first[0].title)
  expect(videos).toHaveLength(first.length + 1)
})
