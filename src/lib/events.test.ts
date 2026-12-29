import { expect, test } from 'vitest'
import { groupEvents, type Event } from './events'

const ev = (date: string, title = date): Event => ({ date, city: 'Budapest', venue: 'Atno', title })

test('an event happening today is upcoming', () => {
  const { upcoming, past } = groupEvents([ev('2026-12-04')], '2026-12-04')
  expect(upcoming.map((e) => e.date)).toEqual(['2026-12-04'])
  expect(past).toEqual([])
})

test('upcoming start with the nearest date', () => {
  const { upcoming } = groupEvents([ev('2026-12-20'), ev('2027-02-01')], '2026-12-04')
  expect(upcoming.map((e) => e.date)).toEqual(['2026-12-20', '2027-02-01'])
})

test('past events grouped by year, newest year and date first', () => {
  const { past } = groupEvents([ev('2024-02-07'), ev('2026-11-28'), ev('2024-12-22'), ev('2026-04-23')], '2026-12-04')
  expect(past.map((g) => g.year)).toEqual([2026, 2024])
  expect(past[0].events.map((e) => e.date)).toEqual(['2026-11-28', '2026-04-23'])
  expect(past[1].events.map((e) => e.date)).toEqual(['2024-12-22', '2024-02-07'])
})

test('no events gives empty groups', () => {
  expect(groupEvents([], '2026-12-04')).toEqual({ upcoming: [], past: [] })
})
