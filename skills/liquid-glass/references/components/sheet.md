<!-- Generated from src/docs/content.ts by scripts/ai-files.ts. Do not edit by hand. -->

# GlassSheet

> A pane of glass pulled in from an edge of the screen while the page dims and waits. Drag it and it follows; throw it, and it goes.

```tsx
'use client'

import { HugeiconsIcon } from '@hugeicons/react'
import { Share08Icon } from '@hugeicons/core-free-icons'
import { useState } from 'react'

import { Switch } from '@/components/liquid-glass/controls/Switch'
import { GlassSheet, GlassSheetClose, GlassSheetContent, GlassSheetDescription, GlassSheetFooter, GlassSheetTitle, GlassSheetTrigger } from '@/components/liquid-glass/glass-sheet'

const COLS = 13
const ROWS = 7

/** 1 around the middle of the grid, falling to 0 at its edge. */
const fade = (col: number, row: number) => {
  const distance = Math.hypot((col - (COLS - 1) / 2) / (COLS / 2), (row - (ROWS - 1) / 2) / (ROWS / 2))
  return Math.min(1, Math.max(0, (1 - distance) / 0.45))
}

// Press it: the page dims and a pane of glass comes up from the bottom edge, a little past its
// place, then settled. Drag it down by anywhere that is not a control, and let go: it goes, or
// comes back. Escape, Cancel and a press outside close it too, and give focus back to the button.
// Behind the button, only the Press demo's fine grid on the page's own colour, centred on it:
// plain DOM, every cell draws its own top and left line, fainter towards the edge.
export default function Demo() {
  const [copied, setCopied] = useState(false)
  return (
    <div className="relative isolate flex h-[22rem] w-full max-w-xl items-center justify-center">
      <div aria-hidden className="absolute top-1/2 left-1/2 -z-10 grid -translate-x-1/2 -translate-y-1/2 grid-cols-[repeat(13,40px)]">
        {Array.from({ length: COLS * ROWS }, (_, i) => (
          <span key={i} className="relative size-10" style={{ opacity: fade(i % COLS, Math.floor(i / COLS)) }}>
            <span className="absolute inset-x-0 top-0 h-px bg-black/10 dark:bg-white/10" />
            <span className="absolute inset-y-0 left-0 w-px bg-black/10 dark:bg-white/10" />
          </span>
        ))}
      </div>
      <GlassSheet onOpenChange={(open) => open && setCopied(false)}>
        <GlassSheetTrigger size="lg" icon={<HugeiconsIcon icon={Share08Icon} />} iconPosition="start">
          {copied ? 'Link copied' : 'Share'}
        </GlassSheetTrigger>
        <GlassSheetContent>
          <GlassSheetTitle>Share Board</GlassSheetTitle>
          <GlassSheetDescription>Anyone with the link can open it until you turn it off.</GlassSheetDescription>
          <div className="mt-1 flex flex-col gap-4">
            <Switch label="Let them comment" labelSide="right" checked />
            <Switch label="Let them edit" labelSide="right" checked={false} />
          </div>
          <GlassSheetFooter>
            <GlassSheetClose>Cancel</GlassSheetClose>
            <GlassSheetClose variant="solid" onClick={() => setCopied(true)}>
              Copy Link
            </GlassSheetClose>
          </GlassSheetFooter>
        </GlassSheetContent>
      </GlassSheet>
    </div>
  )
}
```

**Use it for**

- Something done beside the page and then put away: sharing, filters, a cart.
- The details of one row, or a long list, without leaving the page.
- A phone, where a pane near the thumb is easier to reach than one in the middle.

**Not for**

- A question that has to be answered: use Dialog with `alert`.
- A few plain actions: use Dropdown Menu or Menu.

```bash
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/sheet.json
```

The code on this page also uses Switch and Hugeicons:

```bash
npm install @hugeicons/core-free-icons @hugeicons/react
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/switch.json
```

> The behaviour (the drag, the throw, the snap points, the top layer, the inert page, the focus trap, Escape and the ARIA) comes from UI SDK's Drawer, so Sheet needs `@ui-sdk/core` and `@ui-sdk/react`. The install command adds them at the exact version this was built on: UI SDK is in beta and its API may still change.

## Usage

```tsx
import { GlassSheet, GlassSheetBody, GlassSheetClose, GlassSheetContent, GlassSheetFooter, GlassSheetTitle, GlassSheetTrigger } from '@/components/liquid-glass/glass-sheet'

<GlassSheet side="right">
  <GlassSheetTrigger>Filters</GlassSheetTrigger>
  <GlassSheetContent>
    <GlassSheetTitle>Filters</GlassSheetTitle>
    <GlassSheetBody>…</GlassSheetBody>
    <GlassSheetFooter>
      <GlassSheetClose>Clear</GlassSheetClose>
      <GlassSheetClose variant="solid" onClick={apply}>Apply</GlassSheetClose>
    </GlassSheetFooter>
  </GlassSheetContent>
</GlassSheet>
```

The pane is Dialog's: its glass, its corners, its title and its buttons, 8 px in from the edges of the screen. It travels on the kit's press spring, damped so it lands about 1% past its place. Under the finger it moves as it is dragged and resists past its place; let go of near the edge, or thrown, it leaves, and the dim goes with it. What is long goes in a `GlassSheetBody`, which scrolls; at its top, pulling on moves the sheet. In a long form it goes around the fields, with the footer after it: a GlassForm, or a form of yours that is a column (`flex flex-col`), directly in the pane then keeps its buttons in sight.

## Examples

### From the side, and in two steps

```tsx
'use client'

import { GlassSheet, GlassSheetBody, GlassSheetClose, GlassSheetContent, GlassSheetDescription, GlassSheetFooter, GlassSheetTitle, GlassSheetTrigger } from '@/components/liquid-glass/glass-sheet'

const stops = ['Harbour', 'Old Town', 'Botanical Garden', 'Central Station', 'University', 'Museum Quarter', 'River Park', 'Observatory', 'Fish Market', 'Lighthouse', 'Airport', 'Ferry Terminal']

const Stops = () => (
  <GlassSheetBody>
    <ul className="flex flex-col">
      {stops.map((stop, i) => (
        <li key={stop} className="flex items-center justify-between border-b border-current/15 py-3 last:border-0">
          {stop}
          <span className="text-sm tabular-nums opacity-60">{8 + Math.floor(i / 4)}:{String((i * 13) % 60).padStart(2, '0')}</span>
        </li>
      ))}
    </ul>
  </GlassSheetBody>
)

// From the right it is as tall as the screen, and its list scrolls inside it. With `snapPoints` the
// sheet rests half open first: pull it up, or press the grabber, for the rest.
export default function Demo() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-4">
      <GlassSheet side="right">
        <GlassSheetTrigger>From the right</GlassSheetTrigger>
        <GlassSheetContent>
          <GlassSheetTitle>Line 4</GlassSheetTitle>
          <GlassSheetDescription>Every stop, and the first tram of the day.</GlassSheetDescription>
          <Stops />
          <GlassSheetFooter>
            <GlassSheetClose variant="solid">Done</GlassSheetClose>
          </GlassSheetFooter>
        </GlassSheetContent>
      </GlassSheet>
      <GlassSheet snapPoints={[0.45, 0.9]}>
        <GlassSheetTrigger>In two steps</GlassSheetTrigger>
        <GlassSheetContent className="h-[90dvh]">
          <GlassSheetTitle>Line 4</GlassSheetTitle>
          <GlassSheetDescription>Every stop, and the first tram of the day.</GlassSheetDescription>
          <Stops />
        </GlassSheetContent>
      </GlassSheet>
    </div>
  )
}
```

`snapPoints` are places to rest on the way: a share of the screen, px, or `"content"`. The grabber is then a button that steps between them. It opens at the first one unless `defaultSnapPoint` names another.

## API reference

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `GlassSheet side` | `'bottom' \| 'top' \| 'left' \| 'right' \| 'start' \| 'end'` | `'bottom'` | The edge it comes from. |
| `GlassSheet snapPoints` | `(number \| string)[]` | — | Places it can rest, from its edge: a share of the screen up to 1, px, or `"content"`. |
| `GlassSheet snapPoint / defaultSnapPoint / onSnapPointChange` | `number \| string / number \| string / (snapPoint, details) => void` | — | Which of them it rests at: kept by you, or by the sheet. |
| `GlassSheet open / defaultOpen / onOpenChange` | `boolean / boolean / (open: boolean, details) => void` | — | As on Dialog. The reason is `swipe` when it was dragged out. |
| `GlassSheet dismissible` | `boolean` | `true` | Whether Escape, a press outside and a throw can close it. `false` while a form has unsaved changes; `onDismissAttempt` then tells you someone tried. |
| `GlassSheet controller` | `DrawerController` | — | From `createDrawerController()`, in the same file: opens and closes the sheet from anywhere, with no trigger in it. |
| `GlassSheet modal` | `boolean \| 'trap-focus'` | `true` | `false` leaves the page as it is and usable beside the sheet. |
| `GlassSheet driver` | `'pointer' \| 'scroll-snap' \| 'auto'` | `'pointer'` | What moves it. `pointer` is the same motion on every device. |
| `GlassSheetContent grabber` | `boolean` | `top and bottom` | The bar at the edge that says the pane can be pulled. |
| `GlassSheetContent grabberLabel` | `string` | `'Resize'` | The grabber's name where it is a button (`snapPoints`). Write it in the page's language. |
| `GlassSheetContent dim` | `number` | `0.3` | How dark the page goes behind it (0–1). |
| `GlassSheetContent tint / blur / optics` | `number / number / GlassOptics` | `0.6 / 10.25` | The pane's glass, as on Dialog. |
| `GlassSheetContent className` | `string` | — | Classes for the pane: `w-[min(32rem,calc(100%-1rem))]` from the bottom and the top, `w-[min(24rem,calc(100%-3rem))]` from a side, by default. |
| `GlassSheetTrigger material / size / icon / iconPosition / tint / pull` | `GlassButton props` | — | The trigger is a GlassButton: clear glass, `md`, by default. |
| `GlassSheetTrigger asChild` | `boolean` | `false` | Puts it on your own element instead of a GlassButton. |
| `GlassSheetTitle / GlassSheetDescription` | `className` | — | Name the sheet and say what it is for. A description with more words than the window has room for scrolls. |
| `GlassSheetClose variant` | `'quiet' \| 'solid' \| 'destructive'` | `'quiet'` | Dialog's buttons: Cancel, the main action, an answer that destroys something. |
| `GlassSheetClose type / value / action` | `'submit' / string / () => unknown` | — | `type="submit"` submits the form around it; a `<form method="dialog">` closes the sheet once it is valid, a GlassForm leaves that to its `onSubmit`. `value` is reported as the `returnValue`. An `action` that returns a Promise keeps the sheet open, and the button pending, until it settles. |

## Accessibility

- A `dialog` named by its title: the page behind is inert, focus moves in, stays in, and goes back to the button after.
- Dragging is never the only way: Escape, a press outside and a `GlassSheetClose` close it too.
- With snap points the grabber is a button: a press steps on, the arrow keys, Home and End choose.
- With reduced motion it fades in where it stands; without WebGL2 it is a plain frosted panel.

Source: https://liquidglasskit.vercel.app/docs/sheet
