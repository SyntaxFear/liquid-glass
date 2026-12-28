---
slug: flip-clock
title: Flip Clock
name: GlassFlipClock
file: glass-flip-clock.tsx
kind: dates
after: analog-clock
sdk: none
---
## decided
What time it is, in digits large enough for the other end of the room. Number Ticker rolls and counts down to a moment; this one tells the time.

| Piece | Part |
| --- | --- |
| the plates | `PLATE`, the kit's small clear thing, `LINE` through the middle |
| the falling half | its own: Web Animations on REEL's curve (GlassCounter's), 500 ms |
| its ground while it falls | the chosen pill's on a plain track (Tabs) |
| the clock itself | `glass-clock.ts`, shared with Analog Clock |

Left open and decided: one plate for two digits, as such clocks have it, so an hour of one digit stands alone. No `variant`: over a picture it goes on a GlassCard, and the plates take its tone. All of it is a share of the width, so any width does. The plates are half clear, so what lies under the falling half ends exactly where that half does. A number that comes while one falls: three times as fast, and then only the last one. AM and PM stand beside the plates, on the side the language has them, never under 12 px. Phone: the same. Reduced motion: the new number at once. No WebGL2: the same, there is none in it.
## page
```ts
{
    slug: 'flip-clock',
    group: 'components',
    title: 'Flip Clock',
    name: 'GlassFlipClock',
    description: 'What time it is, in large digits that fall over: here or anywhere, now or at a moment of yours.',
    verb: 'Fall',
    signature: 'The upper half falls over the middle and brings the new number down.',
    hero: 'glass-flip-clock-basic',
    blocks: [
      {
        type: 'when',
        use: [
          'A screen on a wall, a stand or a desk that is read from afar.',
          'A lock or a welcome screen, over a picture.',
          'The time to the second (`seconds`).',
        ],
        avoid: [
          'The time until something: use Number Ticker with `until`.',
          'A face with hands: use Analog Clock.',
          'Several places in a list: use World Clock.',
          'Measuring a time: use Stopwatch.',
        ],
      },
      { type: 'install', item: 'flip-clock' },
      {
        type: 'note',
        text: 'The page\'s language comes from UI SDK\'s dates, so Flip Clock needs `@ui-sdk/core` and `@ui-sdk/react`. The install command adds them at the exact version this was built on: UI SDK is in beta and its API may still change.',
      },
      h('Usage'),
      {
        type: 'code',
        title: 'app.tsx',
        code: `import { GlassFlipClock } from '@/components/liquid-glass/glass-flip-clock'

<GlassFlipClock seconds aria-label="Local time" />

// Somewhere else, in twenty-four hours, with its name under it:
<GlassFlipClock label="Tokyo" timeZone="Asia/Tokyo" hour12={false} />

// As wide as its place, and as large as that makes it:
<GlassFlipClock className="w-full" />`,
      },
      {
        type: 'p',
        text: 'The server does not know what time it is where the visitor sits, so a page made there has the plates without their numbers until it is awake. With `at` and `timeZone` they are there from the start.',
      },
      h('Examples'),
      { type: 'demo', id: 'glass-flip-clock-wall', title: 'Over a picture' },
      {
        type: 'p',
        text: 'The plates are clear by half. Over a picture put the clock on a GlassCard, and it takes the light or dark tone of that.',
      },
      h('API reference'),
      {
        type: 'props',
        rows: [
          { name: 'at', type: 'Date | number | string', description: 'The moment it shows. By default now, and it goes on. Give a string its zone: `2026-10-16T09:00Z`.' },
          { name: 'timeZone', type: 'string', description: 'Where the clock stands: an IANA name, `Asia/Tokyo`. By default the visitor\'s own time zone.' },
          { name: 'seconds', type: 'boolean', default: 'false', description: 'Whether it has a plate for the seconds.' },
          { name: 'hour12', type: 'boolean', description: 'Twelve hours twice, or twenty-four. By default as the language has it.' },
          { name: 'size', type: '\'sm\' | \'md\' | \'lg\'', default: '\'md\'', description: 'Plates of 56, 80 or 120 px. A width in `className` wins.' },
          { name: 'label', type: 'ReactNode', description: 'Its name, under it: a city, a person.' },
          { name: 'emptyLabel', type: 'string', default: '\'No time\'', description: 'What a screen reader hears where `at` is no moment or the browser does not know the zone. The plates then have a dash.' },
          { name: 'locale', type: 'string', description: 'The language of the digits and of the half of the day. By default the page\'s.' },
          { name: 'className', type: 'string', description: 'On the whole: its width, with which all of it grows, and its place.' },
          { name: '…', type: 'div props', description: 'Every other native prop goes to the root: `aria-label`, `id`, `data-*`…' },
        ],
      },
      h('Accessibility'),
      {
        type: 'list',
        items: [
          'The time is there in words, in the page\'s language. The plates are passed over.',
          'It does not speak up when time goes by.',
          'With reduced motion nothing falls: the new number is simply there.',
        ],
      },
    ],
  },
```
## item
```ts
{
    name: 'flip-clock',
    title: 'GlassFlipClock',
    description: 'Fall: what time it is in large digits on plates whose upper half falls over and brings the new number down, here or in any time zone, now or at a moment of yours. Needs @ui-sdk/core and @ui-sdk/react.',
    entries: [liquid('glass-flip-clock.tsx')],
    dependencies: ['@ui-sdk/core'],
  },
```
## change
```ts
{ kind: 'new', page: 'flip-clock', text: 'Flip Clock: what time it is in large digits that fall over, here or anywhere, now or at a moment of yours.' },
```
## task
Make a full-width clock with seconds for the screen in our lobby, over a photo.
## also
split flap|digital clock|desk clock|flap display|big clock
## skill
| Fall | What time it is, in large digits that fall over | `GlassFlipClock` | `flip-clock` |
## imports
| `GlassFlipClock` | `glass-flip-clock` | `at`, `timeZone`, `seconds`, `hour12`, `size`, `label` |
## agents
- `glass-flip-clock.tsx` (fall): the root is a size container, and every plate one of its own; all lengths are `cqw`. The plates are half clear, so nothing may lie under the falling half: `FRAMES.above` and `.below` cut the numbers under it along its edge as the eye sees it (`EYE`, the perspective). Change the one and the other has to follow. The time comes from `glass-clock.ts`.
## index
export { GlassFlipClock, type GlassFlipClockProps, type GlassFlipClockSize } from './glass-flip-clock'
## shared
No shared file is changed. `glass-clock.ts` is the helper of this one and Analog Clock (see there).
## edges
- The value: `at` as a string, a number, NaN, no date at all; fifty-seven quick ones; there and back again on the way; midnight in twelve and twenty-four hours; both nights the clocks change.
- Data: a zone that is none, one of 5 h 45, Arabic digits, languages with the half of the day before and after, a very long name.
- In a form, pointer, keyboard, open and close: nothing here is touched.
- Where it stands: by machine in nine places; 320 px, on a card over a picture, `w-60`, `w-fit`, `w-full`, a height too low for it.
- Glass and theme: light, dark, on dark glass; no plate moves from AM to PM.
- Motion: the edges under the falling half measured at eight moments; hidden and taken away while it falls; reduced has the number at once.
- React and the server: by machine; another zone than the server's; a machine that slept five hours is right within a second; the seconds rest out of sight.
## results
check: PASS. consistent: CONSISTENT. tsc: the 2 known errors. hooks: PASS. shoot: ALL PASS (2 demos). edges: ALL PASS. scenes: ALL PASS.
Not tried: Safari, Firefox, a real phone, a screen reader, a machine that really slept (its clock was put on by hours).
Unsure: nothing.
