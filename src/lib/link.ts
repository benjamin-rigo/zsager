export const linkAttrs = (href: string) =>
  /^https?:\/\//.test(href) ? { target: '_blank', rel: 'noopener' } : {}

export const withBase = (path: string, base: string = import.meta.env.BASE_URL) =>
  path.startsWith('/') && !path.startsWith('//') ? base.replace(/\/$/, '') + path : path

export const thumbUrl = (id: string, size: 'maxresdefault' | 'hqdefault') => `https://i.ytimg.com/vi/${id}/${size}.jpg`

/** Links written into content HTML (site.json) get the same treatment as links in components. */
export const linkHtml = (html: string, base: string = import.meta.env.BASE_URL) =>
  html.replace(/<a href="([^"]+)"/g, (_, href: string) =>
    /^https?:\/\//.test(href) ? `<a href="${href}" target="_blank" rel="noopener"` : `<a href="${withBase(href, base)}"`)
