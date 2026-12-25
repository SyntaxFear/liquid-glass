---
slug: analog-clock
title: Analog Clock
name: GlassAnalogClock
file: glass-analog-clock.tsx
kind: dates
after: world-clock
sdk: none
---
## decided
What time it is, on a face with hands. World Clock lists several places in rows; Flip Clock is read across a room.

| Piece | Part |
| --- | --- |
| the face | `GlassPanel`, round: glass on the page, a quiet fill on a card |
| the sizes | Gauge's: 68, 96, 132, and any width of yours |
| the hands' tick | the kit's `SPRING`; to another time the plain curve |
| the clock itself | `glass-clock.ts`, shared with Flip Clock |

Left open and decided: numbers only at `lg`, because at 96 px they would be 9 px tall. The second hand is off unless asked for, as in World Clock. With seconds the minute hand creeps, as in life. The marks are drawn in shares of the face, so it grows whole. On its shorter way round the hand never turns more than half a circle. Off screen it looks once a minute, in a hidden tab not at all. Phone: the same. Reduced motion: the hands are simply where they belong. No WebGL2: a frosted face.
## page
```ts
{
    slug: 'analog-clock',
    group: 'components',
    title: 'Analog Clock',
    name: 'GlassAnalogClock',
    description: 'What time it is, on a face with hands: here or anywhere, now or at a moment of yours.',
    verb: 'Go round',
    signature: 'Every hand takes the shorter way to its time, and the second hand ticks.',
    hero: 'glass-analog-clock-basic',
    blocks: [
      {
        type: 'when',
        use: [
          'A widget, a desk or a welcome screen that shows the time.',
          'Two or three places side by side, each with its name.',
          'Showing a moment of yours (`at`): when a call starts.',
        ],
        avoid: [
          'More places than fit in a row: use World Clock.',
          'Read from afar, or to the second: use Flip Clock.',
          'Choosing a time: use Time Picker.',
          'Measuring one: use Stopwatch.',
        ],
      },
      { type: 'install', item: 'analog-clock' },
      {
        type: 'note',
        text: 'The page\'s language comes from UI SDK\'s dates, so Analog Clock needs `@ui-sdk/core` and `@ui-sdk/react`. The install command adds them at the exact version this was built on: UI SDK is in beta and its API may still change.',
      },
      h('Usage'),
      {
        type: 'code',
        title: 'app.tsx',
        code: `import { GlassAnalogClock } from '@/components/liquid-glass/glass-analog-clock'

<GlassAnalogClock seconds aria-label="Local time" />

// Somewhere else, with its name under it:
<GlassAnalogClock label="Tokyo" timeZone="Asia/Tokyo" size="md" />

// A moment of yours, in a width of yours:
<GlassAnalogClock at="2026-10-16T09:00Z" className="w-52" />`,
      },
      {
        type: 'p',
        text: 'The server does not know what time it is where the visitor sits, so a page made there has the face without its hands until it is awake. With `at` and `timeZone` they are there from the start.',
      },
      h('Examples'),
      { type: 'demo', id: 'glass-analog-clock-places', title: 'Three places at one moment' },
      {
        type: 'p',
        text: 'On a card of your own a clock is `bare`: the card is the glass.',
      },
      h('API reference'),
      {
        type: 'props',
        rows: [
          { name: 'at', type: 'Date | number | string', description: 'The moment it shows. By default now, and it goes on. Give a string its zone: `2026-10-16T09:00Z`.' },
          { name: 'timeZone', type: 'string', description: 'Where the clock hangs: an IANA name, `Asia/Tokyo`. By default the visitor\'s own time zone.' },
          { name: 'seconds', type: 'boolean', default: 'false', description: 'Whether it has a second hand.' },
          { name: 'numerals', type: 'boolean', description: 'The hours as numbers, in the language\'s digits. By default at `lg` only.' },
          { name: 'size', type: '\'sm\' | \'md\' | \'lg\'', default: '\'lg\'', description: '68, 96 or 132 px across. A width in `className` wins.' },
          { name: 'variant', type: '\'panel\' | \'bare\'', default: '\'panel\'', description: '`bare` has nothing under the hands, for a card or a panel of your own.' },
          { name: 'label', type: 'ReactNode', description: 'Its name, under it: a city, a person.' },
          { name: 'color', type: 'string', default: '\'#0088ff\'', description: 'The second hand, in any CSS colour.' },
          { name: 'emptyLabel', type: 'string', default: '\'No time\'', description: 'What a screen reader hears where `at` is no moment or the browser does not know the zone. The face then has a dash.' },
          { name: 'locale', type: 'string', description: 'The language of the numbers and of the time that is read out. By default the page\'s.' },
          { name: 'className', type: 'string', description: 'On the whole: its width, with which all of it grows, and its place.' },
          { name: '…', type: 'div props', description: 'Every other native prop goes to the root: `aria-label`, `id`, `data-*`…' },
        ],
      },
      h('Accessibility'),
      {
        type: 'list',
        items: [
          'The time is there in words, in the page\'s language. The hands and the marks are passed over.',
          'It does not speak up when time goes by.',
          'With reduced motion the hands are simply where they belong. Without WebGL2 the face is a frosted one.',
        ],
      },
    ],
  },
```
## item
```ts
{
    name: 'analog-clock',
    title: 'GlassAnalogClock',
    description: 'Go round: what time it is on a glass face with hands, here or in any time zone, now or at a moment of yours; the second hand ticks and every hand takes the shorter way. Needs @ui-sdk/core and @ui-sdk/react.',
    entries: [liquid('glass-analog-clock.tsx')],
    dependencies: ['@ui-sdk/core', '@ui-sdk/react'],
  },
```
## change
```ts
{ kind: 'new', page: 'analog-clock', text: 'Analog Clock: what time it is on a face with hands, here or anywhere, now or at a moment of yours.' },
```
## task
Put a clock with a second hand on our welcome screen, and under it two small ones for Tokyo and New York.
## also
clock face|clock widget|watch face|wall clock|hands
## skill
| Go round | What time it is, on a face with hands | `GlassAnalogClock` | `analog-clock` |
## imports
| `GlassAnalogClock` | `glass-analog-clock` | `at`, `timeZone`, `seconds`, `numerals`, `size`, `variant`, `label`, `color` |
## agents
- `glass-analog-clock.tsx` (go round): each hand is an svg layer as large as the face, turned by CSS `rotate`. Its angle is added up from the last one by the shorter way, starting from `angle % 360`: a browser keeps no fractions of a degree in a number of ten digits. The time comes from `glass-clock.ts` (`useClock`): `null` while nobody knows it yet (the server), `undefined` where there is none.
## index
export { GlassAnalogClock, type GlassAnalogClockProps, type GlassAnalogClockSize } from './glass-analog-clock'
## shared
No shared file is changed. New helper `glass-clock.ts`, for this one and Flip Clock: one timer for the page, the wall clock of a zone, a zone the browser does not know. World Clock has the same functions of its own (`wallOf`, `formatter`); once both branches are in, it could take them from here.
## edges
- The value: `at` as a string, a number, a Date, NaN, no date at all, 1890; sixty quick ones; turned round on the way without a jump; both nights the clocks change.
- Data: a zone that is none, one of 5 h 45, Arabic digits, a very long name.
- In a form, pointer, keyboard, open and close: nothing here is touched.
- Where it stands: by machine in nine places; 320 px, on a card, bare, at `w-60`.
- Glass and theme: light, dark, forced colours looked at; no second pane on a card.
- Motion: ticks a hair past its place and rests on it; reduced has the hands there at once.
- React and the server: by machine; another zone than the server's; a machine that slept five hours is right within a second; one timer for all, none in a hidden tab or once gone.
## results
check: PASS. consistent: CONSISTENT. tsc: the 2 known errors. hooks: PASS. shoot: ALL PASS (2 demos). edges: ALL PASS. scenes: ALL PASS.
Not tried: Safari, Firefox, a real phone, a screen reader, a machine that really slept (its clock was put on by hours).
Unsure: nothing.
