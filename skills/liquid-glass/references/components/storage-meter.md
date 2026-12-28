<!-- Generated from src/docs/content.ts by scripts/ai-files.ts. Do not edit by hand. -->

# GlassStorageMeter

> What a disk is full of: one bar in a tube of clear glass with a piece for each thing on it, their names and sizes, and the room that is left.

```tsx
'use client'

import { useState } from 'react'

import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassStorageMeter } from '@/components/liquid-glass/glass-storage-meter'

const GB = 1e9
const DATA = [
  { label: 'Photos', value: 46.4 * GB },
  { label: 'Videos', value: 31.8 * GB },
  { label: 'Apps', value: 22.6 * GB },
  { label: 'Music', value: 6.1 * GB },
  { label: 'Mail', value: 0.3 * GB },
]

// Delete the videos: their piece runs together, the others close up after it, and there is more room at the end.
// The mail is not a three hundredth of it, and can still be seen.
export default function Demo() {
  const [videos, setVideos] = useState(true)
  return (
    <div className="flex w-full flex-col items-center gap-6">
      <GlassStorageMeter label="Phone" max={128 * GB} data={DATA.filter(({ label }) => videos || label !== 'Videos')} />
      <GlassButton onClick={() => setVideos(!videos)}>{videos ? 'Delete the videos' : 'Bring them back'}</GlassButton>
    </div>
  )
}
```

**Use it for**

- The room on a disk, a phone or an account, and what takes it.
- Anything there is so much of: seats in a plan, minutes in a month.
- Showing what could be deleted, and how much that would give back.

**Not for**

- Parts of a whole that has no limit: use Donut Chart.
- One reading on a scale: use Gauge, or Battery.
- Work that gets done: use Progress.

```bash
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/storage-meter.json
```

> What a screen reader hears comes from UI SDK's Meter, so Storage Meter needs `@ui-sdk/core` and `@ui-sdk/react`. The install command adds them at the exact version this was built on: UI SDK is in beta and its API may still change.

## Usage

```tsx
import { GlassStorageMeter } from '@/components/liquid-glass/glass-storage-meter'

<GlassStorageMeter
  label="iPhone"
  max={128e9}
  data={[
    { label: 'Photos', value: 41.2e9 },
    { label: 'Apps', value: 22.8e9 },
    { label: 'Music', value: 6.1e9 },
  ]}
/>
```

Values are bytes. The colours are Chart's six, in the order of `data`: put the largest first. Whatever comes after the sixth is put together as "Other", because a colour that came round again would say that two are one. A piece keeps its colour while others go and come. Give an item a `tone` or a `color` and it has that one for good, and always stands for itself.

## Examples

### Seats, not bytes

```tsx
'use client'

import { GlassCard } from '@/components/liquid-glass/glass-card'
import { GlassStorageMeter } from '@/components/liquid-glass/glass-storage-meter'

const TEAMS = [
  { label: 'Design', value: 9 },
  { label: 'Sales', value: 14 },
  { label: 'Support', value: 11 },
]

// Not only disks: anything there is so much room for. `format` writes the sizes, `valueLabel` the line over the end
// of the bar, and `freeLabel` says what is left.
export default function Demo() {
  return (
    <GlassCard className="w-full max-w-md p-6">
      <GlassStorageMeter size="lg" label="Seats" max={40} data={TEAMS} format={String} valueLabel={(used, max) => `${used} of ${max} taken`} freeLabel="Open" />
    </GlassCard>
  )
}
```

However small it is beside the rest, what is there can be seen. More than there is room for fills the bar, and is written as it is. With `tube={false}` the bar has no glass of its own: take that for a list of disks.

## API reference

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `data` | `{ label, value, tone?, color? }[]` | — | What it is full of, from the start of the bar on. |
| `max` | `number` | — | How much there is room for. |
| `label` | `ReactNode` | — | Its name, over the start of the bar. Without one, give it an `aria-label`. |
| `format` | `(value: number) => string` | — | How sizes are written. By default as bytes: 41 GB. |
| `size` | `'sm' \| 'md' \| 'lg'` | `'md'` | The bar 6, 10 or 16 px thick. |
| `showValue` | `boolean` | `true` | How full it is, over the end of the bar. |
| `valueLabel` | `(used, max) => string` | — | How that is put, of the two sizes as they are written. By default "41 GB of 128 GB". |
| `legend` | `boolean` | `true` | The names and sizes under the bar. |
| `freeLabel` | `string \| null` | `'Free'` | What the room that is left is called there; `null` leaves it out. |
| `restLabel` | `string` | `'Other'` | What is put together after the sixth is called. |
| `emptyLabel` | `string` | `'No data'` | What stands there when `max` is no size. |
| `locale` | `string` | — | The language of the sizes. By default the page's. |
| `tube` | `boolean` | `true` | The glass tube; `false` leaves the plain bar. |
| `className` | `string` | — | On the whole of it: its width, by default that of its place up to 28rem. |
| `…` | `div props` | — | Every other native prop goes to the root: `id`, `data-*`… |

## Accessibility

- The bar is a `meter` with its name and one sentence for its value: "70 GB of 128 GB". The names and sizes under it are a list.
- No colour stands alone: the pieces lie in the order of the names. Without the legend, say what is in it somewhere else.
- A change is not announced by itself.
- With reduced motion the pieces are at once as long as they are.

Source: https://liquidglasskit.vercel.app/docs/storage-meter
