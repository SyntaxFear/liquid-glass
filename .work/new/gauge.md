---
slug: gauge
title: Gauge
name: GlassGauge
file: glass-gauge.tsx
kind: lists
after: stat
sdk: Meter
---
## decided
A reading on a scale that goes up and down. Progress Circle is work that gets done, Knob a value someone sets; neither has zones, a scale from below zero, a target or "no reading".

| Piece | Part |
| --- | --- |
| track, tube, colours, spring | Progress Circle's own numbers, imported |
| three quarters, open at the bottom; sizes 68 / 96 / 132; the dot of a mark | Knob |
| the figure | `GlassCounter` with `follow` |
| the role, the name, the value | UI SDK's `Meter`, `MeterLabel` |
| words | `INK`, `QUIET`, 13 px and 12 px |

Glass: the tube alone. Nothing is pressed, so there is no hover, press or focus. The tube goes all the way round while the ring is open below: the renderer's lens is a disc with a hole, and it is the same tube as Progress Circle's.
Open, and decided: the fill begins at `min` also when the scale goes below zero (as a thermometer). The colour fades in .15 s, in the tube as in the plain ring, and the fill runs as one length: no piece shows colour before the one ahead of it is full. The zone's name is under the label at every size, so its colour is never alone. A figure that has no room is made smaller, then written short ("1.2M"); a function's text that still has no room is cut at its end, so its digits stay. The dot is larger than Knob's (0.3 of the ring for 0.22), for nothing else tells of it.
## page
```ts
{
    slug: 'gauge',
    group: 'components',
    title: 'Gauge',
    name: 'GlassGauge',
    description: 'A reading on a scale: three quarters of a ring that fill in a tube of clear glass, with the value rolling in the middle. Zones give it a colour and a word, and a dot marks a target.',
    verb: 'Gauge',
    signature: 'The ring runs to the new value on Progress\' spring, and takes the colour of the zone it stands in.',
    hero: 'glass-gauge-basic',
    blocks: [
      {
        type: 'when',
        use: [
          'Something that is measured and goes up and down: a temperature, a charge, a load.',
          'A value that means something by where it lies: normal, high, too much (`zones`).',
          'A few readings side by side that are compared at a glance.',
        ],
        avoid: [
          'Work that gets done, or a goal that fills: use Progress Circle.',
          'A value someone sets: use Knob or Range Slider.',
          'A number that has no scale: use Stat. How it changed over time: use Chart.',
        ],
      },
      { type: 'install', item: 'gauge' },
      {
        type: 'note',
        text: 'What a screen reader hears comes from UI SDK\'s Meter, so Gauge needs `@ui-sdk/core` and `@ui-sdk/react`. The install command adds them at the exact version this was built on: UI SDK is in beta and its API may still change.',
      },
      h('Usage'),
      {
        type: 'code',
        title: 'app.tsx',
        code: `import { GlassGauge } from '@/components/liquid-glass/glass-gauge'

<GlassGauge
  label="Processor"
  value={load}
  format={(value) => \`\${value}%\`}
  zones={[
    { from: 0, label: 'Normal', tone: 'green' },
    { from: 60, label: 'Busy', tone: 'orange' },
    { from: 85, label: 'Too much', tone: 'red' },
  ]}
/>`,
      },
      {
        type: 'p',
        text: 'The track, the tube, the colours and the spring are those of Progress Circle, and it is open at the bottom as Knob is. The ring is parted where a zone begins. The zone\'s name stands under the label, because a colour alone says nothing to many people.',
      },
      h('Examples'),
      { type: 'demo', id: 'glass-gauge-scales', title: 'Scales of their own' },
      {
        type: 'p',
        text: '`min` and `max` may be anything, also below zero, and `showRange` writes them under the ends of the ring. `target` is a dot on the ring. A value past an end fills the ring that far and is still written as it is.',
      },
      { type: 'demo', id: 'glass-gauge-many', title: 'Many, and one without a reading' },
      {
        type: 'p',
        text: 'With `tube={false}` it is a plain ring with no glass, so a page may have hundreds. `value={null}` is no reading: a dash and an empty ring, and `emptyLabel` for a screen reader.',
      },
      h('API reference'),
      {
        type: 'props',
        rows: [
          { name: 'value', type: 'number | null | undefined', description: 'The reading. `null` is none: a dash stands in the middle.' },
          { name: 'min', type: 'number', default: '0', description: 'The value where the ring begins, at the lower left.' },
          { name: 'max', type: 'number', default: '100', description: 'The value where it is full, at the lower right.' },
          { name: 'zones', type: '{ from, label, tone?, color? }[]', description: 'Parts of the scale that mean something. Each begins at `from` and ends where the next begins. `tone` is `blue`, `green`, `orange` or `red`.' },
          { name: 'target', type: 'number', description: 'A value to reach or to keep to: a dot on the ring.' },
          { name: 'targetLabel', type: 'string', default: "'Target'", description: 'What a screen reader calls it.' },
          { name: 'size', type: "'sm' | 'md' | 'lg'", default: "'md'", description: '68, 96 or 132 px across, with the tube.' },
          { name: 'label', type: 'ReactNode', description: 'Its name, under it. Without one, give it an `aria-label`.' },
          { name: 'children', type: 'ReactNode', description: 'What stands in the middle in place of the value.' },
          { name: 'showValue', type: 'boolean', default: 'true', description: 'The value in the middle, on drums that roll to it (GlassCounter).' },
          { name: 'showRange', type: 'boolean', default: 'false', description: '`min` and `max` under the two ends of the ring.' },
          { name: 'format', type: 'NumberFormatOptions | (value) => string', description: 'How values are written, to the eye and for a screen reader. Keep what a function gives short: about eight characters have room, and more is cut at its end. As a percentage it is the way from `min` to `max`.' },
          { name: 'locale', type: 'string', description: 'The language of the figures. By default the page\'s.' },
          { name: 'emptyLabel', type: 'string', default: "'No data'", description: 'What a screen reader hears when there is no value.' },
          { name: 'color', type: 'string', default: "'#3291FF'", description: 'The filled part where no zone says it: a hex, `rgb()` or named colour, not a CSS variable.' },
          { name: 'tube', type: 'boolean', default: 'true', description: 'The glass tube; `false` leaves the plain ring.' },
          { name: 'className', type: 'string', description: 'On the whole of it: its place.' },
        ],
      },
      h('Accessibility'),
      {
        type: 'list',
        items: [
          'It is a `meter` with its name, its range and one sentence for its value: the figure, the zone and the target ("71%, Busy, Target 80%").',
          'The ring, the figure and the range are hidden from a screen reader, so nothing is said twice. A change is not announced by itself: where one matters, say it in a live region or a Toast.',
          'The zone has a word as well as a colour.',
          'With reduced motion the ring and the figure take the new value at once.',
        ],
      },
    ],
  },
```
## item
```ts
{ name: 'gauge', title: 'GlassGauge', description: 'Gauge: a reading on a scale, three quarters of a ring that fill in a tube of clear glass, with zones, a target and the value in the middle.', entries: [liquid('glass-gauge.tsx')], dependencies: ['@ui-sdk/core'] },
```
## change
```ts
{ kind: 'new', page: 'gauge', text: 'Gauge: a reading on a scale of its own, with zones that give it a colour and a word, and a dot for a target.' },
```
## task
Show the server's load on a gauge that turns orange above 60 and red above 85.
## also
meter|dial|speedometer|thermometer|radial gauge|battery level
## skill
| Gauge | a measured value on a scale, with zones | `GlassGauge` | `gauge` |
## imports
| `GlassGauge` | `glass-gauge` | `value`, `min`, `max`, `zones`, `target`, `size`, `label`, `format`, `showRange` |
## agents
- `glass-gauge.tsx` (gauge): a reading on a scale, on UI SDK's Meter. Its tube, track, colours and spring are imported from `glass-progress-circle.tsx`, its three quarters and sizes are Knob's: change them there or not at all. `null`, `undefined` and NaN are no reading and never zero. The zone's word stands with its colour, always. The line of the zone is kept while there is none, so that nothing under it moves.
## index
export { GlassGauge, type GlassGaugeProps, type GlassGaugeSize, type GlassGaugeTone, type GlassGaugeZone } from './glass-gauge'
## shared
`glass-progress-circle.tsx`: `export` before `TRACK`, `TUBE`, `MARGIN`, `FILL`, `FILL_CSS`, `COLOURS`, `share` and `apart`. The Gauge draws the same ring. In a commit of its own ("Shared: …").
The same file, a commit of its own: the plain ring in steps (`segments`) filled in separate islands. It is one length behind the pieces now.
## edges
- The value: null, undefined, NaN, endless, zero, below zero, past both ends, `min = max`, `max < min`: tested. It has no value of its own, so no late or refusing parent.
- Data: no zones, one, 300, two alike, in any order, one with no number; very long words and numbers at 320 px; 200 gauges; Arabic digits, euros in German: tested.
- In a form, pointer and finger, keyboard, open and close: do not apply. Nothing in it is pressed, typed or opened, and it is no tab stop.
- Screen reader: one name, one sentence, nothing twice: tested by the attributes.
- Where it stands: the nine places and eight looks of `edges.cjs`; a narrow flex row with `flex-1`.
- Glass and theme: light, dark, no WebGL2, drawn colour read from the canvas; forced colours by `edges.cjs`.
- Motion: sampled on its way, turned round in the middle, fifty changes in 0.6 s, reduced motion.
- React and the server: `edges.cjs` (server against browser, comes and goes twenty times, StrictMode); id, style, data, class and ref arrive.
## results
CHECK PASS, CONSISTENT, HOOKS PASS, tsc clean. scenes: ALL PASS (54 lines). edges: ALL PASS. shoot: ALL PASS for the three demos, pictures looked at, also beside Progress Circle and Knob in both themes. Progress Circle's own three demos: ALL PASS, and the same pictures as before, but for the one ring that spins.
Failed first and then repaired: "-0" for a small negative reading written in whole numbers; the numbers of the range lay on the rim of the tube. From the judges, each with a case that fails on the version before: the plain ring filled in islands (Progress Circle's in steps too); a long figure was cut at both ends; eight characters at `md` were 10 px; the colour jumped in the tube.
Broken on purpose, and caught: no reading taken for a number; a zone that begins after its own value.
Not tried, for it cannot be here: Safari, Firefox, a real phone, a real screen reader, smoothness on a real screen.
