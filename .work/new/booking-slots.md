---
slug: booking-slots
title: Booking Slots
name: GlassBookingSlots
file: glass-booking-slots.tsx
kind: dates
after: month-picker
sdk: Calendar
---
## decided
An appointment out of the free ones: the days that have times, and the times of the day beside them. Calendar chooses any day, Time Picker any time; here both are given.

| Piece | Part |
| --- | --- |
| the pane | `GlassCard` with `SURFACE_CARD`, Calendar's own corners and room |
| the month | `GlassCalendar variant="plain"`, days without a time `unavailable`, a blue mark under the chosen day while another is looked at |
| a time | `softButton('lg')`, the chosen one in Calendar's blue |
| the clock | Event Calendar's `clockOf` |
| on their way | `GlassSkeleton` |
| none | `GlassEmptyState size="sm"` |
| more than fit | `GlassScrollArea`, with its fade |
| the pane that grows | `useGrow` |
| the form | a field out of sight, as Signature Pad's; `useReset`, `tellForm`, `useFieldControl`, `useInputShake` |

Left open and decided: the times are strings of the place, with no zone. The arrows move, Enter chooses (a booking is not chosen by going past it). A time that has gone from the list is not chosen any more and not sent, but nobody is told: the list is yours. Morning ends at 12, the afternoon at 17. No "next free day" button: it opens on the first one. Glass: the pane. Phone: under each other, with all the times. Reduced motion: Calendar's; the times only fade. No WebGL2: a frosted pane.
## page
```ts
{
    slug: 'booking-slots',
    group: 'components',
    title: 'Booking Slots',
    name: 'GlassBookingSlots',
    description: 'An appointment out of the free ones. In the month only the days with free times can be pressed, and the times of the day stand beside it. What is chosen stays while you look at other days.',
    verb: 'Book',
    signature: 'A month of free days and the times of each, on one pane: press a day, press a time.',
    hero: 'glass-booking-slots-basic',
    blocks: [
      {
        type: 'when',
        use: [
          'One time out of the free ones: a visit, a table, a class, a call.',
          'Times that need a word: how many places are left, how long it takes.',
        ],
        avoid: [
          'Any day and any time: use Date Picker with `withTime`, or Time Picker.',
          'A week of appointments to look at or to move: use Event Calendar.',
          'A few times of one day: use Choice Card or Toggle Group.',
        ],
      },
      { type: 'install', item: 'booking-slots' },
      {
        type: 'note',
        text: 'The behaviour of the month (the keys, the focus that moves from day to day, and the ARIA) comes from UI SDK\'s Calendar, so Booking Slots needs `@ui-sdk/core` and `@ui-sdk/react`. The install command adds them at the exact version this was built on: UI SDK is in beta and its API may still change.',
      },
      h('Usage'),
      {
        type: 'code',
        title: 'app.tsx',
        code: `import { GlassBookingSlots } from '@/components/liquid-glass/glass-booking-slots'

<GlassBookingSlots
  aria-label="Visit"
  slots={['2026-10-16T09:00', '2026-10-16T09:30', { value: '2026-10-16T10:00', disabled: true }]}
  value={slot}
  onValueChange={setSlot}
/>`,
      },
      {
        type: 'p',
        text: 'A time is a plain string, `"2026-10-16T09:00"`: the day and the clock where the appointment is, with no time zone. Say under the times whose clock it is (`children`), if people book from elsewhere.',
      },
      {
        type: 'p',
        text: 'To fetch the times month by month, use `onMonthChange` and `loading`, and add the new ones to `slots`. The month stays where it was turned to while they come. A time that is no longer in the list is no longer chosen, and a form does not get it.',
      },
      h('Examples'),
      { type: 'demo', id: 'glass-booking-slots-form', title: 'In a form, with words of their own' },
      {
        type: 'p',
        text: 'A `label` stands on the button in place of the time. With `required` the form asks for one before it is sent.',
      },
      h('API reference'),
      {
        type: 'props',
        rows: [
          { name: 'slots', type: '(string | { value, label?, disabled? })[]', description: 'The times, in any order. One that is taken can stand there `disabled`.' },
          { name: 'value', type: 'string | null', description: 'The time that is chosen, `"2026-10-16T09:00"`. `null` is none.' },
          { name: 'defaultValue', type: 'string | null', default: 'null', description: 'What it starts with when it keeps its own value, and goes back to when its form resets.' },
          { name: 'onValueChange', type: '(value: string) => void', description: 'Called with the time that was pressed.' },
          { name: 'loading', type: 'boolean', default: 'false', description: 'The times of the month that is shown are on their way: until it has some, places stand there for them, and its days are dim and not yet said to be taken.' },
          { name: 'onMonthChange', type: '(month: string) => void', description: 'Called with the month that is turned to, `"2026-11"`. Without it the months end where the times do.' },
          { name: 'min / max', type: 'string', description: 'The first and the last day that can be turned to. By default those of the first and the last time.' },
          { name: 'children', type: 'ReactNode', description: 'What stands under the times: whose clock it is, the price.' },
          { name: 'variant', type: '\'glass\' | \'plain\'', default: '\'glass\'', description: '`plain` leaves the glass out, for a panel, a sheet or a dialog of your own.' },
          { name: 'name', type: 'string', description: 'The form gets the value under this name. By default the name of the Field around it.' },
          { name: 'required / disabled / readOnly / form', type: 'boolean / string', description: 'As on a native input.' },
          { name: 'hourCycle', type: '12 | 24', description: 'A 12 or 24 hour clock. By default the language\'s.' },
          { name: 'weekStartsOn', type: '0 … 6', description: 'The day a week begins on, 0 for Sunday. By default the language\'s.' },
          { name: 'locale', type: 'string', description: 'The language of the names and of the clock. By default the page\'s.' },
          { name: 'today', type: 'string', description: 'Today, which has a dot. By default by the visitor\'s own clock.' },
          { name: 'empty', type: 'ReactNode', default: '\'No free times\'', description: 'What stands there when there is no time at all.' },
          { name: 'morningLabel / afternoonLabel / eveningLabel', type: 'string', default: '\'Morning\' / \'Afternoon\' / \'Evening\'', description: 'The words over the times: before noon, from noon, and from 5.' },
          { name: 'dayLabel / chosenLabel', type: 'string', default: '\'Day\' / \'Chosen\'', description: 'The accessible name of the month, and what the blue dot stands for.' },
          { name: 'previousLabel / nextLabel', type: 'string', default: '\'Previous\' / \'Next\'', description: 'The accessible names of the arrows.' },
          { name: 'className', type: 'string', description: 'Its width (`w-full`), its corners and its room (`p-*`). By default as wide as the month and two columns of times.' },
          { name: '…', type: 'div props', description: 'Every other native prop goes to the pane: `id`, `title`, `onBlur`, `data-*`…' },
        ],
      },
      h('Accessibility'),
      {
        type: 'list',
        items: [
          'The month is Calendar\'s: the arrow keys go from day to day, and a day without a time says that it cannot be chosen.',
          'The times are a listbox named by their day, with one tab stop. The arrow keys, Home and End move along it and choose nothing; Enter or Space chooses.',
          'A time that is taken is stepped over. If the one with the focus goes from the list, another has it.',
          'While another day is looked at, the chosen one has a blue dot, which is read out too.',
          'With reduced motion nothing travels. Without WebGL2 it is a plain frosted pane.',
        ],
      },
    ],
  },
```
## item
```ts
{
    name: 'booking-slots',
    title: 'GlassBookingSlots',
    description: 'Book: an appointment out of the free ones, a month in which only the days with free times can be pressed and the times of the day beside it, with loading, limits and a form. Needs @ui-sdk/core and @ui-sdk/react.',
    entries: [liquid('glass-booking-slots.tsx')],
    dependencies: ['@ui-sdk/core', '@ui-sdk/react'],
  },
```
## change
```ts
{ kind: 'new', page: 'booking-slots', text: 'Booking Slots: an appointment out of the free ones, a month of free days with the times of each beside it.' },
```
## task
Let visitors of my clinic's site book a visit: show the free times of the next four weeks and send the one they press.
## also
appointment|booking|scheduler|time slots|reservation|availability
## skill
| Book | One time out of the free ones (a visit, a table, a class), by day | `GlassBookingSlots` | `booking-slots` |
## imports
| `GlassBookingSlots` | `glass-booking-slots` | `slots` (`"2026-10-16T09:00"` or `{ value, label, disabled }`), `value` / `defaultValue` / `onValueChange`, `loading`, `onMonthChange`, `name` |
## agents
- `glass-booking-slots.tsx` (book): GlassCalendar without its glass, and the times of a day in a listbox of soft buttons, on one GlassCard. The day that is looked at is not the value: only a press on a time chooses. The value counts only while its time is in `slots` and free; seen, read out and sent, it is none otherwise. The month that is shown is held here (`month`): never give the calendar a `key`, or it goes back and loses the focus while times are fetched. The two sides wrap by themselves (no container query, which would give the pane no width of its own in a row).
## index
export { GlassBookingSlots, type GlassBookingSlot, type GlassBookingSlotsProps } from './glass-booking-slots'
## shared
none
## edges
- The value: refused, 300 ms late, `null` and another from outside, one that is taken meanwhile and comes back.
- Data: none, 1920, out of order, twice the same, no time at all, midnight, late ones, emptied and filled, the day gone, very long words, Arabic.
- In a form: name, required, reset, Field (label, message, ids), fieldset, sent once, the form's `onChange` once.
- Pointer and finger: press, again, a taken one, a tap at 320 px. Nothing is dragged.
- Keyboard: every key, over taken ones, right to left, one stop, focus kept when its time goes. Letters: none, the times are digits in order.
- Open and close: opens nothing; Escape is the Dialog's.
- Where it stands: by machine in nine places; `w-[44rem]`, `w-full`, 320 px, own padding and corners.
- Glass and theme: light, dark, on a panel (`plain`), forced colours.
- Motion: Calendar's; the times fade.
- React and the server: by machine.
## results
check: PASS. consistent: CONSISTENT. tsc: the 2 known errors. hooks: PASS. shoot: ALL PASS (2 demos). edges: ALL PASS. scenes: ALL PASS. The case of a day whose times had all gone failed on an earlier version (it went back to the first day), and was repaired.
Not tried: Safari, Firefox, a real phone, a screen reader.
After judge-3 (90) and judge-4 (92): a month that is fetched, emptied or added to, with its own cases, which failed before; the fade; the height on a phone; one wide label; the words of one that is off.
Unsure: the many struck-through days are Calendar's own look for a day that cannot be chosen.
