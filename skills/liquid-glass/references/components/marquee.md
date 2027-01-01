<!-- Generated from src/docs/content.ts by scripts/ai-files.ts. Do not edit by hand. -->

# GlassMarquee

> A row that runs without end: logos, quotes, the news of the day. It slows down under the pointer, can be stopped with a button, and can be taken by hand and thrown.

```tsx
import { HugeiconsIcon } from '@hugeicons/react'
import { AnchorIcon, BridgeIcon, Compass01Icon, FlowerIcon, KiteIcon, Moon02Icon, Train01Icon } from '@hugeicons/core-free-icons'

import { GlassMarquee } from '@/components/liquid-glass/glass-marquee'

const partners = [
  { name: 'Harbourline', icon: AnchorIcon },
  { name: 'Kite & Co', icon: KiteIcon },
  { name: 'Old Bridge', icon: BridgeIcon },
  { name: 'Northlight', icon: Moon02Icon },
  { name: 'Meadow', icon: FlowerIcon },
  { name: 'Compass Rose', icon: Compass01Icon },
  { name: 'Night Rail', icon: Train01Icon },
]

// Rest the pointer on the row: it slows down and stands, and gathers speed again as you leave. The button at
// its end stops it for good. The names are given once; the row repeats them as often as its width needs.
export default function Demo() {
  return (
    <GlassMarquee aria-label="Our partners" className="max-w-2xl text-neutral-700 dark:text-neutral-300">
      {partners.map(({ name, icon }) => (
        <span key={name} className="flex items-center gap-2.5 text-xl font-semibold tracking-tight whitespace-nowrap">
          <HugeiconsIcon icon={icon} className="size-6" strokeWidth={2} />
          {name}
        </span>
      ))}
    </GlassMarquee>
  )
}
```

**Use it for**

- Many small things of one kind that nobody has to see all of: partners, press, what guests say.
- A place on a landing page that should look alive without asking for anything.

**Not for**

- Anything that has to be read or found: it goes away while you look. Use Scroll Area, or a plain list.
- News everybody has to see: use Banner.
- Words that flow inside a small pill of glass: that is Badge.

```bash
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/marquee.json
```

The code on this page also uses Hugeicons:

```bash
npm install @hugeicons/core-free-icons @hugeicons/react
```

## Usage

```tsx
import { GlassMarquee } from '@/components/liquid-glass/glass-marquee'

<GlassMarquee aria-label="Our partners">
  {partners.map((partner) => <Logo key={partner.id} {...partner} />)}
</GlassMarquee>

<GlassMarquee draggable speed={24} direction="end" contentClassName="gap-4 items-stretch">
  {quotes.map((quote) => <Quote key={quote.id} {...quote} />)}
</GlassMarquee>
```

Give it each thing once. It measures them and repeats the row as often as its width needs, again when a picture has come or the window has changed. What has a state of its own, a Like Button, takes it from you (`pressed`): each repeat would keep one of its own. `speed` is in px a second, so a long row and a short one run alike. The browser runs it, off the page's own thread; the kit's engine works only while the speed changes. Keep what runs plain: a glass in the row is drawn again on every frame, and once more in each repeat. Needs UI SDK's packages (`@ui-sdk/core` and `@ui-sdk/react`) for its button and for Scroll Area; the install command adds them.

## Examples

### Two rows to take by hand

```tsx
'use client'

import { useState } from 'react'

import { BUTTON_SQUARE, GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassMarquee } from '@/components/liquid-glass/glass-marquee'
import { Glyph, INK, PLATE, QUIET } from '@/components/liquid-glass/glass-parts'

const quotes = [
  { name: 'Nino', from: 'Tbilisi', text: 'We were in Batumi before the coffee was cold.' },
  { name: 'Mateo', from: 'Oaxaca', text: 'Changed the date twice, never had to call anyone.' },
  { name: 'Aylin', from: 'Izmir', text: 'The room looked like its picture. That is rare.' },
  { name: 'Tomasz', from: 'Gdańsk', text: 'Two bikes, one dog, no questions asked.' },
  { name: 'Hana', from: 'Kyoto', text: 'The night train is the best hotel I have slept in.' },
  { name: 'Kwame', from: 'Accra', text: 'My mother booked it herself. She is eighty-one.' },
]

function Quote({ name, from, text }: (typeof quotes)[number]) {
  return (
    <figure className={`flex w-64 flex-col justify-between gap-3 rounded-[20px] p-4 text-sm leading-5 ${PLATE} ${INK}`}>
      <blockquote className="text-pretty">{text}</blockquote>
      <figcaption className={QUIET}>
        {name}, {from}
      </figcaption>
    </figure>
  )
}

// Two rows, one against the other. Take one by hand and throw it: it glides on, slows, and falls back into its
// own pace. What runs is a plate and no glass, which would be drawn anew on every frame. One button stops both: `paused` is yours, and `pauseLabel={null}` leaves out the rows' own.
export default function Demo() {
  const [paused, setPaused] = useState(false)
  const row = { draggable: true, paused, pauseLabel: null, contentClassName: 'gap-3 items-stretch' }
  return (
    <div className="flex w-full flex-col items-center gap-3">
      <GlassMarquee aria-label="What guests say" {...row}>
        {quotes.slice(0, 3).map((quote) => (
          <Quote key={quote.name} {...quote} />
        ))}
      </GlassMarquee>
      <GlassMarquee aria-label="More of what guests say" direction="end" speed={28} {...row}>
        {quotes.slice(3).map((quote) => (
          <Quote key={quote.name} {...quote} />
        ))}
      </GlassMarquee>
      {/* (Under reduced motion nothing runs, and there is nothing to stop.) */}
      <GlassButton size="sm" aria-label={paused ? 'Play' : 'Pause'} className={`${BUTTON_SQUARE.sm} motion-reduce:hidden`} onClick={() => setPaused(!paused)}>
        <Glyph name={paused ? 'play' : 'pause'} strokeWidth={2.4} />
      </GlassButton>
    </div>
  )
}
```

With `draggable` it follows the hand, glides on when it is thrown, either way, and falls back into its own pace. A drag is no press on what lies under it. On a touch screen a finger that goes up or down still scrolls the page. Two rows want one button: keep `paused` yourself and leave out theirs with `pauseLabel={null}`.

### A column

```tsx
'use client'

import { GlassMarquee } from '@/components/liquid-glass/glass-marquee'
import { FOCUS_INSIDE, INK, PLATE, QUIET } from '@/components/liquid-glass/glass-parts'

const bookings = [
  { name: 'Ines', place: 'Harbour room', when: '12 June', color: '#0a84ff' },
  { name: 'Davit', place: 'Under the roof', when: '14 June', color: '#ff6b3d' },
  { name: 'Mei', place: 'Garden room', when: '14 June', color: '#30a46c' },
  { name: 'Omar', place: 'The corner', when: '19 June', color: '#8e4ec6' },
  { name: 'Freya', place: 'Old kitchen', when: '21 June', color: '#e5484d' },
]

// The same on end: a column that runs up. It has a height of its own (`h-80` here), and with only five rows
// in it still no end. Tab goes to each name once, and brings it into sight.
export default function Demo() {
  return (
    <GlassMarquee orientation="vertical" speed={24} aria-label="Booked today" className="h-80 w-72" contentClassName="gap-2">
      {bookings.map(({ name, place, when, color }) => (
        <a
          key={name}
          href={`#${name.toLowerCase()}`}
          onClick={(event) => event.preventDefault()}
          className={`flex items-center gap-3 rounded-[20px] p-3 text-sm leading-5 ${PLATE} ${INK} ${FOCUS_INSIDE}`}
        >
          <span aria-hidden className="size-9 shrink-0 rounded-full" style={{ background: color }} />
          <span className="min-w-0 flex-1">
            <span className="block font-medium">{place}</span>
            <span className={`block ${QUIET}`}>
              {name}, from {when}
            </span>
          </span>
        </a>
      ))}
    </GlassMarquee>
  )
}
```

`orientation="vertical"` runs up, or down with `direction="end"`. It needs a height: 20rem unless `className` says otherwise. What stands in it can be links: Tab goes to each of them once, the column stands still, and the one that has the focus comes clear of the fade.

## API reference

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `children` | `ReactNode` | — | What runs, each thing once. In a row a card that is as wide as its place (Testimonial, Product Card) is 20rem wide, unless you say a width. |
| `speed` | `number` | `40` | How fast, in px a second. |
| `direction` | `'start' \| 'end'` | `'start'` | Where it runs to: the start of the line (to the left, or up), or its end. It turns round with the direction of the text. |
| `orientation` | `'horizontal' \| 'vertical'` | `'horizontal'` | A row or a column. |
| `draggable` | `boolean` | `false` | It can be taken by hand and thrown. |
| `edges` | `'fade' \| 'none'` | `'fade'` | Its two ends: they fade, or are cut. |
| `paused / defaultPaused` | `boolean` | `false` | Whether it stands: yours to keep, or what it starts with. |
| `onPausedChange` | `(paused: boolean) => void` | — | Runs when its button is pressed. The pointer and the focus only hold it. |
| `pauseLabel / playLabel` | `string \| null / string` | `'Pause' / 'Play'` | The accessible name of the button, in the page's language. `null` leaves it out: then bring one of your own. |
| `className` | `string` | — | On the box: its width, and the height of a column (20rem by default). |
| `contentClassName` | `string` | — | On what runs: the gap (`gap-10` by default) and how things line up (`items-*`). |
| `aria-label / aria-labelledby` | `string` | — | Names it for a screen reader: it is then a region. |

## Accessibility

- What moves by itself for more than five seconds needs a way to stop it (WCAG 2.2.2), and a finger cannot rest on it as a pointer does: so the button is always there.
- It is read once and tabbed through once. The repeats are hidden from a screen reader and are no stops of Tab, but a press on one of them counts.
- With reduced motion it is a row that stands still and scrolls, once and without the button: a Scroll Area. Without WebGL2 it starts and stops at once.

Source: https://liquidglasskit.vercel.app/docs/marquee
