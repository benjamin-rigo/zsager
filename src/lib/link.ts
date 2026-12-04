export const linkAttrs = (href: string) =>
  /^https?:\/\//.test(href) ? { target: '_blank', rel: 'noopener' } : {}
