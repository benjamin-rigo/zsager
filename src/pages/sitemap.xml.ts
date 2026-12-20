import type { APIRoute } from 'astro'
import site from '../content/site.json'
import { releaseViews } from '../lib/releases-data'
import { withBase } from '../lib/link'

export const GET: APIRoute = ({ site: origin }) => {
  const paths = ['/', ...site.nav.map((n) => `${n.href}/`), ...releaseViews.map((r) => `/releases/${r.slug}/`)]
  const urls = paths.map((p) => `  <url><loc>${new URL(withBase(p), origin).href}</loc></url>`).join('\n')
  return new Response(`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`, {
    headers: { 'Content-Type': 'application/xml' },
  })
}
