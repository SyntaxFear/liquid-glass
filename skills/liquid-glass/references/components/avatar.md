<!-- Generated from src/docs/content.ts by scripts/ai-files.ts. Do not edit by hand. -->

# GlassAvatar

> A person or a team as a small round picture. Without a picture, their initials on a colour that is always theirs; without a name, a figure.

```tsx
'use client'

import { GlassAvatar } from '@/components/liquid-glass/glass-avatar'

/** A flat portrait: hair, skin and shirt on one colour. Yours is a photo. */
const portrait = (ground: string, hair: string, skin: string, shirt: string, cut: string) =>
  `data:image/svg+xml,${encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 80 80"><path fill="${ground}" d="M0 0h80v80H0z"/><path fill="${hair}" d="${cut}"/><path fill="${skin}" d="M33 46h14v14H33z"/><ellipse cx="40" cy="36" rx="13" ry="15.5" fill="${skin}"/><path fill="${hair}" d="M26 34c0-12 6-18 14-18s14 6 14 18c-4-2-6-6-7-9-5 4-14 5-21 9z"/><path fill="${shirt}" d="M12 80c1-14 11-22 21-23 3 4 11 4 14 0 10 1 20 9 21 23z"/></svg>`,
  )}`

const crew = [
  { name: 'Ana Beridze', role: 'Guide', status: 'online', src: portrait('#f2c14e', '#3b2417', '#f1c9a5', '#2f6f8f', 'M22 36c0-16 8-23 18-23s18 7 18 23v24H22z') },
  { name: 'Kofi Mensah', role: 'Driver', status: 'away', src: portrait('#8ecae6', '#1d1613', '#8d5a3b', '#f4f1ea', 'M25 34c0-13 6-19 15-19s15 6 15 19z') },
  { name: 'Mateo Silva', role: 'Cook', status: 'busy' },
  { name: 'Yuki Tanaka', role: 'Photographer', status: 'offline', src: portrait('#f28f79', '#17171c', '#f3d3b8', '#31323a', 'M23 36c0-15 7-22 17-22s17 7 17 22v14H23z') },
] as const

// Four people on a trip. A picture where there is one, else initials on the colour that name always
// gets. The dot is cut out of the edge, so the page shows between the two on any ground, and each
// state has a form of its own: online, away, busy, offline.
export default function Demo() {
  return (
    <ul className="grid w-full max-w-md gap-x-6 gap-y-5 sm:grid-cols-2">
      {crew.map(({ role, ...person }) => (
        <li key={person.name} className="flex items-center gap-3">
          <GlassAvatar size="lg" {...person} />
          <span className="min-w-0 text-sm leading-5">
            <span className="block truncate font-medium text-neutral-900 dark:text-white">{person.name}</span>
            <span className="block text-neutral-600 dark:text-neutral-400">{role}</span>
          </span>
        </li>
      ))}
    </ul>
  )
}
```

**Use it for**

- Who wrote, owns or comes along: beside a name in a list, a message or a table.
- A team, a place or an app, with `shape="rounded"` and a mark of its own.
- One large face at the head of a page, in a rim of glass (`variant="glass"`).

**Not for**

- Several people of one thing: use Avatar Group.
- A picture to look at: use an image with corners of its own.
- Something to press: put the avatar inside a link or a button of yours.

```bash
npx shadcn@4.24.1 add https://liquidglass.onemorethink.dev/r/avatar.json
```

> Whether the picture is on its way, there or missing is UI SDK's Avatar, so Avatar needs `@ui-sdk/core` and `@ui-sdk/react`. The install command adds them at the exact version this was built on: UI SDK is in beta and its API may still change.

## Usage

```tsx
import { GlassAvatar } from '@/components/liquid-glass/glass-avatar'

<GlassAvatar name="Ana Beridze" src="/people/ana.jpg" />
<GlassAvatar name="Mateo Silva" status="online" />
<GlassAvatar name="Design" shape="rounded"><PenIcon /></GlassAvatar>

// Beside the name in print, say it once.
<GlassAvatar name={person.name} src={person.photo} aria-hidden /> {person.name}
```

The picture fades in over 200 ms once it is there. The initials wait 300 ms for it, so a picture that comes at once never shows them first, and one that cannot be loaded leaves them. The colour behind them is one of eight, picked by the name: the same person has the same colour on every page. Avatars are plain, with a line inside their edge, so a list of hundreds costs nothing.

## Examples

### Sizes, shapes and what stands in for a picture

```tsx
import { HugeiconsIcon } from '@hugeicons/react'
import { PaintBrush01Icon } from '@hugeicons/core-free-icons'

import { GlassAvatar } from '@/components/liquid-glass/glass-avatar'
import { Glyph } from '@/components/liquid-glass/glass-parts'

const sizes = ['xs', 'sm', 'md', 'lg', 'xl', '2xl'] as const

// Every size, for a person and for a team, each with its dot. Then what stands in for a picture:
// initials, an icon of your own, a figure for nobody in particular, and a check in the badge's place.
export default function Demo() {
  return (
    <div className="flex w-full max-w-lg flex-col items-center gap-8">
      {(['circle', 'rounded'] as const).map((shape) => (
        <div key={shape} className="flex items-end gap-3 sm:gap-5">
          {sizes.map((size) => (
            <GlassAvatar key={size} size={size} shape={shape} name={shape === 'circle' ? 'Amara Okafor' : 'North Coast'} status="online" />
          ))}
        </div>
      ))}
      <div className="flex items-center gap-5">
        <GlassAvatar size="xl" name="Zofia Nowak" />
        <GlassAvatar size="xl" shape="rounded" name="Design">
          <HugeiconsIcon icon={PaintBrush01Icon} />
        </GlassAvatar>
        <GlassAvatar size="xl" aria-label="A guest" role="img" />
        <GlassAvatar
          size="xl"
          name="Omar Haddad"
          badgeLabel="Verified"
          badge={
            <span className="grid place-items-center bg-[#1e6ef4] text-white">
              <Glyph name="check" />
            </span>
          }
        />
      </div>
    </div>
  )
}
```

This example also uses Hugeicons:

```bash
npm install @hugeicons/core-free-icons @hugeicons/react
```

What stands on the edge, the dot of `status` or a `badge`, stands in a hole cut out of the picture, not on a white ring: the page shows between the two, whatever its colour.

### In a rim of glass

```tsx
import { GlassAvatar } from '@/components/liquid-glass/glass-avatar'
import { GlassPanel } from '@/components/liquid-glass/glass-panel'

/** A flat portrait: hair, skin and shirt on one colour. Yours is a photo. */
const portrait = `data:image/svg+xml,${encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 80 80"><path fill="#f2c14e" d="M0 0h80v80H0z"/><path fill="#3b2417" d="M22 36c0-16 8-23 18-23s18 7 18 23v24H22z"/><path fill="#f1c9a5" d="M33 46h14v14H33z"/><ellipse cx="40" cy="36" rx="13" ry="15.5" fill="#f1c9a5"/><path fill="#3b2417" d="M26 34c0-12 6-18 14-18s14 6 14 18c-4-2-6-6-7-9-5 4-14 5-21 9z"/><path fill="#2f6f8f" d="M12 80c1-14 11-22 21-23 3 4 11 4 14 0 10 1 20 9 21 23z"/></svg>',
)}`

// One large avatar over a cover: `glass` sets it in a rim of clear glass that bends the picture
// behind it, and the dot is cut out of the rim too. The cover is flat colour in plain DOM.
export default function Demo() {
  return (
    <GlassPanel className="w-full max-w-sm overflow-clip text-center">
      <div className="relative isolate h-32">
        <div aria-hidden className="absolute inset-0 -z-10 overflow-hidden bg-[#7cc6fe]">
          <span className="absolute top-4 right-12 size-16 rounded-full bg-[#ffd60a]" />
          <span className="absolute -bottom-52 -left-24 size-80 rounded-full bg-[#0a7d55]" />
          <span className="absolute -right-20 -bottom-60 size-80 rounded-full bg-[#ff6b3d]" />
        </div>
        <GlassAvatar size="2xl" variant="glass" name="Ana Beridze" src={portrait} status="online" className="absolute -bottom-8 left-1/2 -translate-x-1/2" />
      </div>
      <p className="mt-11 text-[17px] leading-6 font-semibold">Ana Beridze</p>
      <p className="mb-6 text-sm leading-5 opacity-70">Guide, north coast</p>
    </GlassPanel>
  )
}
```

This example also uses Card:

```bash
npx shadcn@4.24.1 add https://liquidglass.onemorethink.dev/r/card.json
```

With `variant="glass"` the picture is set in a rim of the engine's clear glass, which bends the page behind it. The avatar keeps its size. It is for one large avatar over a picture or a colour; on a flat page there is nothing to bend.

## API reference

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `name` | `string` | — | Who or what it is: the initials, the colour behind them and what a screen reader says. Without it, a figure. |
| `src` | `string` | — | The picture. Until it is there, and where it cannot be loaded, the initials stand in for it. |
| `size` | `'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl' \| '2xl'` | `'md'` | 20, 24, 32, 40, 56 or 80 px. Under 32 px there is one initial. |
| `shape` | `'circle' \| 'rounded'` | `'circle'` | A circle for a person; a square with round corners for a team, a place or an app. |
| `status` | `'online' \| 'away' \| 'busy' \| 'offline'` | — | A dot on the edge. Each has a form of its own besides its colour: a disc, a crescent, a bar across it, a ring. |
| `statusLabel` | `string` | `'Online'…` | What a screen reader says for the status. Write it in the page's language. |
| `badge` | `ReactNode` | — | A small round thing on the edge: a check, the mark of an app, another picture. It takes the dot's corner, or the one above where there is a dot. |
| `badgeLabel` | `string` | — | What a screen reader says for the badge. |
| `color` | `string` | — | The colour behind the initials, any CSS colour that carries white. By default one of eight, picked by the name. |
| `variant` | `'plain' \| 'glass'` | `'plain'` | `glass`: a rim of clear glass round the picture, for one large avatar, not for a list. |
| `imageProps` | `img props` | — | On the `<img>`: `srcSet`, `loading`, `crossOrigin`, `referrerPolicy`… |
| `children` | `ReactNode` | — | In place of the initials: an icon, an emoji, letters of your own. |
| `className` | `string` | — | Its place, or a size and corners of your own (`size-9`, `rounded-xl`): the dot and its notch keep their place. |

## Accessibility

- It is one image with one name: the person, the status and the badge (`Ana Beridze, Online`). Without a name it is left out.
- Beside the name in print, give it `aria-hidden`, or the name is read twice.
- The initials are white at 4.7:1 on every one of the eight colours, and the four states differ in form, not only in colour.
- Without WebGL2 the rim of `glass` is a plain frosted one.

Source: https://liquidglass.onemorethink.dev/docs/avatar
