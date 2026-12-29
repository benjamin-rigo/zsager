export const linkAttrs = (href: string) =>
  /^https?:\/\//.test(href) ? { target: '_blank', rel: 'noopener' } : {}

export const withBase = (path: string, base: string = import.meta.env.BASE_URL) =>
  path.startsWith('/') && !path.startsWith('//') ? base.replace(/\/$/, '') + path : path

export const thumbUrl = (id: string, size: 'maxresdefault' | 'hqdefault') => `https://i.ytimg.com/vi/${id}/${size}.jpg`

/** Links written into content HTML (site.json) get the same treatment as links in components.
 *  A linked name stays on one line; a longer linked phrase (data-long) wraps like the text around it. */
export const linkHtml = (html: string, base: string = import.meta.env.BASE_URL) =>
  html.replace(/<a href="([^"]+)">([^<]*)/g, (_, href: string, label: string) => {
    const attrs = /^https?:\/\//.test(href) ? `href="${href}" target="_blank" rel="noopener"` : `href="${withBase(href, base)}"`
    return `<a ${attrs}${label.split(/\s+/).length > 3 ? ' data-long' : ''}>${label}`
  })
