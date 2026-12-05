import { useState } from 'react'

import { GlassEventCalendar, type GlassEventCalendarEvent } from '@/components/liquid-glass/glass-event-calendar'
import { GlassPopoverClose } from '@/components/liquid-glass/glass-popover'
import { GlassSoftButton } from '@/components/liquid-glass/glass-soft-button'

const tones = [
  { value: 'blue', color: 'bg-[#0088ff]' },
  { value: 'green', color: 'bg-[#34c759]' },
  { value: 'orange', color: 'bg-[#ff8d28]' },
  { value: 'red', color: 'bg-[#ff383c]' },
] as const

const bookings: GlassEventCalendarEvent[] = [
  { value: 'yoga', label: 'Yoga, Ines', start: '2026-10-14T08:30', end: '2026-10-14T09:30', tone: 'green' },
  { value: 'choir', label: 'Choir', start: '2026-10-14T10:00', end: '2026-10-14T12:00', tone: 'orange' },
  { value: 'chess', label: 'Chess club', start: '2026-10-14T11:00', end: '2026-10-14T12:30' },
  { value: 'boiler', label: 'Boiler check', start: '2026-10-14T13:00', end: '2026-10-14T13:45', tone: 'red', locked: true },
]

// One day of a hall that is let by the hour, from eight to six. Draw over a free hour: the new booking opens
// at once with its name to be written. What opens is `renderEvent`, your own: a name, a colour, a button that
// takes the event away. The boiler check is `locked`: it opens, but it cannot be moved.
export default function Demo() {
  const [events, setEvents] = useState(bookings)
  const change = (value: string, now: Partial<GlassEventCalendarEvent>) => setEvents((all) => all.map((one) => (one.value === value ? { ...one, ...now } : one)))
  return (
    <GlassEventCalendar
      events={events}
      onEventsChange={setEvents}
      onCreate={(slot) => ({ value: crypto.randomUUID(), label: 'New booking', ...slot })}
      renderEvent={(event) => (
        <div className="flex flex-col gap-3">
          <input
            aria-label="Name"
            value={event.label}
            onChange={(e) => change(event.value, { label: e.target.value })}
            onFocus={(e) => e.target.select()}
            className="h-10 rounded-full bg-current/10 px-4 text-base font-medium outline-none focus-visible:outline-2 focus-visible:outline-[#3291FF]"
          />
          <div role="group" aria-label="Colour" className="flex gap-1">
            {tones.map(({ value, color }) => (
              <GlassSoftButton
                key={value}
                size="lg"
                iconOnly
                className="opacity-100!"
                variant={(event.tone ?? 'blue') === value ? 'quiet' : 'bare'}
                aria-label={value}
                aria-pressed={(event.tone ?? 'blue') === value}
                onClick={() => change(event.value, { tone: value })}
              >
                <span className={`size-5 rounded-full ${color}`} />
              </GlassSoftButton>
            ))}
          </div>
          <div className="grid grid-cols-2 gap-2">
            <GlassPopoverClose onClick={() => setEvents((all) => all.filter((one) => one.value !== event.value))}>Remove</GlassPopoverClose>
            <GlassPopoverClose variant="solid">Done</GlassPopoverClose>
          </div>
        </div>
      )}
      view="day"
      views={['day']}
      from="08:00"
      to="18:00"
      now="2026-10-14T09:40"
      weekStartsOn={1}
      className="h-[34rem] max-w-xl"
    />
  )
}
