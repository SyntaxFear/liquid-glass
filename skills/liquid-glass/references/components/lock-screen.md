<!-- Generated from src/docs/content.ts by scripts/ai-files.ts. Do not edit by hand. -->

# GlassLockScreen

> Puts a page away behind the time and the date, until somebody slides it open. With a code after the slide, if you ask for one.

```tsx
'use client'

import { useState } from 'react'

import { GlassAvatar } from '@/components/liquid-glass/glass-avatar'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassItem, GlassItemGroup } from '@/components/liquid-glass/glass-item'
import { GlassLockScreen } from '@/components/liquid-glass/glass-lock-screen'

/** A flat picture where you would have a photo. */
const bay = `data:image/svg+xml,${encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="900" height="1800" viewBox="0 0 100 200"><path fill="#f6b38b" d="M0 0h100v200H0z"/><path fill="#f9cba0" d="M0 60h100v60H0z"/><circle cx="70" cy="84" r="11" fill="#fff1c9"/><path fill="#b0607a" d="m0 112 20-22 14 12 18-20 22 26 12-10 14 14v24H0z"/><path fill="#2f6f8f" d="M0 122h100v78H0z"/><path fill="#3f86a6" d="M0 134h100v5H0zm0 20h100v5H0zm0 22h100v5H0z"/><path fill="#fdf6ea" d="M42 104v36h20c-2-16-9-30-20-36zm-3 8v28H27c1-12 5-22 12-28z"/><path fill="#c8402f" d="M22 143h44c-3 8-7 10-11 10H32c-5 0-8-4-10-10z"/></svg>')}`

// A phone on the page: slide it open, and lock it again. What lies under it is out of reach meanwhile.
export default function Demo() {
  const [locked, setLocked] = useState(true)
  return (
    <div className="relative grid h-[600px] w-full max-w-[300px] place-items-center overflow-clip rounded-[48px] bg-neutral-100 dark:bg-neutral-900">
      <GlassButton onClick={() => setLocked(true)}>Lock</GlassButton>
      <GlassLockScreen inline locked={locked} onLockedChange={setLocked} wallpaper={bay}>
        <GlassItemGroup>
          <GlassItem media={<GlassAvatar name="Ana Beridze" size="md" aria-hidden />} title="Ana Beridze" description="The jeep leaves at six" meta="2 min" />
          <GlassItem media={<GlassAvatar name="Harbour" size="md" shape="rounded" aria-hidden />} title="Harbour" description="The night boat is on time" meta="1 h" />
        </GlassItemGroup>
      </GlassLockScreen>
    </div>
  )
}
```

**Use it for**

- A page left open on a desk, a wall or a counter, put away after a while.
- Showing a phone and its app on a page of yours.
- A pause between two people at one device, with what has come in meanwhile.

**Not for**

- Keeping something secret: it only covers the page. Sign the visitor out, and ask for a password on your server.
- Signing in: use a form with Input and OTP Input.
- Confirming one weighty act: use Slide to Confirm.

```bash
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/lock-screen.json
```

The code on this page also uses Avatar and Item:

```bash
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/avatar.json https://liquidglasskit.vercel.app/r/item.json
```

> It is a look and a gesture, and no protection by itself. What it covers is still in the page, and whoever opens the browser's tools can read it, take the cover away, or load the page again. Where that matters, sign the visitor out on your server and take what is private off the page as you lock it.

> Its top layer, the inert page and the focus are UI SDK's Dialog, so it needs `@ui-sdk/core` and `@ui-sdk/react`. The install command adds them at the exact version this was built on: UI SDK is in beta and its API may still change.

## Usage

```tsx
import { GlassItem, GlassItemGroup } from '@/components/liquid-glass/glass-item'
import { GlassLockScreen } from '@/components/liquid-glass/glass-lock-screen'

const [locked, setLocked] = useState(false)

<GlassLockScreen locked={locked} onLockedChange={setLocked} wallpaper="/bay.jpg">
  <GlassItemGroup>
    <GlassItem title="Ana Beridze" description="The jeep leaves at six" meta="2 min" />
  </GlassItemGroup>
</GlassLockScreen>
```

Put it anywhere in your page: it covers the whole window. You lock it, with a button or after a time of your own. The children stand over the slide and say what has come in meanwhile.

## With a code

```tsx
'use client'

import { useState } from 'react'

import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassLockScreen } from '@/components/liquid-glass/glass-lock-screen'

/** Where your server would say whether it is right. Here it is 2468. */
const check = (code: string) => new Promise<boolean>((answer) => setTimeout(() => answer(code === '2468'), 700))

// Over the whole window, with the page itself out of focus behind it. After the slide it asks for a code:
// 2468. Any other shakes, and one tries again.
export default function Demo() {
  const [locked, setLocked] = useState(false)
  return (
    <>
      <GlassButton onClick={() => setLocked(true)}>Lock the page</GlassButton>
      <GlassLockScreen locked={locked} onLockedChange={setLocked} check={check} />
    </>
  )
}
```

`check` is given the code after the slide and says whether it is right: `true`, or a Promise of it. Anything else shakes the cells, also a check that fails, and one tries again. Ask your server, count the tries there, and never write the code itself into the page. Escape or Cancel goes back to the time.

## In a box

With `inline` it fills the positioned box around it (`relative`, with a height) and takes its corners. What else is in that box cannot be reached until it is open; the rest of the page can.

## What lies behind

`wallpaper` is the address of a picture, or an element that fills the place, a film for example. Its words are white, so the picture is darkened: `dim` says how much. Without a wallpaper it is the page itself, dark and far out of focus.

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `locked` | `boolean` | — | Whether it is locked, where that is yours to keep. |
| `defaultLocked` | `boolean` | `true` | Whether it is locked at first, where it is left to it. |
| `onLockedChange` | `(locked: boolean) => void` | — | Runs with `false` as it is opened. Keep `locked` as it is, and the slide goes back. |
| `check` | `(code: string) => boolean \| PromiseLike<boolean>` | — | Asks for a code after the slide and says whether it is right. |
| `codeLength` | `number` | `4` | How many digits it has, 4 to 8. |
| `wallpaper` | `ReactNode` | — | The address of a picture, or an element that fills the place. Default: the page itself, out of focus. |
| `dim` | `number` | `0.5` | How dark the wallpaper goes, 0 to 1. One that is nearly white needs 0.6. |
| `inline` | `boolean` | `false` | In the positioned box around it, and not over the whole window. |
| `children` | `ReactNode` | — | Over the slide: what has come in. Where there is much of it, it scrolls. |
| `start / end` | `ReactNode` | — | A round button on either side of the slide; in a narrow place, over it. A GlassButton of size `lg` with `w-12 px-0!`. |
| `time` | `Date` | — | Another time than now. |
| `timeZone` | `string` | — | Where it is that time, such as `Asia/Tbilisi`. Default: the visitor's own. |
| `hour12` | `boolean` | — | 12 hours or 24. Default: as the language has it. |
| `locale` | `string` | — | The language of the time and the date. Default: the page's. |
| `labels` | `Partial<GlassLockScreenLabels>` | — | Its words: `locked`, `slide`, `code`, `checking`, `wrong`, `cancel`. |

## Accessibility

- A `dialog` called Locked, with the page behind it inert. As it opens, the focus goes back to where it was. With `inline` it takes the focus only from what it covers, and gives it back.
- The slide is a `slider`: End opens it, and so do Space or Enter, held. Escape does not.
- The code is a field of digits, which are not shown. That it is being checked, or was not right, is said aloud.
- With reduced motion it fades. Without WebGL2 its glass is plain and frosted.

Source: https://liquidglasskit.vercel.app/docs/lock-screen
