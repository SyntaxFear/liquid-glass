<!-- Generated from src/docs/content.ts by scripts/ai-files.ts. Do not edit by hand. -->

# GlassViewer360

> A thing seen from every side: photos taken all round it, turned by hand. Let go in the middle of a turn and it runs on a little.

```tsx
'use client'

import { GlassViewer360 } from '@/components/liquid-glass/glass-viewer-360'

/** Where you would have photos: a chair of blocks, each `[x, y, z, wide, tall, deep, colour]`, drawn from 36 sides. */
const chair = [
  ...[-0.62, 0.62].flatMap((x) => [[x, 0.45, 0.6, 0.12, 0.9, 0.12, 28], [x, 1.1, -0.6, 0.12, 2.2, 0.12, 28]]),
  [0, 0.92, 0, 1.36, 0.12, 1.36, 32],
  [0, 1.05, 0.04, 1.2, 0.16, 1.16, 205],
  [0, 1.75, -0.6, 1.12, 0.62, 0.1, 32],
] as const

function draw(turn: number) {
  const [sin, cos, up, low] = [Math.sin(turn), Math.cos(turn), Math.sin(0.4), Math.cos(0.4)]
  /** To the right, up and to the front, as it is seen from a little above. */
  const see = (x: number, y: number, z: number) => {
    const [a, b] = [x * cos + z * sin, z * cos - x * sin]
    return [a, y * low - b * up, b * low + y * up]
  }
  const blocks = chair
    .map(([x, y, z, w, h, d, hue]) => {
      const sides = [[0, 1, 0], [1, 0, 0], [-1, 0, 0], [0, 0, 1], [0, 0, -1]].map((n) => {
        const [i, j] = [0, 1, 2].filter((axis) => !n[axis])
        const corners = [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([a, b]) => {
          const at = [...n]
          at[i] = a
          at[j] = b
          const [sx, sy] = see(x + (at[0] * w) / 2, y + (at[1] * h) / 2, z + (at[2] * d) / 2)
          return `${(200 + sx * 118).toFixed(1)},${(318 - sy * 118).toFixed(1)}`
        })
        const [right, , front] = see(n[0], n[1], n[2])
        const light = n[1] ? 68 : 44 + right * 10 + front * 4
        return front > 0.001 ? `<path d="M${corners.join('L')}z" fill="hsl(${hue} 45% ${light.toFixed(1)}%)" stroke="hsl(${hue} 45% ${light.toFixed(1)}%)" stroke-linejoin="round"/>` : ''
      })
      return { depth: see(x, y, z)[2], sides: sides.join('') }
    })
    .sort((a, b) => a.depth - b.depth)
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="800" height="800" viewBox="0 0 400 400"><ellipse cx="200" cy="318" rx="112" ry="46" fill="#000" opacity=".1"/>${blocks.map(({ sides }) => sides).join('')}</svg>`
  return `data:image/svg+xml,${encodeURIComponent(svg)}`
}
const images = Array.from({ length: 36 }, (_, i) => draw((i * Math.PI) / 18))

// Drag the chair, or the drop on the ring under it: the drop is where the front looks. Let go in the middle of a turn and it
// runs on a little. The button turns it by itself. With the keyboard ← and → turn it, picture by picture.
export default function Demo() {
  return <GlassViewer360 alt="A chair of oak with a blue cushion" images={images} defaultValue={30} className="max-w-xs" />
}
```

**Use it for**

- A shoe, a chair, a car: what people walk round before they buy it.
- An object in a museum or a collection.
- When the back matters as much as the front.

**Not for**

- Pictures of different things: use Lightbox or Carousel.
- Two versions of one thing: use Compare Slider.
- A video that is only watched: use Video Player.

```bash
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/viewer-360.json
```

> The kit owns the turning: UI SDK's slider has two ends, and a turn has none. The frame says when a photo does not come with an Empty State, so it needs `@ui-sdk/core` and `@ui-sdk/react`. The install command adds them at the exact version this was built on: UI SDK is in beta and its API may still change.

## Usage

```tsx
import { GlassViewer360 } from '@/components/liquid-glass/glass-viewer-360'

const photos = Array.from({ length: 36 }, (_, i) => `/chair/${i + 1}.jpg`)

<GlassViewer360 alt="A chair of oak" images={photos} />
```

`images` are the photos in the order they were taken, once round, the front first. 24 make it turn, 36 to 72 make it smooth. Taken the other way round they need `reverse`. The first is in the page from the start; the others are fetched when it comes near the window, a few from all round first.

## Examples

### Turning by itself, and to a side

```tsx
'use client'

import { useState } from 'react'

import { GlassPanel } from '@/components/liquid-glass/glass-panel'
import { GlassSoftButton } from '@/components/liquid-glass/glass-soft-button'
import { GlassViewer360 } from '@/components/liquid-glass/glass-viewer-360'

/** Where you would have photos: a toy of blocks, each `[x, y, z, wide, tall, deep, hue, full, light]`, drawn from 48 sides. */
const truck = [
  ...[-0.52, 0.52].flatMap((x) => [0.95, -0.35, -0.95].map((z) => [x, 0.24, z, 0.2, 0.48, 0.48, 220, 12, 24])),
  [0, 0.52, 0, 0.9, 0.16, 2.7, 220, 12, 40],
  [0, 0.98, 0.95, 1.1, 0.76, 0.78, 8, 72, 52],
  [0, 1.5, 0.88, 0.96, 0.28, 0.6, 205, 50, 70],
  [0, 1.2, -0.45, 1.14, 1.2, 1.84, 42, 85, 62],
] as const

function draw(turn: number) {
  const [sin, cos, up, low] = [Math.sin(turn), Math.cos(turn), Math.sin(0.4), Math.cos(0.4)]
  /** To the right, up and to the front, as it is seen from a little above. */
  const see = (x: number, y: number, z: number) => {
    const [a, b] = [x * cos + z * sin, z * cos - x * sin]
    return [a, y * low - b * up, b * low + y * up]
  }
  const blocks = truck
    .map(([x, y, z, w, h, d, hue, full, bright]) => {
      const sides = [[0, 1, 0], [1, 0, 0], [-1, 0, 0], [0, 0, 1], [0, 0, -1]].map((n) => {
        const [i, j] = [0, 1, 2].filter((axis) => !n[axis])
        const corners = [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([a, b]) => {
          const at = [...n]
          at[i] = a
          at[j] = b
          const [sx, sy] = see(x + (at[0] * w) / 2, y + (at[1] * h) / 2, z + (at[2] * d) / 2)
          return `${(200 + sx * 104).toFixed(1)},${(318 - sy * 104).toFixed(1)}`
        })
        const [right, , front] = see(n[0], n[1], n[2])
        const light = bright + (n[1] ? 12 : right * 8 + front * 3 - 6)
        return front > 0.001 ? `<path d="M${corners.join('L')}z" fill="hsl(${hue} ${full}% ${light.toFixed(1)}%)" stroke="hsl(${hue} ${full}% ${light.toFixed(1)}%)" stroke-linejoin="round"/>` : ''
      })
      return { depth: see(x, y, z)[2], sides: sides.join('') }
    })
    .sort((a, b) => a.depth - b.depth)
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="800" height="800" viewBox="0 0 400 400"><ellipse cx="200" cy="318" rx="112" ry="46" fill="#000" opacity=".1"/>${blocks.map(({ sides }) => sides).join('')}</svg>`
  return `data:image/svg+xml,${encodeURIComponent(svg)}`
}
const images = Array.from({ length: 48 }, (_, i) => draw((i * Math.PI) / 24))
const sides = { Front: 0, Side: 90, Back: 180 }

// It turns by itself until somebody takes it. The angle is yours to keep, so any button of yours can turn it to a side: it
// goes there the shorter way round.
export default function Demo() {
  const [angle, setAngle] = useState(45)
  return (
    <GlassPanel className="flex w-full max-w-sm flex-col gap-3 p-4">
      <GlassViewer360 alt="A toy truck with a yellow load" images={images} ratio={4 / 3} autoPlay duration={12} value={angle} onValueChange={setAngle} />
      <div className="flex justify-center gap-2">
        {Object.entries(sides).map(([name, side]) => (
          <GlassSoftButton key={name} aria-pressed={angle === side} onClick={() => setAngle(side)}>
            {name}
          </GlassSoftButton>
        ))}
      </div>
    </GlassPanel>
  )
}
```

This example also uses Card:

```bash
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/card.json
```

With `autoPlay` it turns until somebody takes it, one turn in `duration` seconds. The value is an angle: 0 is the first photo, 90 has the front to the right. Set it, and it turns there the shorter way round.

## API reference

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `images` | `string[]` | — | The addresses of the photos, once round, the front first. |
| `alt` | `string` | — | What it is, for who does not see it. |
| `value` | `number` | — | The side that is seen, in degrees from 0 to 360, when it is yours to keep. |
| `defaultValue` | `number` | `0` | The side that is seen at first. |
| `onValueChange` | `(value: number) => void` | — | Called with the new angle, photo by photo, whoever turns it. |
| `onValueCommit` | `(value: number) => void` | — | Called once it has come to rest after a hand or a key. |
| `reverse` | `boolean` | `false` | The photos were taken the other way round: the front goes to the left from one to the next. |
| `autoPlay` | `boolean` | `false` | It turns by itself until somebody takes it, and not under reduced motion. |
| `duration` | `number` | `8` | How long a turn by itself takes, in seconds. |
| `ring` | `boolean` | `true` | The ring under it, with the button that turns it. Keep it with `autoPlay`: what moves by itself needs a way to stop it. |
| `ratio` | `number \| string` | `1` | The shape of the picture, width over height. |
| `fit` | `'contain' \| 'cover'` | `'contain'` | Whether a photo of another shape is shown whole or fills the frame. |
| `disabled` | `boolean` | `false` | It cannot be turned. A disabled fieldset does the same. |
| `label` | `string` | `'Turn'` | What a screen reader calls the turning of it. |
| `playLabel, pauseLabel` | `string` | `'Turn by itself', 'Stop turning'` | The names of the button. |
| `locale` | `string` | — | The language of the angle, for a screen reader. By default the page's. |
| `className` | `string` | — | On the whole of it: its width and place. With a height of its own the picture takes what the ring leaves. |
| `…` | `div props` | — | Every other native prop goes to the whole of it: `id`, `ref`, `style`, `data-*`… |

## Accessibility

- With the keyboard ← and → turn it photo by photo, Page Up and Page Down, or Shift with an arrow, by 45 degrees. Home is the front.
- For a screen reader the picture has its `alt`, and the turning is a slider that says the angle: “90 degrees”.
- What turns by itself has a button that stops it, and stops for a hand or a key.
- A finger to the side turns it, up or down scrolls the page. Escape while it is held puts it back.
- With reduced motion it does not run on and does not begin to turn by itself. Without WebGL2 the ring is drawn in plain CSS.

Source: https://liquidglasskit.vercel.app/docs/viewer-360
