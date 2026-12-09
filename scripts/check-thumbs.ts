// YouTube answers a missing maxres preview with 200 and a 120×90 grey image, so onerror never fires: check before the build
import { pathToFileURL } from 'node:url'
import videos from '../src/content/videos.json'
import { thumbUrl } from '../src/lib/link'

export const isPlaceholder = (width: number) => width <= 120

const jpegWidth = (buf: Buffer) => {
  for (let i = 2; i < buf.length - 9; ) {
    const marker = buf[i + 1]
    if (marker >= 0xc0 && marker <= 0xc3) return buf.readUInt16BE(i + 7)
    i += 2 + buf.readUInt16BE(i + 2)
  }
  return 0
}

if (import.meta.url === pathToFileURL(process.argv[1]).href) {
  const missing: string[] = []
  for (const v of videos) {
    const res = await fetch(thumbUrl(v.id, 'maxresdefault'))
    if (!res.ok || isPlaceholder(jpegWidth(Buffer.from(await res.arrayBuffer())))) missing.push(v.id)
  }
  console.log(missing.length ? `no maxres preview, add to video-groups.json lowres: ${JSON.stringify(missing)}` : 'every video has a maxres preview')
}
