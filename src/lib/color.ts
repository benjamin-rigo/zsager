export const parseRgb = (css: string) =>
  css.match(/[\d.]+/g)!.slice(0, 3).map((v) => Number(v) / 255)
