---
slug: storage-meter
title: Storage Meter
name: GlassStorageMeter
file: glass-storage-meter.tsx
kind: news
after: battery
sdk: Meter
---
## decided
What a disk is full of. Progress has one length and no names; a Donut Chart has parts and no limit. This is both.

| Piece | Part |
| --- | --- |
| track, tube, spring, three heights | Progress' own numbers |
| the six colours and grey, the shape of `data`, the look of the names | Chart (`inkOf`, `GlassChartSlice`) |
| sizes in words | `formatFileSize`, as File Upload |
| the figure | `GlassCounter` with `follow` |
| the role, the name, the value | UI SDK's `Meter`, `MeterLabel` |

Glass: the tube alone. Nothing is pressed, so there is no hover, press or focus.
Open, and decided: more than six pieces without a colour of their own become six and "Other", since a seventh colour would be one of the six again (Chart's rule). Every piece that is something is at least 3 px. The room that is left is in the legend with the colour of the track. Too much fills the bar, and the figures say so. A piece that is taken out of `data` runs together before it goes; one that comes grows. A piece keeps its colour for as long as it is there; a new one takes the first that is free. The bar runs from the left in every language, as Progress does. Phone: the names wrap. In a very narrow place the figure goes under the name, and into two lines. Reduced motion: at once. No WebGL2: the same bar in CSS.
## page
```ts
{
    slug: 'storage-meter',
    group: 'components',
    title: 'Storage Meter',
    name: 'GlassStorageMeter',
    description: 'What a disk is full of: one bar in a tube of clear glass with a piece for each thing on it, their names and sizes, and the room that is left.',
    verb: 'Store',
    signature: 'Take one away and its piece runs together, while the others close up after it.',
    hero: 'glass-storage-meter-basic',
    blocks: [
      {
        type: 'when',
        use: [
          'The room on a disk, a phone or an account, and what takes it.',
          'Anything there is so much of: seats in a plan, minutes in a month.',
          'Showing what could be deleted, and how much that would give back.',
        ],
        avoid: [
          'Parts of a whole that has no limit: use Donut Chart.',
          'One reading on a scale: use Gauge, or Battery.',
          'Work that gets done: use Progress.',
        ],
      },
      { type: 'install', item: 'storage-meter' },
      {
        type: 'note',
        text: 'What a screen reader hears comes from UI SDK\'s Meter, so Storage Meter needs `@ui-sdk/core` and `@ui-sdk/react`. The install command adds them at the exact version this was built on: UI SDK is in beta and its API may still change.',
      },
      h('Usage'),
      {
        type: 'code',
        title: 'app.tsx',
        code: `import { GlassStorageMeter } from '@/components/liquid-glass/glass-storage-meter'

<GlassStorageMeter
  label="iPhone"
  max={128e9}
  data={[
    { label: 'Photos', value: 41.2e9 },
    { label: 'Apps', value: 22.8e9 },
    { label: 'Music', value: 6.1e9 },
  ]}
/>`,
      },
      {
        type: 'p',
        text: 'Values are bytes. The colours are Chart\'s six, in the order of `data`: put the largest first. Whatever comes after the sixth is put together as "Other", because a colour that came round again would say that two are one. A piece keeps its colour while others go and come. Give an item a `tone` or a `color` and it has that one for good, and always stands for itself.',
      },
      h('Examples'),
      { type: 'demo', id: 'glass-storage-meter-seats', title: 'Seats, not bytes' },
      {
        type: 'p',
        text: 'However small it is beside the rest, what is there can be seen. More than there is room for fills the bar, and is written as it is. With `tube={false}` the bar has no glass of its own: take that for a list of disks.',
      },
      h('API reference'),
      {
        type: 'props',
        rows: [
          { name: 'data', type: '{ label, value, tone?, color? }[]', required: true, description: 'What it is full of, from the start of the bar on.' },
          { name: 'max', type: 'number', required: true, description: 'How much there is room for.' },
          { name: 'label', type: 'ReactNode', description: 'Its name, over the start of the bar. Without one, give it an `aria-label`.' },
          { name: 'format', type: '(value: number) => string', description: 'How sizes are written. By default as bytes: 41 GB.' },
          { name: 'size', type: "'sm' | 'md' | 'lg'", default: "'md'", description: 'The bar 6, 10 or 16 px thick.' },
          { name: 'showValue', type: 'boolean', default: 'true', description: 'How full it is, over the end of the bar.' },
          { name: 'valueLabel', type: '(used, max) => string', description: 'How that is put, of the two sizes as they are written. By default "41 GB of 128 GB".' },
          { name: 'legend', type: 'boolean', default: 'true', description: 'The names and sizes under the bar.' },
          { name: 'freeLabel', type: 'string | null', default: "'Free'", description: 'What the room that is left is called there; `null` leaves it out.' },
          { name: 'restLabel', type: 'string', default: "'Other'", description: 'What is put together after the sixth is called.' },
          { name: 'emptyLabel', type: 'string', default: "'No data'", description: 'What stands there when `max` is no size.' },
          { name: 'locale', type: 'string', description: 'The language of the sizes. By default the page\'s.' },
          { name: 'tube', type: 'boolean', default: 'true', description: 'The glass tube; `false` leaves the plain bar.' },
          { name: 'className', type: 'string', description: 'On the whole of it: its width, by default that of its place up to 28rem.' },
          { name: '…', type: 'div props', description: 'Every other native prop goes to the root: `id`, `data-*`…' },
        ],
      },
      h('Accessibility'),
      {
        type: 'list',
        items: [
          'The bar is a `meter` with its name and one sentence for its value: "70 GB of 128 GB". The names and sizes under it are a list.',
          'No colour stands alone: the pieces lie in the order of the names. Without the legend, say what is in it somewhere else.',
          'A change is not announced by itself.',
          'With reduced motion the pieces are at once as long as they are.',
        ],
      },
    ],
  },
```
## item
```ts
{ name: 'storage-meter', title: 'GlassStorageMeter', description: 'Store: what a disk is full of, one bar in a tube of clear glass with a piece for each thing on it, their names and sizes, and the room that is left.', entries: [liquid('glass-storage-meter.tsx')], dependencies: ['@ui-sdk/core'] },
```
## change
```ts
{ kind: 'new', page: 'storage-meter', text: 'Storage Meter: what a disk is full of, a piece for each thing on it, their sizes and the room that is left.' },
```
## task
Show how much of the 15 GB of an account is taken by mail, photos and files, and how much is free.
## also
disk usage|disk space|quota|stacked bar|segmented progress|usage meter
## skill
| Store | what takes the room there is, and how much is left | `GlassStorageMeter` | `storage-meter` |
## imports
| `GlassStorageMeter` | `glass-storage-meter` | `data`, `max`, `label`, `format`, `size`, `legend`, `freeLabel`, `valueLabel` |
## agents
- `glass-storage-meter.tsx` (store): on UI SDK's Meter. `layout` says where every piece lies, for the canvas and for the plain bar: change it there. The canvas reads its colours from hidden swatches, because Chart's inks are CSS variables that go by the theme and the glass around. `useGoing` keeps a piece that has left `data` until it has run together.
## index
export { GlassStorageMeter, type GlassStorageMeterItem, type GlassStorageMeterProps } from './glass-storage-meter'
## shared
Nothing changed. Its names look as Chart's legend does (`Sample`, which is not exported): were it, two lines here could go.
## edges
- The value: nothing, too much, less than nothing, no number, one without an end, no room at all; one byte of a hundred gigabytes; forty quick changes of `data`.
- Data: none, twelve, forty, one name twice, colours of your own, very long names, another language.
- In a form, pointer, keyboard, open and close: nothing here is touched.
- Where it stands: by machine in nine places; 320, 90 and 60 px, `w-40`, `w-fit`, on a card.
- Glass and theme: light, dark, on a card over colour; how much of the tube is coloured counted on the picture.
- Motion: a piece that goes and one that comes, measured on the way; it rests; reduced is there at once.
- React and the server: by machine.
## results
check: PASS. consistent: CONSISTENT. tsc: the 2 known errors. hooks: PASS. shoot: ALL PASS (2 demos). edges: ALL PASS. scenes: ALL PASS.
Not tried: Safari, Firefox, a real phone, a screen reader.
Unsure: nothing.
