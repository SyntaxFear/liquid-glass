<!-- Generated from src/docs/content.ts by scripts/ai-files.ts. Do not edit by hand. -->

# GlassGauge

> A reading on a scale: three quarters of a ring that fill in a tube of clear glass, with the value rolling in the middle. Zones give it a colour and a word, and a dot marks a target.

```tsx
'use client'

import { useState } from 'react'

import { GlassGauge } from '@/components/liquid-glass/glass-gauge'
import { GlassToggleGroup, GlassToggleGroupItem } from '@/components/liquid-glass/glass-toggle-group'

const work = { idle: 12, export: 71, render: 94 }

// Give the computer more to do: the ring runs to the new load on the spring of Progress, and the number
// rolls. The ring is parted where a zone begins; as the load comes into the next one the colour changes, and
// so does the word under the name.
export default function Demo() {
  const [doing, setDoing] = useState<keyof typeof work>('export')
  return (
    <div className="flex flex-col items-center gap-6">
      <GlassGauge
        size="lg"
        label="Processor"
        value={work[doing]}
        format={(value) => `${value}%`}
        showRange
        zones={[
          { from: 0, label: 'Normal', tone: 'green' },
          { from: 60, label: 'Busy', tone: 'orange' },
          { from: 85, label: 'Too much', tone: 'red' },
        ]}
      />
      <GlassToggleGroup deselectable={false} aria-label="What it does" value={doing} onValueChange={(next) => next && setDoing(next)}>
        <GlassToggleGroupItem value="idle">Idle</GlassToggleGroupItem>
        <GlassToggleGroupItem value="export">Export</GlassToggleGroupItem>
        <GlassToggleGroupItem value="render">Render</GlassToggleGroupItem>
      </GlassToggleGroup>
    </div>
  )
}
```

**Use it for**

- Something that is measured and goes up and down: a temperature, a charge, a load.
- A value that means something by where it lies: normal, high, too much (`zones`).
- A few readings side by side that are compared at a glance.

**Not for**

- Work that gets done, or a goal that fills: use Progress Circle.
- A value someone sets: use Knob or Range Slider.
- A number that has no scale: use Stat. How it changed over time: use Chart.

```bash
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/gauge.json
```

The code on this page also uses Toggle Group:

```bash
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/toggle-group.json
```

> What a screen reader hears comes from UI SDK's Meter, so Gauge needs `@ui-sdk/core` and `@ui-sdk/react`. The install command adds them at the exact version this was built on: UI SDK is in beta and its API may still change.

## Usage

```tsx
import { GlassGauge } from '@/components/liquid-glass/glass-gauge'

<GlassGauge
  label="Processor"
  value={load}
  format={(value) => `${value}%`}
  zones={[
    { from: 0, label: 'Normal', tone: 'green' },
    { from: 60, label: 'Busy', tone: 'orange' },
    { from: 85, label: 'Too much', tone: 'red' },
  ]}
/>
```

The track, the tube, the colours and the spring are those of Progress Circle, and it is open at the bottom as Knob is. The ring is parted where a zone begins. The zone's name stands under the label, because a colour alone says nothing to many people.

## Examples

### Scales of their own

```tsx
'use client'

import { useState } from 'react'

import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassGauge } from '@/components/liquid-glass/glass-gauge'

// Three scales of their own. Outside goes from 20 below zero to 40 above. The oven has a target, the dot on
// its ring: press Heat and watch the fill come up to it. The tank is written with its unit, in the
// language of the page.
export default function Demo() {
  const [oven, setOven] = useState(120)
  return (
    <div className="flex flex-col items-center gap-8">
      <div className="flex flex-wrap justify-center gap-x-8 gap-y-6">
        <GlassGauge label="Outside" min={-20} max={40} value={-6} format={{ style: 'unit', unit: 'celsius' }} color="#34c759" showRange />
        <GlassGauge label="Oven" min={50} max={250} value={oven} target={200} format={(value) => `${value}°`} color="#ff8d28" showRange />
        <GlassGauge label="Tank" max={60} value={38} format={{ style: 'unit', unit: 'liter' }} showRange />
      </div>
      <GlassButton onClick={() => setOven(oven >= 200 ? 50 : oven + 40)}>{oven >= 200 ? 'Let it cool' : 'Heat'}</GlassButton>
    </div>
  )
}
```

`min` and `max` may be anything, also below zero, and `showRange` writes them under the ends of the ring. `target` is a dot on the ring. A value past an end fills the ring that far and is still written as it is.

### Many, and one without a reading

```tsx
import { GlassGauge } from '@/components/liquid-glass/glass-gauge'
import { GlassPanel } from '@/components/liquid-glass/glass-panel'

const sensors = [
  { name: 'Hall', charge: 88 },
  { name: 'Kitchen', charge: 64 },
  { name: 'Garden', charge: 23 },
  { name: 'Garage', charge: 7 },
  { name: 'Attic', charge: null },
]

// Many in one pane: `sm` with `tube={false}` is a plain ring, light enough for hundreds. The attic has not
// said anything yet, so it shows a dash and an empty ring, which is not the same as zero.
export default function Demo() {
  return (
    <GlassPanel className="flex w-full max-w-lg flex-wrap justify-center gap-x-6 gap-y-5 p-6">
      {sensors.map(({ name, charge }) => (
        <GlassGauge
          key={name}
          size="sm"
          tube={false}
          label={name}
          value={charge}
          format={{ style: 'percent' }}
          emptyLabel="Not heard from"
          zones={[
            { from: 0, label: 'Change it', tone: 'red' },
            { from: 15, label: 'Low', tone: 'orange' },
            { from: 30, label: 'Good', tone: 'green' },
          ]}
        />
      ))}
    </GlassPanel>
  )
}
```

This example also uses Card:

```bash
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/card.json
```

With `tube={false}` it is a plain ring with no glass, so a page may have hundreds. `value={null}` is no reading: a dash and an empty ring, and `emptyLabel` for a screen reader.

## API reference

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value` | `number \| null \| undefined` | — | The reading. `null` is none: a dash stands in the middle. |
| `min` | `number` | `0` | The value where the ring begins, at the lower left. |
| `max` | `number` | `100` | The value where it is full, at the lower right. |
| `zones` | `{ from, label, tone?, color? }[]` | — | Parts of the scale that mean something. Each begins at `from` and ends where the next begins. `tone` is `blue`, `green`, `orange` or `red`. |
| `target` | `number` | — | A value to reach or to keep to: a dot on the ring. |
| `targetLabel` | `string` | `'Target'` | What a screen reader calls it. |
| `size` | `'sm' \| 'md' \| 'lg'` | `'md'` | 68, 96 or 132 px across, with the tube. |
| `label` | `ReactNode` | — | Its name, under it. Without one, give it an `aria-label`. |
| `children` | `ReactNode` | — | What stands in the middle in place of the value. |
| `showValue` | `boolean` | `true` | The value in the middle, on drums that roll to it (GlassCounter). |
| `showRange` | `boolean` | `false` | `min` and `max` under the two ends of the ring. |
| `format` | `NumberFormatOptions \| (value) => string` | — | How values are written, to the eye and for a screen reader. Keep what a function gives short: about eight characters have room, and more is cut at its end. As a percentage it is the way from `min` to `max`. |
| `locale` | `string` | — | The language of the figures. By default the page's. |
| `emptyLabel` | `string` | `'No data'` | What a screen reader hears when there is no value. |
| `color` | `string` | `'#3291FF'` | The filled part where no zone says it: a hex, `rgb()` or named colour, not a CSS variable. |
| `tube` | `boolean` | `true` | The glass tube; `false` leaves the plain ring. |
| `className` | `string` | — | On the whole of it: its place. |

## Accessibility

- It is a `meter` with its name, its range and one sentence for its value: the figure, the zone and the target ("71%, Busy, Target 80%").
- The ring, the figure and the range are hidden from a screen reader, so nothing is said twice. A change is not announced by itself: where one matters, say it in a live region or a Toast.
- The zone has a word as well as a colour.
- With reduced motion the ring and the figure take the new value at once.

Source: https://liquidglasskit.vercel.app/docs/gauge
