export const linkAttrs = (href: string) =>
  /^https?:\/\//.test(href) ? { target: '_blank', rel: 'noopener' } : {}

export const withBase = (path: string, base: string = import.meta.env.BASE_URL) =>
  path.startsWith('/') && !path.startsWith('//') ? base.replace(/\/$/, '') + path : path
