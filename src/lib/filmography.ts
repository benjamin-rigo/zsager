export interface Film {
  title: string
  years: number[]
  type: string
  role: string
  by?: string
}

export const sortFilms = (films: Film[]) =>
  [...films].sort((a, b) => Math.max(...b.years) - Math.max(...a.years))
