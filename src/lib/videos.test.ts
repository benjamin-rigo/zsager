import { expect, test } from 'vitest'
import { groupVideos } from './videos'
import type { Video } from './types'

const v = (id: string, published: string): Video => ({ id, title: id, published, thumb: '' })
const all = [v('old', '2020-01-01'), v('live', '2024-01-01'), v('new', '2026-01-01'), v('av', '2025-01-01'), v('gone', '2023-01-01')]
const g = groupVideos(all, { live: ['live'], audiovisual: ['av'], hidden: ['gone'], lowres: [], titles: {} })

test('ungrouped videos go to music, newest first', () => {
  expect(g.music.map((x) => x.id)).toEqual(['new', 'old'])
})

test('hidden videos appear nowhere', () => {
  expect([...g.music, ...g.live, ...g.audiovisual].some((x) => x.id === 'gone')).toBe(false)
})

test('live and audiovisual get their own lists', () => {
  expect(g.live.map((x) => x.id)).toEqual(['live'])
  expect(g.audiovisual.map((x) => x.id)).toEqual(['av'])
})
