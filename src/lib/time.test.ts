import { describe, expect, it } from 'vitest'
import { toMs } from './time'

describe('toMs', () => {
  it('reads milliseconds', () => expect(toMs('2000ms')).toBe(2000))
  // the build minifies 2000ms to 2s, which parseFloat alone reads as 2
  it('reads seconds as minified by the build', () => expect(toMs(' 2s')).toBe(2000))
  it('reads fractional seconds', () => expect(toMs('.5s')).toBe(500))
})
