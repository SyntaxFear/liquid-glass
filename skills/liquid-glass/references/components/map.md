<!-- Generated from src/docs/content.ts by scripts/ai-files.ts. Do not edit by hand. -->

# GlassMap

> A map to drag, throw and pinch, with places on it and glass on top: its buttons, and a card that says what is there. The ground comes from your own tile server, or is drawn from your own lines and areas.

```tsx
'use client'

import { GlassMap, type GlassMapPlace, type GlassMapTile } from '@/components/liquid-glass/glass-map'

// A town that is nowhere, drawn here, so that this page asks no server for a map. In your app `tiles` is an address:
// tiles="https://tiles.example.com/{z}/{x}/{y}{r}.png"
const HARBOUR = { x: 1712674, y: 1614902 }
const LAND = 'M-560-90C-520-330-260-420-20-400S480-380 580-160 520 250 300 340-180 420-380 300-600 110-560-90z'
const PARKS = 'M-330-250h170l30 90-60 70h-160zM150 90l130-20 40 110-90 80-100-40z'
const WATER = 'M-60-410C-90-280 20-220-10-100S-120 60-60 170 40 280 20 400'
const STREETS = 'M-480-40H-20M-20-40H520M-420 80H430M-360 190H330M-300-130H450M-200-330V330M-90-360V350M90-370V350M210-350V300M330-300V260M-330-60V240'
const ROADS = 'M-540-90C-300-60-120-40 0 20S380 100 560 60M-150 380C-110 200 40 60 130-60S260-280 270-370'

function town({ z, x, y, dark }: GlassMapTile) {
  // (A tile is a window on one drawing: the same lines at every zoom, always sharp.)
  const side = 256 * 2 ** (14 - z)
  const [sea, land, park, street, road] = dark ? ['#16222e', '#26282c', '#22352a', '#34373d', '#4a4e57'] : ['#a9d3ec', '#f3f1ec', '#cfe6c3', '#ffffff', '#fbd98a']
  const line = (d: string, color: string, width: number) => `<path d="${d}" fill="none" stroke="${color}" stroke-width="${width}" stroke-linecap="round"/>`
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="256" height="256" viewBox="${x * side - HARBOUR.x} ${y * side - HARBOUR.y} ${side} ${side}"><path fill="${sea}" d="M-9e6-9e6H9e6V9e6H-9e6z"/><path fill="${land}" d="${LAND}"/><path fill="${park}" d="${PARKS}"/>${line(STREETS, street, 7)}${line(WATER, sea, 22)}${line(ROADS, road, 13)}</svg>`
  return `data:image/svg+xml,${encodeURIComponent(svg)}`
}

const places: GlassMapPlace[] = [
  { label: 'Harbour Café', lat: 38.1832, lng: -33.0034, detail: 'Open until 20:00. Tables by the water.' },
  { label: 'Old Library', lat: 38.2088, lng: -33.0172, detail: 'Open until 18:00.' },
  { label: 'Lantern Hotel', lat: 38.2027, lng: -32.982, detail: 'Rooms from €84 a night.', color: '#8e4ec6' },
  { label: 'Rose Garden', lat: 38.2128, lng: -33.0206, detail: 'Always open.', color: '#168529' },
  { label: 'Market Hall', lat: 38.1946, lng: -32.9923, detail: 'Mornings, not on Sunday.' },
  { label: 'North Pier', lat: 38.2218, lng: -32.9983, detail: 'Boats every half hour.' },
]

// Drag it, pinch it, press twice or use its buttons. Press a disc: a card of glass says what is there. A disc
// with a number is several places, and the map goes to where they come apart.
export default function Demo() {
  return <GlassMap aria-label="Places in Harbour Town" tiles={town} minZoom={11} maxZoom={18} attribution="A town of our own" places={places} className="h-96" />
}
```

**Use it for**

- Where things are, when that matters: shops, stops, places to stay.
- A list and a map side by side, with one choice between them.
- A way or an area, drawn from its points.

**Not for**

- One address: write it down, with a link to the reader's own maps app.
- Numbers by region, to be compared: use Chart with bars.
- One picture to look at closely: use Lightbox.

```bash
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/map.json
```

> The buttons are a Button Group, which is UI SDK's Toolbar, so Map needs `@ui-sdk/core` and `@ui-sdk/react`. The install command adds them. It needs no map library, no key and no account.

## Usage

```tsx
import { GlassMap } from '@/components/liquid-glass/glass-map'

const places = [
  { id: 'old-town', label: 'Old Town', lat: 41.6934, lng: 44.8015, detail: 'Open until 20:00' },
  { id: 'station', label: 'Main Station', lat: 41.7215, lng: 44.7985, detail: 'Open day and night' },
]

<GlassMap
  aria-label="Our shops"
  tiles="https://tiles.example.com/{z}/{x}/{y}{r}.png"
  attribution={<a href="https://example.com/copyright">© Example Maps</a>}
  places={places}
  className="h-96"
/>
```

The ground is laid out of square pictures, the tiles, as nearly every map server has them. `tiles` is their address, with `{z}`, `{x}` and `{y}` where the numbers go, or a function that gives the address of each. There is no server by default: until you name one, nothing is asked for. Read the terms of the one you choose. Most want a key and all want to be named, which is what `attribution` is for. For the glass to show the map that server must send CORS headers, as most do: without them the map is there, and the glass over it is plain.

With no `value` and no `defaultValue` it shows all its places. It has the width of its place, and a height of 20rem until you give it one.

## Examples

### Beside a list

```tsx
'use client'

import { useState } from 'react'

import { GlassListbox } from '@/components/liquid-glass/glass-listbox'
import { GlassMap, type GlassMapPlace, type GlassMapTile } from '@/components/liquid-glass/glass-map'

// A town that is nowhere, drawn here, so that this page asks no server for a map. In your app `tiles` is an address:
// tiles="https://tiles.example.com/{z}/{x}/{y}{r}.png"
const HARBOUR = { x: 1712674, y: 1614902 }
const LAND = 'M-560-90C-520-330-260-420-20-400S480-380 580-160 520 250 300 340-180 420-380 300-600 110-560-90z'
const PARKS = 'M-330-250h170l30 90-60 70h-160zM150 90l130-20 40 110-90 80-100-40z'
const WATER = 'M-60-410C-90-280 20-220-10-100S-120 60-60 170 40 280 20 400'
const STREETS = 'M-480-40H-20M-20-40H520M-420 80H430M-360 190H330M-300-130H450M-200-330V330M-90-360V350M90-370V350M210-350V300M330-300V260M-330-60V240'
const ROADS = 'M-540-90C-300-60-120-40 0 20S380 100 560 60M-150 380C-110 200 40 60 130-60S260-280 270-370'

function town({ z, x, y, dark }: GlassMapTile) {
  // (A tile is a window on one drawing: the same lines at every zoom, always sharp.)
  const side = 256 * 2 ** (14 - z)
  const [sea, land, park, street, road] = dark ? ['#16222e', '#26282c', '#22352a', '#34373d', '#4a4e57'] : ['#a9d3ec', '#f3f1ec', '#cfe6c3', '#ffffff', '#fbd98a']
  const line = (d: string, color: string, width: number) => `<path d="${d}" fill="none" stroke="${color}" stroke-width="${width}" stroke-linecap="round"/>`
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="256" height="256" viewBox="${x * side - HARBOUR.x} ${y * side - HARBOUR.y} ${side} ${side}"><path fill="${sea}" d="M-9e6-9e6H9e6V9e6H-9e6z"/><path fill="${land}" d="${LAND}"/><path fill="${park}" d="${PARKS}"/>${line(STREETS, street, 7)}${line(WATER, sea, 22)}${line(ROADS, road, 13)}</svg>`
  return `data:image/svg+xml,${encodeURIComponent(svg)}`
}

const stays: (GlassMapPlace & { id: string; price: string })[] = [
  { id: 'lantern', label: 'Lantern Hotel', lat: 38.2027, lng: -32.982, price: '€84' },
  { id: 'pier', label: 'Pier House', lat: 38.2193, lng: -32.9966, price: '€112' },
  { id: 'garden', label: 'Garden Rooms', lat: 38.2105, lng: -33.0232, price: '€66' },
  { id: 'mill', label: 'The Mill', lat: 38.1899, lng: -33.0265, price: '€95' },
]

// The list and the map have one choice between them. A place chosen in the list is brought to where it is seen,
// and one that is pressed on the map is chosen in the list.
export default function Demo() {
  const [chosen, setChosen] = useState<string | null>('lantern')
  return (
    <div className="flex w-full max-w-3xl flex-col gap-4 sm:flex-row">
      <GlassListbox
        aria-label="Places to stay"
        options={stays.map(({ id, label, price }) => ({ value: id, label, trailing: price }))}
        value={chosen ?? ''}
        onValueChange={(value) => setChosen(value)}
        className="w-full sm:w-60"
      />
      <GlassMap aria-label="Places to stay" tiles={town} minZoom={11} maxZoom={18} places={stays.map((stay) => ({ ...stay, detail: `${stay.price} a night` }))} selected={chosen} onSelectedChange={setChosen} className="h-80 sm:flex-1" />
    </div>
  )
}
```

This example also uses Listbox:

```bash
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/listbox.json
```

One state for both: the list sets it with `onValueChange`, the map with `onSelectedChange`. A place that is chosen elsewhere is brought to where it is seen, and no further than it has to be.

### A way, on a plain ground

```tsx
import { GlassMap, type GlassMapPlace, type GlassMapShape } from '@/components/liquid-glass/glass-map'

// The coast of an island that is nowhere: in your app these are the points you have.
const coast = Array.from({ length: 90 }, (_, i): [number, number] => {
  const turn = (i / 90) * 2 * Math.PI
  const far = 1 + 0.07 * Math.sin(3 * turn + 1) + 0.04 * Math.sin(5 * turn)
  return [38.2 + 0.0255 * far * Math.sin(turn), -33 + 0.052 * far * Math.cos(turn)]
})
const shapes: GlassMapShape[] = [
  {
    kind: 'area',
    color: '#7a9a6b',
    label: 'The island',
    points: coast,
  },
  {
    label: 'The walk, 7 km',
    points: [[38.2226, -32.9983], [38.2169, -32.9949], [38.2145, -32.9871], [38.2081, -32.9794], [38.2014, -32.9803], [38.1987, -32.9889], [38.1936, -32.9966], [38.1926, -33.0069], [38.1973, -33.0146], [38.2027, -33.0215], [38.2007, -33.0283], [38.1939, -33.0318], [38.1872, -33.0258], [38.1842, -33.0129], [38.1831, -33.0034]],
  },
]
const places: GlassMapPlace[] = [
  { label: 'Start', lat: 38.2226, lng: -32.9983, icon: 'A', color: '#168529', detail: 'North Pier, 9:30' },
  { label: 'Lunch', lat: 38.1987, lng: -32.9889, icon: 'B', color: '#b84a00', detail: 'Market Hall, 12:00' },
  { label: 'End', lat: 38.1831, lng: -33.0034, icon: 'C', color: '#c81e2a', detail: 'Harbour Café, 15:00' },
]

// No pictures at all: a plain ground, an area for the coast and a line for the way. With no view given, the map
// shows all of it, and 0 on the keyboard shows it again.
export default function Demo() {
  return <GlassMap aria-label="A walk across the island" shapes={shapes} places={places} />
}
```

`shapes` are lines and areas, each by its points as `[lat, lng]`. They lie over the tiles, or on a plain ground where there are none.

## Where it looks

```tsx
import { GlassMap, type GlassMapHandle } from '@/components/liquid-glass/glass-map'

const map = useRef<GlassMapHandle>(null)
const [view, setView] = useState({ lat: 41.7, lng: 44.8, zoom: 13 })

<GlassMap ref={map} value={view} onValueChange={setView} />

map.current?.goTo({ lat: 48.2, lng: 16.37, zoom: 11 })
map.current?.fit(['old-town', 'station'])
```

A view is its middle and its zoom. At zoom 0 the world is 256 px wide, and every step makes it twice as wide: 5 is a country, 11 a city, 16 a street. `goTo` and a new `value` fly there: out until both ends are in sight, along, and in again. `onValueChange` runs on every step of the way, `onValueCommit` once it has come to rest.

## API reference

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `tiles` | `string \| (tile) => string` | — | The address of the pictures, with `{z}`, `{x}`, `{y}`, and `{r}` for `@2x` on a sharp screen; or a function of `{ z, x, y, dark }`. Another address, or a function that gives another, lays the ground anew. None by default: the ground is plain. |
| `darkTiles` | `string \| (tile) => string` | `tiles` | The same for a dark page. |
| `tileSize, maxTileZoom` | `number` | `256, 19` | How wide a picture is, in px, and the last zoom there are pictures for. Nearer than that they are enlarged. |
| `attribution` | `ReactNode` | — | Whose the ground is, in the corner. |
| `places` | `GlassMapPlace[]` | — | Each with `lat`, `lng` and a `label`, and with `id`, `detail` (on its card), `color` and `icon` (on its disc) if you like. |
| `shapes` | `GlassMapShape[]` | — | Each with `points`, a `kind` (`line` or `area`), a `color`, a `width` in px, and a `label` for a screen reader. |
| `selected` | `string \| null` | — | The `id` of the place whose card is open. `defaultSelected` for the first one, `onSelectedChange` to know. Without an `id` it is the number of the place in the list, from `0`, as text. |
| `value` | `GlassMapView` | — | Where it looks: `{ lat, lng, zoom }`. `defaultValue` to begin with; `onValueChange` as it moves, `onValueCommit` once it rests. |
| `minZoom, maxZoom` | `number` | `0, 19` | How far out and how near it goes. The world is never narrower than the map. |
| `cluster` | `boolean` | `true` | Places too near each other are one disc with their number. |
| `controls` | `boolean` | `true` | The buttons that zoom. |
| `actions` | `ReactNode` | — | More GlassButtonGroupItems under them: where I am, all places. |
| `fixed` | `boolean` | `false` | No hand moves it. Its places can still be pressed. |
| `labels` | `GlassMapLabels` | — | Its words: `zoomIn`, `zoomOut`, `close`, `cluster`, `position`, `error`, `retry`. |
| `locale` | `string` | `<html lang>` | The language of numbers. |
| `ref` | `Ref<GlassMapHandle>` | — | `goTo(view)` and `fit(ids?)`. |
| `className` | `string` | — | On the whole: its width, its height (`h-80` by default) and its corners. In a flex column that scrolls, a `max-h-*` needs `shrink-0` beside it. |

## Accessibility

- Give it an `aria-label` that says what is on it. With a list of the same places beside it nobody has to use the map.
- It is one stop for Tab: the arrow keys move it (with Shift further), `+` and `-` zoom, `0` shows all of it. Where it is then is read out.
- The places are the next stop, with the arrow keys between them. One at the edge is brought in. Enter opens its card, Escape closes it, and the focus goes back to the place.
- The page keeps its wheel, and a finger that goes up or down, until the map has been pressed. With Ctrl or Cmd the wheel zooms at once, and two fingers always do. In a dialog, or where nothing scrolls, it has them from the start.
- With reduced motion it is at its new place at once, and is not thrown. Without WebGL2 buttons and card are plain frosted panes.

Source: https://liquidglasskit.vercel.app/docs/map
