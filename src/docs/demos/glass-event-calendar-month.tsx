import { useState } from 'react'

import { GlassEventCalendar, type GlassEventCalendarEvent } from '@/components/liquid-glass/glass-event-calendar'

const season: GlassEventCalendarEvent[] = [
  { value: 'rehearse', label: 'Rehearsals', start: '2026-10-05', end: '2026-10-09', tone: 'blue' },
  { value: 'posters', label: 'Posters', description: 'Kofi, 200 of them', start: '2026-10-07T10:00', end: '2026-10-07T11:00', tone: 'orange' },
  { value: 'lights', label: 'Lights', start: '2026-10-08T14:00', end: '2026-10-08T17:00', tone: 'orange' },
  { value: 'sound', label: 'Sound', start: '2026-10-08T18:00', end: '2026-10-08T19:30', tone: 'orange' },
  { value: 'opening', label: 'Opening night', description: 'Doors at seven', start: '2026-10-10T19:30', end: '2026-10-10T22:00', tone: 'red' },
  { value: 'tour', label: 'On tour, Ghent', start: '2026-10-15', end: '2026-10-20', tone: 'green' },
  { value: 'truck', label: 'Truck', start: '2026-10-15T07:00', end: '2026-10-15T08:00', tone: 'orange' },
  { value: 'load', label: 'Load in', start: '2026-10-15T13:00', end: '2026-10-15T18:00', tone: 'orange' },
  { value: 'press', label: 'Press, Yuki', start: '2026-10-15T18:30', end: '2026-10-15T19:00' },
  { value: 'supper', label: 'Supper', start: '2026-10-15T20:00', end: '2026-10-15T22:00', tone: 'red' },
  { value: 'rest', label: 'Theatre closed', start: '2026-10-22', end: '2026-10-25', tone: 'neutral' },
  { value: 'reading', label: 'First reading', start: '2026-10-27T11:00', end: '2026-10-27T13:00' },
  { value: 'school', label: 'Schools', start: '2026-10-28T09:30', end: '2026-10-28T11:00', tone: 'red' },
]

// The same calendar at `defaultView="month"`. A long event lies over its days, and carries on in the next week.
// Take one to another day: it keeps its hour. Where a day has more than it has room for, "2 more" opens all of
// it. The number of a day opens that day.
export default function Demo() {
  const [events, setEvents] = useState(season)
  return <GlassEventCalendar defaultView="month" events={events} onEventsChange={setEvents} now="2026-10-15T09:24" weekStartsOn={1} hourCycle={24} />
}
