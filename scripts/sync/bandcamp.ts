import type { Physical, PhysicalFormat, Release } from '../../src/lib/types'

const FORMATS: Record<string, PhysicalFormat> = {
  VinylFormat: 'vinyl',
  CassetteFormat: 'cassette',
  CDFormat: 'cd',
}

const decode = (s: string) =>
  s.replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&')

export function parseCatalog(html: string): string[] {
  const origin = 'https://freesequence.bandcamp.com'
  const paths = [...html.matchAll(/href="(\/album\/[^"?#]+)"/g)].map((m) => m[1])
  const items = html.match(/data-client-items="([^"]*)"/)
  if (items) {
    for (const item of JSON.parse(decode(items[1])) as { page_url: string }[]) {
      if (item.page_url.startsWith('/album/')) paths.push(item.page_url)
    }
  }
  return [...new Set(paths.map((p) => origin + p))]
}

export function parseAlbum(html: string, url: string): Release {
  const ld = html.match(/<script type="application\/ld\+json">\s*([\s\S]*?)\s*<\/script>/)
  if (!ld) throw new Error(`no album data on ${url}`)
  const j = JSON.parse(ld[1])

  const physical: Physical[] = (j.albumRelease ?? [])
    .filter((r: any) => r.musicReleaseFormat && r.musicReleaseFormat !== 'DigitalFormat' && r.offers)
    .map((r: any) => ({
      format: FORMATS[r.musicReleaseFormat] ?? 'other',
      name: r.name,
      price: Number(r.offers.price),
      currency: r.offers.priceCurrency,
      inStock: r.offers.availability === 'InStock',
      buyUrl: r.offers.url,
    }))

  return {
    slug: new URL(url).pathname.split('/').pop()!,
    url,
    title: j.name,
    artist: j.byArtist?.name ?? '',
    date: new Date(j.datePublished).toISOString().slice(0, 10),
    cover: Array.isArray(j.image) ? j.image[0] : j.image,
    description: j.description ?? '',
    tracks: (j.track?.itemListElement ?? []).map((t: any) => t.item.name),
    physical,
  }
}
