<!-- Generated from src/docs/content.ts by scripts/ai-files.ts. Do not edit by hand. -->

# GlassSeatPicker

> The seats of a hall, a train or a plane, seen from above. Press the ones you want, and press again to give them back.

```tsx
'use client'

import { useState } from 'react'

import { GlassCard } from '@/components/liquid-glass/glass-card'
import { GlassSeatPicker } from '@/components/liquid-glass/glass-seat-picker'
import { GlassSoftButton } from '@/components/liquid-glass/glass-soft-button'

// Six rows with two aisles: `null` is a place without a seat.
const rows = ['A', 'B', 'C', 'D', 'E', 'F'].map((label) => ({
  label,
  seats: [1, 2, null, 3, 4, 5, 6, null, 7, 8].map((n) => (n ? `${label}${n}` : null)),
}))
const taken = ['A4', 'A5', 'B1', 'B2', 'C5', 'C6', 'D3', 'E7', 'E8', 'F1']

// Press a seat to take it, and again to give it back. With the keyboard the arrow keys go in all four directions.
// With `max` a seat too many gives a small shake.
export default function Demo() {
  const [seats, setSeats] = useState(['C3', 'C4'])
  return (
    <GlassCard className="flex w-full max-w-lg flex-col gap-5 rounded-[32px] p-5">
      <GlassSeatPicker aria-label="Seats" stage="Screen" rows={rows} taken={taken} max={4} value={seats} onValueChange={setSeats} />
      <GlassSoftButton size="xl" variant="solid" disabled={!seats.length} className="w-full">
        {seats.length ? `Reserve ${[...seats].sort().join(', ')}` : 'Pick a seat'}
      </GlassSoftButton>
    </GlassCard>
  )
}
```

**Use it for**

- Seats in a cinema, a theatre, a stadium block, a train or a plane.
- Tables, desks, lockers or parking places on a plan.
- When it matters what is next to what.

**Not for**

- A choice whose place says nothing: use Choice Cards or Checkbox.
- A day or an hour: use Calendar or Time Picker.
- Thousands of seats at once: let people pick a block first.

```bash
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/seat-picker.json
```

The code on this page also uses Button and Card:

```bash
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/button.json https://liquidglasskit.vercel.app/r/card.json
```

> Seat Picker draws no glass of its own, so it can lie on a card or a panel, with hundreds of seats. The kit owns its behaviour. The Field around it comes from UI SDK, so it needs `@ui-sdk/core` and `@ui-sdk/react`. The install command adds them at the exact version this was built on: UI SDK is in beta and its API may still change.

## Usage

```tsx
import { GlassSeatPicker } from '@/components/liquid-glass/glass-seat-picker'

<GlassSeatPicker
  aria-label="Seats"
  rows={[
    { label: 'A', seats: ['A1', 'A2', null, 'A3', 'A4'] },
    { label: 'B', seats: ['B1', 'B2', null, 'B3', 'B4'] },
  ]}
  taken={['A3']}
  max={4}
  onValueChange={setSeats}
/>
```

A row is a list of seats from left to right, `null` where there is none. A seat is its id, or `{ id, label, tier, icon, detail }`. The value is the list of ids, in the order they were picked.

## Examples

### Tiers and prices

```tsx
'use client'

import { useState } from 'react'

import { GlassPanel } from '@/components/liquid-glass/glass-panel'
import { GlassSeatPicker, type GlassSeat } from '@/components/liquid-glass/glass-seat-picker'

const tiers = [
  { id: 'stalls', label: 'Stalls', price: '$84', tone: 'orange' as const },
  { id: 'circle', label: 'Circle', price: '$56', tone: 'green' as const },
  { id: 'balcony', label: 'Balcony', price: '$32' },
]
const costs = { stalls: 84, circle: 56, balcony: 32 }
const tierOf = (row: string) => (row < 'C' ? 'stalls' : row < 'E' ? 'circle' : 'balcony')

/** `count` seats, numbered from left to right, with an aisle in the middle. */
const seats = (row: string, count: number): (GlassSeat | null)[] =>
  Array.from({ length: count + 1 }, (_, i) => (i === count / 2 ? null : { id: `${row}${i < count / 2 ? i + 1 : i}`, tier: tierOf(row) }))

// Rows of different lengths stand in the middle. `gap` leaves room before a row: a passage across. Each tier has its
// colour, its name and its price in the legend, and a screen reader says them with the seat.
const rows = [
  { label: 'A', seats: seats('A', 6) },
  { label: 'B', seats: seats('B', 8) },
  { label: 'C', seats: seats('C', 8), gap: true },
  { label: 'D', seats: seats('D', 8) },
  { label: 'E', seats: seats('E', 8), gap: true },
]
const taken = ['A3', 'A4', 'B1', 'B7', 'B8', 'C4', 'C5', 'D8', 'E2', 'E3']

export default function Demo() {
  const [picked, setPicked] = useState(['D3', 'D4'])
  const total = picked.reduce((sum, id) => sum + costs[tierOf(id)], 0)
  return (
    <GlassPanel className="flex w-full max-w-md flex-col gap-5 p-5">
      <GlassSeatPicker aria-label="Seats" rows={rows} tiers={tiers} taken={taken} value={picked} onValueChange={setPicked} />
      <p aria-live="polite" className="text-center text-sm font-medium tabular-nums">
        {picked.length ? `${picked.length} ${picked.length === 1 ? 'seat' : 'seats'}, $${total}` : 'No seat yet'}
      </p>
    </GlassPanel>
  )
}
```

`tiers` gives kinds of seats a name, a price and a colour, which the legend shows and a screen reader says. `gap` on a row leaves room for a passage before it.

### One seat

```tsx
'use client'

import { useState } from 'react'

import { GlassSeatPicker } from '@/components/liquid-glass/glass-seat-picker'

const rows = [12, 14, 15, 16, 17].map((row) => ({
  label: `${row}`,
  gap: row === 14,
  seats: ['A', 'B', 'C', null, 'D', 'E', 'F'].map((seat) => seat && { id: `${row}${seat}`, detail: row === 14 ? 'Extra legroom' : undefined }),
}))

// One seat for one passenger: with `max={1}` another seat takes the place of the picked one. `size="lg"` is for a thumb.
export default function Demo() {
  const [seat, setSeat] = useState(['14C'])
  return (
    <GlassSeatPicker
      aria-label={`Your seat: ${seat[0] ?? 'none'}`}
      size="lg"
      stage="Front of the plane"
      rows={rows}
      taken={['12A', '12B', '14F', '15D', '15E', '16A', '17C', '17D']}
      max={1}
      value={seat}
      onValueChange={setSeat}
    />
  )
}
```

With `max={1}` another seat takes the place of the picked one. `size="lg"` gives a thumb more room.

## API reference

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `rows` | `{ label, seats, gap }[]` | — | The seats, row by row, the first one next to the stage. A seat is an id, `{ id, label, tier, icon, detail }`, or `null` for none. |
| `value` | `string[]` | — | The ids of the picked seats, when they are yours to keep. It may hold seats of another block, so they stay while people look elsewhere. For another hall give the picker another `key`. |
| `defaultValue` | `string[]` | `[]` | The picked seats at first, and those a form's reset goes back to. |
| `onValueChange` | `(value: string[]) => void` | — | Called with every picked seat, in the order they were picked. |
| `taken` | `string[]` | `[]` | Seats somebody else has. A picked one that comes to be taken is let go. |
| `max` | `number` | — | The most that can be picked. With 1 another takes its place; with more, one too many gives a small shake. |
| `tiers` | `{ id, label, price, tone }[]` | — | Kinds of seats. `tone` is `neutral`, `green`, `orange`, `red` or `blue`. |
| `stage` | `string \| false` | `'Stage'` | What everybody looks at, over the first row. `false` leaves it out. |
| `legend` | `boolean` | `true` | What the colours mean, under the plan. |
| `size` | `'sm' \| 'md' \| 'lg'` | `'md'` | Seats of 26, 32 or 40 pixels. |
| `name` | `string` | — | Sends each picked seat with a form under this name. |
| `form` | `string` | — | The id of a form elsewhere on the page. |
| `disabled` | `boolean` | `false` | Nothing can be picked, and it is dimmed. A disabled Field or fieldset does the same. |
| `readOnly` | `boolean` | `false` | It can be read and gone through, and not changed: for a ticket. |
| `freeLabel, takenLabel, pickedLabel` | `string` | `'Free', 'Taken', 'Yours'` | The words of the legend, for another language. |
| `maxLabel, goneLabel` | `string` | `'You cannot pick more seats', 'is no longer free'` | What a screen reader hears when there is one too many, and, after the name of the seat, when a picked one is taken. |
| `className` | `string` | — | On the whole of it: its width and place. Wider than its room the plan scrolls sideways. |
| `…` | `div props` | — | Every other native prop goes to the whole of it: `id`, `ref`, `style`, `data-*`… |

## Accessibility

- Tab stops once: first at a seat that is picked, or else at a free one. The arrow keys go in all four directions, past aisles and taken seats; Home and End to the ends of a row, with Ctrl to the first and the last seat. Space or Enter picks.
- Each seat is a checkbox with its row, its number, its tier, its price and whether it is taken: “B 4, Balcony, $32”.
- A seat too many, and a picked seat that somebody else got, are said by themselves.
- Name the whole with an `aria-label` or a GlassField. A taken seat has a cross as well as another colour.
- The plan stays as the place is where the text runs from right to left. With reduced motion nothing shakes.

Source: https://liquidglasskit.vercel.app/docs/seat-picker
