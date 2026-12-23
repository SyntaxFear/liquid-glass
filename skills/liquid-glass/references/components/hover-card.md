<!-- Generated from src/docs/content.ts by scripts/ai-files.ts. Do not edit by hand. -->

# GlassHoverCard

> A look at what is behind a link before following it. Rest the pointer on the link and a small card of glass grows out of it, and stays while you are on it.

```tsx
'use client'

import { GlassAvatar } from '@/components/liquid-glass/glass-avatar'
import { GlassHoverCard, GlassHoverCardContent, GlassHoverCardTrigger } from '@/components/liquid-glass/glass-hover-card'

const crew = {
  ana: { page: '#ana', name: 'Ana Beridze', role: 'Mountain guide', about: 'Grew up in Stepantsminda and has walked to the glacier more than two hundred times.', trips: 48, speaks: 'Georgian, English, French' },
  kofi: { page: '#kofi', name: 'Kofi Mensah', role: 'Cook', about: 'Two pots, one fire, and nobody has gone to bed hungry yet.', trips: 31, speaks: 'English, Twi' },
  yuki: { page: '#yuki', name: 'Yuki Tanaka', role: 'Photographer', about: 'Up before the sun. You get the pictures a week after the walk.', trips: 12, speaks: 'Japanese, English' },
}
type Person = (typeof crew)[keyof typeof crew]

const COLS = 13
const ROWS = 7

/** 1 around the middle of the grid, falling to 0 at its edge. */
const fade = (col: number, row: number) => {
  const distance = Math.hypot((col - (COLS - 1) / 2) / (COLS / 2), (row - (ROWS - 1) / 2) / (ROWS / 2))
  return Math.min(1, Math.max(0, (1 - distance) / 0.45))
}

const link = (person: Person) => (
  <GlassHoverCardTrigger href={person.page} payload={person}>
    {person.name.split(' ')[0]}
  </GlassHoverCardTrigger>
)

// Rest the pointer on a name: a card grows out of it and says who that is, and stays while you are on
// it. Go on to the next name: the same card travels there and takes the size of what it now says. Tab
// opens it too, a moment after it reaches a name. Behind the text, only the Press demo's fine grid on
// the page's own colour: plain DOM, every cell draws its own top and left line, fainter towards the edge.
export default function Demo() {
  return (
    <div className="relative isolate flex h-[22rem] w-full max-w-xl justify-center pt-10.5">
      <div aria-hidden className="absolute top-1/2 left-1/2 -z-10 grid -translate-x-1/2 -translate-y-1/2 grid-cols-[repeat(13,40px)]">
        {Array.from({ length: COLS * ROWS }, (_, i) => (
          <span key={i} className="relative size-10" style={{ opacity: fade(i % COLS, Math.floor(i / COLS)) }}>
            <span className="absolute inset-x-0 top-0 h-px bg-black/10 dark:bg-white/10" />
            <span className="absolute inset-y-0 left-0 w-px bg-black/10 dark:bg-white/10" />
          </span>
        ))}
      </div>
      <GlassHoverCard>
        <p className="text-[17px] leading-7 text-neutral-900 dark:text-white">
          To Kazbek on Friday, with {link(crew.ana)}, {link(crew.kofi)} and {link(crew.yuki)}.
        </p>
        <GlassHoverCardContent>
          {({ name, role, about, trips, speaks }: Person) => (
            <div className="flex flex-col gap-3">
              <div className="flex items-center gap-3">
                <GlassAvatar aria-hidden name={name} size="lg" />
                <div className="min-w-0">
                  <p className="truncate font-semibold">{name}</p>
                  <p className="text-sm opacity-70">{role}</p>
                </div>
              </div>
              <p className="text-sm">{about}</p>
              <p className="text-[13px] opacity-70">
                {trips} trips · {speaks}
              </p>
            </div>
          )}
        </GlassHoverCardContent>
      </GlassHoverCard>
    </div>
  )
}
```

**Use it for**

- A link to a person, a place or a document that people often follow only to look, and come straight back.
- What a row or a name has no room for, one glance away.

**Not for**

- What has to be found or pressed: use Popover. A touch screen has no pointer to rest.
- The name of an icon, or a few words about a control: use Tooltip.

```bash
npx shadcn@4.24.1 add https://liquidglass.onemorethink.dev/r/hover-card.json
```

The code on this page also uses Avatar:

```bash
npx shadcn@4.24.1 add https://liquidglass.onemorethink.dev/r/avatar.json
```

> The behaviour (the delay, the way from the link to the card, the placement, Escape) comes from UI SDK's Hover Card, so Hover Card needs `@ui-sdk/core` and `@ui-sdk/react`. The install command adds them at the exact version this was built on: UI SDK is in beta and its API may still change.

## Usage

```tsx
import { GlassHoverCard, GlassHoverCardContent, GlassHoverCardTrigger } from '@/components/liquid-glass/glass-hover-card'

<GlassHoverCard>
  <p>
    With{' '}
    {people.map((person) => (
      <GlassHoverCardTrigger key={person.id} href={person.url} payload={person}>
        {person.name}
      </GlassHoverCardTrigger>
    ))}
  </p>
  <GlassHoverCardContent>{(person: Person) => <Profile {...person} />}</GlassHoverCardContent>
</GlassHoverCard>
```

The card opens once the pointer has rested on the link for 400 ms, on the spring every small surface has, and is gone 300 ms after the pointer has left both. On the way from the link to the card it stays. Links near each other share one card: give each its `payload` and write the content as a function of it, and the card goes to the next link within 250 ms and takes the size of what it now says, instead of closing and opening again. A card for a single link needs no `payload`: its content is plain children.

## Examples

### Beside a list

```tsx
'use client'

import { GlassAvatar } from '@/components/liquid-glass/glass-avatar'
import { GlassChip } from '@/components/liquid-glass/glass-chip'
import { GlassHoverCard, GlassHoverCardContent, GlassHoverCardTrigger } from '@/components/liquid-glass/glass-hover-card'
import { GlassPanel } from '@/components/liquid-glass/glass-panel'
import { FOCUS_INSIDE, LIST_ROWS, ROW_CORNERS } from '@/components/liquid-glass/glass-parts'

const guests = [
  { id: 'mateo', name: 'Mateo Silva', trip: 'Tbilisi to Batumi', from: '4 Jun', nights: 7, paid: true, note: 'Allergic to walnuts. Asks for a room that faces the yard.' },
  { id: 'farah', name: 'Farah Aziz', trip: 'Wine in Kakheti', from: '6 Jun', nights: 2, paid: false, note: 'Lands at 03:40.' },
  { id: 'tomasz', name: 'Tomasz Nowak', trip: 'Kazbek on foot', from: '9 Jun', nights: 3, paid: true, note: 'Brings his own tent, and a dog who has been here before.' },
  { id: 'leilani', name: 'Leilani Kahale', trip: 'Black Sea coast', from: '11 Jun', nights: 4, paid: false, note: 'Travels with her mother: ground floor, please.' },
]
type Guest = (typeof guests)[number]

// The trigger is the whole row (`asChild` puts it on your own link), and the card opens beside it
// (`side="right"`), so the rows under it stay free. Run the pointer down the list and the card goes
// along; what a row has no room for is in it. Press a row and the link just works.
export default function Demo() {
  return (
    <div className="flex w-full max-w-xl pt-4 pb-20">
      <GlassHoverCard>
        <GlassPanel className="w-60 p-1.5">
          <ul>
            {guests.map((guest) => (
              <li key={guest.id}>
                <GlassHoverCardTrigger asChild payload={guest}>
                  <a href={`#${guest.id}`} data-glass-item="" className={`flex items-center font-medium hover:bg-current/10 data-open:bg-current/10 ${LIST_ROWS.md.row} ${LIST_ROWS.md.two} ps-2! ${ROW_CORNERS} ${FOCUS_INSIDE}`}>
                    <GlassAvatar aria-hidden name={guest.name} />
                    {guest.name}
                  </a>
                </GlassHoverCardTrigger>
              </li>
            ))}
          </ul>
        </GlassPanel>
        <GlassHoverCardContent side="right" align="start" sideOffset={14} className="w-64">
          {({ trip, from, nights, paid, note }: Guest) => (
            <div className="flex flex-col gap-2.5">
              <div className="flex items-center justify-between gap-3">
                <p className="min-w-0 truncate font-semibold">{trip}</p>
                <GlassChip size="sm" tone={paid ? 'green' : 'orange'} dot>
                  {paid ? 'Paid' : 'Due'}
                </GlassChip>
              </div>
              <p className="text-sm">{note}</p>
              <p className="text-[13px] opacity-70">
                {from} · {nights} nights
              </p>
            </div>
          )}
        </GlassHoverCardContent>
      </GlassHoverCard>
    </div>
  )
}
```

This example also uses Card and Chip:

```bash
npx shadcn@4.24.1 add https://liquidglass.onemorethink.dev/r/card.json https://liquidglass.onemorethink.dev/r/chip.json
```

`asChild` puts the trigger on your own link, here a whole row, and `side="right"` opens the card beside the list, so that it never covers the next row.

### Asked for when it opens

```tsx
'use client'

import { useEffect, useState } from 'react'

import { GlassHoverCard, GlassHoverCardContent, GlassHoverCardTrigger } from '@/components/liquid-glass/glass-hover-card'
import { GlassSkeleton } from '@/components/liquid-glass/glass-skeleton'

type Place = { title: string; about: string }
const place: Place = {
  title: 'The hut at 3,653 metres',
  about: 'An old weather station under the glacier. Forty beds, one stove, and water from the snow. Nobody books: whoever comes first sleeps inside.',
}

/** The hut under the mountain, in flat shapes. */
const Picture = () => (
  <svg aria-hidden viewBox="0 0 256 112" preserveAspectRatio="xMidYMid slice" className="h-28 w-full rounded-[10px]">
    <path fill="#bfe0f5" d="M0 0h256v112H0z" />
    <path fill="#8ea6bb" d="M0 92 96 14l44 40 26-22 90 62v18H0z" />
    <path fill="#fff" d="m96 14 30 27-14 5-14-7-15 9-9-16z" />
    <path fill="#c8553d" d="M150 78h58l-8-14h-42z" />
    <path fill="#f4ede1" d="M154 78h50v20h-50z" />
    <path fill="#3b4a57" d="M172 84h12v14h-12z" />
    <path fill="#fff" d="M0 98c60-8 170-8 256 0v14H0z" />
  </svg>
)

/** What the card holds is made when it opens: this is the moment to ask for it. */
function Preview() {
  const [found, setFound] = useState<Place | null>(null)
  useEffect(() => {
    const id = setTimeout(() => setFound(place), 900)
    return () => clearTimeout(id)
  }, [])
  return (
    <GlassSkeleton loading={!found} lines={2} label="Loading the place" className="text-sm">
      {found && (
        <span className="flex flex-col gap-2">
          <Picture />
          <span className="mt-1 font-semibold">{found.title}</span>
          <span>{found.about}</span>
        </span>
      )}
    </GlassSkeleton>
  )
}

// The card is asked for when it opens: two grey lines at first, then the page behind the link, and
// the glass grows down around it. Nothing is fetched for a link that nobody rests on.
export default function Demo() {
  return (
    <div className="flex h-[22rem] w-full max-w-md justify-center pt-10">
      <GlassHoverCard>
        <p className="text-[17px] leading-7 text-neutral-900 dark:text-white">
          We sleep in <GlassHoverCardTrigger href="#hut">the old weather station</GlassHoverCardTrigger>.
        </p>
        <GlassHoverCardContent>
          <Preview />
        </GlassHoverCardContent>
      </GlassHoverCard>
    </div>
  )
}
```

This example also uses Skeleton:

```bash
npx shadcn@4.24.1 add https://liquidglass.onemorethink.dev/r/skeleton.json
```

What is in the card is made when it opens, so that is the moment to fetch it. The glass grows around whatever comes later.

## API reference

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `GlassHoverCard delay` | `number` | `400` | How long the pointer rests on the link, or the keyboard's focus stays on it, before the card opens (ms). |
| `GlassHoverCard closeDelay` | `number` | `300` | How long it waits before it closes once the pointer has left the link and the card (ms). |
| `GlassHoverCard disabled` | `boolean` | `false` | The card does not open; the links still work. |
| `GlassHoverCard controller` | `HoverCardController` | — | From `createHoverCardController()`: opens and closes the card from anywhere, and connects triggers that stand outside it. |
| `GlassHoverCard …` | `UI SDK HoverCard` | — | `open`, `defaultOpen`, `onOpenChange`, `container`… The card stands in the page's `body` unless `container` says otherwise. |
| `GlassHoverCardTrigger payload` | `Payload` | — | What the content is given while the card is open from this link. |
| `GlassHoverCardTrigger asChild` | `boolean` | `false` | Puts it on your own element (a router's `<Link>`, a GlassButton) instead of a link of its own. |
| `GlassHoverCardTrigger …` | `a props` | — | `href`, `target`, `onClick`… |
| `GlassHoverCardContent children` | `ReactNode \| (payload) => ReactNode` | — | What the card shows; a function of the `payload` where several links share it. |
| `GlassHoverCardContent side` | `'top' \| 'right' \| 'bottom' \| 'left'` | `'bottom'` | The side it opens on. It flips when there is no room. |
| `GlassHoverCardContent align` | `'start' \| 'center' \| 'end'` | `'center'` | How it lines up with the link along that side. |
| `GlassHoverCardContent sideOffset` | `number` | `8` | The gap to the link, in px. |
| `GlassHoverCardContent className` | `string` | — | On the card: its width (18rem by default) and its corners. |

## Accessibility

- The card opens when the keyboard's focus has rested on the link too; Tab goes on into it and out again, and Escape closes it.
- On a touch screen nothing opens and the link just works. A screen reader is not told of the card, so whatever is in it has to be on the page behind the link as well.
- With reduced motion it only fades and is at the next link at once; without WebGL2 it is a plain frosted panel.

Source: https://liquidglass.onemorethink.dev/docs/hover-card
