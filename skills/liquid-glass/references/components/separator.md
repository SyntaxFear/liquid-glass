<!-- Generated from src/docs/content.ts by scripts/ai-files.ts. Do not edit by hand. -->

# GlassSeparator

> A hairline between two things, across or upright, with a word or an icon in its middle if you give it one. Over a picture it can be a thin rod of clear glass.

```tsx
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassSeparator } from '@/components/liquid-glass/glass-separator'

// The three ways it is used: upright between facts in a row, across between two parts, and with a
// word in its middle between two choices. The line takes the colour of the text around it, faint.
export default function Demo() {
  return (
    <div className="flex w-full max-w-72 flex-col gap-5 text-sm text-neutral-900 dark:text-white">
      <div>
        <p className="text-[17px] leading-6 font-semibold">Harbour House</p>
        <div className="mt-1.5 flex gap-3 leading-5 text-neutral-600 dark:text-neutral-400">
          3 nights
          <GlassSeparator orientation="vertical" />
          2 guests
          <GlassSeparator orientation="vertical" />
          1 room
        </div>
      </div>
      <GlassSeparator />
      <div className="flex justify-between leading-5 font-medium tabular-nums">
        Total <span>€420</span>
      </div>
      <div className="flex flex-col gap-3">
        <GlassButton material="tinted" className="bg-[#0088ff] text-white dark:bg-[#0091ff]">
          Reserve
        </GlassButton>
        <GlassSeparator>or</GlassSeparator>
        <GlassButton>Ask the host</GlassButton>
      </div>
    </div>
  )
}
```

**Use it for**

- Two parts of one surface that space alone does not keep apart.
- Facts side by side in a row, with an upright one.
- Two ways to do one thing, with "or" between them.

**Not for**

- Between every two things: more space, or a heading, parts most of them.
- Inside a menu or a button group: they have separators of their own.

```bash
npx shadcn@4.24.1 add https://liquidglass.onemorethink.dev/r/separator.json
```

The code on this page also uses Button:

```bash
npx shadcn@4.24.1 add https://liquidglass.onemorethink.dev/r/button.json
```

> What it says to a screen reader comes from UI SDK's Separator, so Separator needs `@ui-sdk/core` and `@ui-sdk/react`. The install command adds them at the exact version this was built on: UI SDK is in beta and its API may still change.

## Usage

```tsx
import { GlassSeparator } from '@/components/liquid-glass/glass-separator'

<GlassSeparator />
<GlassSeparator>or</GlassSeparator>

<div className="flex gap-3">
  3 nights
  <GlassSeparator orientation="vertical" />
  2 guests
</div>
```

The line is the text's own colour at 15%, so it is right on the page, on a panel and on glass. It takes the length of what holds it: across, the width; upright, in a flex row, its height. The space around it is yours: a margin, or the gap of the row.

## Examples

### In a list

```tsx
import { HugeiconsIcon } from '@hugeicons/react'
import { Moon02Icon } from '@hugeicons/core-free-icons'

import { GlassAvatar } from '@/components/liquid-glass/glass-avatar'
import { GlassSeparator } from '@/components/liquid-glass/glass-separator'

const people = [
  { name: 'Lena Fischer', note: 'Arrives at 14:20' },
  { name: 'Tariq Aziz', note: 'Arrives at 16:05' },
  { name: 'Mei Chen', note: 'Arrives at 23:40' },
]

// In a list the line starts where the text does: a margin of your own (`ms-11`) does that. Only for
// the eye here (`decorative`), since a screen reader already knows it is a list. An icon can stand
// in the middle as a word can.
export default function Demo() {
  return (
    <ul className="flex w-full max-w-72 flex-col gap-3 text-sm text-neutral-900 dark:text-white">
      {people.map(({ name, note }, i) => (
        <li key={name} className="flex flex-col gap-3">
          {i === 1 && <GlassSeparator decorative className="ms-11" />}
          {i === 2 && (
            <GlassSeparator decorative>
              <HugeiconsIcon icon={Moon02Icon} />
            </GlassSeparator>
          )}
          <span className="flex items-center gap-3 leading-5">
            <GlassAvatar name={name} aria-hidden />
            <span>
              <span className="block font-medium">{name}</span>
              <span className="block text-neutral-600 dark:text-neutral-400">{note}</span>
            </span>
          </span>
        </li>
      ))}
    </ul>
  )
}
```

This example also uses Avatar and Hugeicons:

```bash
npm install @hugeicons/core-free-icons @hugeicons/react
npx shadcn@4.24.1 add https://liquidglass.onemorethink.dev/r/avatar.json
```

A margin of your own (`ms-11`) starts the line where the text does; `inset` stops it short of both ends. Where the page already says that things are apart, as a list does, `decorative` keeps it from a screen reader.

### A rod of glass over a picture

```tsx
import { GlassSeparator } from '@/components/liquid-glass/glass-separator'

// Over a picture a hairline is lost. The rod is clear glass, 3 px thick: it carries its own two
// edges of light, so it is seen on every colour, and bends what passes under it.
// The picture is flat colour in plain DOM.
export default function Demo() {
  return (
    <div className="relative isolate flex h-72 w-full max-w-md flex-col justify-end overflow-hidden rounded-3xl bg-[#1b4965] p-6 text-white">
      <div aria-hidden className="absolute inset-0 -z-10">
        <span className="absolute top-8 right-14 size-24 rounded-full bg-[#ffb703]" />
        <span className="absolute -bottom-40 -left-16 size-96 rounded-full bg-[#2c7a7b]" />
        <span className="absolute -right-24 -bottom-52 size-96 rounded-full bg-[#14532d]" />
      </div>
      <p className="text-[22px] leading-7 font-semibold">Along the north coast</p>
      <GlassSeparator variant="glass" className="my-4" />
      <div className="flex h-10 items-center gap-5 text-sm leading-5 font-medium">
        <span>
          Friday
          <br />
          08:30
        </span>
        <GlassSeparator variant="glass" orientation="vertical" />
        <span>
          Ferry
          <br />
          Pier 4
        </span>
        <GlassSeparator variant="glass" orientation="vertical" />
        <span>
          Seat
          <br />
          12A
        </span>
      </div>
    </div>
  )
}
```

Over a picture a hairline is lost. `variant="glass"` is 3 px of the engine's clear glass, lit along both its edges, that bends what is behind it. Each is a glass of its own, so it is for a line or two over a picture, not for the lines of a list.

## API reference

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `children` | `ReactNode` | — | A word or an icon in the middle of the line. |
| `orientation` | `'horizontal' \| 'vertical'` | `'horizontal'` | Across, between things that stand under one another; or upright, between things in a row. |
| `variant` | `'plain' \| 'glass'` | `'plain'` | A hairline, or a 3 px rod of clear glass for over a picture. |
| `inset` | `boolean` | `false` | Stops short of both ends: 16 px across, 8 px upright. |
| `decorative` | `boolean` | `false` | Only for the eye: a screen reader is not told of it. |
| `className` | `string` | — | Its margins, or a colour of your own (`text-*`). |

## Accessibility

- A `separator` with its orientation, or nothing at all with `decorative`. It takes no focus.
- The word in the middle stands beside the separator, not in it, so it is read as the text it is.
- Without WebGL2 the rod of glass is a plain frosted one.

Source: https://liquidglass.onemorethink.dev/docs/separator
