---
slug: world-clock
title: World Clock
name: GlassWorldClock
file: glass-world-clock.tsx
kind: dates
after: stopwatch
sdk: none
---
## decided
What time it is in several places at once, now or at a moment of yours. Time Picker chooses a time; this one is read.

| Piece | Part |
| --- | --- |
| the pane and its rows | `GlassItemGroup`, `GlassItem` |
| the digits | `GlassCounter follow="near"` |
| the sun and the moon | the kit's `Icon` |
| taking a place off | `GlassItem`'s `swipeActions`: the menu, the swipe and the fold are its own |
| the words | `Intl`, in the page's language: the day, the way there, the half of the day |

Left open and decided: no search for a place (that is Time Zone Picker's) and no hands (Analog Clock's). Now it says Today, Tomorrow or Yesterday; at a moment of yours, a day of the week. Day is from six to six, since a zone does not know when the sun rises. The clock is looked at once a second, once for the whole list; the page is drawn again only when the minute has changed. Phone: the same, with Item's swipe. Reduced motion: the digits are simply the new ones. No WebGL2: a frosted pane.
## page
```ts
{
    slug: 'world-clock',
    group: 'components',
    title: 'World Clock',
    name: 'GlassWorldClock',
    description: 'What time it is in several places at once: the hour, the day and how far each is from here. Now, or at a moment of yours.',
    verb: 'Tell',
    signature: 'The hour in every place, and whether they are asleep there.',
    hero: 'glass-world-clock-basic',
    blocks: [
      {
        type: 'when',
        use: [
          'A team, offices or friends in several time zones.',
          'Finding an hour that suits everybody (`at`).',
        ],
        avoid: [
          'Choosing a time: use Time Picker.',
          'The time until something: use Number Ticker with `until`.',
          'What happens at which hour: use Event Calendar.',
        ],
      },
      { type: 'install', item: 'world-clock' },
      {
        type: 'note',
        text: 'The page\'s language comes from UI SDK\'s dates, so World Clock needs `@ui-sdk/core` and `@ui-sdk/react`. The install command adds them at the exact version this was built on: UI SDK is in beta and its API may still change.',
      },
      h('Usage'),
      {
        type: 'code',
        title: 'app.tsx',
        code: `import { GlassWorldClock } from '@/components/liquid-glass/glass-world-clock'

<GlassWorldClock
  aria-label="Our offices"
  cities={[
    { timeZone: 'America/New_York' },
    { timeZone: 'Asia/Kolkata', name: 'Mumbai' },
  ]}
/>

// At a moment of yours, measured from London:
<GlassWorldClock aria-label="The call" at="2026-10-16T09:00Z" home="Europe/London" cities={cities} />`,
      },
      {
        type: 'p',
        text: 'A place is an IANA time zone, and is called after its city unless you give it a `name`. The browser knows every zone\'s summer and winter time, so the weeks in which one place has changed its clocks and another has not are right too. A zone it does not know shows a dash.',
      },
      {
        type: 'p',
        text: 'With `onRemove` every row has a menu, and on a touch screen a swipe, that takes it off the list: give `cities` back without it.',
      },
      h('Examples'),
      { type: 'demo', id: 'glass-world-clock-meeting', title: 'An hour that suits everybody' },
      {
        type: 'p',
        text: 'Drag the slider: `at` moves every place at once, and each says which day it is there.',
      },
      h('API reference'),
      {
        type: 'props',
        rows: [
          { name: 'cities', type: '{ timeZone: string; name?: string }[]', required: true, description: 'The places, in the order they stand in.' },
          { name: 'at', type: 'Date | number | string', description: 'The moment they show. By default now, and it goes on. Give a string its zone: `2026-10-16T09:00Z`.' },
          { name: 'home', type: 'string', description: 'The time zone the others are measured from. By default the visitor\'s own.' },
          { name: 'seconds', type: 'boolean', default: 'false', description: 'Whether the seconds are shown.' },
          { name: 'hour12', type: 'boolean', description: 'Twelve hours twice, or twenty-four. By default as the language has it.' },
          { name: 'onRemove', type: '(city) => void', description: 'Somebody takes a place off the list. Without it the rows have no menu.' },
          { name: 'size', type: '\'sm\' | \'md\' | \'lg\'', default: '\'md\'', description: 'Rows of 48, 56 or 64 px, with a time of 17, 20 or 24 px.' },
          { name: 'variant', type: '\'panel\' | \'bare\'', default: '\'panel\'', description: '`bare` has nothing under it, for a card or a panel of your own.' },
          { name: 'sameLabel / emptyLabel', type: 'string', default: '\'same time\' / \'No places yet\'', description: 'What stands at a place whose clock shows the same, and what stands there without any place.' },
          { name: 'removeLabel / moreLabel', type: 'string', default: '\'Remove\' / \'More\'', description: 'The words of the menu, and the accessible name of its button.' },
          { name: 'locale', type: 'string', description: 'The language of the times and the days. By default the page\'s.' },
          { name: 'className', type: 'string', description: 'On the list: its width (that of its place by default), its corners.' },
          { name: '…', type: 'ul props', description: 'Every other native prop goes to the list: `aria-label`, `id`, `data-*`…' },
        ],
      },
      h('Accessibility'),
      {
        type: 'list',
        items: [
          'It is a list. Each time is read as one, and the way to a place in whole words: +5 hours, 30 minutes.',
          'It does not speak up when a minute has gone by.',
          'The sun and the moon only repeat what the hour says, so a screen reader passes over them.',
          'With reduced motion the digits do not roll. Without WebGL2 the pane is a frosted one.',
        ],
      },
    ],
  },
```
## item
```ts
{
    name: 'world-clock',
    title: 'GlassWorldClock',
    description: 'Tell: what time it is in several places at once, with the day there and how far each is from here, now or at a moment of yours, on rows whose digits roll. Needs @ui-sdk/core and @ui-sdk/react.',
    entries: [liquid('glass-world-clock.tsx')],
    dependencies: ['@ui-sdk/core', '@ui-sdk/react'],
  },
```
## change
```ts
{ kind: 'new', page: 'world-clock', text: 'World Clock: what time it is in several places at once, now or at a moment of yours.' },
```
## task
Show on our contact page what time it is in our three offices and whether that is today or tomorrow there.
## also
time zones|city clock|clocks|local time|meeting planner
## skill
| Tell | What time it is in several places at once, now or at a moment of yours | `GlassWorldClock` | `world-clock` |
## imports
| `GlassWorldClock` | `glass-world-clock` | `cities` (`{ timeZone, name? }`), `at`, `home`, `seconds`, `hour12`, `onRemove`, `variant` |
## agents
- `glass-world-clock.tsx` (tell): GlassItems whose time is in the `actions` slot (`meta` is quiet and small), on GlassCounter's drums. The day and the distance are the difference of two wall clocks at that very moment (`wallOf`), never an offset that is kept: zones change theirs on different days. A zone the browser does not know throws in `Intl`; `formatter` turns that into a dash.
## index
export { GlassWorldClock, type GlassWorldClockCity, type GlassWorldClockProps } from './glass-world-clock'
## shared
`glass-item.tsx`, one line: a row with `actions` and the three dots keeps 3.5rem for its words and not 7, as one with `meta` and the dots does already. Nothing changes for a row that has only one of the two.
## edges
- The value: `at` as a string, a number, a Date, none, no date at all, 1890; forty quick ones; both nights the clocks change, on both sides of the ocean; midnight in twelve and twenty-four hours; a parent that keeps a place that was removed.
- Data: no place, 200, a zone that is none, the same one twice, two names in one zone, very long names, 45 minutes, two days from one end of the earth to the other, Arabic digits, a language with the half of the day first.
- In a form: no field.
- Pointer and finger: the menu; the swipe is Item's.
- Keyboard: a place taken off by the keys, the focus at the next.
- Open and close: Item's menu.
- Where it stands: by machine in nine places; 280 and 320 px, `w-80 rounded-2xl`, bare on a card and in a Dialog.
- Glass and theme: light, dark, by machine without WebGL2.
- Motion: reduced has the new digits at once.
- React and the server: by machine; a clock that jumped by hours (a machine that slept) is right within a second; it looks once a second for the whole list.
## results
check: PASS. consistent: CONSISTENT. tsc: the 2 known errors. hooks: PASS. shoot: ALL PASS (2 demos). edges: ALL PASS. scenes: ALL PASS.
Not tried: Safari, Firefox, a real phone, a screen reader, a machine that really slept (its clock was put on by hours).
Unsure: nothing.
