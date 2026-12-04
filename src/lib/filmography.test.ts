import { expect, test } from 'vitest'
import { sortFilms, type Film } from './filmography'

const film = (title: string, years: number[]): Film => ({ title, years, type: 'Feature film', role: 'Music' })

test('films are sorted by their latest year, newest first', () => {
  const sorted = sortFilms([film('Tower', [2004]), film('CSI', [2004, 2007]), film('Sötét Víz', [2024])])
  expect(sorted.map((f) => f.title)).toEqual(['Sötét Víz', 'CSI', 'Tower'])
})

test('films from the same year keep their file order', () => {
  const sorted = sortFilms([film('A', [2010]), film('B', [2010])])
  expect(sorted.map((f) => f.title)).toEqual(['A', 'B'])
})
