import { expect, test } from 'vitest'
import { sortDiscography, type DiscographyRow } from './discography'

const row = (year: number, title: string): DiscographyRow => ({ year, artist: 'Žagar', title, label: 'Zagarmusic', format: '', role: '' })

test('newest year first, the file order kept within a year', () => {
  const rows = [row(2019, 'a'), row(2026, 'b'), row(2019, 'c'), row(2026, 'd')]
  expect(sortDiscography(rows).map((r) => r.title)).toEqual(['b', 'd', 'a', 'c'])
})
