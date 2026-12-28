<!-- Generated from src/docs/content.ts by scripts/ai-files.ts. Do not edit by hand. -->

# GlassLeaderboard

> Names in the order of their scores, with the first three on steps if you like. When a score changes, the number rolls and whoever is ahead now moves past the others.

```tsx
'use client'

import { useState } from 'react'

import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassLeaderboard, type GlassLeaderboardEntry } from '@/components/liquid-glass/glass-leaderboard'

const BEGIN: GlassLeaderboardEntry[] = [
  { id: 'yuki', name: 'Yuki Ono', score: 1204 },
  { id: 'ana', name: 'Ana Beridze', score: 1130 },
  { id: 'kwame', name: 'Kwame Mensah', score: 1088 },
  { id: 'priya', name: 'Priya Raman', score: 1042, change: 2 },
  { id: 'jonas', name: 'Jonas Weber', score: 996, change: 0 },
  { id: 'amara', name: 'Amara Osei', score: 970, change: -1 },
  { id: 'tomas', name: 'Tomás Oliveira', score: 811, change: -1 },
  { id: 'lena', name: 'Lena Fischer', score: 744, change: 1 },
  { id: 'mina', name: 'Mina Sato', score: 702, change: 0, me: true },
]
const COLS = 13
const ROWS = 17

/** 1 around the middle of the grid, falling to 0 at its edge. */
const fade = (col: number, row: number) => {
  const distance = Math.hypot((col - (COLS - 1) / 2) / (COLS / 2), (row - (ROWS - 1) / 2) / (ROWS / 2))
  return Math.min(1, Math.max(0, (1 - distance) / 0.45))
}
// Press Next round: everybody scores, the numbers roll, and whoever is ahead now moves past the others, onto the
// steps too. Mina is you, and is there though she is not among the first six. Behind them, only the Press demo's
// fine grid on the page's own colour: plain DOM, every cell draws its own top and left line, fainter towards the edge.
export default function Demo() {
  const [items, setItems] = useState(BEGIN)
  const [round, setRound] = useState(1)
  const next = () => {
    // (Not by chance: it is the same show every time.)
    setItems((all) => all.map((one, i) => ({ ...one, change: undefined, score: (one.score ?? 0) + ((i * 97 + round * 211) % 340) })))
    setRound((n) => n + 1)
  }
  return (
    <div className="relative isolate flex min-h-[42rem] w-full max-w-xl flex-col items-center justify-center gap-6 py-10">
      <div aria-hidden className="absolute top-1/2 left-1/2 -z-10 grid -translate-x-1/2 -translate-y-1/2 grid-cols-[repeat(13,40px)]">
        {Array.from({ length: COLS * ROWS }, (_, i) => (
          <span key={i} className="relative size-10" style={{ opacity: fade(i % COLS, Math.floor(i / COLS)) }}>
            <span className="absolute inset-x-0 top-0 h-px bg-black/10 dark:bg-white/10" />
            <span className="absolute inset-y-0 left-0 w-px bg-black/10 dark:bg-white/10" />
          </span>
        ))}
      </div>
      <GlassLeaderboard aria-label="This week" className="max-w-100 text-neutral-900 dark:text-white" podium max={6} items={items} />
      <GlassButton size="sm" onClick={next}>
        Next round
      </GlassButton>
    </div>
  )
}
```

**Use it for**

- Points in a game, a course or a team, and who is ahead.
- Times and strokes, where the least is best.

**Not for**

- Many columns that one sorts and filters: use Data Table.
- One figure and how it has changed: use Stat.
- A list one puts in order by hand: use Sortable List.

```bash
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/leaderboard.json
```

> Its rows are GlassItem's, whose menu comes from UI SDK, so Leaderboard needs `@ui-sdk/core` and `@ui-sdk/react`. The install command adds them at the exact version this was built on: UI SDK is in beta and its API may still change.

## Usage

```tsx
import { GlassLeaderboard } from '@/components/liquid-glass/glass-leaderboard'

<GlassLeaderboard
  aria-label="This week"
  podium
  max={5}
  items={[
    { id: 'ana', name: 'Ana Beridze', src: '/people/ana.jpg', score: 980, change: 2 },
    { id: 'mina', name: 'Mina Sato', score: 402, me: true },
  ]}
/>
```

Give everybody in any order: it sorts them by `score`. The same score is the same place, and the next place is left out: 1, 2, 2, 4. Who has no score yet (`null`) stands last, without a place.

With `max` only the first ones are there. Who is `me` stands under them all the same, with the place they have among everybody. `change` is how many places somebody has won or lost since a time you choose.

## Examples

### The shortest time is first

```tsx
'use client'

import { GlassCard } from '@/components/liquid-glass/glass-card'
import { GlassLeaderboard } from '@/components/liquid-glass/glass-leaderboard'

const time = (seconds: number) => `${Math.floor(seconds / 60)}:${(seconds % 60).toFixed(1).padStart(4, '0')}`

// Round the lake: the shortest time is first, and is written as a time. Two were as fast as each other, and share a
// place; one is still on the way.
export default function Demo() {
  return (
    <GlassCard className="w-full max-w-md p-3 pt-5">
      <h3 className="px-4 pb-2 text-[17px] leading-6 font-semibold">Round the lake</h3>
      <GlassLeaderboard
        aria-label="Round the lake"
        variant="bare"
        goodWhen="down"
        format={time}
        items={[
          { id: '1', name: 'Kwame Mensah', description: 'Harbour', score: 1121.4, change: 1 },
          { id: '2', name: 'Priya Raman', description: 'North side', score: 1098.2, change: 3 },
          { id: '3', name: 'Jonas Weber', description: 'Harbour', score: 1121.4, change: -2 },
          { id: '4', name: 'Amara Osei', description: 'Old mill', score: 1187, change: 0 },
          { id: '5', name: 'Tomás Oliveira', description: 'Old mill', score: null },
        ]}
      />
    </GlassCard>
  )
}
```

`goodWhen="down"` puts the lowest first. `format` writes the score: the options of Intl.NumberFormat, or a function of yours. On a step there is room for nine digits on a phone; for more, `format={{ notation: 'compact' }}` writes 1.2B. `variant="bare"` has no pane, for a GlassCard.

## Languages

```tsx
<GlassLeaderboard
  items={items}
  labels={{
    me: 'Du', place: (n) => `Platz ${n}`, up: (n) => `${n} gewonnen`, down: (n) => `${n} verloren`,
    same: 'Gleicher Platz', noScore: 'Noch keine Punkte', empty: 'Noch niemand hat Punkte.',
  }}
/>
```

## API reference

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `items` | `GlassLeaderboardEntry[]` | — | Everybody. Of each: `id`, `name` and `score` (a number or `null`); `src`, `description`, `change`, `me`; `href` or `onSelect`, and the row can be pressed. |
| `podium` | `boolean` | `false` | The first three stand on steps over the list. |
| `max` | `number` | — | Only so many of the first ones, and `me`. Default everybody. |
| `goodWhen` | `'up' \| 'down'` | `'up'` | Which way is ahead: `down` for times and strokes. |
| `format` | `Intl.NumberFormatOptions \| (score) => string` | — | How a score is written. |
| `variant` | `'panel' \| 'bare'` | `'panel'` | On a GlassPanel of its own, or with nothing under it. |
| `size` | `'sm' \| 'md' \| 'lg'` | `'md'` | Rows of 40, 48 or 56 px. |
| `labels` | `Partial<GlassLeaderboardLabels>` | — | The words it brings itself. |
| `locale` | `string` | — | The language of the numbers. Default the page's (`<html lang>`). |
| `className` | `string` | — | Its width and margins. By default it is as wide as what it stands in. |
| `…` | `section props` | — | Every other native prop goes to the `<section>`: `aria-label`, `id`… |

## Accessibility

- A list in the order of the places; each says its place, won and lost places are said in words, and so is a score that is not there.
- The focus goes along with whoever has it, also onto a step.
- With reduced motion nobody travels: who has another place fades in there. Without WebGL2 the panel is a plain frosted one.

Source: https://liquidglasskit.vercel.app/docs/leaderboard
