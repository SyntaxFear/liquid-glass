<!-- Generated from src/docs/content.ts by scripts/ai-files.ts. Do not edit by hand. -->

# GlassScrollArea

> A box that scrolls, and looks the same in every browser: a slim thumb that comes while it moves and grows under the pointer, and edges that fade only where there is more.

```tsx
import { GlassAvatar } from '@/components/liquid-glass/glass-avatar'
import { GlassPanel } from '@/components/liquid-glass/glass-panel'
import { GlassScrollArea } from '@/components/liquid-glass/glass-scroll-area'

const guests = [
  { name: 'Aiko Tanaka', room: 'Room 4', at: '14:20' },
  { name: 'Tariq Aziz', room: 'Room 7', at: '15:00' },
  { name: 'Lena Fischer', room: 'Room 2', at: '15:45' },
  { name: 'Mei Chen', room: 'Room 11', at: '16:05' },
  { name: 'Mateo Rojas', room: 'Room 9', at: '17:30' },
  { name: 'Nino Beridze', room: 'Room 1', at: '18:10' },
  { name: 'Kwame Mensah', room: 'Room 6', at: '19:00' },
  { name: 'Elif Demir', room: 'Room 3', at: '20:25' },
  { name: 'Jonas Berg', room: 'Room 12', at: '21:40' },
  { name: 'Priya Nair', room: 'Room 8', at: '23:15' },
]

// Scroll it, or press Tab and use the arrow keys. The names fade out at the foot while there are more of
// them, and at the head once some have gone by; at either end that side is clear. The thumb is there
// while the pointer is, and grows under it.
export default function Demo() {
  return (
    <GlassPanel className="w-full max-w-sm text-sm leading-5">
      <h3 id="arrivals" className="px-5 pt-4 pb-2 text-[17px] leading-6 font-semibold">
        Arriving today
      </h3>
      <GlassScrollArea aria-labelledby="arrivals" className="h-72 rounded-b-[20px]" contentClassName="px-5 pb-3">
        <ul>
          {guests.map(({ name, room, at }) => (
            <li key={name} className="flex h-14 items-center gap-3">
              <GlassAvatar name={name} aria-hidden />
              <span>
                <span className="block font-medium">{name}</span>
                <span className="block opacity-70">{room}</span>
              </span>
              <span className="ms-auto tabular-nums opacity-70">{at}</span>
            </li>
          ))}
        </ul>
      </GlassScrollArea>
    </GlassPanel>
  )
}
```

**Use it for**

- A list or a text that has a place of its own on the page and is longer than that.
- A strip of cards or chips that goes on past the side, with `orientation="horizontal"`.
- What is in a panel, a column or a window of its own.

**Not for**

- A table: Table has the fade and the scrolling already.
- Pictures to be looked at one by one: use Lightbox.
- The page itself: leave its scrolling to the browser.

```bash
npx shadcn@4.24.1 add https://liquidglass.onemorethink.dev/r/scroll-area.json
```

The code on this page also uses Avatar and Card:

```bash
npx shadcn@4.24.1 add https://liquidglass.onemorethink.dev/r/avatar.json https://liquidglass.onemorethink.dev/r/card.json
```

> The behaviour (the thumb and its track, when they are seen, the tab stop, following the end of a chat) comes from UI SDK's Scroll Area, so Scroll Area needs `@ui-sdk/core` and `@ui-sdk/react`. The install command adds them at the exact version this was built on: UI SDK is in beta and its API may still change.

## Usage

```tsx
import { GlassScrollArea } from '@/components/liquid-glass/glass-scroll-area'

<GlassScrollArea aria-label="Guests" className="h-72" contentClassName="p-4">
  {guests.map((guest) => <Guest key={guest.id} {...guest} />)}
</GlassScrollArea>

<GlassScrollArea orientation="horizontal" arrows snap="start" aria-label="Rooms" contentClassName="gap-3">
  {rooms.map((room) => <Room key={room.id} {...room} />)}
</GlassScrollArea>
```

The scrolling is the browser's own: the wheel, the finger, the keys, the momentum. A wheel over a strip goes on moving the page. `className` is the box, its size and its corners; `contentClassName` is what is scrolled, its room and its gap. The fade is a mask, so it needs no colour of the page behind it; it opens with the first pixels of the scroll, and what the browser brings into sight comes to rest clear of it.

## Your own box

A box that already scrolls gets the same bar with `GlassScrollBar`, written right after it; `NO_BARS` puts the browser's own out of sight. Every list, menu, panel and text field of the kit has it. For a box that scrolls sideways, `axis="x"`.

```tsx
import { GlassScrollBar, NO_BARS } from '@/components/liquid-glass/glass-scroll-bar'

<div className={`max-h-72 overflow-y-auto ${NO_BARS}`}>…</div>
<GlassScrollBar />
```

## Examples

### A strip with buttons

```tsx
'use client'

import { GlassScrollArea } from '@/components/liquid-glass/glass-scroll-area'

/** A flat picture where you would have a photo: a window, and what is seen from it. */
const view = (wall: string, sky: string, far: string, near: string, sun: string) =>
  `data:image/svg+xml,${encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" width="480" height="320" viewBox="0 0 120 80"><path fill="${wall}" d="M0 0h120v80H0z"/><path fill="${sky}" d="M28 12h64v48H28z"/><circle cx="74" cy="26" r="6" fill="${sun}"/><path fill="${far}" d="m28 46 14-13 12 9 14-15 24 21v12H28z"/><path fill="${near}" d="M28 52h64v8H28z"/><path fill="#fff" d="M26 10h68v3H26zm0 49h68v4H26zm0-49h3v52h-3zm65 0h3v52h-3zM58.500 12h3v48h-3z"/></svg>`,
  )}`

const rooms = [
  { name: 'Harbour room', price: '€120', src: view('#e9d8c4', '#a9d6e5', '#7fa3a8', '#2f6f8f', '#fff4d2') },
  { name: 'Room at the back', price: '€95', src: view('#d5dfcf', '#dcebd8', '#8fb08a', '#56805c', '#fff4d2') },
  { name: 'Under the roof', price: '€110', src: view('#e6c9bd', '#f6b38b', '#b0607a', '#6b3f63', '#fff1c9') },
  { name: 'The corner', price: '€140', src: view('#cfd8e6', '#bcd3f0', '#8a9cc4', '#4d5f8f', '#ffffff') },
  { name: 'Garden room', price: '€105', src: view('#e8e0c6', '#cfe8dc', '#9dbd7c', '#5d7f3f', '#fff4d2') },
  { name: 'Old kitchen', price: '€130', src: view('#dccfe0', '#4b3b73', '#7b5a9c', '#31264f', '#ffe2a8') },
]

// Swipe it, or press the buttons: each press moves on by what is seen, and with `snap` a card comes to
// rest at the start. A button is there only while there is more on its side. A wheel over the strip
// goes on scrolling the page.
export default function Demo() {
  return (
    <div className="w-full max-w-xl text-sm leading-5 text-neutral-900 dark:text-white">
      <h3 id="rooms" className="mb-3 text-[17px] leading-6 font-semibold">
        Rooms from 12 June
      </h3>
      <GlassScrollArea orientation="horizontal" arrows snap="start" aria-labelledby="rooms" contentClassName="gap-3">
        {rooms.map(({ name, price, src }) => (
          <figure key={name} className="w-44">
            <img src={src} alt={`The view from the window of ${name}`} className="aspect-[3/2] w-full rounded-2xl object-cover" />
            <figcaption className="mt-2 px-1">
              <span className="block font-medium">{name}</span>
              <span className="block text-neutral-600 dark:text-neutral-400">{price} a night</span>
            </figcaption>
          </figure>
        ))}
      </GlassScrollArea>
    </div>
  )
}
```

With `arrows` a round glass button stands at each end that has more, in place of the thumb: for a mouse that has no sideways wheel. Each press moves on by what is seen. On a touch screen there are none: a finger swipes. `snap` brings a child to rest at the start or in the middle.

### How more is told

```tsx
import { GlassScrollArea, type GlassScrollAreaProps } from '@/components/liquid-glass/glass-scroll-area'

const edges: GlassScrollAreaProps['edges'][] = ['fade', 'blur', 'line']
const rules = [
  'Breakfast is from seven to ten, on the roof when the wind allows it.',
  'The front door is locked at midnight. Your room key opens it.',
  'Towels for the beach are in the basket by the stairs.',
  'Please keep the window shut while the heating is on.',
  'The ferry to the islands leaves at ten past nine, from the second pier.',
  'Leave the key at the desk when you go. If nobody is there, the green box is for keys.',
]

// The same text three times: scroll each, and watch its head and its foot. On a phone `blur` only fades.
export default function Demo() {
  return (
    <div className="grid w-full max-w-2xl gap-6 text-sm leading-5 text-neutral-900 sm:grid-cols-3 dark:text-white">
      {edges.map((edge) => (
        <div key={edge}>
          <h3 id={`edge-${edge}`} className="mb-2 px-4 font-semibold">
            {edge}
          </h3>
          <GlassScrollArea edges={edge} aria-labelledby={`edge-${edge}`} className="h-44" contentClassName="flex flex-col gap-3 px-4">
            {rules.map((rule) => (
              <p key={rule}>{rule}</p>
            ))}
          </GlassScrollArea>
        </div>
      ))}
    </div>
  )
}
```

`fade` is right almost everywhere. `blur` also takes the last lines out of focus, as if they went under glass; on a phone it only fades. `line` is a hairline that comes with the first line that has gone by, for a box between a header and a footer.

## API reference

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `orientation` | `'vertical' \| 'horizontal' \| 'both'` | `'vertical'` | Which way it scrolls. What scrolls sideways is a row. |
| `edges` | `'fade' \| 'blur' \| 'line' \| 'none'` | `'fade'` | How a side with more to show looks. |
| `aria-label / aria-labelledby` | `string` | — | Names the box for a screen reader. |
| `snap` | `'start' \| 'center'` | — | It comes to rest on one of the children. For things of one size. |
| `arrows` | `boolean` | `false` | A button at each end of a horizontal strip, in place of the thumb. |
| `previousLabel / nextLabel` | `string` | `'Previous' / 'Next'` | The buttons' accessible names. Write them in the page's language. |
| `type` | `'hover' \| 'scroll' \| 'auto' \| 'always'` | `'hover'` | When the thumb is seen: while it scrolls or the pointer is over the box, only while it scrolls, whenever there is more, or always. |
| `stickToEnd` | `boolean` | `false` | Stays at the end while the content grows, as a chat does, until somebody scrolls up. |
| `controller` | `ScrollAreaController` | — | From `createScrollAreaController()`: scrolls it to its start or its end from anywhere. |
| `className` | `string` | — | On the box: its size (`h-72`, `max-h-80`) and its corners. |
| `contentClassName` | `string` | — | On what is scrolled: its room (`p-4`), the gap of a strip (`gap-3`). |
| `onScroll` | `(event) => void` | — | Runs as it scrolls; `event.currentTarget` is what scrolls. |

## Accessibility

- When nothing in it can be reached with Tab, the box itself can, and the arrow keys, Home and End scroll it. Name it with `aria-label` or `aria-labelledby`: it is then a region.
- The thumb is for the eye and the pointer: a screen reader is not told of it. A press on it never takes the focus, and neither does one on a button of the strip, which is no stop of its own.
- With reduced motion a button goes there at once. Without WebGL2 the buttons are plain frosted ones.

Source: https://liquidglass.onemorethink.dev/docs/scroll-area
