<!-- Generated from src/docs/content.ts by scripts/ai-files.ts. Do not edit by hand. -->

# GlassBattery

> How much charge is left, as the battery everybody knows: green, red when it is low, and with a bolt while it charges.

```tsx
'use client'

import { useEffect, useState } from 'react'

import { GlassBattery } from '@/components/liquid-glass/glass-battery'
import { GlassButton } from '@/components/liquid-glass/glass-button'

// Plug it in: the bolt springs onto the battery, the red goes, and the charge runs up. Unplug it and it runs down
// again. The number rolls with it.
export default function Demo() {
  const [charging, setCharging] = useState(false)
  const [level, setLevel] = useState(18)
  useEffect(() => {
    if (level === (charging ? 100 : 18)) return
    const id = setTimeout(() => setLevel(charging ? Math.min(100, level + 6) : Math.max(18, level - 4)), 800)
    return () => clearTimeout(id)
  }, [charging, level])
  return (
    <div className="flex flex-col items-center gap-6">
      <GlassBattery size="lg" value={level} charging={charging} label={charging ? (level === 100 ? 'Charged' : 'Charging') : 'On battery'} />
      <GlassButton onClick={() => setCharging(!charging)}>{charging ? 'Unplug' : 'Plug in'}</GlassButton>
    </div>
  )
}
```

**Use it for**

- The charge of a phone, a pair of earphones, a sensor or a car.
- A row of devices, each with what is left in it.
- A status bar of your own, at 25 px.

**Not for**

- Any other reading on a scale: use Gauge.
- Work that gets done: use Progress Circle.
- What a disk is full of: use Storage Meter.

```bash
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/battery.json
```

The code on this page also uses Button:

```bash
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/button.json
```

> What a screen reader hears comes from UI SDK's Meter, so Battery needs `@ui-sdk/core` and `@ui-sdk/react`. The install command adds them at the exact version this was built on: UI SDK is in beta and its API may still change.

## Usage

```tsx
import { GlassBattery } from '@/components/liquid-glass/glass-battery'

<GlassBattery value={80} aria-label="Phone, battery" />

<GlassBattery size="lg" value={64} charging label="Phone" />

// What the browser says goes up to 1:
<GlassBattery value={battery.level} max={1} charging={battery.charging} label="This laptop" />
```

From `low` down, a fifth of `max` unless you say otherwise, it is red, and a screen reader hears "Low". While it charges it is never red.

## Examples

### At the end of a row

```tsx
import { GlassBattery } from '@/components/liquid-glass/glass-battery'
import { GlassItem, GlassItemGroup } from '@/components/liquid-glass/glass-item'

const DEVICES = [
  { name: 'Phone', where: 'Here', value: 84, charging: true },
  { name: 'Earphones', where: 'In the case', value: 56 },
  { name: 'Watch', where: 'On your wrist', value: 12 },
  { name: 'Keyboard', where: 'Not in reach', value: null },
]

// At the end of a row. The small ones are plain drawings with no glass of their own, so a list may have hundreds.
// `value={null}` is no reading: a dash, and never an empty battery that looks like zero.
export default function Demo() {
  return (
    <GlassItemGroup aria-label="Devices" className="w-full max-w-sm">
      {DEVICES.map(({ name, where, ...charge }) => (
        <GlassItem key={name} title={name} description={where} actions={<GlassBattery {...charge} aria-label={`${name}, battery`} className="flex-row-reverse" />} />
      ))}
    </GlassItemGroup>
  )
}
```

This example also uses Item:

```bash
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/item.json
```

The two smaller sizes are plain drawings with no glass of their own, so a list may have hundreds. `value={null}` is no reading: a dash, and `emptyLabel` for a screen reader.

## API reference

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value` | `number \| null \| undefined` | — | The charge that is left, from 0 to `max`. `null` is no reading: a dash. |
| `max` | `number` | `100` | The value when it is full. |
| `charging` | `boolean` | `false` | Whether it is being charged: a bolt stands on it, and it is not red however little there is. |
| `low` | `number` | — | From this value down it is red. By default a fifth of `max`; 0 is never. |
| `size` | `'sm' \| 'md' \| 'lg'` | `'sm'` | 25, 44 or 120 px long. |
| `label` | `ReactNode` | — | Its name: beside it, and under it at `lg`. Without one, give it an `aria-label`. |
| `showValue` | `boolean` | `true` | The charge in figures, on drums that roll to it (GlassCounter). |
| `format` | `NumberFormatOptions \| (value) => string` | — | How it is written, to the eye and for a screen reader. By default as a percentage. |
| `locale` | `string` | — | The language of the figure. By default the page's. |
| `chargingLabel / lowLabel / emptyLabel` | `string` | `'Charging' / 'Low' / 'No data'` | What a screen reader hears while it charges, when there is little, and when there is no value. |
| `color` | `string` | `'#34c759'` | The charge while it is not low: a hex, `rgb()` or named colour, not a CSS variable. |
| `tube` | `boolean` | `true` | The glass tube at `lg`; `false` leaves the plain battery. |
| `className` | `string` | — | On the whole of it: its place. `flex-row-reverse` puts the figure first. |
| `…` | `div props` | — | Every other native prop goes to the root: `aria-label`, `id`, `data-*`… |

## Accessibility

- It is a `meter` with its name and one sentence for its value: "64%, Charging", "12%, Low".
- The drawing and the figure are hidden from a screen reader, so nothing is said twice. A change is not announced by itself: where one matters, say it in a Toast.
- Red is never alone: the figure and the length say it too.
- With reduced motion the charge, the figure and the bolt are there at once.

Source: https://liquidglasskit.vercel.app/docs/battery
