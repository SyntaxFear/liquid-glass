---
slug: battery
title: Battery
name: GlassBattery
file: glass-battery.tsx
kind: news
after: progress-circle
sdk: Meter
---
## decided
How much charge is left. Gauge could say it too, but nobody has to read a battery: it is known at 25 px, in a row or a status bar.

| Piece | Part |
| --- | --- |
| track, tube, colours, spring | Progress Circle's own numbers, imported |
| the figure | `GlassCounter` with `follow` |
| the bolt's coming | the kit's `SPRING`, and the same as a spring on the canvas |
| the role, the name, the value | UI SDK's `Meter`, `MeterLabel` |
| words | `INK`, `QUIET`, 13 px; 20 px at `lg` |

Glass: the tube at `lg` alone, as Progress Circle has it from 48 px on. Nothing is pressed, so there is no hover, press or focus.
Open, and decided: the bolt stands in the middle with a slit round it, so that it is seen on the charge and on the empty part, light and dark. Charging it is never red. What little there is (1 of 100) can be seen. A value past an end is the end: a device that says 101 means full. No reading is a dash, never 0. No loop while it charges: it would run for hours. Phone: the same. Right to left the row turns, the battery does not. Reduced motion: all at once. No WebGL2: the same in plain SVG.
## page
```ts
{
    slug: 'battery',
    group: 'components',
    title: 'Battery',
    name: 'GlassBattery',
    description: 'How much charge is left, as the battery everybody knows: green, red when it is low, and with a bolt while it charges.',
    verb: 'Charge',
    signature: 'The charge runs to its new value on a spring, and the bolt springs onto it.',
    hero: 'glass-battery-basic',
    blocks: [
      {
        type: 'when',
        use: [
          'The charge of a phone, a pair of earphones, a sensor or a car.',
          'A row of devices, each with what is left in it.',
          'A status bar of your own, at 25 px.',
        ],
        avoid: [
          'Any other reading on a scale: use Gauge.',
          'Work that gets done: use Progress Circle.',
          'What a disk is full of: use Storage Meter.',
        ],
      },
      { type: 'install', item: 'battery' },
      {
        type: 'note',
        text: 'What a screen reader hears comes from UI SDK\'s Meter, so Battery needs `@ui-sdk/core` and `@ui-sdk/react`. The install command adds them at the exact version this was built on: UI SDK is in beta and its API may still change.',
      },
      h('Usage'),
      {
        type: 'code',
        title: 'app.tsx',
        code: `import { GlassBattery } from '@/components/liquid-glass/glass-battery'

<GlassBattery value={80} aria-label="Phone, battery" />

<GlassBattery size="lg" value={64} charging label="Phone" />

// What the browser says goes up to 1:
<GlassBattery value={battery.level} max={1} charging={battery.charging} label="This laptop" />`,
      },
      {
        type: 'p',
        text: 'From `low` down, a fifth of `max` unless you say otherwise, it is red, and a screen reader hears "Low". While it charges it is never red.',
      },
      h('Examples'),
      { type: 'demo', id: 'glass-battery-devices', title: 'At the end of a row' },
      {
        type: 'p',
        text: 'The two smaller sizes are plain drawings with no glass of their own, so a list may have hundreds. `value={null}` is no reading: a dash, and `emptyLabel` for a screen reader.',
      },
      h('API reference'),
      {
        type: 'props',
        rows: [
          { name: 'value', type: 'number | null | undefined', description: 'The charge that is left, from 0 to `max`. `null` is no reading: a dash.' },
          { name: 'max', type: 'number', default: '100', description: 'The value when it is full.' },
          { name: 'charging', type: 'boolean', default: 'false', description: 'Whether it is being charged: a bolt stands on it, and it is not red however little there is.' },
          { name: 'low', type: 'number', description: 'From this value down it is red. By default a fifth of `max`; 0 is never.' },
          { name: 'size', type: "'sm' | 'md' | 'lg'", default: "'sm'", description: '25, 44 or 120 px long.' },
          { name: 'label', type: 'ReactNode', description: 'Its name: beside it, and under it at `lg`. Without one, give it an `aria-label`.' },
          { name: 'showValue', type: 'boolean', default: 'true', description: 'The charge in figures, on drums that roll to it (GlassCounter).' },
          { name: 'format', type: 'NumberFormatOptions | (value) => string', description: 'How it is written, to the eye and for a screen reader. By default as a percentage.' },
          { name: 'locale', type: 'string', description: 'The language of the figure. By default the page\'s.' },
          { name: 'chargingLabel / lowLabel / emptyLabel', type: 'string', default: "'Charging' / 'Low' / 'No data'", description: 'What a screen reader hears while it charges, when there is little, and when there is no value.' },
          { name: 'color', type: 'string', default: "'#34c759'", description: 'The charge while it is not low: a hex, `rgb()` or named colour, not a CSS variable.' },
          { name: 'tube', type: 'boolean', default: 'true', description: 'The glass tube at `lg`; `false` leaves the plain battery.' },
          { name: 'className', type: 'string', description: 'On the whole of it: its place. `flex-row-reverse` puts the figure first.' },
          { name: '…', type: 'div props', description: 'Every other native prop goes to the root: `aria-label`, `id`, `data-*`…' },
        ],
      },
      h('Accessibility'),
      {
        type: 'list',
        items: [
          'It is a `meter` with its name and one sentence for its value: "64%, Charging", "12%, Low".',
          'The drawing and the figure are hidden from a screen reader, so nothing is said twice. A change is not announced by itself: where one matters, say it in a Toast.',
          'Red is never alone: the figure and the length say it too.',
          'With reduced motion the charge, the figure and the bolt are there at once.',
        ],
      },
    ],
  },
```
## item
```ts
{ name: 'battery', title: 'GlassBattery', description: 'Charge: how much is left, as a battery that fills in a tube of clear glass, red when it is low and with a bolt while it charges.', entries: [liquid('glass-battery.tsx')], dependencies: ['@ui-sdk/core'] },
```
## change
```ts
{ kind: 'new', page: 'battery', text: 'Battery: how much charge is left, red when it is low and with a bolt while it charges, from 25 px in a row to a large one of glass.' },
```
## task
Show the battery of each of my four sensors at the end of its row, with a bolt on the one that is charging.
## also
charge|battery level|power|charging|battery indicator|low battery
## skill
| Charge | how much charge a device has left | `GlassBattery` | `battery` |
## imports
| `GlassBattery` | `glass-battery` | `value`, `max`, `charging`, `low`, `size`, `label`, `showValue`, `format` |
## agents
- `glass-battery.tsx` (charge): on UI SDK's Meter; its tube, track, colours and spring are imported from `glass-progress-circle.tsx`. `Plain` (SVG) and `Tube` (canvas) draw the same numbers of `SIZES`: change both or neither. The slit round the bolt is cut out of the battery, not drawn in the page's colour. `null`, `undefined` and NaN are no reading and never zero.
## index
export { GlassBattery, type GlassBatteryProps, type GlassBatterySize } from './glass-battery'
## shared
Nothing.
## edges
- The value: null, undefined, NaN, past both ends, 0, 1 of 100, a scale to 1, no scale at all; fifty quick ones; plugged in and out on the way.
- Data: two hundred, a long name at 320 px, Arabic digits, words of yours in place of a percentage.
- In a form, pointer, keyboard, open and close: nothing here is touched.
- Where it stands: by machine in nine places; in a row, on a card.
- Glass and theme: light, dark, on a card over colour; how much of the tube is green or red counted on the picture.
- Motion: it rests once it is there, also while it charges; reduced is there at once.
- React and the server: by machine.
## results
check: PASS. consistent: CONSISTENT. tsc: the 2 known errors. hooks: PASS. shoot: ALL PASS (2 demos). edges: ALL PASS. scenes: ALL PASS.
Not tried: Safari, Firefox, a real phone, a screen reader.
Unsure: nothing.
