// Bandcamp's image CDN sends no CORS header, so WebGL can only read a same-origin copy of each cover.
import { existsSync, mkdirSync, writeFileSync } from 'node:fs'
import releases from '../src/content/releases.json'

const dir = 'public/covers'
mkdirSync(dir, { recursive: true })

for (const r of releases) {
  const file = `${dir}/${r.slug}.jpg`
  if (existsSync(file)) continue
  const res = await fetch(r.cover)
  if (!res.ok) {
    console.warn(`cover ${r.slug}: ${res.status}`)
    continue
  }
  writeFileSync(file, Buffer.from(await res.arrayBuffer()))
}
