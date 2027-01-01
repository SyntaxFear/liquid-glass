<!-- Generated from src/docs/content.ts by scripts/ai-files.ts. Do not edit by hand. -->

# GlassBackToTop

> A round button of glass that comes up once you are some way down a long page, and takes you back to its top. With a ring round the arrow it says how much has been read.

```tsx
'use client'

import { useEffect, useRef } from 'react'

import { GlassBackToTop } from '@/components/liquid-glass/glass-back-to-top'
import { GlassScrollBar, NO_BARS } from '@/components/liquid-glass/glass-scroll-bar'

const LOG = [
  ['First light', 'We left the harbour before the gulls were up. The water lay flat, and the oars were the only sound for an hour.'],
  ['The first lighthouse', 'White, with a red band, and no one in it. A cat watched us from the step and did not come down.'],
  ['Wind', 'By noon it had turned to the west. We put up the small sail and ate bread with one hand.'],
  ['The island', 'It was further than the map says. We came in under the cliffs and pulled the boat over the stones.'],
  ['Evening', 'A fire, a pot, and the second lighthouse across the sound, once every eight seconds.'],
  ['Rain', 'All night on the canvas. In the morning the path had become a stream, and we took it anyway.'],
  ['The way home', 'With the tide this time. Nobody rowed, and nobody said much.'],
]

// Scroll the log: some way down the button comes up, and a press takes you back to the first line.
// Here it is kept in the frame (`absolute`); on a page of yours it floats over the corner by itself.
export default function Demo() {
  // (The demo begins some way down, so that the button is there to be seen.)
  const box = useRef<HTMLDivElement>(null)
  useEffect(() => void box.current?.scrollTo({ top: 220, behavior: 'instant' }), [])
  return (
    // kit-ok: a page, with a button of glass over it: flat, as in Message Scroller's demo
    <div className="relative w-full max-w-sm overflow-clip rounded-[20px] border border-black/10 bg-neutral-100 text-black dark:border-white/12 dark:bg-[#1c1d20] dark:text-white">
      <div ref={box} tabIndex={0} role="region" aria-label="Log" className={`h-[22rem] overflow-y-auto px-6 py-5 outline-none focus-visible:outline-2 focus-visible:outline-solid focus-visible:-outline-offset-2 focus-visible:outline-[#3291FF] ${NO_BARS}`}>
        {LOG.map(([title, text]) => (
          <section key={title} className="pb-6 text-[15px] leading-6">
            <h3 className="pb-1 font-semibold">{title}</h3>
            <p className="opacity-70">{text}</p>
          </section>
        ))}
      </div>
      <GlassScrollBar />
      <GlassBackToTop after={120} className="absolute" />
    </div>
  )
}
```

**Use it for**

- Long pages one reads down: an article, a log, a list of results.
- Pages on a phone whose bar does not stay in sight.
- Where it helps to see how much is left, with `showProgress`.

**Not for**

- The main action of a page, such as Write: use Floating Action Button.
- A long page with parts one goes to: use Table of Contents.
- Pages of two windows or less: there is nothing to save.

```bash
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/back-to-top.json
```

The code on this page also uses Seat Picker:

```bash
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/seat-picker.json
```

> It is Button inside, which is built on UI SDK, so it needs `@ui-sdk/core` and `@ui-sdk/react`. The install command adds them at the exact version this was built on: UI SDK is in beta and its API may still change.

## Usage

```tsx
import { GlassBackToTop } from '@/components/liquid-glass/glass-back-to-top'

<main>…</main>
<GlassBackToTop />
```

Put it once, anywhere on the page. It finds what scrolls by itself: the page, or the box it lies over. In a frame of your own that is `relative`, beside the box that scrolls, give it `className="absolute"`. Beside a Floating Action Button, lift it with `bottom-24`: it goes while that button has its actions out. On a phone both go while an Action Bar is at the foot.

## Examples

### With progress and words

```tsx
'use client'

import { useEffect, useRef } from 'react'

import { GlassBackToTop } from '@/components/liquid-glass/glass-back-to-top'
import { GlassScrollBar, NO_BARS } from '@/components/liquid-glass/glass-scroll-bar'

const LOG = [
  ['First light', 'We left the harbour before the gulls were up. The water lay flat, and the oars were the only sound for an hour.'],
  ['The first lighthouse', 'White, with a red band, and no one in it. A cat watched us from the step and did not come down.'],
  ['Wind', 'By noon it had turned to the west. We put up the small sail and ate bread with one hand.'],
  ['The island', 'It was further than the map says. We came in under the cliffs and pulled the boat over the stones.'],
  ['Evening', 'A fire, a pot, and the second lighthouse across the sound, once every eight seconds.'],
  ['Rain', 'All night on the canvas. In the morning the path had become a stream, and we took it anyway.'],
  ['The way home', 'With the tide this time. Nobody rowed, and nobody said much.'],
]

// `showProgress` puts a ring round the arrow that fills on the way down, and `extended` writes the words
// beside it.
export default function Demo() {
  // (The demo begins some way down, so that the button is there to be seen.)
  const box = useRef<HTMLDivElement>(null)
  useEffect(() => void box.current?.scrollTo({ top: 220, behavior: 'instant' }), [])
  return (
    // kit-ok: a page, with a button of glass over it: flat, as in Message Scroller's demo
    <div className="relative w-full max-w-sm overflow-clip rounded-[20px] border border-black/10 bg-neutral-100 text-black dark:border-white/12 dark:bg-[#1c1d20] dark:text-white">
      <div ref={box} tabIndex={0} role="region" aria-label="Log" className={`h-[22rem] overflow-y-auto px-6 py-5 outline-none focus-visible:outline-2 focus-visible:outline-solid focus-visible:-outline-offset-2 focus-visible:outline-[#3291FF] ${NO_BARS}`}>
        {LOG.map(([title, text]) => (
          <section key={title} className="pb-6 text-[15px] leading-6">
            <h3 className="pb-1 font-semibold">{title}</h3>
            <p className="opacity-70">{text}</p>
          </section>
        ))}
      </div>
      <GlassScrollBar />
      <GlassBackToTop after={120} showProgress extended position="bottom-center" className="absolute" />
    </div>
  )
}
```

`showProgress` puts a ring round the arrow that fills on the way down. `extended` writes the label beside it, and `position` puts it in the middle or at the other side.

## API reference

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `label` | `string` | `'Back to top'` | Its name, and what it shows when `extended`. |
| `extended` | `boolean` | `false` | Shows the label beside the icon. |
| `after` | `number` | `400` | How far down one is before it comes, in px. |
| `showProgress` | `boolean` | `false` | A ring round the icon that fills on the way down. |
| `icon` | `ReactNode` | — | An icon in place of the arrow. |
| `size` | `'md' \| 'lg'` | `'lg'` | 40 or 48 px. |
| `position` | `'bottom-start' \| 'bottom-center' \| 'bottom-end'` | `'bottom-end'` | Where it stands along the bottom edge. |
| `onClick` | `(event) => void` | — | Runs on a press. `event.preventDefault()` leaves the way up to you. |
| `surface / tint / pull` | `GlassSurfaceOptions / number / boolean` | — | As on Button. |
| `className` | `string` | — | On its place: `bottom-24`, `absolute`, `z-50`. A `style` goes there too. |
| `buttonClassName` | `string` | — | On the glass: with Button's `material="tinted"`, its colour. |

## Accessibility

- It is a button with a name, also when it shows an arrow alone. The ring is not read.
- The focus goes to the top with the page, so Tab begins at the first link there.
- While it is not of use it is not in the page, and Tab does not stop at it.
- With reduced motion the page jumps to its top and the button only fades.

Source: https://liquidglasskit.vercel.app/docs/back-to-top
