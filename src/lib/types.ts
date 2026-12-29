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

export type ReleaseType = 'LP' | 'EP' | 'Single' | 'Live'

export interface Credit {
  role: string
  name: string
}

export interface Press {
  quote: string
  source: string
  url?: string
}

export interface ReleaseExtra {
  type: ReleaseType
  spotify?: string
  description?: string[]
  credits: Credit[]
  press: Press[]
  mockups: { package: string; image: string; alt: string }[]
  copies?: Record<string, number>
  /** YouTube id of a video of the release */
  video?: string
}

export type ReleaseView = Omit<Release, 'description'> & ReleaseExtra & { description: string[] }

export interface VideoGroups {
  music: string[]
  live: string[]
  audiovisual: string[]
  lowres: string[]
  crop: Record<string, number>
  titles: Record<string, string>
  /** year of the recording, where the upload is from another year */
  years: Record<string, number>
}

export interface AvWork {
  title: string
  year: number
  venue: string
  with?: string
  /** YouTube id (from videos.json) or, for works only on Vimeo, a Vimeo id */
  video?: string
  vimeo?: string
  image?: string
  alt?: string
}

export type ReleaseExtras = Record<string, ReleaseExtra>

export interface Photo {
  src: string
  alt: string
  width: number
  height: number
}

/** one photo series on the Photography page */
export interface PhotoSeries {
  title: string
  year: number
  photos: Photo[]
}
