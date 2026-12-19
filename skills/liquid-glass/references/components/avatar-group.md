<!-- Generated from src/docs/content.ts by scripts/ai-files.ts. Do not edit by hand. -->

# GlassAvatarGroup

> The people of one thing in a row, each a little under the one before. Point at one and the row spreads apart around it, with its name over it.

```tsx
'use client'

import { GlassAvatar } from '@/components/liquid-glass/glass-avatar'
import { GlassAvatarGroup } from '@/components/liquid-glass/glass-avatar-group'

/** A flat portrait: hair, skin and shirt on one colour. Yours is a photo. */
const portrait = (ground: string, hair: string, skin: string, shirt: string, cut: string) =>
  `data:image/svg+xml,${encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 80 80"><path fill="${ground}" d="M0 0h80v80H0z"/><path fill="${hair}" d="${cut}"/><path fill="${skin}" d="M33 46h14v14H33z"/><ellipse cx="40" cy="36" rx="13" ry="15.5" fill="${skin}"/><path fill="${hair}" d="M26 34c0-12 6-18 14-18s14 6 14 18c-4-2-6-6-7-9-5 4-14 5-21 9z"/><path fill="${shirt}" d="M12 80c1-14 11-22 21-23 3 4 11 4 14 0 10 1 20 9 21 23z"/></svg>`,
  )}`

const people = [
  { name: 'Ana Beridze', src: portrait('#f2c14e', '#3b2417', '#f1c9a5', '#2f6f8f', 'M22 36c0-16 8-23 18-23s18 7 18 23v24H22z') },
  { name: 'Kofi Mensah', src: portrait('#8ecae6', '#1d1613', '#8d5a3b', '#f4f1ea', 'M25 34c0-13 6-19 15-19s15 6 15 19z') },
  { name: 'Mateo Silva' },
  { name: 'Yuki Tanaka', src: portrait('#f28f79', '#17171c', '#f3d3b8', '#31323a', 'M23 36c0-15 7-22 17-22s17 7 17 22v14H23z') },
  { name: 'Priya Nair', src: portrait('#a8c686', '#221511', '#b97a50', '#e4572e', 'M22 36c0-16 8-23 18-23s18 7 18 23v24H22z') },
]

// Point at a face: the row spreads apart around it, it rises a little and says its name. Move
// along, or reach the row with Tab and use the arrow keys. Each stands in a notch cut out of the
// next, so the page shows between them. On a touch screen, tap one.
export default function Demo() {
  return (
    <div className="flex flex-col items-center gap-3">
      <GlassAvatarGroup size="lg" total={12} aria-label="On this trip">
        {people.map((person) => (
          <GlassAvatar key={person.name} {...person} />
        ))}
      </GlassAvatarGroup>
      <p className="text-sm text-neutral-600 dark:text-neutral-400">12 people on this trip</p>
    </div>
  )
}
```

**Use it for**

- Who is on a trip, in a project or in a document, where the count matters as much as the names.
- A cell of a table or the head of a card, with no room for a list.

**Not for**

- One person: use Avatar.
- People to choose from or to take off a list: use Chip with an avatar in it.
- Names that must be read: write them in a list. Here they come one at a time.

```bash
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/avatar-group.json
```

> The names are shown by Tooltip, on UI SDK's Tooltip, so Avatar Group needs `@ui-sdk/core` and `@ui-sdk/react`. The install command adds them at the exact version this was built on: UI SDK is in beta and its API may still change.

## Usage

```tsx
import { GlassAvatar } from '@/components/liquid-glass/glass-avatar'
import { GlassAvatarGroup } from '@/components/liquid-glass/glass-avatar-group'

<GlassAvatarGroup aria-label="On this trip" max={4}>
  {people.map((person) => (
    <GlassAvatar key={person.id} name={person.name} src={person.photo} />
  ))}
</GlassAvatarGroup>

// Only the first few at hand, and a number that can be pressed.
<GlassAvatarGroup aria-label="Members" total={128} onMoreClick={openMembers}>…</GlassAvatarGroup>
```

The one you point at stays where it is and rises by 2 px, and the others make room on the kit's spring; the notches move with them and are never a frame behind. The row takes no room on the page for that: it goes over what stands beside it for as long as it is open. The names share one tooltip, made when the row is first reached, so a table full of groups has no glass in it.

## Examples

### A number to press, another shape, on a colour

```tsx
'use client'

import { useState } from 'react'

import { GlassAvatar } from '@/components/liquid-glass/glass-avatar'
import { GlassAvatarGroup } from '@/components/liquid-glass/glass-avatar-group'

const team = ['João Costa', 'Ivan Petrov', 'Amara Okafor', 'Zofia Nowak', 'Mei Chen', 'Kofi Mensah', 'Omar Haddad', 'Lena Fischer']
const places = ['North Coast', 'Old Town', 'River Camp']

// The number is a button: press it and everybody is shown. Under it, three places in the shape for
// what is not a person, on a colour: the notch is a hole, so nothing has to match the ground. The
// last row stays together (`spread={false}`); the names still come.
export default function Demo() {
  const [all, setAll] = useState(false)
  return (
    <div className="flex flex-col items-center gap-6">
      <GlassAvatarGroup max={all ? undefined : 3} onMoreClick={() => setAll(true)} aria-label="Editors">
        {team.map((name, i) => (
          <GlassAvatar key={name} name={name} status={i < 2 ? 'online' : undefined} />
        ))}
      </GlassAvatarGroup>
      <div className="flex items-center gap-10 rounded-3xl bg-[#ffd60a] px-8 py-6">
        <GlassAvatarGroup size="lg" shape="rounded" aria-label="Places">
          {places.map((name) => (
            <GlassAvatar key={name} name={name} />
          ))}
        </GlassAvatarGroup>
        <GlassAvatarGroup size="sm" spread={false} aria-label="Drivers">
          {team.slice(3).map((name) => (
            <GlassAvatar key={name} name={name} />
          ))}
        </GlassAvatarGroup>
      </div>
    </div>
  )
}
```

`onMoreClick` makes the number a button. `size` and `shape` are those of every avatar in the row. `spread={false}` keeps the row together where there is no room beside it; the names still come.

## API reference

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `children` | `GlassAvatar[]` | — | The avatars, or links of yours around one, each with an `aria-label`. The name shown is the avatar's `name`, or that label. |
| `max` | `number` | — | How many are shown; the rest are a number after them. By default all. |
| `total` | `number` | — | How many there are in all, where you hand over only the first few. Over 99 that are not shown, the number is `99+`. |
| `size` | `'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl' \| '2xl'` | `'md'` | The size of them all, as Avatar's. |
| `shape` | `'circle' \| 'rounded'` | `'circle'` | The shape of them all. |
| `spread` | `boolean` | `true` | The row spreads apart under the pointer and the keyboard. |
| `onMoreClick` | `(event) => void` | — | Makes the number a button. |
| `moreLabel` | `(count: number) => string` | ``5 more`` | What a screen reader says for the number. Write it in the page's language. |
| `className` | `string` | — | On the row: its place on the page. |

## Accessibility

- A list with a name: give it an `aria-label`. Each avatar is read with its name and status, and the number as "5 more".
- The row is one tab stop. The arrow keys, Home and End move along it, and turn round in a right-to-left page.
- On a touch screen a tap shows the name, and the row stays as it is.
- With reduced motion nothing moves; the names still come.

Source: https://liquidglasskit.vercel.app/docs/avatar-group
