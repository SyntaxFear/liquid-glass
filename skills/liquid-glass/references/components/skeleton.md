<!-- Generated from src/docs/content.ts by scripts/ai-files.ts. Do not edit by hand. -->

# GlassSkeleton

> The shape of what is on its way: lines as tall as the text they stand for, a circle for a face, a block for a picture. One soft light crosses all of them together, and what comes takes their place without moving the page.

```tsx
'use client'

import { useEffect, useState } from 'react'

import { GlassAvatar } from '@/components/liquid-glass/glass-avatar'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassPanel } from '@/components/liquid-glass/glass-panel'
import { GlassSkeleton } from '@/components/liquid-glass/glass-skeleton'

type Trip = { title: string; about: string; guide: string; note: string }
const trip: Trip = {
  title: 'Three days under Kazbek',
  about: 'By jeep to Stepantsminda, then on foot to the glacier and back over the Arsha pass, with two nights in a hut.',
  guide: 'Nino Beridze',
  note: 'Guide, speaks English',
}

/** The valley, in flat shapes. */
const Picture = () => (
  <svg aria-hidden viewBox="0 0 320 144" preserveAspectRatio="xMidYMid slice" className="size-full">
    <path fill="#bfe0f5" d="M0 0h320v144H0z" />
    <circle cx="250" cy="34" r="14" fill="#fff" />
    <path fill="#7f9bb3" d="m0 104 58-52 40 34 62-70 70 78 30-26 60 50v26H0z" />
    <path fill="#fff" d="m160 16 24 27-13 6-11-7-12 9-11-10z" />
    <path fill="#4e8a5b" d="M0 112c60-20 110-8 160 2s110 6 160-10v40H0z" />
  </svg>
)

// It loads for three seconds: the shape of the card stands in for it, and one light crosses all of
// its parts. Then the card fades in where the shape was, and nothing moves. Press the button to load
// it again. `fallback` is that shape: other GlassSkeletons, laid out as the card is.
export default function Demo() {
  const [shown, setShown] = useState<Trip | null>(null)
  useEffect(() => {
    if (shown) return
    const id = setTimeout(() => setShown(trip), 3000)
    return () => clearTimeout(id)
  }, [shown])
  return (
    <div className="flex w-full max-w-xs flex-col items-center gap-6">
      <GlassPanel className="w-full p-2">
        <GlassSkeleton
          loading={!shown}
          label="Loading the trip"
          fallback={
            <>
              <GlassSkeleton shape="block" className="h-36 rounded-[12px]" />
              <span className="block px-2 pt-4 pb-2">
                <GlassSkeleton className="w-4/5 text-[17px] leading-6" />
                <GlassSkeleton lines={3} className="mt-1 text-sm" />
                <span className="mt-4 flex items-center gap-3">
                  <GlassSkeleton shape="circle" className="size-10" />
                  <span className="flex-1">
                    <GlassSkeleton className="w-1/2 text-sm" />
                    <GlassSkeleton className="w-3/4 text-[13px] leading-5" />
                  </span>
                </span>
              </span>
            </>
          }
        >
          {shown && (
            <>
              <div className="h-36 overflow-hidden rounded-[12px]">
                <Picture />
              </div>
              <div className="px-2 pt-4 pb-2">
                <h3 className="text-[17px] leading-6 font-semibold">{shown.title}</h3>
                <p className="mt-1 text-sm opacity-70">{shown.about}</p>
                <div className="mt-4 flex items-center gap-3">
                  <GlassAvatar aria-hidden name={shown.guide} size="lg" />
                  <div>
                    <p className="text-sm font-medium">{shown.guide}</p>
                    <p className="text-[13px] leading-5 opacity-70">{shown.note}</p>
                  </div>
                </div>
              </div>
            </>
          )}
        </GlassSkeleton>
      </GlassPanel>
      <GlassButton size="sm" onClick={() => setShown(null)}>Load again</GlassButton>
    </div>
  )
}
```

**Use it for**

- Content whose shape is known before it is there: a card, a profile, the rows of a table.
- A `fallback` for React's Suspense.
- One value that comes later than the rest of its card.

**Not for**

- Work whose result has no shape yet, like a search or a save: use Spinner.
- Work that knows how far it has come: use Progress.
- A place where nothing is coming: use Empty State.

```bash
npx shadcn@4.24.1 add https://liquidglass.onemorethink.dev/r/skeleton.json
```

The code on this page also uses Avatar, Button and Card:

```bash
npx shadcn@4.24.1 add https://liquidglass.onemorethink.dev/r/avatar.json https://liquidglass.onemorethink.dev/r/button.json https://liquidglass.onemorethink.dev/r/card.json
```

## Usage

```tsx
import { GlassSkeleton } from '@/components/liquid-glass/glass-skeleton'

<GlassSkeleton lines={3} />
<GlassSkeleton shape="circle" className="size-8" />
<GlassSkeleton shape="block" className="h-40" />

// What is coming takes its place:
<GlassSkeleton loading={!trip} lines={3}>{trip?.about}</GlassSkeleton>

// A shape of your own, for a whole card:
<GlassSkeleton loading={!trip} label="Loading the trip" fallback={<TripShape />}>
  {trip && <Trip {...trip} />}
</GlassSkeleton>
```

A line is one line of the text around it, so a skeleton with a `text-sm` is as tall as the small text that will stand there. With `loading` and children it is the place itself: what comes fades in over 200 ms as the skeleton fades out from under it. The children are not rendered before that, so they may count on what has come. `className` belongs to the place and stays; to give one bar a width of its own, put a skeleton in `fallback`.

## Examples

### Lines, circles and blocks

```tsx
import { GlassSkeleton } from '@/components/liquid-glass/glass-skeleton'

const rows = ['w-1/2', 'w-2/3', 'w-2/5']

// A title, a paragraph, three rows and a chart, each a skeleton of its own. A line is as tall as a
// line of the text it stands for, so a larger text has a larger bar; and one light goes over them
// all, from one side of the window to the other.
export default function Demo() {
  return (
    <div className="grid w-full max-w-xl gap-8 text-neutral-900 sm:grid-cols-2 dark:text-white">
      <div>
        <GlassSkeleton className="w-3/4 text-[22px] leading-7" />
        <GlassSkeleton lines={4} className="mt-2 text-sm" />
      </div>
      <ul className="flex flex-col gap-4">
        {rows.map((width) => (
          <li key={width} className="flex items-center gap-3">
            <GlassSkeleton shape="circle" />
            <div className="flex-1">
              <GlassSkeleton className={`text-sm ${width}`} />
              <GlassSkeleton className="text-xs" />
            </div>
          </li>
        ))}
      </ul>
      <GlassSkeleton shape="block" className="h-32 sm:col-span-2" />
    </div>
  )
}
```

The light belongs to the window, not to a bar: every bar shows the piece of it that is over the bar, and one that is added later joins in step. It moves by `transform` alone, so it goes on while the page is busy.

### On glass, one value at a time

```tsx
'use client'

import { useEffect, useState } from 'react'

import { GlassCard } from '@/components/liquid-glass/glass-card'
import { GlassSkeleton } from '@/components/liquid-glass/glass-skeleton'

const facts = [
  { name: 'Distance', value: '12.4 km', after: 1600 },
  { name: 'Climb', value: '840 m', after: 2600 },
  { name: 'Time', value: '5 h 20 min', after: 4000 },
]

// On glass, each number a skeleton of its own: it takes the colour of the text on the card, light or
// dark, and is as tall as the number that will stand there, so the card keeps its size as they
// come one after another. The map over them waits for good.
export default function Demo() {
  const [passed, setPassed] = useState(0)
  useEffect(() => {
    const timers = facts.map(({ after }) => setTimeout(() => setPassed(after), after))
    return () => timers.forEach(clearTimeout)
  }, [])
  return (
    <div className="relative grid w-full max-w-md place-items-center overflow-hidden rounded-3xl bg-[#174833] px-4 py-12">
      <div aria-hidden className="absolute inset-0">
        <span className="absolute -top-8 -left-8 size-44 rounded-full bg-[#ffd60a]" />
        <span className="absolute -right-6 bottom-6 size-52 rounded-full bg-[#0a5fd6]" />
        <span className="absolute -bottom-4 left-16 h-14 w-40 rounded-t-full bg-[#f2f0e6]" />
      </div>
      <GlassCard className="w-full max-w-72 p-4">
        <GlassSkeleton shape="block" label="Loading the map" className="h-28 rounded-[12px]" />
        <dl className="mt-4 flex flex-col gap-1.5 text-sm">
          {facts.map(({ name, value, after }) => (
            <div key={name} className="flex justify-between gap-4">
              <dt className="opacity-70">{name}</dt>
              <dd className="w-20 text-end font-semibold tabular-nums">
                <GlassSkeleton loading={passed < after}>{value}</GlassSkeleton>
              </dd>
            </div>
          ))}
        </dl>
      </GlassCard>
    </div>
  )
}
```

## API reference

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `shape` | `'text' \| 'circle' \| 'block'` | `'text'` | Lines of text; a circle of 40 px, or your `size-*`; or a block as wide as its place and 96 px tall, or your `h-*`. |
| `lines` | `number` | `1` | How many lines of text. The last of several is 60% long. |
| `loading` | `boolean` | `true` | Whether it is still on its way. |
| `children` | `ReactNode` | — | What is coming. It is rendered once `loading` is false. |
| `fallback` | `ReactNode` | — | A skeleton of your own in place of the shape: other GlassSkeletons, laid out as what is coming. |
| `label` | `string` | `'Loading'` | What a screen reader says while it loads. The same words are said once, however many skeletons have them; an empty string leaves them out. |
| `className` | `string` | — | On the place: its size, its margins, a text size, the corners of a block (`rounded-*`). |

## Accessibility

- The bars are hidden from a screen reader; one `status` says the label for all of them. Say what is coming where you can: "Loading the trip".
- Its place is `aria-busy` while it loads. In a table or a list of yours, put `aria-busy` on that and give the skeletons `label=""` if it has words of its own.
- With reduced motion there is no light: the bars are steady, and what comes still fades in.

Source: https://liquidglass.onemorethink.dev/docs/skeleton
