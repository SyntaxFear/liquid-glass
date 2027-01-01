<!-- Generated from src/docs/content.ts by scripts/ai-files.ts. Do not edit by hand. -->

# GlassScrollProgress

> A thin line along the top that says how much of a long text has gone by, with a bead of clear glass at its head. For the page, for one article in it, or for a box that scrolls.

```tsx
'use client'

import { FOCUS_INSIDE } from '@/components/liquid-glass/glass-parts'
import { GlassScrollBar, NO_BARS } from '@/components/liquid-glass/glass-scroll-bar'
import { GlassScrollProgress } from '@/components/liquid-glass/glass-scroll-progress'

const parts = [
  ['The last ferry', 'It leaves at ten past eleven, and nobody has ever seen it leave on time. The captain waits for the baker, who brings the bread for the island, and the baker waits for the bread.', '#be123c'],
  ['Forty minutes', 'There is one bench on deck that is out of the wind. It is never free, because whoever finds it stays, and tells the next one where the second best place is.', '#0f766e'],
  ['The harbour', 'You see the light long before the land. Then a wall, then a man with a rope, who has done this every night since he was fourteen and still looks pleased when it works.', '#b45309'],
  ['Bread at midnight', 'The whole island is awake for it. Nobody says why. You are handed the end of a loaf, and that is how you know that you have arrived.', '#7e22ce'],
]

/** A part of it has been read already. */
const goOn = (story: HTMLElement | null) => void (story && (story.scrollTop = 330))

// A story in a window. Scroll it: the line along the top grows with the page, and is full at its end.
// The bead at its head is glass, and bends what goes by under it.
export default function Demo() {
  return (
    // kit-ok: a page
    <div className="relative w-full max-w-md overflow-hidden rounded-[20px] border border-black/10 bg-white text-neutral-900 dark:border-white/12 dark:bg-[#1c1d20] dark:text-white">
      <GlassScrollProgress className="absolute" />
      <div ref={goOn} className={`h-[26rem] overflow-y-auto rounded-[19px] ${FOCUS_INSIDE} ${NO_BARS}`} tabIndex={0} role="group" aria-label="The story">
        {parts.map(([title, text, colour]) => (
          <section key={title}>
            <div aria-hidden className="h-36" style={{ background: colour }} />
            <h3 className="px-5 pt-5 text-[20px] leading-7 font-semibold">{title}</h3>
            <p className="px-5 pt-1 pb-8 text-[15px] leading-6 text-pretty text-neutral-600 dark:text-neutral-400">{text}</p>
          </section>
        ))}
      </div>
      <GlassScrollBar />
    </div>
  )
}
```

**Use it for**

- An article, a story, a long set of terms: something read from its top to its end.
- A page that looks endless and is not.

**Not for**

- A text with headings one jumps between: use Table of Contents.
- A page that is on its way: use Top Loading Bar.
- Work with an end, such as an upload: use Progress.

```bash
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/scroll-progress.json
```

The code on this page also uses Seat Picker:

```bash
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/seat-picker.json
```

## Usage

```tsx
import { GlassScrollProgress } from '@/components/liquid-glass/glass-scroll-progress'

// The whole page
<GlassScrollProgress />

// The article alone, under a bar of 56 px
<GlassScrollProgress from="article" className="top-14" />

// A box that scrolls
<div className="relative">
  <div className="h-96 overflow-y-auto">…</div>
  <GlassScrollProgress className="absolute" />
</div>
```

It finds what scrolls by itself: the box that it lies in or over, or else the page. At the top there is no line yet, and on a page that does not scroll there is none at all. Pictures that load, comments that are added: it measures again. In a Dialog or a Sheet put it and what scrolls into one box that is `relative` (`relative flex min-h-0 flex-col` around a `GlassSheetBody`): beside the title it goes by the page behind.

## Examples

### One text on the page

```tsx
'use client'

import { useRef } from 'react'

import { FOCUS_INSIDE } from '@/components/liquid-glass/glass-parts'
import { GlassScrollBar, NO_BARS } from '@/components/liquid-glass/glass-scroll-bar'
import { GlassScrollProgress } from '@/components/liquid-glass/glass-scroll-progress'

const more = ['Nine kinds of mole', 'Tyres and tea', 'Rain in Mestia', 'Whales, maybe']

// Under the text there is more, which is not to be read to the end: with `from` the line goes by the
// text alone. Scroll: it is full as the last line of the recipe comes into view.
export default function Demo() {
  const text = useRef<HTMLElement>(null)
  return (
    // kit-ok: a page
    <div className="relative w-full max-w-md overflow-hidden rounded-[20px] border border-black/10 bg-white text-neutral-900 dark:border-white/12 dark:bg-[#1c1d20] dark:text-white">
      <GlassScrollProgress from={text} color="#d9481c" className="absolute" />
      <div className={`h-80 overflow-y-auto rounded-[19px] px-5 pt-5 pb-6 ${FOCUS_INSIDE} ${NO_BARS}`} tabIndex={0} role="group" aria-label="The recipe">
        <article ref={text} className="space-y-3 text-[15px] leading-6 text-pretty">
          <h3 className="text-[20px] leading-7 font-semibold">Bread at five</h3>
          <p>Mix the flour and the water before you go to bed, and leave the salt out. It will look like nothing at all. That is right.</p>
          <p>At four, add the salt and the yeast. Fold it over itself from four sides, wait a quarter of an hour, and do it again, three times in all.</p>
          <p>At half past four the oven goes on, as hot as it gets, with the pot in it. The dough goes into the hot pot, and the lid on that.</p>
          <p>Twenty minutes with the lid, twenty without. Then the hard part: leave it alone until it no longer sings.</p>
        </article>
        <h4 className="mt-10 text-sm font-semibold">More to read</h4>
        <ul className="mt-2 grid grid-cols-2 gap-3">
          {more.map((title) => (
            <li key={title} className="flex h-28 items-end rounded-2xl bg-[#0f766e] p-4 text-sm font-semibold text-white">
              {title}
            </li>
          ))}
        </ul>
      </div>
      <GlassScrollBar />
    </div>
  )
}
```

With `from` it goes by one text, and not by what stands above and under it: empty until the top of the text reaches the top, and full as its last line comes into view. `color` is any CSS colour but `currentColor`.

## API reference

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `from` | `string \| RefObject<HTMLElement \| null>` | — | Which text: a CSS selector or a ref. Without it, the whole of what scrolls. |
| `color` | `string` | — | The colour of the line and the bead, any CSS colour but `currentColor`. Without it, the kit's blue. |
| `className` | `string` | — | Its place and its layer: `top-14` under a bar, `absolute` for the top of a box that is `relative`, `sticky top-0` inside of one that scrolls. |

## Accessibility

- It is for the eye alone and is not read out: a screen reader says by itself where in a text one is.
- It never takes a press, and is not printed.
- Under reduced motion there is the line without the bead.

Source: https://liquidglasskit.vercel.app/docs/scroll-progress
