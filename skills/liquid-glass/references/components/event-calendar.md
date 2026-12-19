<!-- Generated from src/docs/content.ts by scripts/ai-files.ts. Do not edit by hand. -->

# GlassEventCalendar

> Appointments over a day, a week or a month, or in a list. Take one and it comes off the page as a pane of glass, while the others make room where it would land; draw over an empty hour to make a new one.

```tsx
'use client'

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
```

**Use it for**

- Things that have a time and a length: meetings, shifts, bookings of a room, lessons.
- Where people move and stretch them by hand, and see at once what overlaps.
- A timetable that is only read (`events` alone): nothing can be moved then, and each event still opens.

**Not for**

- Choosing a day or a range: use Calendar, or Date Picker in a form.
- Things to do that have no hour: use Kanban or Sortable List.
- What has happened, in order: use Timeline.

```bash
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/event-calendar.json
```

> The details that open (their place, the focus, Escape, the ARIA) come from UI SDK's Popover, the views from its segmented control and the arithmetic of days from its date functions, so Event Calendar needs `@ui-sdk/core` and `@ui-sdk/react`. The hours, the drag and the keys are the kit's own. The install command adds the packages at the exact version this was built on: UI SDK is in beta and its API may still change.

## Usage

```tsx
import { GlassEventCalendar, type GlassEventCalendarEvent } from '@/components/liquid-glass/glass-event-calendar'

const [events, setEvents] = useState<GlassEventCalendarEvent[]>([
  { value: 'dentist', label: 'Dentist', start: '2026-10-13T10:00', end: '2026-10-13T10:45', tone: 'red' },
  { value: 'porto', label: 'Mei is in Porto', start: '2026-10-14', end: '2026-10-16', tone: 'green' }, // whole days
])

<GlassEventCalendar
  events={events}
  onEventsChange={setEvents}
  onEventChange={(event) => save(event)}
  onCreate={(slot) => ({ value: crypto.randomUUID(), label: 'New event', ...slot })}
/>
```

`start` and `end` are plain strings, `"2026-10-14T09:00"`: what someone reads off their own wall. There is no time zone in them, and the calendar converts nothing. An event at nine is at nine for everybody who looks, and on the night the clocks change an hour is still an hour tall. If your server keeps moments in UTC, bring them into the visitor's zone before you hand them over, and back when you save. Without a time an event is on whole days, and its `end` is the last of them.

Events of your own (`events`) can be moved once your code hears of it: with `onEventsChange` (all of them) or `onEventChange` (the one). Those the calendar keeps itself (`defaultEvents`) always can, unless it is `readOnly`. In the agenda, and in a month narrower than 640 px, events only open. They go by quarters of an hour (`step`), from the hours up to the whole days and down again, and their lower edge makes them longer. Give the changed events back at once and send them to your server after; a change that is not taken within a tenth of a second goes back. Where events overlap they stand side by side, and one that ends after midnight goes on in the next day.

With `onCreate` an empty place makes an event: press it for an hour, draw over it for as long as you like, or hold a finger on it. Return the new event and it is added and opened. Return nothing, and the slot is yours: open a form, and add the event when it is filled in.

## Examples

### A month

```tsx
'use client'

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
```

In a month an event moves by days and keeps its hour. As many show as a day has room for; the rest are behind `3 more`. In a place narrower than 640 px a month is Calendar with dots over the list of the chosen day, and a week is one of its days under a row of seven.

### Your own details, and hours that end

```tsx
'use client'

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
            className="h-10 rounded-full bg-current/5 px-4 text-base font-medium outline-none"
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
```

This example also uses Popover:

```bash
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/popover.json
```

`renderEvent` is what an event opens: anything, on the glass of Popover, so soft fills and no glass buttons in it. A `GlassPopoverClose` closes it. `from` and `to` are the hours that show; an event outside them makes the day longer, so none is ever out of sight. `views={['day']}` leaves the choice of views out.

## API reference

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `events` | `GlassEventCalendarEvent[]` | — | The events, in any order, when they are yours to keep. Without a handler for changes they can only be read. |
| `defaultEvents` | `GlassEventCalendarEvent[]` | — | The events at first, when the calendar keeps them itself. |
| `onEventsChange` | `(events) => void` | — | Called with all the events after one was moved, stretched or made. |
| `onEventChange` | `(event, was) => void` | — | Called with the one that was moved or stretched, as it is now and as it was: for your server. |
| `onCreate` | `({ start, end }) => event \| void` | — | Lets an empty place make an event. Return it to have it added and opened. |
| `renderEvent` | `(event) => ReactNode` | — | What an event opens. By default its name, when it is, and its `description`. |
| `event value` | `string` | — | Its own among all the events. |
| `event label` | `string` | — | Its name. |
| `event start` | `string` | — | `"2026-10-14T09:00"`, or `"2026-10-14"` for whole days. |
| `event end` | `string` | — | A time, or the last of its whole days. By default an hour later, or the same day. `24:00` is midnight. |
| `event tone` | `'neutral' \| 'blue' \| 'green' \| 'orange' \| 'red'` | `'blue'` | Its colour. |
| `event description` | `ReactNode` | — | A second line in its details: a place, who comes. |
| `event locked` | `boolean` | `false` | It opens, but it cannot be moved or stretched. |
| `view / defaultView / onViewChange` | `'day' \| 'week' \| 'month' \| 'agenda'` | `'week'` | How much shows. |
| `views` | `GlassEventCalendarView[]` | `all` | The views to choose from, in order. With one there is no choice. |
| `date / defaultDate / onDateChange` | `string` | — | The day that shows, or one of the week or month that does, `"2026-10-14"`. By default today. |
| `from / to` | `string` | `'00:00' / '24:00'` | The first and the last hour of a day. An event outside them makes the day longer. |
| `step` | `number` | `15` | The minutes from one step to the next, for what is moved, stretched and drawn. |
| `weekStartsOn` | `number` | — | The first day of the week, 0 for Sunday. By default the language's. |
| `hourCycle` | `12 \| 24` | — | A 12 or 24 hour clock. By default the language's. |
| `locale` | `string` | — | The language of the days and the clock. By default the page's. |
| `now` | `string` | — | What time it is, `"2026-10-14T10:24"`: where the red line is, and which day is today. By default the visitor's own clock, minute by minute. |
| `readOnly` | `boolean` | `false` | Nothing can be moved or made. The events still open. |
| `labels` | `Partial<GlassEventCalendarLabels>` | — | The calendar's own words, in your language: `today`, `previous`, `next`, `view`, `day`, `week`, `month`, `agenda`, `allDay`, `newEvent`, `more`, `empty`, and what a screen reader hears of a move (`help`, `lifted`, `moved`, `dropped`, `cancelled`). |
| `className` | `string` | — | On the whole: its height (`h-[38rem]` by default; with `flex-1` in a column, the room there is), its width, and how tall an hour is (`[--hour:4rem]`; 3.25rem). |
| `…` | `HTMLAttributes` | — | The props of a `div`. |

## Accessibility

- The days are a grid with one stop of the Tab key. Up and down go through a day, from its events to the half hours nothing is on; left and right go to the same time on another day, and on into the next week. Home and End go to the ends of the week, or to the first and the last of a day or a list; Page Up and Page Down a page back and on, also where nothing is on it.
- Enter opens an event, or makes one in an empty place. Space lifts an event: then the arrow keys move it, with Shift its end, Space lets it go and Escape puts it back. Everything a hand can do has a key.
- An event is read with its name, its day and its time, and every step of a move is read out. Its colour is never the only sign.
- A finger lifts an event after it has rested on it for a fifth of a second; one that moves sooner scrolls.
- With reduced motion nothing travels: what is let go is in its place, and the weeks only fade. Without WebGL2 the panel under the days and the held event are plain and frosted.

Source: https://liquidglasskit.vercel.app/docs/event-calendar
