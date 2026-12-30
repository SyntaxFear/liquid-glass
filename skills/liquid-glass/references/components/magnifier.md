<!-- Generated from src/docs/content.ts by scripts/ai-files.ts. Do not edit by hand. -->

# GlassMagnifier

> A round lens of clear glass over a picture, that shows what is under it larger.

```tsx
'use client'

import { GlassMagnifier } from '@/components/liquid-glass/glass-magnifier'

/** Always the same numbers, so that the town is the same one every time. */
const dice = (seed: number) => () => (seed = (seed * 16807) % 2147483647) / 2147483647

/** A flat map where you would have a photo: a town by a river, with more in it than can be seen from here. */
const town = (() => {
  const next = dice(77)
  const roofs = ['#d9694a', '#e08a5b', '#c9573f', '#e6a06c', '#b9c4cc', '#d8cfc0']
  let houses = ''
  for (let row = 0; row < 15; row++)
    for (let col = 0; col < 26; col++) {
      const [x, y] = [col * 24 + 5, row * 27 + 6]
      const river = 210 + Math.sin(x / 95) * 46
      if (Math.abs(y + 9 - river) < 44 || (col > 16 && col < 22 && row > 9 && row < 14) || next() < 0.06) continue
      const [w, h, roof] = [12 + next() * 5, 13 + next() * 5, roofs[Math.floor(next() * roofs.length)]]
      houses += `<path fill="#000" opacity=".13" d="M${x + 1.5} ${y + 1.5}h${w}v${h}h-${w}z"/><path fill="${roof}" d="M${x} ${y}h${w}v${h}h-${w}z"/><path fill="#fff" opacity=".22" d="M${x} ${y}h${w}v${h / 2}h-${w}z"/><path fill="#5b4038" d="M${x + w * 0.65} ${y + 2.5}h2.4v2.4h-2.4z"/><path fill="#fdf3d0" d="M${x + 2} ${y + h - 5}h2v2.6h-2zm4 0h2v2.6h-2z"/>`
    }
  let trees = ''
  for (let i = 0; i < 46; i++) {
    const [x, y, r] = [412 + next() * 108, 278 + next() * 92, 2.6 + next() * 3]
    trees += `<circle cx="${x + 0.8}" cy="${y + 1}" r="${r}" fill="#3f7347"/><circle cx="${x}" cy="${y}" r="${r}" fill="#68a568"/><circle cx="${x - r / 3}" cy="${y - r / 3}" r="${r / 2.6}" fill="#8dc286"/>`
  }
  const river = Array.from({ length: 33 }, (_, i) => `${i * 20} ${210 + Math.sin((i * 20) / 95) * 46}`).join(' ')
  const boat = (x: number, y: number, hull: string) =>
    `<g transform="translate(${x} ${y})"><path fill="#bfe3f0" d="m-22 0 12-3v6z"/><path fill="${hull}" d="M-10-3.4H6L11 0 6 3.4h-16z"/><path fill="#fff" d="M-6-2H3v4h-9z"/><path fill="#33566b" d="M-4-1h2v2h-2zm3 0h2v2h-2z"/></g>`
  const bridge = (x: number) => {
    const y = 210 + Math.sin(x / 95) * 46
    return `<path fill="#efe7d8" d="M${x - 5} ${y - 38}h10v76h-10z"/><path stroke="#b7aa94" stroke-width="1" d="M${x - 5} ${y - 38}v76M${x + 5} ${y - 38}v76"/><circle cx="${x}" cy="${y - 12}" r="1.6" fill="#d9483a"/><circle cx="${x + 1}" cy="${y + 9}" r="1.6" fill="#2f6f9e"/>`
  }
  return `data:image/svg+xml,${encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" width="1860" height="1240" viewBox="0 0 620 413"><path fill="#ece4d6" d="M0 0h620v413H0z"/><path fill="#b9d8a4" d="M404 268h124v112H404z"/>${houses}${trees}<path d="M412 324q52-34 110 8" fill="none" stroke="#efe7d8" stroke-width="3"/><circle cx="466" cy="311" r="8" fill="#efe7d8"/><circle cx="466" cy="311" r="5" fill="#5fb4d3"/><circle cx="466" cy="311" r="1.6" fill="#fff"/><polyline points="${river}" fill="none" stroke="#cfdcc6" stroke-width="76"/><polyline points="${river}" fill="none" stroke="#4ba3c7" stroke-width="66"/>${boat(108, 252, '#d9483a')}${boat(250, 232, '#f2c14e')}${boat(545, 188, '#2f6f9e')}${bridge(190)}${bridge(390)}</svg>`,
  )}`
})()

// Point at the picture and the lens is there. A finger that rests on it brings the lens above itself. While nobody uses it
// the lens lies on the park. The picture is larger than its place, so it is sharp in the lens.
export default function Demo() {
  return (
    <GlassMagnifier rest={{ x: 75, y: 74 }} zoom={2.5} className="aspect-[3/2] max-w-xl">
      <img src={town} alt="A town by a river, seen from above: two bridges, three boats and a park" />
    </GlassMagnifier>
  )
}
```

**Use it for**

- A picture with more in it than its place can show: a map, a fabric, a painting.
- Small print that has to stay small.
- When the whole has to stay in sight while a part is looked at.

**Not for**

- One picture, as large as the window: use Lightbox.
- Two versions of one picture: use Compare Slider.
- Text that everybody has to read: make it larger.

```bash
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/magnifier.json
```

## Usage

```tsx
import { GlassMagnifier } from '@/components/liquid-glass/glass-magnifier'

<GlassMagnifier className="aspect-[3/2]">
  <img src="/map.jpg" alt="The old town, seen from above" />
</GlassMagnifier>
```

Point at it and the lens is there. A finger that rests on it, or goes to the side, brings the lens above itself. A tap puts it down, and another takes it away. The lens draws the picture from its file, so a file larger than its place is sharp in it. If you want to keep the page light, give the larger one as `detail`: it is fetched when the lens first comes.

> A picture from another address has to allow that it is read (CORS) to be seen through glass. One that does not is shown larger in a plain round window. A `detail` from another address has to allow it too, or the lens shows the first picture.

## Examples

### Small print

```tsx
'use client'

import { useState } from 'react'

import { RangeSlider } from '@/components/liquid-glass/controls/RangeSlider'
import { GlassMagnifier } from '@/components/liquid-glass/glass-magnifier'
import { GlassPanel } from '@/components/liquid-glass/glass-panel'

const lines = [
  ['Sleeve', '64 cm'],
  ['Chest', '108 cm'],
  ['Length', '71 cm'],
  ['Wool', '80 %'],
  ['Silk', '20 %'],
]

// What is in it need not be a picture: here it is the small print of a label, as text. The slider says how much larger.
export default function Demo() {
  const [zoom, setZoom] = useState(2)
  return (
    <GlassPanel className="flex w-full max-w-sm flex-col gap-3 p-2">
      <GlassMagnifier zoom={zoom} size="sm" rest={{ x: 88, y: 37 }} className="rounded-[12px]">
        <div className="bg-[#f4efe4] p-6 text-[10px] leading-4 text-[#3b342a]">
          <p className="mb-2 text-center text-[13px] font-semibold tracking-[0.2em]">HALDEN &amp; ROOK</p>
          {lines.map(([name, amount]) => (
            <p key={name} className="flex justify-between border-b border-[#3b342a]/15 py-0.5">
              <span>{name}</span>
              <span>{amount}</span>
            </p>
          ))}
          <p className="mt-2">Wash by hand in cold water. Dry flat, away from the sun. Iron on the wrong side, at no more than 110 °C.</p>
        </div>
      </GlassMagnifier>
      <div className="px-2 pb-2">
        <RangeSlider label="Zoom" min={1.5} max={4} step={0.5} value={zoom} onChange={setZoom} format={(times) => `${times}×`} />
      </div>
    </GlassPanel>
  )
}
```

This example also uses Card and Slider:

```bash
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/card.json https://liquidglasskit.vercel.app/r/slider.json
```

What is in it can be text, a table or a drawing, as long as it is only looked at: links and buttons in it take no press. `rest` is where the lens lies while nobody uses it.

## API reference

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `children` | `ReactNode` | — | A picture, or anything else that is only looked at. |
| `zoom` | `number` | `2` | How many times larger, from 1 to 8. |
| `size` | `'sm' \| 'md' \| 'lg'` | `'md'` | The lens: 96, 144 or 200 px across, and never more than most of the picture. |
| `rest` | `{ x: number; y: number }` | — | Where the lens lies while nobody uses it, in hundredths from the left and from the top. Without it there is no lens until it is wanted. |
| `detail` | `string` | — | The address of a larger picture of the same shape, for the lens alone. |
| `live` | `boolean` | `false` | What moves under the lens moves in it too: for a video. It is then drawn on every frame. |
| `label` | `string` | `'Magnify'` | What a screen reader calls the button that brings the lens. |
| `disabled` | `boolean` | `false` | No lens comes. A disabled fieldset does the same. |
| `className` | `string` | — | On the whole of it: its shape (`aspect-video`, `h-80`) and its corners (`rounded-3xl` by default). In a flex column that scrolls, add `shrink-0`. |
| `…` | `div props` | — | Every other native prop goes to the whole of it: `id`, `ref`, `style`, `data-*`… |

## Accessibility

- The picture keeps its `alt`. Over it is one button, `aria-pressed` while the lens is put down.
- With the keyboard Enter or Space puts the lens down, the arrows move it, with Shift four times as far, and Escape takes it away.
- A finger up or down scrolls the page. Held first, it moves the lens every way.
- With reduced motion the lens fades in and out and does not glide. Without WebGL2 it is a round window with a plain rim.

Source: https://liquidglasskit.vercel.app/docs/magnifier
