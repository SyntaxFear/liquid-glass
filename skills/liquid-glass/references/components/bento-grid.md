<!-- Generated from src/docs/content.ts by scripts/ai-files.ts. Do not edit by hand. -->

# GlassBentoGrid

> A board of tiles of different sizes that close up without a gap, on a phone too.

```tsx
'use client'

import { GlassBentoGrid, GlassBentoTile } from '@/components/liquid-glass/glass-bento-grid'
import { GlassSparkline } from '@/components/liquid-glass/glass-chart'
import { GlassProgressCircle } from '@/components/liquid-glass/glass-progress-circle'

/** A quay in the evening, in flat colours. */
const Quay = () => (
  <div className="absolute inset-0 bg-[#f6b48f]">
    <span className="absolute top-[18%] left-[58%] size-16 rounded-full bg-[#fff1cf]" />
    <span className="absolute bottom-[24%] left-[6%] h-[46%] w-[17%] rounded-t-lg bg-[#b8503e]" />
    <span className="absolute bottom-[24%] left-[24%] h-[34%] w-[20%] rounded-t-lg bg-[#e9d3b0]" />
    <span className="absolute bottom-[24%] left-[45%] h-[52%] w-[14%] rounded-t-lg bg-[#7d3a4a]" />
    <span className="absolute right-[8%] bottom-[24%] h-[38%] w-[30%] rounded-t-lg bg-[#d97f5b]" />
    <span className="absolute inset-x-0 bottom-0 h-[25%] bg-[#24506e]" />
  </div>
)

// A tile says how many columns and rows it takes. Make the window narrower: the board goes over to two columns and
// then to one, and never leaves a gap.
export default function Demo() {
  return (
    <GlassBentoGrid>
      <GlassBentoTile across={2} down={2} media={<Quay />} title={<h3>The house on the quay</h3>} description="Four rooms over the water, all year round." />
      <GlassBentoTile title={<h3>Tonight</h3>}>
        <div className="flex h-full items-end">
          <GlassProgressCircle aria-label="Rooms taken tonight" value={75} tube={false} />
        </div>
      </GlassBentoTile>
      <GlassBentoTile title={<h3>Rating</h3>}>
        <div className="flex h-full flex-col justify-end">
          <p className="text-[40px] leading-none font-semibold tracking-tight tabular-nums">4.9</p>
          <p className="mt-1 text-sm opacity-70">of 5, from 212 guests</p>
        </div>
      </GlassBentoTile>
      <GlassBentoTile across={2} title={<h3>Bookings</h3>} description="The last twelve weeks">
        <GlassSparkline aria-label="Bookings a week, from 12 up to 31" area data={[12, 14, 13, 17, 16, 20, 19, 23, 22, 27, 26, 31]} className="h-12 w-full" />
      </GlassBentoTile>
    </GlassBentoGrid>
  )
}
```

**Use it for**

- What a product can do, with the main thing larger than the rest.
- A dashboard of a few different things: a picture, a figure, a chart.

**Not for**

- Many things of one kind: use a List, a Table or Masonry Grid.
- Steps, or anything with an order: a later tile may stand before an earlier one.
- A row of figures: use a Stat group.

```bash
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/bento-grid.json
```

The code on this page also uses Chart and Progress Circle:

```bash
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/chart.json https://liquidglasskit.vercel.app/r/progress-circle.json
```

## Usage

```tsx
import { GlassBentoGrid, GlassBentoTile } from '@/components/liquid-glass/glass-bento-grid'

<GlassBentoGrid columns={4}>
  <GlassBentoTile across={2} down={2} title={<h3>The house</h3>} media={<img src="/house.jpg" alt="" />} />
  <GlassBentoTile title={<h3>Tonight</h3>}>…</GlassBentoTile>
  <GlassBentoTile title={<h3>Rating</h3>}>…</GlassBentoTile>
  <GlassBentoTile across={2} title={<h3>Bookings</h3>}>…</GlassBentoTile>
</GlassBentoGrid>
```

The columns go by the room the board has, not by the window: `columns` where there is enough, two from 420 px on, one below. With two columns a tile beside a gap stretches over it, so the board always ends in a straight line. With three or four the sizes are as you say.

`media` reaches from edge to edge and takes the room the words leave; an `img` or a `video` in it is cut to fit. Without a title or a description the tile is yours: put anything in it. A tile gets taller with what is in it, and its row with it.

## Examples

### Over a picture

```tsx
import { HugeiconsIcon } from '@hugeicons/react'
import { BatteryFullIcon, CloudIcon, MusicNote01Icon } from '@hugeicons/core-free-icons'

import { GlassBentoGrid, GlassBentoTile } from '@/components/liquid-glass/glass-bento-grid'

// Over a picture the tiles are GlassCards (`variant="glass"`). Three columns and lower rows, and the tall tile
// stands at the side.
export default function Demo() {
  return (
    <div className="relative isolate w-full max-w-xl py-6">
      <span aria-hidden className="absolute top-0 left-[4%] -z-10 size-56 rounded-full bg-[#0a84ff]" />
      <span aria-hidden className="absolute right-[6%] bottom-0 -z-10 size-60 rounded-full bg-[#ff9f0a]" />
      <GlassBentoGrid variant="glass" columns={3} rowHeight={136}>
        <GlassBentoTile across={2} title="Lisbon" description="Clear until the evening">
          <p className="text-[40px] leading-none font-light tracking-tight">24°</p>
        </GlassBentoTile>
        <GlassBentoTile down={2}>
          <div className="flex h-full flex-col justify-between gap-6">
            <HugeiconsIcon icon={MusicNote01Icon} className="size-6" />
            <div>
              <p className="text-[17px] leading-6 font-semibold">Night at the opera</p>
              <p className="text-sm opacity-70">Tonight, 20:30</p>
            </div>
          </div>
        </GlassBentoTile>
        <GlassBentoTile title="82%" description="Phone">
          <HugeiconsIcon icon={BatteryFullIcon} className="size-6" />
        </GlassBentoTile>
        <GlassBentoTile title="Backed up" description="An hour ago">
          <HugeiconsIcon icon={CloudIcon} className="size-6" />
        </GlassBentoTile>
      </GlassBentoGrid>
    </div>
  )
}
```

This example also uses Hugeicons:

```bash
npm install @hugeicons/core-free-icons @hugeicons/react
```

With `variant="glass"` the tiles are GlassCards. `rowHeight` is the least height of a row.

## API reference

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `GlassBentoGrid columns` | `2 \| 3 \| 4` | `4` | The columns where there is room for them: two from 420 px on, three from 560, four from 640. |
| `GlassBentoGrid rowHeight` | `number` | `176` | The least height of a row, in px. |
| `GlassBentoGrid variant` | `'plain' \| 'glass'` | `'plain'` | `plain` tiles are GlassPanels; `glass` ones are GlassCards, for over a picture. |
| `GlassBentoGrid className` | `string` | — | On the board: its `gap-*`, its width. |
| `GlassBentoTile across` | `1 \| 2 \| 3 \| 4` | `1` | How many columns wide, as far as there are so many. A tile stands straight in the grid: to make all of it a link, put the link in its `title`, with `after:absolute after:inset-0`. It lies over what is in the tile; a button there that is to work by itself gets `relative z-2`. |
| `GlassBentoTile down` | `1 \| 2 \| 3` | `1` | How many rows high; two at most where a board of three or four columns is narrow, and in one column only for a picture. |
| `GlassBentoTile title` | `ReactNode` | — | What the tile is about. Give it a heading where it is one. |
| `GlassBentoTile description` | `ReactNode` | — | What the title cannot say. |
| `GlassBentoTile media` | `ReactNode` | — | A picture over the words, from edge to edge. |
| `GlassBentoTile children` | `ReactNode` | — | Anything more, under the words. |
| `GlassBentoTile className` | `string` | — | On the tile: its room at the edges, its corners. |

## Accessibility

- Tab and a screen reader go through the tiles in the order you write them, also where a later one has moved up into a gap: let the order carry no meaning.
- Give the titles a heading of the right level, so that one can go from tile to tile.
- Nothing moves, so there is nothing to reduce.

Source: https://liquidglasskit.vercel.app/docs/bento-grid
