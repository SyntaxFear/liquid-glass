<!-- Generated from src/docs/content.ts by scripts/ai-files.ts. Do not edit by hand. -->

# GlassMasonryGrid

> Things of one width and any height, in columns without gaps between them.

```tsx
import { GlassMasonryGrid } from '@/components/liquid-glass/glass-masonry-grid'
import { GlassPanel } from '@/components/liquid-glass/glass-panel'

const letters = [
  { from: 'Nino, Tbilisi', text: 'We came for two nights and stayed for six. Nobody asked why.' },
  { from: 'Mateo, Porto', text: 'Quiet, clean, and the coffee is better than at home.' },
  { from: 'Aiko, Kyoto', text: 'The room looks onto the water. In the morning the fishermen come in, and from the balcony you can see what will be on the table in the evening.' },
  { from: 'Jonas, Bergen', text: 'It rained all week. We did not mind.' },
  { from: 'Leila, Tunis', text: 'They remembered that my son does not eat fish. We had told them once, a year ago.' },
  { from: 'Tomás, Lima', text: 'The stairs are steep. Ask for a room on the first floor if your knees are like mine.' },
  { from: 'Ida, Gdańsk', text: 'Go up to the roof.' },
]

// Each letter goes under the column that is shortest. Make the window narrower: there are fewer columns, by the
// room the grid has, and never a gap.
export default function Demo() {
  return (
    <GlassMasonryGrid aria-label="Letters from guests" role="list">
      {letters.map(({ from, text }) => (
        <GlassPanel key={from} role="listitem" className="p-5">
          <p className="text-[15px] leading-6">{text}</p>
          <p className="mt-3 text-sm opacity-70">{from}</p>
        </GlassPanel>
      ))}
    </GlassMasonryGrid>
  )
}
```

**Use it for**

- Pictures of different shapes, none of them cut.
- Letters, notes or cards with a little or a lot in them.

**Not for**

- Things that are compared, or looked for by their order: use a List or a Table.
- Things that are all as high as each other: a plain grid does that.
- A few different things whose size you choose: use Bento Grid.

```bash
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/masonry-grid.json
```

The code on this page also uses Card:

```bash
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/card.json
```

## Usage

```tsx
import { GlassMasonryGrid } from '@/components/liquid-glass/glass-masonry-grid'
import { GlassPanel } from '@/components/liquid-glass/glass-panel'

<GlassMasonryGrid>
  {letters.map((letter) => (
    <GlassPanel key={letter.id} className="p-5">{letter.text}</GlassPanel>
  ))}
</GlassMasonryGrid>
```

It is the arrangement alone: what stands in it is yours. There are as many columns as fit in the room the grid has, whatever the window. Pictures that load late, a text that is unfolded and things that come or go need nothing from you. What grows under the pointer, or with the focus in it, stays in its column.

The grid writes the column and the upper margin of each thing itself: give them no margin of their own, and use `gap-*` on the grid.

## Examples

### Pictures, and more of them

```tsx
'use client'

import { useState } from 'react'

import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassMasonryGrid } from '@/components/liquid-glass/glass-masonry-grid'

const views = [
  { place: 'Kazbegi', high: 'h-52', sky: 'bg-[#8ec5e8]', far: 'bg-[#5b87a6]', near: 'bg-[#2f5d46]' },
  { place: 'Vashlovani', high: 'h-36', sky: 'bg-[#f6d6a8]', far: 'bg-[#d99a5b]', near: 'bg-[#8a4f2d]' },
  { place: 'Batumi', high: 'h-44', sky: 'bg-[#f2b5a7]', far: 'bg-[#4d7ea8]', near: 'bg-[#22405f]' },
  { place: 'Mestia', high: 'h-60', sky: 'bg-[#cfd8ea]', far: 'bg-[#8794b8]', near: 'bg-[#3d4a6b]' },
  { place: 'Borjomi', high: 'h-40', sky: 'bg-[#cfe6c8]', far: 'bg-[#6fa07a]', near: 'bg-[#2c5a3f]' },
  { place: 'Vardzia', high: 'h-48', sky: 'bg-[#f3dfb6]', far: 'bg-[#c9935a]', near: 'bg-[#6e4630]' },
  { place: 'Sighnaghi', high: 'h-56', sky: 'bg-[#f7c8a0]', far: 'bg-[#b9695a]', near: 'bg-[#5d3344]' },
  { place: 'Ushguli', high: 'h-36', sky: 'bg-[#b9d7ec]', far: 'bg-[#7d9cb8]', near: 'bg-[#35556f]' },
]

// Narrower columns, and at the most four. What is added goes under the shortest column, and what was there
// stays where it is.
export default function Demo() {
  const [shown, setShown] = useState(5)
  const all = shown === views.length
  return (
    <div className="flex w-full max-w-xl flex-col items-center gap-5">
      <GlassMasonryGrid columns={4} columnWidth={128}>
        {views.slice(0, shown).map(({ place, high, sky, far, near }) => (
          <figure key={place} className={`relative overflow-hidden rounded-[20px] ${high} ${sky}`}>
            <span className={`absolute top-[34%] left-[20%] size-full rotate-45 rounded-[20px] ${far}`} />
            <figcaption className={`absolute inset-x-0 bottom-0 px-4 pt-2 pb-3 text-sm font-medium text-white ${near}`}>{place}</figcaption>
          </figure>
        ))}
      </GlassMasonryGrid>
      <GlassButton onClick={() => setShown(all ? 5 : views.length)}>{all ? 'Show fewer' : 'Show more'}</GlassButton>
    </div>
  )
}
```

This example also uses Button:

```bash
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/button.json
```

`columnWidth` is the least width of a column, `columns` the most there are.

## API reference

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `children` | `ReactNode` | — | What stands in it, one element for each. Give each a `key`. |
| `columnWidth` | `number` | `220` | The least width of a column, in px. They share what is left. |
| `columns` | `number` | — | The most columns there are, however much room. By default as many as fit. |
| `className` | `string` | — | On the grid: its `gap-*`, its width. |

## Accessibility

- Tab and a screen reader go through the things in the order you write them, which is nearly the order they are seen in.
- Where they are a list, say so: `role="list"` on the grid and `role="listitem"` on each.
- Before the script of the page runs they stand in rows, in the same columns. Nothing is hidden, and nothing moves by itself.

Source: https://liquidglasskit.vercel.app/docs/masonry-grid
