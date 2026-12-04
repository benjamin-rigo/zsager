import { describe, expect, it } from 'vitest'
import { parseRgb } from './color'

describe('parseRgb', () => {
  it('reads computed rgb() colors as 0–1 channels', () => {
    expect(parseRgb('rgb(0, 0, 0)')).toEqual([0, 0, 0])
    expect(parseRgb('rgb(22, 22, 22)')).toEqual([22 / 255, 22 / 255, 22 / 255])
  })

  it('ignores alpha and accepts space syntax', () => {
    expect(parseRgb('rgba(255, 0, 51, 0.5)')).toEqual([1, 0, 51 / 255])
    expect(parseRgb('rgb(255 0 51)')).toEqual([1, 0, 51 / 255])
  })
})
