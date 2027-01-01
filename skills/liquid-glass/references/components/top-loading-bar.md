<!-- Generated from src/docs/content.ts by scripts/ai-files.ts. Do not edit by hand. -->

# GlassTopLoadingBar

> The thin line along the top of the window while a page is on its way. It sets off at once, slows down as the wait grows, and runs out when the page is there, with a bead of clear glass at its head.

```tsx
'use client'

import { useEffect, useState } from 'react'

import { GlassSoftButton } from '@/components/liquid-glass/glass-soft-button'
import { GlassTopLoadingBar, createLoadingBar } from '@/components/liquid-glass/glass-top-loading-bar'

const bar = createLoadingBar()

const pages = [
  { name: 'Trips', title: 'Three days in Svaneti', text: 'Mestia, the towers of Ushguli, and the glacier under Shkhara.', sky: '#0f766e', hill: '#134e4a', snow: '#ccfbf1', takes: 1700 },
  { name: 'Guides', title: 'Nino, Tariku and Ana', text: 'They know every path, and which of them is under snow.', sky: '#b45309', hill: '#7c2d12', snow: '#fde68a', takes: 3200 },
  { name: 'Prices', title: 'From 240 lari a day', text: 'With a guide, two meals and a bed. Children pay half.', sky: '#1d4ed8', hill: '#1e3a8a', snow: '#dbeafe', takes: 60 },
]

/** As your router or your fetch does: here is the page, after a while. */
const load = (page: (typeof pages)[number]) => new Promise<typeof page>((done) => setTimeout(() => done(page), page.takes))

// A site in a window, whose first page is on its way as you come. Press Guides: the line sets off along the
// top, slows down as the wait grows, and runs out when the page is there; its bead bends the picture under
// it. Prices is there in 60 ms, so nothing shows for it. Press two in a row, and the line waits for both.
export default function Demo() {
  const [page, setPage] = useState(pages[0])
  useEffect(() => void bar.track(load(pages[0])), [])
  return (
    // A page
    <div className="relative w-full max-w-md overflow-hidden rounded-[20px] border border-black/10 bg-white text-neutral-900 dark:border-white/12 dark:bg-[#1c1d20] dark:text-white">
      <GlassTopLoadingBar controller={bar} className="absolute" />
      <div aria-hidden className="relative h-36 overflow-hidden" style={{ background: page.sky }}>
        <div className="absolute top-3 right-14 size-14 rounded-full" style={{ background: page.snow }} />
        <div className="absolute -bottom-20 -left-6 size-52 rounded-full" style={{ background: page.hill }} />
        <div className="absolute top-0 left-24 h-24 w-3" style={{ background: page.snow }} />
        <div className="absolute top-0 left-40 h-14 w-3" style={{ background: page.hill }} />
      </div>
      <div className="p-5">
        <h3 className="text-[17px] leading-6 font-semibold">{page.title}</h3>
        <p className="mt-1 min-h-10 text-sm text-neutral-600 dark:text-neutral-400">{page.text}</p>
        <nav aria-label="Site" className="mt-4 flex gap-1">
          {pages.map((to) => (
            <GlassSoftButton key={to.name} variant={to === page ? 'quiet' : 'bare'} aria-current={to === page ? 'page' : undefined} onClick={async () => setPage(await bar.track(load(to)))}>
              {to.name}
            </GlassSoftButton>
          ))}
        </nav>
      </div>
    </div>
  )
}
```

**Use it for**

- Going from one page to the next, where the old one stays until the new one is there.
- Work the whole page waits for and nobody has to look at.

**Not for**

- One part of the page that is on its way: use Skeleton.
- Work someone has started and waits for: use Progress, or Action Button.

```bash
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/top-loading-bar.json
```

The code on this page also uses Button:

```bash
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/button.json
```

## Usage

```tsx
import { GlassTopLoadingBar, createLoadingBar } from '@/components/liquid-glass/glass-top-loading-bar'

// Once, outside of React:
export const bar = createLoadingBar()

// Once, near the root of your app:
<GlassTopLoadingBar controller={bar} />

// From anywhere, a promise or a router's events:
const trips = await bar.track(fetchTrips())
router.on('start', bar.start)
router.on('end', bar.done)

// Or where your router says it with a boolean:
<GlassTopLoadingBar loading={navigation.state === 'loading'} />
```

Nobody knows how long a page takes, so on its own the line slows down towards nine tenths of the way and waits there. Work that is over within 120 ms (`delay`) shows nothing. Several at a time are counted and the line runs out after the last; something new that begins while it runs out carries it on from where it is.

## Examples

### Where you know how far

```tsx
'use client'

import { useEffect, useState } from 'react'

import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassTopLoadingBar, createLoadingBar } from '@/components/liquid-glass/glass-top-loading-bar'

const bar = createLoadingBar()
const photos = ['#0a5fd6', '#0f766e', '#b45309', '#7e22ce', '#be123c', '#15803d']

// Here the page knows how far it is: `bar.set` after each photo, so the line goes from one to the next and
// a screen reader is told the number. In a colour of its own, along the top of its box.
export default function Demo() {
  const [shown, setShown] = useState(photos.length)
  useEffect(() => {
    if (shown === photos.length) return
    bar.start()
    return () => bar.done()
  }, [shown === photos.length])
  useEffect(() => {
    if (shown === photos.length) return
    if (shown) bar.set(shown / photos.length)
    const id = setTimeout(() => setShown(shown + 1), 420 + (shown % 3) * 320)
    return () => clearTimeout(id)
  }, [shown])
  return (
    <div className="flex w-full max-w-sm flex-col items-center gap-6">
      {/* A page */}
      <div className="relative w-full overflow-hidden rounded-[20px] border border-black/10 bg-white p-2 dark:border-white/12 dark:bg-[#1c1d20]">
        <GlassTopLoadingBar controller={bar} color="#ff2d55" label="Loading photos" className="absolute" />
        <ul className="grid grid-cols-3 gap-2">
          {photos.map((colour, i) => (
            <li key={colour} className="aspect-square rounded-[12px] bg-current/5">
              {i < shown && <span className="block size-full rounded-[inherit] transition-opacity duration-200 starting:opacity-0" style={{ background: colour }} />}
            </li>
          ))}
        </ul>
      </div>
      <GlassButton size="sm" onClick={() => setShown(0)}>Load again</GlassButton>
    </div>
  )
}
```

`bar.set` takes a share from 0 to 1 and never goes back. The bar stands at the top of the window by itself; `className="absolute"` puts it at the top of a box that is `relative`, and `top-14` under a header of yours.

## API reference

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `controller` | `GlassLoadingBarController` | — | What starts and ends it: `createLoadingBar()`. |
| `loading` | `boolean` | `false` | The same with a boolean: it runs for as long as this is true. |
| `delay` | `number` | `120` | Work that is over sooner than this (ms) shows nothing. |
| `color` | `string` | — | The colour of the line, any CSS colour but `currentColor`; the bead takes a little of it. By default the kit's blue. |
| `label` | `string` | `'Loading'` | What a screen reader calls it. |
| `className` | `string` | — | Its place (`top-14`, `absolute`) and its layer (`z-*`). |
| `createLoadingBar() start` | `() => void` | — | Something has begun. Every `start` has a `done` of its own. |
| `createLoadingBar() done` | `(all?: boolean) => void` | — | One of them is over; the line runs out with the last. `done(true)` ends all of them, for a router that says `start` twice and `done` once. |
| `createLoadingBar() set` | `(progress: number) => void` | — | How far it has come, from 0 to 1, where that is known. It counts only after a `start` (or in a `track`). |
| `createLoadingBar() track` | `(promise) => promise` | — | Counts a promise until it settles, either way, and gives it back. |
| `createLoadingBar() get / subscribe` | `() => { busy, progress } / (change) => () => void` | — | What is under way, and being told when that changes: for a bar or a cursor of your own. |

## Accessibility

- A `progressbar` that is there only while it shows. It says a number only where you gave one with `set`: a guess is not told as a fact.
- It does not say that the new page is there. Move the focus to its heading, or change the document's title, as your router does.
- With reduced motion nothing travels: the line is there from side to side, breathes in opacity and fades. Without WebGL2 the bead is a plain frosted one.

Source: https://liquidglasskit.vercel.app/docs/top-loading-bar
