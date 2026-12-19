<!-- Generated from src/docs/content.ts by scripts/ai-files.ts. Do not edit by hand. -->

# GlassAspectRatio

> A frame that keeps its shape for a picture, a video or a map, before that is there too, so the page never jumps. It can have a caption at its foot, on a strip of frosted glass.

```tsx
import { GlassAspectRatio, GlassImage } from '@/components/liquid-glass/glass-aspect-ratio'

/** A flat picture where you would have a photo. */
const bay = `data:image/svg+xml,${encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" width="2000" height="1100" viewBox="0 0 200 110"><path fill="#f6b38b" d="M0 0h200v110H0z"/><path fill="#f9cba0" d="M0 32h200v38H0z"/><circle cx="146" cy="38" r="13" fill="#fff1c9"/><path fill="#b0607a" d="m0 62 32-24 22 16 26-23 38 32 28-14 54 21v20H0z"/><path fill="#2f6f8f" d="M0 70h200v40H0z"/><path fill="#3f86a6" d="M0 78h200v4H0zm0 14h200v4H0z"/><path fill="#fff1c9" d="M128 74h36v2h-36zm6 6h24v2h-24zm-4 7h32v2h-32z"/><path fill="#fdf6ea" d="M72 48v34h22c-2-15-10-28-22-34zm-3 8v26H54c1-11 7-21 15-26z"/><path fill="#c8402f" d="M50 85h50c-3 7-8 9-13 9H61c-6 0-10-4-11-9z"/></svg>',
)}`

// The frame has its shape before the picture is there, so nothing under it moves when it comes; until
// then the picture's main colour holds its place. The caption lies on frosted glass, 8 px in from the
// edge, with corners that run along the frame's.
export default function Demo() {
  return (
    <GlassAspectRatio ratio={3 / 2} caption="The last evening, from the pier at Batumi." className="max-w-md">
      <GlassImage src={bay} alt="A boat with white sails in a bay, the sun low behind the hills" placeholder="#f6b38b" />
    </GlassAspectRatio>
  )
}
```

**Use it for**

- A picture, a video or an embedded map whose shape is known and which comes later than the page.
- Pictures of many shapes that have to stand in one row: `fit` and `position` say what is cut.

**Not for**

- A picture to be opened and looked at closely: use Lightbox.
- Before and after: use Compare Slider.
- Somebody's face: use Avatar.

```bash
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/aspect-ratio.json
```

> What is said of a picture that does not come is an Empty State, so Aspect Ratio needs `@ui-sdk/core` and `@ui-sdk/react`. The install command adds them at the exact version this was built on: UI SDK is in beta and its API may still change.

## Usage

```tsx
import { GlassAspectRatio, GlassImage } from '@/components/liquid-glass/glass-aspect-ratio'

<GlassAspectRatio ratio={3 / 2} caption="The last evening, from the pier.">
  <GlassImage src="/bay.jpg" alt="A boat in a bay" placeholder="#f6b38b" />
</GlassAspectRatio>

// Any one element fills it:
<GlassAspectRatio ratio={16 / 9}>
  <iframe title="Where we are" src="https://…" />
</GlassAspectRatio>
```

The frame is as wide as its place and `ratio` gives the height. Its one child fills it: an `<img>`, a `<video>`, an `<iframe>`, your router's image, or `GlassImage`, which also does the waiting. `className` can bring a width, corners, or a shape for each size of the page (`aspect-square sm:aspect-video`), which then takes the place of `ratio`. The caption is a glass of its own: right for a picture or two, not for a wall of them.

## Examples

### While it loads

```tsx
'use client'

import { useEffect, useState } from 'react'

import { GlassAspectRatio, GlassImage } from '@/components/liquid-glass/glass-aspect-ratio'
import { GlassButton } from '@/components/liquid-glass/glass-button'

/** The same flat picture, as large as a photo and as the 24 px copy a server would send with the page. */
const pass = (width: number) =>
  `data:image/svg+xml,${encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${(width * 2) / 3}" viewBox="0 0 180 120"><path fill="#bfe0ea" d="M0 0h180v120H0z"/><circle cx="142" cy="28" r="11" fill="#fff4d2"/><path fill="#8fb3c4" d="m0 74 34-38 24 24 30-42 38 46 22-18 32 30v44H0z"/><path fill="#fff" d="m34 36 10 10-7 2-5-4-6 5-4-1zM88 18l14 17-9-2-6 5-7-6-5 4z"/><path fill="#5d8a6b" d="M0 84c30-14 62-8 90 0s60 8 90-4v40H0z"/><path fill="#41684f" d="M0 98c40-8 80 2 110 6s50 0 70-6v22H0z"/></svg>`,
  )}`

const waits = [
  { name: 'A skeleton' },
  { name: 'Its main colour', placeholder: '#8fb3c4' },
  { name: 'A tiny copy, out of focus', placeholder: pass(24) },
  { name: 'One that never comes', placeholder: '#8fb3c4', lost: true },
]

// What holds the place while a picture is on its way. Press the button to wait for them again: each
// fades in over what waited, and nothing on the page moves. The last one says that it did not come.
export default function Demo() {
  const [here, setHere] = useState(true)
  useEffect(() => {
    if (here) return
    const timer = setTimeout(() => setHere(true), 1800)
    return () => clearTimeout(timer)
  }, [here])
  return (
    <div className="flex w-full max-w-lg flex-col items-center gap-6 text-sm leading-5 text-neutral-900 dark:text-white">
      <ul className="grid w-full grid-cols-2 gap-x-4 gap-y-5">
        {waits.map(({ name, placeholder, lost }) => (
          <li key={name}>
            <GlassAspectRatio ratio={3 / 2} className="rounded-2xl">
              <GlassImage src={here ? (lost ? 'data:image/png,lost' : pass(1800)) : undefined} alt="A road over a mountain pass" placeholder={placeholder} />
            </GlassAspectRatio>
            <p className="mt-2 px-1 text-neutral-600 dark:text-neutral-400">{name}</p>
          </li>
        ))}
      </ul>
      <GlassButton size="sm" disabled={!here} onClick={() => setHere(false)}>
        Load again
      </GlassButton>
    </div>
  )
}
```

`placeholder` is what waits: a colour, or the address of a tiny copy of the picture, which is shown out of focus. Without one it is a Skeleton. The picture fades in over that in 200 ms, and one that was there already does not. One that does not come says so and shows its `alt`. Leave `src` out while you do not know it yet.

### One picture, three frames

```tsx
import { GlassAspectRatio } from '@/components/liquid-glass/glass-aspect-ratio'

/** A flat picture where you would have a photo: a lighthouse, at the right of a wide one. */
const coast = `data:image/svg+xml,${encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" width="1800" height="1200" viewBox="0 0 180 120"><path fill="#f7c59f" d="M0 0h180v120H0z"/><path fill="#fbe0c3" d="M0 44h180v30H0z"/><path fill="#2f6f8f" d="M0 80h180v40H0z"/><path fill="#4487a5" d="M0 87h180v3H0zm0 12h180v3H0z"/><path fill="#fdf6ea" d="M30 58v24h16c-1-11-7-20-16-24zm-3 6v18H17c1-8 5-15 10-18z"/><path fill="#8a2f38" d="M14 84h36c-2 5-6 7-10 7H22c-4 0-7-3-8-7z"/><path fill="#4b3b47" d="M100 120c2-20 12-32 30-32s30 14 34 32z"/><path fill="#fff" d="M123 32h14l6 58h-26z"/><path fill="#c8402f" d="M121.700 46h16.600l1.300 13h-19.200zM119 72h22l1.400 14h-24.800z"/><path fill="#2b2b33" d="M120 28h20v5h-20z"/><path fill="#fff4d2" d="M125 18h10v10h-10z"/><path fill="#c8402f" d="m123 18 7-8 7 8z"/></svg>',
)}`

const shapes = [
  { ratio: 1, position: '78% 50%', says: '1, at 78%' },
  { ratio: '4 / 5', position: '0% 50%', says: '4 / 5, at 0%' },
  { ratio: 1, fit: 'contain', says: '1, contain' },
] as const

// One picture in three frames. `position` says which part of it stays in sight where the frame is
// narrower, and `fit="contain"` shows all of it. The child is a plain `<img>` here: any element fills
// the frame, a `<video>` or an `<iframe>` too.
export default function Demo() {
  return (
    <ul className="grid w-full max-w-xl grid-cols-3 items-start gap-3 text-[13px] leading-[18px] sm:gap-5">
      {shapes.map(({ says, ...frame }) => (
        <li key={says}>
          <GlassAspectRatio {...frame} className="rounded-2xl">
            <img src={coast} alt="A lighthouse on a rock, and a boat" />
          </GlassAspectRatio>
          <p className="mt-2 px-1 text-neutral-600 dark:text-neutral-400">{says}</p>
        </li>
      ))}
    </ul>
  )
}
```

`position` is the part that stays in sight when a frame is narrower than its picture; `fit="contain"` shows all of it, with a quiet ground on both sides.

## API reference

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `GlassAspectRatio ratio` | `number \| string` | `16 / 9` | The width for each 1 of height: `3 / 2`, `1`, or as CSS writes it (`"4 / 5"`). |
| `GlassAspectRatio fit` | `'cover' \| 'contain'` | `'cover'` | Cuts what is over, or shows all of it. |
| `GlassAspectRatio position` | `string` | `'center'` | Which part stays in sight, as CSS writes `object-position`. |
| `GlassAspectRatio caption` | `ReactNode` | — | Words at the foot, on a strip of frosted glass. The frame is then a `figure`. |
| `GlassAspectRatio className` | `string` | — | Its width, its corners (`rounded-3xl` by default), or a shape for each size of the page. |
| `GlassImage src / alt` | `string` | — | The picture, and what it shows. `alt` is always given; `""` for one that says nothing. |
| `GlassImage placeholder` | `string` | — | What waits for it: a colour, or the address of a tiny copy of it, which begins with `/`, `./`, `https:` or `data:` (anything else is taken for a colour). Without it, a Skeleton. |
| `GlassImage errorLabel` | `string` | `'Not loaded'` | What is said when it does not come. Write it in the page's language. |
| `GlassImage className` | `string` | — | On its box: its size and its corners, where it stands without a frame. |
| `GlassImage …` | `img props` | — | `srcSet`, `sizes`, `loading`, `fetchPriority`, `onLoad` and the rest go to the `<img>`. |

## Accessibility

- A picture that has not come, or never does, keeps its `alt`. What waits for it is not read out.
- With a caption it is a `figure` with a `figcaption`. The caption adds to the `alt`; do not say the same twice.
- Without a script the picture is simply there. Nothing travels, so with reduced motion it is the same; without WebGL2 the strip is a plain frosted panel.

Source: https://liquidglasskit.vercel.app/docs/aspect-ratio
