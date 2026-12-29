export interface Event {
  date: string
  city?: string
  venue: string
  title: string
  note?: string
}

export function groupEvents(events: Event[], today: string) {
  const upcoming = events.filter((e) => e.date >= today).sort((a, b) => a.date.localeCompare(b.date))
  const past = events.filter((e) => e.date < today).sort((a, b) => b.date.localeCompare(a.date))
  const years = new Map<number, Event[]>()
  for (const e of past) {
    const year = Number(e.date.slice(0, 4))
    years.set(year, [...(years.get(year) ?? []), e])
  }
  return { upcoming, past: [...years].map(([year, events]) => ({ year, events })) }
}
