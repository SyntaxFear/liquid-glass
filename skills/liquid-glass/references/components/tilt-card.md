<!-- Generated from src/docs/content.ts by scripts/ai-files.ts. Do not edit by hand. -->

# GlassTiltCard

> A card that leans under the pointer, with layers that float above it.

```tsx
import { HugeiconsIcon } from '@hugeicons/react'
import { MusicNote01Icon } from '@hugeicons/core-free-icons'

import { GlassTiltCard, GlassTiltLayer } from '@/components/liquid-glass/glass-tilt-card'

// Move the mouse over the card, or put a finger on it: it leans to where you are. The icon and the title are
// layers that float above it, the higher one by more. The coloured shapes give the glass something behind it.
export default function Demo() {
  return (
    <div className="relative isolate flex w-full max-w-xl items-center justify-center py-10">
      <span aria-hidden className="absolute top-2 right-[14%] -z-10 size-44 rounded-full bg-[#ff375f]" />
      <span aria-hidden className="absolute bottom-0 left-[12%] -z-10 size-52 rounded-full bg-[#0a84ff]" />
      <GlassTiltCard className="flex h-56 w-full max-w-80 flex-col justify-between p-5">
        <div className="flex items-start justify-between gap-3">
          <p className="text-sm opacity-70">Tonight, 20:30</p>
          <GlassTiltLayer depth={60} className="grid size-12 shrink-0 place-items-center rounded-[14px] bg-current/10">
            <HugeiconsIcon icon={MusicNote01Icon} className="size-6" />
          </GlassTiltLayer>
        </div>
        <GlassTiltLayer depth={30}>
          <p className="text-[28px] leading-8 font-semibold tracking-tight">Night at the opera</p>
          <p className="mt-1 text-sm opacity-70">Row 4, seat 12</p>
        </GlassTiltLayer>
      </GlassTiltCard>
    </div>
  )
}
```

**Use it for**

- One card that may show off: a ticket, a cover, a member's card.
- A few pictures in a row, each a card.

**Not for**

- Cards that are read or filled in one after the other: a Card that lies still is calmer.
- A long list or a table of cards.
- To say that something can be pressed: give it a button or a link.

```bash
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/tilt-card.json
```

The code on this page also uses Hugeicons:

```bash
npm install @hugeicons/core-free-icons @hugeicons/react
```

## Usage

```tsx
import { GlassTiltCard, GlassTiltLayer } from '@/components/liquid-glass/glass-tilt-card'

<GlassTiltCard className="w-72 p-5">
  <GlassTiltLayer depth={40}>
    <h3>Night at the opera</h3>
  </GlassTiltLayer>
  <p>Row 4, seat 12</p>
</GlassTiltCard>
```

It is a GlassCard, and `className` is that card's: its size, its room at the edges, its corners. It never stands out of its place as it leans, so it may lie at the edge of the page. A `transform` of yours is lost, for the card writes its own: use `translate`, `rotate` and `scale`, which are left alone.

A card that is a link as a whole: put the link round it. The leaning card draws back from the edge of its place, and a link inside it would miss a press there.

## Examples

### Pictures with depth

```tsx
import { GlassTiltCard, GlassTiltLayer } from '@/components/liquid-glass/glass-tilt-card'

const views = [
  { place: 'Kazbegi', sky: 'bg-[#8ec5e8]', sun: 'bg-[#fff3c4]', far: 'bg-[#5b87a6]', near: 'bg-[#2f5d46]' },
  { place: 'Vashlovani', sky: 'bg-[#f6d6a8]', sun: 'bg-[#e8633a]', far: 'bg-[#d99a5b]', near: 'bg-[#8a4f2d]' },
]

// With `variant="bare"` the picture is the whole card, without glass. Its parts are layers at different depths:
// the hills in front stand above the card, the sun lies far under it, so the picture is deep as it leans.
export default function Demo() {
  return (
    <div className="flex flex-wrap justify-center gap-6">
      {views.map(({ place, sky, sun, far, near }) => (
        <GlassTiltCard key={place} variant="bare" tilt={14} className={`h-72 w-56 overflow-hidden ${sky}`}>
          <GlassTiltLayer depth={-90} className={`absolute top-12 right-10 size-16 rounded-full ${sun}`} />
          <GlassTiltLayer depth={-30} className="absolute inset-0">
            <span className={`absolute top-[42%] left-[14%] size-full rotate-45 rounded-[28px] ${far}`} />
          </GlassTiltLayer>
          <GlassTiltLayer depth={40} className="absolute inset-0">
            <span className={`absolute top-[62%] -left-[34%] size-[130%] rotate-45 rounded-[28px] ${near}`} />
            <p className={`absolute -inset-x-5 -bottom-5 px-10 pt-3 pb-10 text-[17px] leading-6 font-semibold text-white ${near}`}>{place}</p>
          </GlassTiltLayer>
        </GlassTiltCard>
      ))}
    </div>
  )
}
```

With `variant="bare"` what you bring is the card, without glass. A layer with a `depth` below 0 lies under the card. Let layers that fill a picture reach a little past its edge, and cut the picture with `overflow-hidden`.

## API reference

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `GlassTiltCard tilt` | `number` | `10` | How far it leans at its edge, in degrees, up to 20. `0` holds it still. |
| `GlassTiltCard variant` | `'glass' \| 'bare'` | `'glass'` | `glass` is a GlassCard; `bare` takes what you bring as the card. |
| `GlassTiltCard className` | `string` | — | On the card: its size, its room at the edges, its corners. |
| `GlassTiltLayer depth` | `number` | `24` | How far above the card it floats, in px. Below 0 it lies under it. |

## Accessibility

- The lean says nothing and does nothing, so nobody misses anything without it. Buttons, links and fields on the card work as on any other.
- A finger that touches the card leans it, and the page still scrolls under it.
- With reduced motion the card lies still.

Source: https://liquidglasskit.vercel.app/docs/tilt-card
