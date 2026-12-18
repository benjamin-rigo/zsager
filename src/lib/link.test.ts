import { describe, expect, it } from 'vitest'
import { linkAttrs, linkHtml, thumbUrl, withBase } from './link'

describe('linkAttrs', () => {
  it('opens http and https links in a new tab', () => {
    expect(linkAttrs('https://zsager.bandcamp.com')).toEqual({ target: '_blank', rel: 'noopener' })
    expect(linkAttrs('http://example.com')).toEqual({ target: '_blank', rel: 'noopener' })
  })

  it('keeps internal, anchor and mailto links in the same tab', () => {
    expect(linkAttrs('/about')).toEqual({})
    expect(linkAttrs('#contact')).toEqual({})
    expect(linkAttrs('mailto:a@b.c')).toEqual({})
  })
})

describe('withBase', () => {
  it('prefixes root-relative paths with the base', () => {
    expect(withBase('/about', '/zsager/')).toBe('/zsager/about')
    expect(withBase('/', '/zsager')).toBe('/zsager/')
    expect(withBase('/images/a.jpg', '/')).toBe('/images/a.jpg')
  })

  it('leaves external, anchor and mailto links alone', () => {
    expect(withBase('https://x.com', '/zsager/')).toBe('https://x.com')
    expect(withBase('#contact', '/zsager/')).toBe('#contact')
    expect(withBase('mailto:a@b.c', '/zsager/')).toBe('mailto:a@b.c')
  })
})

it('thumbUrl builds the YouTube preview address in the asked size', () => {
  expect(thumbUrl('-PZRxB7GIms', 'maxresdefault')).toBe('https://i.ytimg.com/vi/-PZRxB7GIms/maxresdefault.jpg')
  expect(thumbUrl('-PZRxB7GIms', 'hqdefault')).toBe('https://i.ytimg.com/vi/-PZRxB7GIms/hqdefault.jpg')
})

describe('linkHtml', () => {
  it('prefixes internal links in content HTML with the base path', () => {
    expect(linkHtml('see <a href="/releases/aqua-obscura/">it</a>', '/zsager/')).toBe('see <a href="/zsager/releases/aqua-obscura/">it</a>')
  })
  it('opens external links in a new tab, like linkAttrs', () => {
    expect(linkHtml('<a href="https://www.imdb.com/name/nm1927157/">x</a>', '/zsager/')).toBe('<a href="https://www.imdb.com/name/nm1927157/" target="_blank" rel="noopener">x</a>')
  })
  it('leaves text without links alone', () => {
    expect(linkHtml('plain <em>text</em>', '/zsager/')).toBe('plain <em>text</em>')
  })
})
