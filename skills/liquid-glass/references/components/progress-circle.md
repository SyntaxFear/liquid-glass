<!-- Generated from src/docs/content.ts by scripts/ai-files.ts. Do not edit by hand. -->

# GlassProgressCircle

> Progress bent round: a ring that fills in a tube of clear glass, with the value rolling in the middle. Four sizes, from one that stands in a line of text to one of its own; several rings can lie one in another.

```tsx
'use client'

import { useEffect, useState } from 'react'

import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassProgressCircle } from '@/components/liquid-glass/glass-progress-circle'

// Press Upload: how long it takes is not known at first, so a stretch of colour runs round in the tube.
// Then the parts arrive, each as late as it likes: the fill runs on to the top and springs after them,
// and the number rolls. At the end the ring closes, and a check draws itself in the middle.
export default function Demo() {
  const [sent, setSent] = useState<number | null>(64)
  useEffect(() => {
    if (sent === 100 || sent === 64) return
    const id = setTimeout(() => setSent(sent === null ? 12 : Math.min(100, sent + 11 + Math.round(Math.random() * 22))), sent === null ? 2200 : 620)
    return () => clearTimeout(id)
  }, [sent])
  return (
    <div className="flex flex-col items-center gap-6">
      <GlassProgressCircle size="lg" celebrate indeterminate={sent === null} value={sent ?? 0} label={sent === null ? 'Preparing' : sent === 100 ? 'Uploaded' : 'Uploading'} />
      <GlassButton onClick={() => setSent(null)}>{sent === 100 ? 'Upload again' : 'Upload'}</GlassButton>
    </div>
  )
}
```

**Use it for**

- Work that says how far it has come where a bar has no room: a row of a list, a tile, beside a word.
- A goal and how much of it is done: steps, a budget, a quota.
- Two to four goals that belong together (`rings`).

**Not for**

- A wait across a form or a page: use Progress. A bar is easier to read off.
- Work that cannot say how far it is and is over in a moment: use Spinner.
- A value someone sets: use Knob.

```bash
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/progress-circle.json
```

The code on this page also uses Button:

```bash
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/button.json
```

> What a screen reader hears comes from UI SDK's Progress, so Progress Circle needs `@ui-sdk/core` and `@ui-sdk/react`. The install command adds them at the exact version this was built on: UI SDK is in beta and its API may still change.

## Usage

```tsx
import { GlassProgressCircle } from '@/components/liquid-glass/glass-progress-circle'

<GlassProgressCircle size="lg" value={sent} max={total} celebrate label="Uploading" />
<GlassProgressCircle indeterminate aria-label="Preparing" />

// In a line of text or a row of a list:
<GlassProgressCircle size="xs" value={3} max={8} label="3 of 8 photos" />
```

The track, the colours, the tube and the spring are those of Progress. The fill ends in a round cap; close to full it keeps a small gap, so that 97% does not look like 100%. While nobody knows how far the work is (`indeterminate`) a stretch of colour runs round, and once there is a value it runs on to the top and the fill begins there.

## Examples

### Rings in rings

```tsx
'use client'

import { HugeiconsIcon } from '@hugeicons/react'
import { DropletIcon, MountainIcon } from '@hugeicons/core-free-icons'
import { useState } from 'react'

import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassProgressCircle } from '@/components/liquid-glass/glass-progress-circle'

// Three goals of one day on the trail, one ring in another under a single pane of glass, with an icon in
// the middle. Drink a glass of water and the innermost ring goes on. The list beside them says which is
// which: colour alone would not.
export default function Demo() {
  const [glasses, setGlasses] = useState(5)
  const goals = [
    { label: 'Steps', value: 14200, max: 18000, color: '#3291FF', text: '14,200 of 18,000' },
    { label: 'Climb', value: 640, max: 900, color: '#34c759', text: '640 of 900 m' },
    { label: 'Water', value: glasses, max: 8, color: '#ff8d28', text: `${glasses} of 8 glasses` },
  ]
  return (
    <div className="flex flex-col items-center gap-7">
      <div className="flex items-center gap-7">
        <GlassProgressCircle size="lg" aria-label="Today on the trail" rings={goals}>
          <HugeiconsIcon icon={MountainIcon} className="size-5" />
        </GlassProgressCircle>
        <ul className="flex flex-col gap-2.5 text-[13px] leading-5">
          {goals.map(({ label, color, text }) => (
            <li key={label} className="flex items-center gap-2.5">
              {/* They must match the rings' colours */}
              <span className="size-2 rounded-full" style={{ background: color }} />
              <span className="font-medium text-neutral-900 dark:text-white">{label}</span>
              <span className="text-neutral-600 tabular-nums dark:text-neutral-400">{text}</span>
            </li>
          ))}
        </ul>
      </div>
      <GlassButton icon={<HugeiconsIcon icon={DropletIcon} />} iconPosition="start" onClick={() => setGlasses(glasses === 8 ? 0 : glasses + 1)}>
        {glasses === 8 ? 'Start again' : 'Drink a glass'}
      </GlassButton>
    </div>
  )
}
```

This example also uses Hugeicons:

```bash
npm install @hugeicons/core-free-icons @hugeicons/react
```

`rings` go from the outside in and lie under one pane of glass, a disc with a hole in it. Each has a name for a screen reader; for the eye, write beside them which is which. `children` stand in the middle.

### In a list, and in steps

```tsx
'use client'

import { useState } from 'react'

import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassProgressCircle } from '@/components/liquid-glass/glass-progress-circle'

const maps = [
  { name: 'Svaneti', size: '148 MB', got: 100 },
  { name: 'Kazbegi', size: '92 MB', got: 71 },
  { name: 'Lagodekhi', size: '64 MB', got: 18 },
  { name: 'Tusheti', size: '120 MB', got: null },
]
const steps = ['Bag', 'Tent', 'Stove', 'Food', 'Map']

// The two small sizes are plain rings, for rows and lines of text; the last map has not begun, so its
// ring runs. Beneath them a ring in five pieces, for work that goes in steps: press Next and one more
// fills, and the last one brings a check.
export default function Demo() {
  const [packed, setPacked] = useState(2)
  return (
    <div className="flex w-full max-w-xs flex-col gap-8">
      <ul className="text-sm text-neutral-900 dark:text-white">
        {maps.map(({ name, size, got }) => (
          <li key={name} className="flex h-12 items-center gap-3 border-b border-current/15 last:border-0">
            <span className="flex-1 font-medium">{name}</span>
            <span className="text-neutral-600 tabular-nums dark:text-neutral-400">{size}</span>
            <GlassProgressCircle size="xs" celebrate value={got ?? 0} indeterminate={got === null} aria-label={`Map of ${name}`} />
          </li>
        ))}
      </ul>
      <div className="flex items-center gap-4">
        <GlassProgressCircle value={packed} max={steps.length} segments={steps.length} celebrate format={(value) => `${value}/${steps.length}`} aria-label="Packed" />
        <p className="flex-1 text-sm">
          <span className="block font-medium text-neutral-900 dark:text-white">{packed === steps.length ? 'All packed' : steps[packed]}</span>
          <span className="text-neutral-600 dark:text-neutral-400">{packed === steps.length ? 'See you at the trailhead' : `${packed} of ${steps.length} packed`}</span>
        </p>
        <GlassButton size="sm" onClick={() => setPacked(packed === steps.length ? 0 : packed + 1)}>
          {packed === steps.length ? 'Unpack' : 'Next'}
        </GlassButton>
      </div>
    </div>
  )
}
```

`xs` and `sm` are plain SVG with no glass, so a list may have hundreds. `segments` parts the ring for work that goes in steps. With `celebrate` a full ring gets a check; one that is full from the start has it at once, without the motion.

## API reference

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value` | `number` | `0` | How far the work has come, from 0 to `max`. |
| `max` | `number` | `100` | The value when it is done. |
| `indeterminate` | `boolean` | `false` | Under way, but how far is unknown: a stretch of colour runs round. |
| `rings` | `{ label, value, max?, color? }[]` | — | Up to four rings, one in another from the outside in, in place of `value`. By themselves they are blue, green, orange and red. |
| `segments` | `number` | `1` | The ring in this many pieces, for work that goes in steps: up to ten at `xs`, fourteen at `sm`, twenty at `md` and `lg`. With more it is whole. |
| `size` | `'xs' \| 'sm' \| 'md' \| 'lg'` | `'md'` | 20, 32, 48 or 96 px across, with the tube. From `md` on the tube is glass and the value has room in the middle. |
| `label` | `ReactNode` | — | Its name: beside `xs` and `sm`, under `md` and `lg`. Without one, give it an `aria-label`. |
| `children` | `ReactNode` | — | What stands in the middle in place of the value: an icon, a word. |
| `showValue` | `boolean` | `true` | The value in the middle, on drums that roll to it (GlassCounter). |
| `format` | `NumberFormatOptions \| (value) => string` | — | How the value is written, in the middle and for a screen reader. By default as a percentage. |
| `locale` | `string` | — | The language of the figure. By default the page's. |
| `celebrate` | `boolean` | `false` | Once it is full, a check draws itself in the middle. |
| `color` | `string` | `'#3291FF'` | The filled part: a hex, `rgb()` or named colour, not a CSS variable. |
| `tube` | `boolean` | `true` | The glass tube at `md` and `lg`; `false` leaves the plain ring. |
| `className` | `string` | — | On the whole of it: its place. |

## Accessibility

- A `progressbar` named by its label, that says its value as `format` writes it; indeterminate, it says it has none. `rings` are a group with one for each.
- Colour alone does not tell rings apart: write beside them what each is.
- With reduced motion it takes its value at once, and the running stretch stands still at the bottom (the small ones breathe in opacity). Without WebGL2 it is the plain ring at every size.

Source: https://liquidglasskit.vercel.app/docs/progress-circle
