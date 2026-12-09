import type { Video, VideoGroups } from './types'

// a video shows only where it is listed, so a new upload waits until someone files it
export function groupVideos(videos: Video[], groups: VideoGroups) {
  const sorted = [...videos].sort((a, b) => b.published.localeCompare(a.published))
  const pick = (ids: string[]) => sorted.filter((v) => ids.includes(v.id))
  return { music: pick(groups.music), live: pick(groups.live), audiovisual: pick(groups.audiovisual) }
}
