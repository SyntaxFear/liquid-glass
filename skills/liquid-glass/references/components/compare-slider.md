<!-- Generated from src/docs/content.ts by scripts/ai-files.ts. Do not edit by hand. -->

# GlassCompareSlider

> Two versions of a picture, one under the other, parted by a line that is moved by a round lens of clear glass.

```tsx
'use client'

import { GlassCompareSlider } from '@/components/liquid-glass/glass-compare-slider'

/** A flat picture where you would have a photo: the same bay, at noon and in the evening. */
const bay = (sky: string, haze: string, sun: string, far: string, near: string, sea: string, light: string, sail: string, hull: string, houses: string) =>
  `data:image/svg+xml,${encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" width="1800" height="1200" viewBox="0 0 180 120"><path fill="${sky}" d="M0 0h180v120H0z"/><path fill="${haze}" d="M0 36h180v38H0z"/><circle cx="132" cy="38" r="13" fill="${sun}"/><path fill="${far}" d="m0 66 28-26 20 17 22-24 34 33 24-15 52 22v20H0z"/><path fill="${near}" d="m0 78 24-16 26 14 30-18 28 20z"/><path fill="${houses}" d="M12 66h7v10h-7zm10-4h6v14h-6zm9 5h7v9h-7z"/><path fill="${sea}" d="M0 74h180v46H0z"/><path fill="${light}" d="M112 80h38v2h-38zm6 7h26v2h-26zm-4 8h34v2h-34zM16 92h30v2H16zm12 10h24v2H28z"/><path fill="${sail}" d="M70 54v34h22c-2-15-10-28-22-34zm-3 8v26H53c1-11 6-20 14-26z"/><path fill="${hull}" d="M49 91h49c-3 7-8 9-13 9H60c-6 0-10-4-11-9z"/></svg>`,
  )}`

const noon = bay('#8fcbe8', '#c4e6f2', '#fff7dc', '#8aa88f', '#5d8a6b', '#2b8fb8', '#8fd3e8', '#ffffff', '#d9483a', '#fdf6ea')
const evening = bay('#4b3b73', '#e88a6a', '#ffe2a8', '#7b3f5e', '#4a2b4d', '#1f3f66', '#f2a878', '#f7d9c0', '#8a2f38', '#ffd27a')

// Drag the lens, or anywhere on the picture: the line goes after your hand, and the lens bends the two
// pictures and the line between them. Before and After go as the line comes near. The first time it is
// seen, the lens swings a little by itself. The arrow keys move it too.
export default function Demo() {
  return (
    <GlassCompareSlider
      before={<img src={noon} alt="A boat in a bay, at noon" />}
      after={<img src={evening} alt="The same bay, in the evening" />}
      beforeLabel="Noon"
      afterLabel="Evening"
      className="aspect-[3/2] max-w-xl"
    />
  )
}
```

**Use it for**

- Before and after: a photo and its edit, a place then and now, a render and the real thing.
- Two versions that differ in detail, where one beside the other would hide it: light and dark, two maps.

**Not for**

- Pictures that are not of the same thing: use Lightbox.
- Choosing one of two: use Tabs or Switch.
- A number: use Slider.

```bash
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/compare-slider.json
```

> The keys and the ARIA come from UI SDK's Slider, so Compare Slider needs `@ui-sdk/core` and `@ui-sdk/react`. The install command adds them at the exact version this was built on: UI SDK is in beta and its API may still change.

## Usage

```tsx
import { GlassCompareSlider } from '@/components/liquid-glass/glass-compare-slider'

<GlassCompareSlider
  before={<img src="/raw.jpg" alt="The bay as it was shot" />}
  after={<img src="/graded.jpg" alt="The same, graded" />}
  className="aspect-[3/2]"
/>
```

Drag the lens, or anywhere on the picture: the line goes after the hand. Each side is cut at the line and never laid out again, so what is in it does not move. Before and After stand in their corners and fade as the line comes near them. The first time it is seen the lens gives one small swing, to say that it can be moved; `nudge={false}` leaves it still.

## Examples

### Not a picture, and only pointed at

```tsx
import { GlassCompareSlider } from '@/components/liquid-glass/glass-compare-slider'

const days = [
  { day: 'Mon', from: 12, to: 19 },
  { day: 'Tue', from: 11, to: 21 },
  { day: 'Wed', from: 14, to: 24 },
  { day: 'Thu', from: 13, to: 18 },
]

/** One page, in two sets of colours. */
function Page({ dark = false }: { dark?: boolean }) {
  // A page of an app, as it is in light and in dark.
  const ink = dark ? 'bg-[#1c1d20] text-white' : 'bg-white text-neutral-900'
  const quiet = dark ? 'text-neutral-400' : 'text-neutral-600'
  return (
    <div className={`flex h-full flex-col gap-5 p-6 sm:p-8 ${ink}`}>
      <div className="flex items-end justify-between">
        <div>
          <p className="text-[17px] leading-6 font-semibold">Tbilisi</p>
          <p className={`text-sm ${quiet}`}>Clear until the evening</p>
        </div>
        <p className="text-4xl font-semibold tabular-nums">19°</p>
      </div>
      <div className="flex flex-col gap-3">
        {days.map(({ day, from, to }) => (
          <div key={day} className="flex items-center gap-3 text-sm">
            <span className="w-9 font-medium">{day}</span>
            <span className={`w-7 text-end tabular-nums ${quiet}`}>{from}°</span>
            <span className={`relative h-1.5 flex-1 rounded-full ${dark ? 'bg-white/12' : 'bg-black/8'}`}>
              <span className={`absolute inset-y-0 rounded-full ${dark ? 'bg-[#ff9230]' : 'bg-[#ff8d28]'}`} style={{ left: `${(from - 8) * 5}%`, right: `${(28 - to) * 5}%` }} />
            </span>
            <span className="w-7 tabular-nums">{to}°</span>
          </div>
        ))}
      </div>
    </div>
  )
}

// Not a picture: the same card twice, in light and in dark. With `follow` the line goes with the pointer
// and nothing has to be pressed; a finger still drags it.
export default function Demo() {
  return <GlassCompareSlider follow before={<Page />} after={<Page dark />} beforeLabel="Light" afterLabel="Dark" label="Light and dark" className="h-80 max-w-md" />
}
```

`before` and `after` take anything that is only looked at: they get the same box. With `follow` the line goes with a pointer that is over it, with nothing pressed; a finger drags it as before.

### Up and down, and set from outside

```tsx
'use client'

import { useState } from 'react'

import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassCompareSlider } from '@/components/liquid-glass/glass-compare-slider'

/** A flat plan where you would have an aerial photo: a riverside, before the park and with it. */
const plan = (ground: string, paths: string, extra: string) =>
  `data:image/svg+xml,${encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="1200" viewBox="0 0 120 120"><path fill="${ground}" d="M0 0h120v120H0z"/><path fill="#6fb3cf" d="M70 0c-6 26 16 40 10 62s-20 34-12 58h28c-8-24 8-36 14-58S92 28 100 0z"/><path fill="none" stroke="${paths}" stroke-width="5" d="M0 30h73M0 88h70M34 0v120M88 62h32"/>${extra}</svg>`,
  )}`

const yard = plan(
  '#d8d3c8',
  '#b7b0a3',
  '<path fill="#a59d8f" d="M6 38h22v18H6zm34 0h26v14H40zm0 20h16v22H40zM6 62h14v18H6zm2-54h18v14H8zm34 0h20v14H42z"/><path fill="#8d8577" d="M6 38h22v4H6zm34 0h26v4H40zm0 20h16v4H40zM6 62h14v4H6zm2-54h18v4H8zm34 0h20v4H42zm62 14h12v20h-12zm0 56h12v26h-12z"/>',
)
const park = plan(
  '#a9c98f',
  '#efe6cf',
  '<path fill="#efe6cf" d="M58 70a9 9 0 1 1-18 0 9 9 0 0 1 18 0"/><path fill="#6fb3cf" d="M53 70a4 4 0 1 1-8 0 4 4 0 0 1 8 0"/><g fill="#5d8a4f"><circle cx="12" cy="44" r="5"/><circle cx="23" cy="50" r="6"/><circle cx="10" cy="56" r="4"/><circle cx="44" cy="42" r="5"/><circle cx="58" cy="46" r="6"/><circle cx="12" cy="70" r="6"/><circle cx="24" cy="78" r="5"/><circle cx="14" cy="14" r="6"/><circle cx="26" cy="20" r="4"/><circle cx="46" cy="14" r="6"/><circle cx="60" cy="20" r="5"/><circle cx="14" cy="102" r="6"/><circle cx="26" cy="108" r="5"/><circle cx="48" cy="104" r="6"/><circle cx="108" cy="24" r="6"/><circle cx="114" cy="40" r="4"/><circle cx="106" cy="84" r="5"/><circle cx="114" cy="98" r="6"/></g>',
)

// The line goes up and down. The buttons set the value from outside, and the line glides there; the
// words go as it comes near them.
export default function Demo() {
  const [value, setValue] = useState(45)
  return (
    <div className="flex w-full max-w-sm flex-col items-center gap-5">
      <GlassCompareSlider
        orientation="vertical"
        value={value}
        onValueChange={setValue}
        before={<img src={yard} alt="The riverside with its warehouses" />}
        after={<img src={park} alt="The same place as a park" />}
        beforeLabel="2019"
        afterLabel="Today"
        className="aspect-square"
      />
      <div className="flex gap-3">
        <GlassButton onClick={() => setValue(100)}>2019</GlassButton>
        <GlassButton onClick={() => setValue(0)}>Today</GlassButton>
      </div>
    </div>
  )
}
```

This example also uses Button:

```bash
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/button.json
```

`value` is how much of `before` shows, from 0 to 100. Set it yourself and the line glides there. For two videos add `live`, and the lens shows them moving.

## API reference

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `before / after` | `ReactNode` | — | The two versions: pictures, videos, or anything that is only looked at. `before` is on the side where the text starts, or on top. |
| `value / defaultValue` | `number` | `50` | How much of `before` shows, from 0 to 100, when it is yours to keep, or at first. |
| `onValueChange` | `(value: number) => void` | — | Called with the new value, all the while it moves. |
| `onValueCommit` | `(value: number) => void` | — | Called once with the value it is left at. |
| `orientation` | `'horizontal' \| 'vertical'` | `'horizontal'` | Side by side, or one over the other. |
| `follow` | `boolean` | `false` | The line goes with a pointer that is only over it. |
| `nudge` | `boolean` | `true` | The small swing the first time it is seen. |
| `live` | `boolean` | `false` | What moves under the lens moves in it too: for videos. It is then drawn on every frame. |
| `beforeLabel / afterLabel` | `ReactNode` | `'Before' / 'After'` | The words in the two corners; `null` for none. |
| `label` | `string` | `'Compare'` | What a screen reader says for the lens. |
| `disabled` | `boolean` | `false` | It cannot be moved. |
| `className` | `string` | — | On the whole of it: its width, its shape (`aspect-video`, `h-80`) and its corners (`rounded-3xl` by default). In a flex column that scrolls, add `shrink-0`. |

## Accessibility

- A native range input does the work, so nothing needs a drag: the arrow keys go a step, Page Up and Page Down ten, Home and End to the ends. It is read as a percentage of `before`.
- Both versions are in the page for a screen reader: give each picture an `alt` that says how it differs.
- On a touch screen the page still scrolls under a finger that goes the other way.
- With reduced motion the line is where it is put at once, and nothing swings. Without WebGL2 the lens is a frosted disc.

Source: https://liquidglasskit.vercel.app/docs/compare-slider
