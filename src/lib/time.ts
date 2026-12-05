export const toMs = (value: string) => {
  const v = value.trim()
  return v.endsWith('ms') ? parseFloat(v) : parseFloat(v) * 1000
}
