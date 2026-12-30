<!-- Generated from src/docs/content.ts by scripts/ai-files.ts. Do not edit by hand. -->

# GlassLightbox

> Pictures looked at closely. The thumbnail itself flies up to the middle of the screen while the page goes dark and out of focus behind it; put back, it flies home.

```tsx
'use client'

import { GlassLightbox, GlassLightboxImage } from '@/components/liquid-glass/glass-lightbox'

/** A flat picture where you would have a photo. */
const picture = (width: number, height: number, shapes: string) =>
  `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="${width * 10}" height="${height * 10}" viewBox="0 0 ${width} ${height}">${shapes}</svg>`)}`

const trip = [
  {
    alt: 'A road over a mountain pass',
    caption: 'The pass above Kazbegi, an hour before the snow.',
    src: picture(180, 120, '<path fill="#bfe0ea" d="M0 0h180v120H0z"/><circle cx="142" cy="28" r="11" fill="#fff4d2"/><path fill="#8fb3c4" d="m0 74 34-38 24 24 30-42 38 46 22-18 32 30v44H0z"/><path fill="#fff" d="m34 36 10 10-7 2-5-4-6 5-4-1zM88 18l14 17-9-2-6 5-7-6-5 4z"/><path fill="#5d8a6b" d="M0 84c30-14 62-8 90 0s60 8 90-4v40H0z"/><path fill="#41684f" d="M0 98c40-8 80 2 110 6s50 0 70-6v22H0z"/><path fill="#e9e2d0" d="M70 120c8-10 34-12 34-20s-28-7-28-13 16-6 24-7l3 1c-6 2-16 3-16 6s30 4 30 13-26 12-28 20z"/><path fill="#c8553d" d="M92 95h11v5H92zm2-4h7v4h-7z"/>'),
  },
  {
    alt: 'A red and white lighthouse',
    src: picture(100, 140, '<path fill="#f7c59f" d="M0 0h100v140H0z"/><path fill="#fbe0c3" d="M0 52h100v30H0z"/><path fill="#2f6f8f" d="M0 92h100v48H0z"/><path fill="#4487a5" d="M0 99h100v3H0zm0 12h100v3H0z"/><path fill="#4b3b47" d="M22 140c2-20 12-32 30-32s30 14 34 32z"/><path fill="#fff" d="M43 44h16l6 66H37z"/><path fill="#c8402f" d="m41.700 58 18.600 0 1.300 14H40.400zM39 86h24l1.400 14H37.800z"/><path fill="#2b2b33" d="M40 40h22v5H40z"/><path fill="#fff4d2" d="M45 29h12v11H45z"/><path fill="#c8402f" d="m43 29 8-9 8 9z"/><path fill="#fff" d="M74 30c4-5 8-3 9 0 2-3 6-4 8 0-4-1-7 0-8 3-2-3-5-4-9-3z"/>'),
  },
  {
    alt: 'Three houses on a street',
    caption: 'Lunch was in the red one.',
    src: picture(160, 120, '<path fill="#a9d6e5" d="M0 0h160v120H0z"/><path fill="#fdf6ea" d="M18 22a8 8 0 0 1 15-3 6 6 0 0 1 9 5 5 5 0 0 1-2 9H16a6 6 0 0 1 2-11zm96-8a7 7 0 0 1 13-2 6 6 0 0 1 8 5 4 4 0 0 1-1 8h-22a5 5 0 0 1 2-11z"/><path fill="#d9a441" d="M8 52h44v52H8z"/><path fill="#c8553d" d="M52 40h50v64H52z"/><path fill="#588b8b" d="M102 48h46v56h-46z"/><path fill="#8a5a1c" d="m4 52 26-16 26 16z"/><path fill="#7d2f20" d="M48 40h58v5H48z"/><path fill="#2f5454" d="m98 48 27-14 27 14z"/><path fill="#fdf6ea" d="M16 60h10v13H16zm18 0h10v13H34zm26-9h9v12h-9zm17 0h9v12h-9zm17 0h5v12h-5zM60 70h9v12h-9zm34 0h5v12h-5zM110 56h10v13h-10zm20 0h10v13h-10z"/><path fill="#3a2417" d="M25 84h12v20H25zm50-14h13v34H75zm43 14h14v20h-14z"/><path fill="#6b7f5a" d="M0 104h160v16H0z"/><path fill="#8fa678" d="M0 104h160v3H0z"/>'),
  },
  {
    alt: 'A tent under the stars',
    caption: 'No signal until Sunday.',
    src: picture(120, 120, '<path fill="#1f2a4d" d="M0 0h120v120H0z"/><path fill="#2c3a66" d="m0 78 26-30 18 18 24-32 26 34 26-20v72H0z"/><circle cx="92" cy="24" r="9" fill="#fdf0c8"/><circle cx="96" cy="21" r="8" fill="#1f2a4d"/><path fill="#fdf0c8" d="M18 18h2v2h-2zm22 10h2v2h-2zm18-16h2v2h-2zm14 20h2v2h-2zm-42-2h1v1h-1zm76 14h2v2h-2zM8 38h2v2H8z"/><path fill="#16321f" d="M0 88h120v32H0z"/><path fill="#e7a13a" d="m60 60 30 38H30z"/><path fill="#b9762a" d="m60 60 30 38H72z"/><path fill="#fdf0c8" d="m56 74 9 24H48z"/>'),
  },
  {
    alt: 'Fruit on a market stall',
    src: picture(160, 110, '<path fill="#f3ead7" d="M0 0h160v110H0z"/><path fill="#c8553d" d="M0 0h20v26a10 10 0 0 1-20 0zm40 0h20v26a10 10 0 0 1-20 0zm40 0h20v26a10 10 0 0 1-20 0zm40 0h20v26a10 10 0 0 1-20 0z"/><path fill="#fff" d="M20 0h20v26a10 10 0 0 1-20 0zm40 0h20v26a10 10 0 0 1-20 0zm40 0h20v26a10 10 0 0 1-20 0zm40 0h20v26a10 10 0 0 1-20 0z"/><path fill="#8a5a1c" d="M8 76h144v34H8z"/><path fill="#a8712b" d="M8 76h46v34H8zm98 0h46v34h-46z"/><g fill="#e7863a"><circle cx="20" cy="72" r="8"/><circle cx="35" cy="71" r="8"/><circle cx="28" cy="61" r="8"/></g><g fill="#7a9e3f"><circle cx="68" cy="72" r="8"/><circle cx="83" cy="72" r="8"/><circle cx="76" cy="61" r="8"/><circle cx="96" cy="71" r="7"/></g><g fill="#b83b4b"><circle cx="118" cy="72" r="7"/><circle cx="131" cy="72" r="7"/><circle cx="144" cy="72" r="7"/><circle cx="125" cy="62" r="7"/><circle cx="138" cy="62" r="7"/></g>'),
  },
  {
    alt: 'A boat in a bay, in the evening',
    caption: 'The last evening, from the pier at Batumi.',
    src: picture(200, 110, '<path fill="#f6b38b" d="M0 0h200v110H0z"/><path fill="#f9cba0" d="M0 32h200v38H0z"/><circle cx="146" cy="38" r="13" fill="#fff1c9"/><path fill="#b0607a" d="m0 62 32-24 22 16 26-23 38 32 28-14 54 21v20H0z"/><path fill="#2f6f8f" d="M0 70h200v40H0z"/><path fill="#3f86a6" d="M0 78h200v4H0zm0 14h200v4H0z"/><path fill="#fff1c9" d="M128 74h36v2h-36zm6 6h24v2h-24zm-4 7h32v2h-32z"/><path fill="#fdf6ea" d="M72 48v34h22c-2-15-10-28-22-34zm-3 8v26H54c1-11 7-21 15-26z"/><path fill="#c8402f" d="M50 85h50c-3 7-8 9-13 9H61c-6 0-10-4-11-9z"/>'),
  },
]

// Press a picture: it flies up out of its own box while the page goes dark behind it. Swipe or use the
// arrow keys for the next one, zoom with the wheel, two fingers or a double press, and pull it down or
// press Escape to put it back: it flies home to its place, or to the one you went on to.
export default function Demo() {
  return (
    <GlassLightbox>
      <div className="grid w-full max-w-lg grid-cols-3 gap-2 sm:gap-3">
        {trip.map((shot) => (
          <GlassLightboxImage key={shot.alt} {...shot} className="aspect-square" />
        ))}
      </div>
    </GlassLightbox>
  )
}
```

**Use it for**

- Pictures that are small on the page and worth a closer look: a gallery, a product, a post.
- Going through a set of them without leaving the page.
- A video that plays over the page (`video`).

**Not for**

- Two versions of one picture: use Compare Slider.
- Choosing the part of a picture that shows: use Image Cropper.
- Words, a form or a question over the page: use Dialog.

```bash
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/lightbox.json
```

> The top layer, the inert page, the focus and Escape come from UI SDK's Dialog, so Lightbox needs `@ui-sdk/core` and `@ui-sdk/react`. The install command adds them at the exact version this was built on: UI SDK is in beta and its API may still change.

## Usage

```tsx
import { GlassLightbox, GlassLightboxImage } from '@/components/liquid-glass/glass-lightbox'

<GlassLightbox>
  <div className="grid grid-cols-3 gap-2">
    {photos.map((photo) => (
      <GlassLightboxImage
        key={photo.id}
        src={photo.large}
        thumbnail={photo.small}
        width={photo.width}
        height={photo.height}
        alt={photo.alt}
        caption={photo.caption}
        className="aspect-square"
      />
    ))}
  </div>
</GlassLightbox>
```

The pictures stand anywhere inside GlassLightbox, in a layout of your own, and are browsed in the order of the page. Swipe or press an arrow for the next one; two fingers, the wheel or a double press zoom, and past the edge or the last zoom the picture gives a little and comes back. Pull it down, press beside it or press Escape, and it flies home, to the thumbnail of the picture you went on to, which is brought into view. The controls are buttons of clear glass over the picture; they go after three seconds in which nothing moves.

With `thumbnail` the page only loads the small file, and the large one is fetched once it is opened: the small one flies up and stands in for it until then. Give the large picture's `width` and `height` when the thumbnail is cut to another shape.

## Examples

### A few of many, with a download

```tsx
'use client'

import { HugeiconsIcon } from '@hugeicons/react'
import { Download04Icon, Link01Icon, Tick02Icon } from '@hugeicons/core-free-icons'
import { useState } from 'react'

import { GlassLightbox, GlassLightboxAction, GlassLightboxImage, type GlassLightboxPicture } from '@/components/liquid-glass/glass-lightbox'

/** A flat picture where you would have a photo: a chair, in the colours it is sold in. */
const chair = (wall: string, floor: string, seat: string, side: string, wood: string) =>
  `data:image/svg+xml,${encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" width="1500" height="1200" viewBox="0 0 150 120"><path fill="${wall}" d="M0 0h150v120H0z"/><path fill="${floor}" d="M0 88h150v32H0z"/><path fill="${wood}" d="m46 78-6 32h5l8-32zm52 0 8 32h5l-6-32zM56 78l-2 20h4l3-20zm34 0 3 20h4l-2-20z"/><path fill="${seat}" d="M48 22c0-6 4-9 10-9h34c6 0 10 3 10 9l3 42H45z"/><path fill="${side}" d="M36 48c6-2 11 1 12 8l1 10h52l1-10c1-7 6-10 12-8l-5 28c-1 5-4 8-9 8H50c-5 0-8-3-9-8z"/></svg>`,
  )}`

const views = [
  { alt: 'The chair in red', caption: 'Brick, in wool.', src: chair('#e9e2d6', '#cdbfa8', '#c8553d', '#a9442f', '#6b4a2b') },
  { alt: 'The chair in green', caption: 'Moss, in wool.', src: chair('#e4e8dd', '#c3c9b2', '#5d8a6b', '#47705a', '#6b4a2b') },
  { alt: 'The chair in yellow', caption: 'Straw, in linen.', src: chair('#dfe6ea', '#b9c6cc', '#d9a441', '#b9862c', '#4a3524') },
  { alt: 'The chair in blue', caption: 'Dusk, in linen.', src: chair('#efe3dc', '#d4beb1', '#3f6f9f', '#315a83', '#8a5a1c') },
  { alt: 'The chair in dark grey', caption: 'Slate, in wool.', src: chair('#e6e6e8', '#c5c5ca', '#4a4d57', '#393b44', '#8a5a1c') },
]

/** What stands beside Close, for the picture that is open. */
function Actions({ src, alt }: GlassLightboxPicture) {
  const [copied, setCopied] = useState('')
  const copy = async () => {
    await navigator.clipboard.writeText(`https://example.com/chair#${alt.split(' ').at(-1)}`)
    setCopied(src)
  }
  return (
    <>
      <GlassLightboxAction label="Copy link" onClick={copy}>
        <HugeiconsIcon icon={copied === src ? Tick02Icon : Link01Icon} />
      </GlassLightboxAction>
      <GlassLightboxAction label="Download" asChild>
        <a href={src} download={`${alt}.svg`}>
          <HugeiconsIcon icon={Download04Icon} />
        </a>
      </GlassLightboxAction>
    </>
  )
}

// Three of five pictures stand on the page. The third has a number over it, and the two after it have no
// place of their own: go on to them, close, and they sink away where they are instead of flying home.
export default function Demo() {
  return (
    <GlassLightbox actions={(picture) => <Actions {...picture} />}>
      <div className="grid w-full max-w-md grid-cols-3 grid-rows-2 gap-2">
        <GlassLightboxImage {...views[0]} className="col-span-2 row-span-2 aspect-square" />
        <GlassLightboxImage {...views[1]} />
        <GlassLightboxImage {...views[2]}>
          <img src={views[2].src} alt={views[2].alt} className="size-full object-cover" />
          <span className="absolute inset-0 grid place-items-center bg-black/55 text-lg backdrop-blur-md font-semibold text-white">+{views.length - 3}</span>
        </GlassLightboxImage>
        {views.slice(3).map((view) => (
          <GlassLightboxImage key={view.alt} {...view} className="hidden" />
        ))}
      </div>
    </GlassLightbox>
  )
}
```

This example also uses Hugeicons:

```bash
npm install @hugeicons/core-free-icons @hugeicons/react
```

`actions` stand beside the button that closes it, each a `GlassLightboxAction`; a function is given the picture that is open. A thumbnail can be anything with an `<img>` in it (`children`), and a picture with no place on the page (`className="hidden"`) is still part of the set.

### A video

```tsx
'use client'

import { useState } from 'react'

import { GlassLightbox, GlassLightboxAction, GlassLightboxImage } from '@/components/liquid-glass/glass-lightbox'
import { Glyph } from '@/components/liquid-glass/glass-parts'

const SEA = '<path fill="#f6b38b" d="M0 0h160v90H0z"/><path fill="#f9cba0" d="M0 30h160v28H0z"/><circle cx="118" cy="34" r="10" fill="#fff1c9"/>'
const BOAT = '<path fill="#fdf6ea" d="M62 28v30h20c-2-14-10-25-20-30zm-3 7v23H46c1-10 6-18 13-23z"/><path fill="#c8402f" d="M42 61h46c-3 7-8 9-12 9H52c-5 0-9-4-10-9z"/>'
const WAVES = '<path fill="#2f6f8f" d="M-20 64c10-4 10 4 20 0s10 4 20 0 10 4 20 0 10 4 20 0 10 4 20 0 10 4 20 0 10 4 20 0 10 4 20 0 10 4 20 0 10 4 20 0v40H-20z"/>'

/** The still: a flat picture where you would have the first frame. */
const still = `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="1600" height="900" viewBox="0 0 160 90">${SEA}${BOAT}${WAVES}</svg>`)}`

/** Where you would have `<video src="/boat.mp4" controls autoPlay />`: the same picture, moving. */
function Player() {
  const [plays, setPlays] = useState(true)
  const state = plays ? '' : '[animation-play-state:paused]!'
  return (
    <div className="relative overflow-hidden">
      <style>{'@keyframes boat{50%{transform:translateY(3px) rotate(3deg)}}@keyframes waves{to{transform:translateX(20px)}}'}</style>
      <svg viewBox="0 0 160 90" aria-label="A boat on the waves" role="img" className="size-full">
        <g dangerouslySetInnerHTML={{ __html: SEA }} />
        <g className={`origin-[64px_66px] motion-safe:[animation:boat_3s_ease-in-out_infinite] ${state}`} dangerouslySetInnerHTML={{ __html: BOAT }} />
        <g className={`motion-safe:[animation:waves_2.4s_linear_infinite] ${state}`} dangerouslySetInnerHTML={{ __html: WAVES }} />
      </svg>
      <GlassLightboxAction label={plays ? 'Pause' : 'Play'} onClick={() => setPlays(!plays)} className="absolute! bottom-3 left-3">
        <Glyph key={String(plays)} name={plays ? 'pause' : 'play'} />
      </GlassLightboxAction>
    </div>
  )
}

// The thumbnail is a still. It flies up like any picture, and the player takes its place once it has
// landed; closed, the still flies home. The controls go away after three seconds, the player stays.
export default function Demo() {
  return (
    <GlassLightbox label="Video">
      <GlassLightboxImage src={still} alt="A boat on the waves" caption="Off Batumi, twelve seconds." video={<Player />} className="aspect-video w-full max-w-sm" />
    </GlassLightbox>
  )
}
```

`video` is a `<video>` or a player of yours: it takes the picture's place once that has landed, and the picture is its still. Its own controls stay its own: a swipe begins anywhere but in the 72 px at its foot (Firefox keeps every press on a native player to itself: there the buttons and the keys go on).

## API reference

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `GlassLightbox open / defaultOpen / onOpenChange` | `boolean / boolean / (open, details) => void` | — | As on Dialog. The reason is `swipe` when the picture was pulled down. |
| `GlassLightbox index / defaultIndex / onIndexChange` | `number / number / (index: number) => void` | `0` | Which picture is open, in the order of the page. |
| `GlassLightbox actions` | `ReactNode \| (({ src, alt, index }) => ReactNode)` | — | Beside the button that closes it: GlassLightboxActions. |
| `GlassLightbox strip` | `boolean` | `true` | The row of thumbnails at the foot, where there is more than one picture. |
| `GlassLightbox maxZoom` | `number` | `4` | How far it zooms in: 1 is the whole picture on the screen. |
| `GlassLightbox dim` | `number` | `0.72` | How dark the page goes (0–1). White words stand on it: keep it over 0.6. |
| `GlassLightbox label` | `string` | `'Pictures'` | What a screen reader says for the whole of it. |
| `GlassLightbox countLabel` | `(position: number, count: number) => string` | — | Which one of them it is, shown at the top and read out. Default `2 of 6`. |
| `GlassLightbox closeLabel / previousLabel / nextLabel` | `string` | `'Close' / 'Previous' / 'Next'` | The names of the buttons, in the page's language. |
| `GlassLightbox loadingLabel / errorLabel` | `string` | `'Loading' / 'This picture cannot be shown'` | While a large picture is on its way, and in place of one that cannot be shown, on the page too. |
| `GlassLightbox className` | `string` | — | On what opens over the page. |
| `GlassLightboxImage src` | `string` | — | The picture, as large as you have it. |
| `GlassLightboxImage alt` | `string` | — | What it shows. The thumbnail is a button of this name. |
| `GlassLightboxImage thumbnail` | `string` | `src` | A smaller file for the page. |
| `GlassLightboxImage caption` | `ReactNode` | — | A line or two under the open picture. A long one scrolls. |
| `GlassLightboxImage width / height` | `number` | — | The large picture's own size: its shape, before it has arrived. |
| `GlassLightboxImage video` | `ReactNode` | — | A `<video>` or a player that takes the picture's place. It is not zoomed. |
| `GlassLightboxImage children` | `ReactNode` | — | What stands on the page in place of the plain `<img>`. The picture flies out of the first `<img>` in it. |
| `GlassLightboxImage className` | `string` | — | On the thumbnail: its size (`aspect-square`, `h-40`) and its corners (`rounded-2xl` by default). In a flex column that scrolls, add `shrink-0`. |
| `GlassLightboxAction label` | `string` | — | Its name. The rest is GlassButton's: `onClick`, `asChild` for a link, `icon`. |

## Accessibility

- A `dialog`: the page behind it is inert, the focus stays in it and goes back to the thumbnail of the picture that was open last. Each new picture is read out with its number.
- Everything a hand does has a key: ← and → (turned round where the text runs right to left), Home and End, + and − to zoom, 0 for the whole of it. Zoomed in, the arrow keys move the picture, and Page Up and Page Down go on.
- The controls never go from under the keyboard or the pointer, and a tap brings them back.
- With reduced motion pictures fade in and out where they stand. Without WebGL2 the buttons are frosted and CSS moves the picture.

Source: https://liquidglasskit.vercel.app/docs/lightbox
