export type PhysicalFormat = 'vinyl' | 'cassette' | 'cd' | 'other'

export interface Physical {
  format: PhysicalFormat
  name: string
  price: number
  currency: string
  inStock: boolean
  buyUrl: string
}

export interface Release {
  slug: string
  url: string
  title: string
  artist: string
  date: string
  cover: string
  description: string
  tracks: string[]
  physical: Physical[]
}

export interface Video {
  id: string
  title: string
  published: string
  thumb: string
}
