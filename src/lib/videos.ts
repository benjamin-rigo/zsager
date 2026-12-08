import type { Video, VideoGroups } from './types'

export function groupVideos(videos: Video[], groups: VideoGroups) {
  const sorted = [...videos].sort((a, b) => b.published.localeCompare(a.published))
  const pick = (ids: string[]) => sorted.filter((v) => ids.includes(v.id))
  const grouped = [...groups.live, ...groups.audiovisual, ...groups.hidden]
  return {
    music: sorted.filter((v) => !grouped.includes(v.id)),
    live: pick(groups.live),
    audiovisual: pick(groups.audiovisual),
  }
}
