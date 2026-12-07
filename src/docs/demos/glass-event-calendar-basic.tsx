import { useState } from 'react'

import { GlassEventCalendar, type GlassEventCalendarEvent } from '@/components/liquid-glass/glass-event-calendar'

const week: GlassEventCalendarEvent[] = [
  { value: 'porto', label: 'Mei is in Porto', start: '2026-10-14', end: '2026-10-16', tone: 'green' },
  { value: 'standup-1', label: 'Stand-up', start: '2026-10-12T09:00', end: '2026-10-12T09:15' },
  { value: 'kickoff', label: 'Kick-off', description: 'Room 2, with the printers', start: '2026-10-12T10:00', end: '2026-10-12T11:30', tone: 'orange' },
  { value: 'kofi', label: 'Call Kofi', start: '2026-10-12T12:00', end: '2026-10-12T13:00' },
  { value: 'dentist', label: 'Dentist', start: '2026-10-13T10:00', end: '2026-10-13T10:45', tone: 'red' },
  { value: 'lunch', label: 'Lunch with Priya', description: 'The place by the canal', start: '2026-10-13T12:30', end: '2026-10-13T14:00', tone: 'green' },
  { value: 'review', label: 'Review', start: '2026-10-14T09:00', end: '2026-10-14T11:00' },
  { value: 'tomas', label: 'Interview, Tomás', start: '2026-10-14T09:30', end: '2026-10-14T10:30', tone: 'orange' },
  { value: 'printer', label: 'Proofs', start: '2026-10-14T11:30', end: '2026-10-14T13:00', tone: 'green' },
  { value: 'standup-2', label: 'Stand-up', start: '2026-10-15T09:00', end: '2026-10-15T09:15' },
  { value: 'budget', label: 'Budget', start: '2026-10-15T10:30', end: '2026-10-15T12:00', tone: 'neutral' },
  { value: 'visit', label: 'Site visit', description: 'Bring boots', start: '2026-10-16T10:00', end: '2026-10-16T13:00', tone: 'orange' },
  { value: 'birthday', label: 'Ana turns 30', start: '2026-10-16T21:00', end: '2026-10-17T01:00', tone: 'red' },
  { value: 'market', label: 'Flower market', start: '2026-10-17T09:30', end: '2026-10-17T11:00', tone: 'green' },
]

// Take an event and carry it to another day or hour: it comes off as glass, and the others make room where it
// would land. Pull its lower edge to make it longer. Press an empty hour, or draw over it, for a new one; press
// an event for its details. From the keyboard: Tab into the days, the arrow keys, Space to lift. (The clock is
// held at a Wednesday in October. Leave `now` out for the real one.)
export default function Demo() {
  const [events, setEvents] = useState(week)
  return (
    <GlassEventCalendar
      events={events}
      onEventsChange={setEvents}
      onCreate={(slot) => ({ value: crypto.randomUUID(), label: 'New event', ...slot })}
      now="2026-10-14T10:24"
      weekStartsOn={1}
      hourCycle={24}
    />
  )
}
