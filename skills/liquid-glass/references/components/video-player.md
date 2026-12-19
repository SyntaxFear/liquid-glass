<!-- Generated from src/docs/content.ts by scripts/ai-files.ts. Do not edit by hand. -->

# GlassVideoPlayer

> A video with its controls in one pill of clear glass, which bends the picture as it moves by behind it. The large lens in the middle melts into the picture as it begins to play.

```tsx
'use client'

import { GlassVideoPlayer } from '@/components/liquid-glass/glass-video-player'

/** The poster: a flat picture where you would have `/boat.jpg`. */
const poster = `data:image/svg+xml,${encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" width="1600" height="900" viewBox="0 0 160 90"><path fill="#f6b38b" d="M0 0h160v90H0z"/><path fill="#f9cba0" d="M0 26h160v40H0z"/><circle cx="112" cy="33" r="11" fill="#fff1c9"/><path fill="#b9788a" d="m0 58 18-13 13 8 17-15 22 20z"/><path fill="#8f5f7d" d="m104 58 14-9 12 6 16-12 14 8v10h-56z"/><path fill="#4d93ad" d="M0 57h160v33H0z"/><path fill="#fdf6ea" d="M61 27v30h19c-2-14-9-25-19-30z"/><path fill="#f2d9b8" d="M58 33v24H47c1-11 5-19 11-24z"/><path fill="#c8402f" d="M42 59h42c-3 7-8 9-12 9H53c-5 0-9-4-11-9z"/><path fill="#2f6f8f" d="M0 66h160v24H0z"/><path fill="#8cc3d1" d="M0 79h160v2.6H0z"/><path fill="#235a78" d="M0 85h160v5H0z"/></svg>',
)}`

const vtt = (...lines: string[]) => `data:text/vtt,${encodeURIComponent(['WEBVTT', ...lines].join('\n\n'))}`
const english = vtt('00:01.000 --> 00:04.500\nWe left Batumi a little after six.', '00:05.000 --> 00:08.000\nThe wind was with us,\nall the way along the coast.', '00:08.500 --> 00:11.500\nThat is Kobuleti, over there.')
const spanish = vtt('00:01.000 --> 00:04.500\nSalimos de Batumi poco después de las seis.', '00:05.000 --> 00:08.000\nEl viento nos acompañó\npor toda la costa.', '00:08.500 --> 00:11.500\nAquello de allí es Kobuleti.')

// Play it: the lens in the middle runs out into the picture, and the pill bends the waves as they go by.
// Move along the timeline for the time under the pointer; k, the arrows, m, c and f do the rest. Leave it
// alone and the controls go. On a phone a double tap at a side goes ten seconds.
export default function Demo() {
  return (
    <GlassVideoPlayer src={boat} poster={poster} label="A boat on its way to Kobuleti" className="max-w-2xl">
      <track kind="captions" srcLang="en" label="English" src={english} />
      <track kind="captions" srcLang="es" label="Español" src={spanish} />
    </GlassVideoPlayer>
  )
}

/** Twelve seconds, where you would have `/boat.mp4`. */
const boat = 'data:video/webm;base64,…'
```

**Use it for**

- A video that somebody has come to watch: with captions, a speed, the whole screen.
- A camera or a broadcast, which has no end: it says Live in place of the timeline.

**Not for**

- A loop behind words, with nothing to press: use a plain `<video muted loop>`.
- Sound alone: use Audio Player.
- Pictures and videos to go through one after another: use Lightbox, with this in it.

```bash
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/video-player.json
```

> The timeline, the menu and the tooltips are Slider, Menu and Tooltip, whose behaviour comes from UI SDK, so Video Player needs `@ui-sdk/core` and `@ui-sdk/react`. The install command adds them at the exact version this was built on: UI SDK is in beta and its API may still change.

## Usage

```tsx
import { GlassVideoPlayer } from '@/components/liquid-glass/glass-video-player'

<GlassVideoPlayer poster="/walk.jpg" label="A walk along the pier">
  <source src="/walk.webm" type="video/webm" />
  <source src="/walk.mp4" type="video/mp4" />
  <track kind="captions" srcLang="en" label="English" src="/walk.en.vtt" default />
</GlassVideoPlayer>
```

It is a native `<video>` with your `<source>` and `<track>` elements, and every prop of one goes to it. The timeline shows what is there already and the time under the pointer. While it plays, the controls go after two and a half seconds in which nothing moves. Where the player is narrow, what has no room moves into the menu. On a page one player is heard at a time, an Audio Player among them.

The glass can only read a file the page may read. For a video from another address add `crossOrigin="anonymous"`, and let that server allow it (CORS). Without that the video plays all the same, and the controls keep their plain, frosted look.

## Examples

### What has no end

```tsx
'use client'

import { useEffect, useRef, useState } from 'react'

import { GlassVideoPlayer } from '@/components/liquid-glass/glass-video-player'

/** Where you would have a camera: a street at night, drawn on a canvas 24 times a second. */
function street(ctx: CanvasRenderingContext2D, seconds: number) {
  const box = (colour: string, x: number, y: number, w: number, h: number) => {
    ctx.fillStyle = colour
    ctx.fillRect(x, y, w, h)
  }
  box('#24304f', 0, 0, 640, 360)
  for (const [x, height, lit] of [[-10, 210, 2], [96, 268, 5], [214, 176, 1], [330, 244, 4], [470, 296, 3], [586, 200, 6]]) {
    box('#17203a', x, 300 - height, 104, height)
    for (let i = 0; i < 12; i++) box((i * 7 + lit) % 5 < 2 ? '#f7c873' : '#2b3860', x + 14 + (i % 3) * 28, 318 - height + Math.floor(i / 3) * 34, 16, 20)
  }
  box('#39466b', 0, 288, 640, 72)
  for (let i = 0; i < 9; i++) box('#8a96b8', i * 80 + 8, 332, 40, 4)
  const tram = ((seconds * 90) % 1000) - 300
  box('#c8402f', tram, 218, 280, 92)
  box('#fdf6ea', tram, 226, 280, 10)
  for (let i = 0; i < 6; i++) box('#ffe9b0', tram + 14 + i * 44, 244, 32, 30)
  for (const x of [40, 220]) box('#101626', tram + x, 306, 24, 10)
}

// A stream has no end, so there is a word where the timeline would be. Give it to the video as you always do,
// through a `ref`: press play, and the tram goes by under the glass.
export default function Demo() {
  const video = useRef<HTMLVideoElement>(null)
  const [still, setStill] = useState('')
  useEffect(() => {
    const canvas = document.createElement('canvas')
    canvas.width = 640
    canvas.height = 360
    const ctx = canvas.getContext('2d')
    if (!ctx || !video.current) return
    const draw = () => street(ctx, performance.now() / 1000)
    draw()
    setStill(canvas.toDataURL('image/webp'))
    const timer = setInterval(draw, 1000 / 24)
    const stream = canvas.captureStream(24)
    video.current.srcObject = stream
    return () => {
      clearInterval(timer)
      for (const track of stream.getTracks()) track.stop()
    }
  }, [])
  return <GlassVideoPlayer ref={video} poster={still} label="The corner of Rustaveli and Agmashenebeli" speeds={[]} className="max-w-md rounded-[28px]" />
}
```

A `ref` is the `<video>` itself: give it a stream (`srcObject`) or hand it to the library that plays your broadcast. `speeds={[]}` takes the speeds out of the menu.

## API reference

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `label` | `string` | — | What the video shows, in a few words: its name for a screen reader. |
| `src` | `string` | — | The address of the file. For more than one kind of file leave it out and give `<source>` elements. |
| `poster` | `string` | — | The picture that stands there until it plays. |
| `children` | `ReactNode` | — | The video's own `<source>` and `<track>` elements. Tracks of the kinds `captions` and `subtitles` can be turned on by the visitor; one with `default` is on from the start. |
| `speeds` | `number[]` | `[0.5, 1, 1.25, 1.5, 2]` | The speeds in the menu; an empty list takes them out. |
| `color` | `string` | — | Colour of the timeline's filled part: a hex, rgb() or named colour. Default: the kit's blue. |
| `labels` | `Partial<GlassVideoPlayerLabels>` | — | Its words, in the page's language: `play`, `pause`, `replay`, `timeline`, `mute`, `unmute`, `volume`, `captions`, `captionsOff`, `options`, `speed`, `pictureInPicture`, `fullscreen`, `exitFullscreen`, `live`, `loading`, `error`. |
| `locale` | `string` | — | The language the times are written in. Default: the page's. |
| `className` | `string` | — | On the whole of it: its shape (`aspect-video` by default), its width, its corners (`rounded-[32px]` by default). |
| `…` | `video props` | — | Every native video prop goes to the video: `autoPlay`, `muted`, `loop`, `preload` (`metadata` by default), `crossOrigin`, `onEnded`, `ref`… |

## Accessibility

- From the keyboard, anywhere in the player: k or the space bar plays and pauses, the left and right arrows go five seconds, j and l ten, up and down are the sound, m silence, c captions, f the whole screen. The tooltips say so.
- Every button is a tab stop of its own, with a name. The timeline is a slider that says its time in words. The controls stay while the keyboard is on them or their menu is open.
- Captions are text over the picture, on a dark ground, and step up when the pill comes. Give them for whatever is said: a video without them is closed to whoever cannot hear it.
- A finger brings the controls with a tap and goes ten seconds with a double tap on either side. Time runs from the left in every language.
- With reduced motion the lens and the controls only fade. Without WebGL2 the pill and the lens are frosted.

Source: https://liquidglasskit.vercel.app/docs/video-player
