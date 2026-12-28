<!-- Generated from src/docs/content.ts by scripts/ai-files.ts. Do not edit by hand. -->

# GlassHotspot

> A point on a picture that says more: a small button of glass right on the thing it is about, and a card beside it when it is pressed.

```tsx
import { GlassHotspot, GlassHotspots } from '@/components/liquid-glass/glass-hotspot'
import { GlassPopoverDescription, GlassPopoverTitle } from '@/components/liquid-glass/glass-popover'

/** A flat picture where you would have a photo. */
const boat = `data:image/svg+xml,${encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="800" viewBox="0 0 180 120"><path fill="#f9cba0" d="M0 0h180v120H0z"/><path fill="#fbe0c3" d="M0 40h180v34H0z"/><circle cx="146" cy="30" r="10" fill="#fff4d2"/><path fill="#b0607a" d="m0 74 26-26 18 14 26-30 30 34 20-18 24 20 36-22v32H0z"/><path fill="#2f6f8f" d="M0 74h180v46H0z"/><path fill="#4487a5" d="M0 82h180v2H0zm0 14h180v2H0zm0 13h180v2H0z"/><path fill="#5a3a22" d="M87 14h2v74h-2z"/><path fill="#fdf6ea" d="M91 16v62h34C122 52 110 30 91 16z"/><path fill="#e9dcc6" d="M85 24v54H62c2-24 11-42 23-54z"/><path fill="#c8402f" d="m88 8 14 4-14 4z"/><path fill="#7d2f20" d="M52 84h76c-5 12-11 16-18 16H68c-8 0-13-6-16-16z"/><path fill="#fff" d="M52 84h76l-2 4H53z"/></svg>')}`

// Press a point: what is there comes up beside it. The rings stop where one has looked.
export default function Demo() {
  return (
    <GlassHotspots aria-label="Parts of the boat" className="max-w-xl">
      <img src={boat} width={1200} height={800} alt="A small sailing boat before the mountains" className="h-auto w-full rounded-3xl" />
      <GlassHotspot x={59} y={42} label="Sail">
        <GlassPopoverTitle>Sail</GlassPopoverTitle>
        <GlassPopoverDescription>Cotton, sewn by hand in Batumi. It is taken down and dried after each trip.</GlassPopoverDescription>
      </GlassHotspot>
      <GlassHotspot x={43} y={78} label="Hull">
        <GlassPopoverTitle>Hull</GlassPopoverTitle>
        <GlassPopoverDescription>Oak on an iron keel, painted every spring.</GlassPopoverDescription>
      </GlassHotspot>
      <GlassHotspot x={81} y={25} label="Weather">
        <GlassPopoverTitle>Weather</GlassPopoverTitle>
        <GlassPopoverDescription>Best from May to September, in the last two hours of light.</GlassPopoverDescription>
      </GlassHotspot>
    </GlassHotspots>
  )
}
```

**Use it for**

- The parts of a product, a room or a machine, right where they are.
- A plan or a drawing with a few places worth a word.
- A picture with things in it that can be bought.

**Not for**

- Leading somebody through a page step by step: use Tour.
- A look at what is behind a link: use Hover Card.
- More than a dozen points on a small picture: use a list beside it, or two pictures.

```bash
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/hotspot.json
```

The code on this page also uses Popover:

```bash
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/popover.json
```

> The place of the card, the top layer, the focus, Escape and the ARIA are UI SDK's Popover, so it needs `@ui-sdk/core` and `@ui-sdk/react`. The install command adds them at the exact version this was built on: UI SDK is in beta and its API may still change.

## Usage

```tsx
import { GlassHotspot, GlassHotspots } from '@/components/liquid-glass/glass-hotspot'
import { GlassPopoverDescription, GlassPopoverTitle } from '@/components/liquid-glass/glass-popover'

<GlassHotspots aria-label="Parts of the boat">
  <img src="/boat.jpg" width={1200} height={800} alt="A sailing boat by the shore" className="h-auto w-full" />
  <GlassHotspot x={59} y={42} label="Sail">
    <GlassPopoverTitle>Sail</GlassPopoverTitle>
    <GlassPopoverDescription>Cotton, sewn by hand in Batumi.</GlassPopoverDescription>
  </GlassHotspot>
</GlassHotspots>
```

`x` and `y` are the place in the box, in per cent from its left and its top. So let the picture fill the box whole: with `object-cover` a part of it is cut away, and the points stand beside what they mean. Give it its `width` and `height`, so that its room is there before it is.

## Examples

### With the same places in a list

```tsx
'use client'

import { useState } from 'react'

import { GlassHotspot, GlassHotspots } from '@/components/liquid-glass/glass-hotspot'
import { GlassItem, GlassItemGroup } from '@/components/liquid-glass/glass-item'
import { GlassPopoverClose, GlassPopoverDescription, GlassPopoverTitle } from '@/components/liquid-glass/glass-popover'

/** A flat picture where you would have a photo. */
const street = `data:image/svg+xml,${encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="900" viewBox="0 0 160 120"><path fill="#a9d6e5" d="M0 0h160v120H0z"/><path fill="#fdf6ea" d="M18 22a8 8 0 0 1 15-3 6 6 0 0 1 9 5 5 5 0 0 1-2 9H16a6 6 0 0 1 2-11z"/><path fill="#d9a441" d="M8 52h44v52H8z"/><path fill="#c8553d" d="M52 40h50v64H52z"/><path fill="#588b8b" d="M102 48h46v56h-46z"/><path fill="#8a5a1c" d="m4 52 26-16 26 16z"/><path fill="#7d2f20" d="M48 40h58v5H48z"/><path fill="#2f5454" d="m98 48 27-14 27 14z"/><path fill="#fdf6ea" d="M16 60h10v13H16zm18 0h10v13H34zm26-9h9v12h-9zm17 0h9v12h-9zm17 0h5v12h-5zM60 70h9v12h-9zm34 0h5v12h-5zM110 56h10v13h-10zm20 0h10v13h-10z"/><path fill="#3a2417" d="M25 84h12v20H25zm50-14h13v34H75zm43 14h14v20h-14z"/><path fill="#6b7f5a" d="M0 104h160v16H0z"/></svg>')}`

const doors = [
  { id: 'bakery', name: 'Bakery', hours: 'From 7 to 14', x: 19, y: 54, text: 'Cheese bread out of the oven at eight.' },
  { id: 'rooms', name: 'Rooms', hours: 'All day', x: 51, y: 46, text: 'Six rooms, the two at the top with a view of the harbour.' },
  { id: 'books', name: 'Books', hours: 'From 11 to 19', x: 78, y: 53, text: 'Old maps, and a cat.' },
]

// The same places in a list: a row opens its point. `open` is yours to keep, so both know of each other.
export default function Demo() {
  const [open, setOpen] = useState<string | null>(null)
  return (
    <div className="flex w-full max-w-md flex-col gap-4">
      <GlassHotspots aria-label="Doors on the street">
        <img src={street} width={1200} height={900} alt="Three houses on a street" className="h-auto w-full rounded-3xl" />
        {doors.map(({ id, name, x, y, text }, i) => (
          <GlassHotspot key={id} x={x} y={y} label={name} mark={i + 1} pulse={false} open={open === id} onOpenChange={(is) => setOpen((now) => (is ? id : now === id ? null : now))}>
            <GlassPopoverTitle>{name}</GlassPopoverTitle>
            <GlassPopoverDescription>{text}</GlassPopoverDescription>
            <GlassPopoverClose>Done</GlassPopoverClose>
          </GlassHotspot>
        ))}
      </GlassHotspots>
      <GlassItemGroup>
        {doors.map(({ id, name, hours }, i) => (
          <GlassItem key={id} title={`${i + 1}. ${name}`} meta={hours} onClick={() => setOpen(id)} />
        ))}
      </GlassItemGroup>
    </div>
  )
}
```

This example also uses Item:

```bash
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/item.json
```

`mark` puts a number, a letter or an icon in the point. `open` is yours to keep where something else opens it too. Without children the point is a button of its own, with your `onClick`: a way into the next room.

## API reference

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `x / y` | `number / number` | — | Where it is, in per cent from the left and the top of the box, on a page of either way. |
| `label` | `string` | — | What is there: the name of the point and of its card. |
| `children` | `ReactNode` | — | On the card. Without it the point is a plain button. |
| `mark` | `ReactNode` | — | In the point: a number, a letter, an icon. Without it, a plus. |
| `side` | `'top' \| 'right' \| 'bottom' \| 'left'` | `'bottom'` | Which side of the point the card stands on. It changes over where there is no room. |
| `align` | `'start' \| 'center' \| 'end'` | `'center'` | How the card lines up with the point. |
| `pulse` | `boolean` | `true` | A ring goes out from it until it was opened once. |
| `onOpenChange / defaultOpen / open` | `(open: boolean, details) => void / boolean / boolean` | — | As on Popover. |
| `controller` | `PopoverController` | — | UI SDK's: opens it from anywhere. |
| `cardClassName` | `string` | — | On the card: its width, 16rem of itself. It is never wider than the window. |
| `material / surface / tint / disabled / className` | `as on Button` | — | On the point, with all that a button takes. |
| `GlassHotspots className` | `string` | — | The box of the picture and its points, as wide as its place. Give it an `aria-label`. |

## Accessibility

- Each point is a button with its `label`, in the order they are written; the card is a `dialog` of that name, and the focus goes into it and back.
- Enter or the space bar opens it, Escape or a press beside it closes it.
- The point is 32 px and takes a finger on 44.
- What is on the cards is not in the picture's `alt`: say there what is seen.
- With reduced motion the ring stands still and the card fades. Without WebGL2 both are plain and frosted.

Source: https://liquidglasskit.vercel.app/docs/hotspot
