import { describe, expect, it } from 'vitest'
import { linkAttrs } from './link'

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
