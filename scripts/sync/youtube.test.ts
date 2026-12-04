import { readFileSync } from 'node:fs'
import { expect, test } from 'vitest'
import { parseFeed } from './youtube'

const feed = readFileSync(new URL('./fixtures/feed-zagarmusic.xml', import.meta.url), 'utf8')

test('feed gives id, title, date and thumbnail', () => {
  const v = parseFeed(feed)
  expect(v.length).toBeGreaterThan(3)
  expect(v[0]).toMatchObject({
    id: expect.stringMatching(/^[\w-]{11}$/),
    published: expect.stringMatching(/^\d{4}-\d{2}-\d{2}$/),
    thumb: expect.stringContaining('i.ytimg.com'),
  })
  expect(v.map((x) => x.title)).toContain('Zságer Balázs - Alaktalan')
})

test('empty feed gives empty list', () => {
  expect(parseFeed('<feed xmlns="http://www.w3.org/2005/Atom"><title>x</title></feed>')).toEqual([])
})
