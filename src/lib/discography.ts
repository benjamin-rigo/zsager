export interface DiscographyRow {
  year: number
  artist: string
  title: string
  label: string
  format: string
  role: string
}

export const sortDiscography = (rows: DiscographyRow[]) => [...rows].sort((a, b) => b.year - a.year)
