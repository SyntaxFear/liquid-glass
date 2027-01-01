<!-- Generated from src/docs/content.ts by scripts/ai-files.ts. Do not edit by hand. -->

# GlassFloatingWindow

> A small window that stays over the page while you go on working in it: drag it, throw it to a corner, pull its edges, or fold it into a pill.

```tsx
'use client'

import { useState } from 'react'

import { RangeSlider } from '@/components/liquid-glass/controls/RangeSlider'
import { GlassFloatingWindow } from '@/components/liquid-glass/glass-floating-window'
import { FOCUS, Glyph, PRESS } from '@/components/liquid-glass/glass-parts'

const colours = [
  { name: 'Blue', value: '#0a84ff' },
  { name: 'Green', value: '#30d158' },
  { name: 'Yellow', value: '#ffd60a' },
  { name: 'Orange', value: '#ff9f0a' },
  { name: 'Red', value: '#ff375f' },
  { name: 'Purple', value: '#bf5af2' },
]

// An editor in a frame, with its inspector over the canvas. Drag it by its title bar and let go: it
// glides on and stops at the edge. Pull a side to size it; the minus folds it into a pill in its corner,
// and a press on the pill opens it again. The canvas stays in use all the while. (`inline` keeps the
// window in this frame; without it, it floats over the whole page.)
export default function Demo() {
  const [colour, setColour] = useState(colours[0].value)
  const [size, setSize] = useState(56)
  const [corner, setCorner] = useState(24)
  return (
    // A page: the canvas the window floats over.
    <div className="relative isolate h-[30rem] w-full max-w-2xl overflow-clip rounded-[20px] border border-black/10 bg-white text-neutral-900 dark:border-white/12 dark:bg-[#1c1d20] dark:text-white">
      <div aria-hidden className="absolute inset-0 grid grid-cols-6 grid-rows-4 gap-3 p-5">
        <span className="col-span-2 row-span-2 rounded-2xl bg-[#ff6b3d]" />
        <span className="col-span-4 rounded-2xl bg-[#ffd60a]" />
        <span className="col-span-3 rounded-2xl bg-[#64d2ff]" />
        <span className="row-span-3 rounded-2xl bg-[#ff375f]" />
        <span className="col-span-3 row-span-2 rounded-2xl bg-[#30d158]" />
        <span className="col-span-2 row-span-2 rounded-2xl bg-[#bf5af2]" />
      </div>
      <div className="absolute inset-0 grid place-items-center">
        <span className="transition-[border-radius] duration-150" style={{ width: `${size * 3}px`, height: `${size * 2}px`, background: colour, borderRadius: corner }} />
      </div>
      <GlassFloatingWindow inline title="Shape" corner="top-end" width={260}>
        <div className="flex flex-col gap-4">
          <div role="group" aria-label="Colour" className="flex justify-between">
            {/* A swatch is its own colour, with a check on the one that is taken, as Color Picker's. */}
            {colours.map(({ name, value }) => (
              <button key={value} type="button" aria-label={name} aria-pressed={value === colour} onClick={() => setColour(value)} className={`grid size-7 cursor-pointer place-items-center rounded-full text-black forced-color-adjust-none ${PRESS} ${FOCUS}`} style={{ background: value }}>
                {value === colour && <Glyph name="check" />}
              </button>
            ))}
          </div>
          <RangeSlider label="Size" value={size} onChange={setSize} min={24} max={100} size="sm" />
          <RangeSlider label="Corners" value={corner} onChange={setCorner} max={64} size="sm" />
        </div>
      </GlassFloatingWindow>
    </div>
  )
}
```

**Use it for**

- Something you keep at hand while you use the page: an inspector, a list of layers, notes.
- Something that goes on meanwhile: a call, a video, an upload.

**Not for**

- A question that has to be answered: use Dialog.
- Something done beside the page and then put away: use Sheet.
- A little more about one control: use Popover.

```bash
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/floating-window.json
```

The code on this page also uses Slider:

```bash
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/slider.json
```

> The behaviour is written here: UI SDK has no such part. The window stands on Dialog's glass, though, so Floating Window needs `@ui-sdk/core` and `@ui-sdk/react`. The install command adds them at the exact version this was built on: UI SDK is in beta and its API may still change.

## Usage

```tsx
import { GlassFloatingWindow } from '@/components/liquid-glass/glass-floating-window'

<GlassFloatingWindow title="Layer" corner="top-end" storageKey="inspector">
  <Inspector />
</GlassFloatingWindow>
```

It is there from the start, or when `open` says so, and takes no focus: the page stays in use. Drag it by its title bar and let go: it stays there, or, thrown, glides on, never nearer than 16 px to the edge of the screen. With `snap` it goes to the nearest corner. The minus folds it into a pill in its own corner; what it holds stays mounted there, so a call or a video goes on. Closed, it is taken out of the page. It is as tall as what it holds until its edges are pulled, keeps to its corner when the screen changes, and is never past the edge. Of several, the one you use is in front.

On a screen (or, with `inline`, in a box) under 480 px wide it stands at the foot, as a Sheet does: pull it down and it folds. The pills then lie side by side under what is open.

## Examples

### A call, over the whole page

```tsx
'use client'

import { HugeiconsIcon } from '@hugeicons/react'
import { Call02Icon, CallEnd01Icon, Mic01Icon, MicOff01Icon } from '@hugeicons/core-free-icons'
import { useEffect, useState } from 'react'

import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassFloatingWindow } from '@/components/liquid-glass/glass-floating-window'
import { GlassSoftButton } from '@/components/liquid-glass/glass-soft-button'

/** Where you would have the other side's `<video>`: Amina, in flat shapes. */
function Face() {
  return (
    <svg viewBox="0 0 160 100" role="img" aria-label="Amina" className="block w-full">
      <path fill="#7fb7be" d="M0 0h160v100H0z" />
      <path fill="#d3f3ee" d="M104 10h44v48h-44z" />
      <path fill="#7fb7be" d="M124 10h4v48h-4zm-20 22h44v4h-44z" />
      <path fill="#dacc3e" d="M34 100c0-20 14-30 34-30s34 10 34 30z" />
      <path fill="#3b2a26" d="M44 48c0-18 10-28 24-28s24 10 24 28v22c0 6-48 6-48 0z" />
      <path fill="#b9785a" d="M61 60h14v14c0 6-14 6-14 0z" />
      <path fill="#cf8d6c" d="M54 44c0-10 5-14 14-14s14 4 14 14c0 14-5 23-14 23s-14-9-14-23z" />
      <path fill="#3b2a26" d="M52 44c0-12 6-18 16-18s16 6 16 18c-6-2-12-6-15-11-3 5-10 9-17 11z" />
      <path fill="none" stroke="#7d4a35" strokeWidth="1.6" strokeLinecap="round" d="M63 56c3 3 7 3 10 0" />
    </svg>
  )
}

const time = (seconds: number) => `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, '0')}`

// Start the call: its window stands over the page, in the corner it was left in the last time, and the
// page stays in use. Throw it: with `snap` it goes to the nearest corner. Fold it, and the pill says how
// long the call has been. On a phone it stands at the foot.
export default function Demo() {
  const [open, setOpen] = useState(false)
  const [muted, setMuted] = useState(false)
  const [seconds, setSeconds] = useState(0)
  useEffect(() => {
    if (!open) return setSeconds(0)
    const timer = setInterval(() => setSeconds((was) => was + 1), 1000)
    return () => clearInterval(timer)
  }, [open])
  return (
    <div className="flex h-40 items-center justify-center">
      <GlassButton size="lg" icon={<HugeiconsIcon icon={Call02Icon} />} iconPosition="start" disabled={open} onClick={() => setOpen(true)}>
        Call Amina
      </GlassButton>
      <GlassFloatingWindow
        open={open}
        onOpenChange={setOpen}
        title={
          <>
            Amina <span className="ms-1 font-normal tabular-nums opacity-70">{time(seconds)}</span>
          </>
        }
        snap
        resizable={false}
        width={280}
        storageKey="call-window"
        closeLabel="Hang up"
        bodyClassName="p-0"
      >
        <Face />
        <div className="flex justify-center gap-3 py-3">
          <GlassSoftButton size="xl" iconOnly aria-label="Microphone" aria-pressed={!muted} onClick={() => setMuted(!muted)}>
            <HugeiconsIcon icon={muted ? MicOff01Icon : Mic01Icon} />
          </GlassSoftButton>
          <GlassSoftButton size="xl" variant="destructive" iconOnly aria-label="End call" onClick={() => setOpen(false)}>
            <HugeiconsIcon icon={CallEnd01Icon} />
          </GlassSoftButton>
        </div>
      </GlassFloatingWindow>
    </div>
  )
}
```

This example also uses Hugeicons:

```bash
npm install @hugeicons/core-free-icons @hugeicons/react
```

`snap` keeps it in the corners, and `storageKey` remembers which one it was in, in this browser. `bodyClassName="p-0"` lets a picture fill it. The title can be anything: folded, the pill still shows it. On a phone the pill stands at the end of the foot: a round button in that corner is lifted there with `className="max-sm:bottom-20"`.

### Several, in a frame

```tsx
import { GlassFloatingWindow } from '@/components/liquid-glass/glass-floating-window'

const layers = ['Sun', 'Mountains', 'Sea', 'Boat']
const notes = [
  { who: 'Mateo', text: 'Move the boat a little to the left?' },
  { who: 'Yuki', text: 'The sun could be lower.' },
]

// Three windows in one frame: the one you press comes to the front. The arrow keys move the one whose
// title bar has the focus, with Shift they size it, and Enter takes it to the next corner.
export default function Demo() {
  return (
    <div className="relative isolate h-[30rem] w-full max-w-2xl overflow-clip rounded-[28px] bg-[#f9cba0] text-neutral-900">
      <div aria-hidden className="absolute inset-0">
        <span className="absolute top-[18%] left-[62%] size-28 rounded-full bg-[#fff1c9]" />
        <span className="absolute top-[42%] left-0 h-[30%] w-[46%] rounded-t-[90px] bg-[#b0607a]" />
        <span className="absolute top-[48%] left-[36%] h-[24%] w-[64%] rounded-t-[70px] bg-[#7b3f5e]" />
        <span className="absolute inset-x-0 top-[62%] bottom-0 bg-[#2f6f8f]" />
        <span className="absolute inset-x-0 top-[70%] h-2 bg-[#4487a5]" />
        <span className="absolute inset-x-0 top-[84%] h-2 bg-[#4487a5]" />
        <span className="absolute top-[64%] left-[42%] h-10 w-36 rounded-b-full bg-[#c8402f]" />
        <span className="absolute top-[40%] left-[52%] h-28 w-16 rounded-tr-full bg-[#fdf6ea]" />
      </div>
      <GlassFloatingWindow inline title="Layers" corner="top-start" width={200} minWidth={160}>
        <ul className="flex flex-col gap-2.5">
          {layers.map((layer) => (
            <li key={layer}>{layer}</li>
          ))}
        </ul>
      </GlassFloatingWindow>
      <GlassFloatingWindow inline title="Notes" corner="bottom-end" width={260}>
        <ul className="flex flex-col gap-3 leading-5">
          {notes.map(({ who, text }) => (
            <li key={who}>
              <span className="font-semibold">{who}</span>
              <br />
              {text}
            </li>
          ))}
        </ul>
      </GlassFloatingWindow>
      <GlassFloatingWindow inline title="History" corner="bottom-start" defaultMinimized width={220}>
        <p className="leading-5">12 changes since this morning, the last one 4 minutes ago.</p>
      </GlassFloatingWindow>
    </div>
  )
}
```

With `inline` a window stays inside the positioned box around it: an editor's canvas, an app preview. Clip that box (`overflow-clip`), since the glass is drawn a little past the window's edge.

## API reference

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title` | `ReactNode` | — | What it is, in a word or two: it names the window and its pill. |
| `icon` | `ReactNode` | — | An icon before the title. |
| `open / defaultOpen / onOpenChange` | `boolean / boolean / (open: boolean) => void` | `defaultOpen: true` | Whether it is there. It is closed with its button or Escape. |
| `minimized / defaultMinimized / onMinimizedChange` | `boolean / boolean / (minimized: boolean) => void` | `false` | Whether it is folded into its pill. |
| `corner` | `'top-start' \| 'top-end' \| 'bottom-start' \| 'bottom-end'` | `'bottom-end'` | Where it stands at first. |
| `snap` | `boolean` | `false` | Let go of, it goes to the nearest corner. |
| `resizable` | `boolean` | `true` | Whether its edges can be pulled. |
| `width / height` | `number` | `320 / auto` | Its size at first, in px. Without a height it is as tall as what it holds. |
| `minWidth / minHeight` | `number` | `220 / 140` | The smallest it can be pulled, in px. |
| `storageKey` | `string` | — | Remembers its place, its size and whether it is folded, in this browser, under this name. |
| `inline` | `boolean` | `false` | Keeps it inside the positioned box around it instead of over the page. |
| `tint / blur / optics` | `number / number / GlassOptics` | `0.6 / 10.25` | Its glass, as on Dialog. |
| `moveLabel / moveHint` | `string` | `'Move' / 'Arrow keys move it…'` | What a screen reader says for the title bar: before the title, and how to move it by keys. |
| `minimizeLabel / closeLabel` | `string` | `'Minimize' / 'Close'` | The names of the two buttons, in the page's language. |
| `className` | `string` | — | On the window: its layer (`z-*`; 50 and up by default, the one in use on top). |
| `bodyClassName` | `string` | — | On what holds your content: its padding. |

## Accessibility

- A `dialog` named by its title that is not modal: the page stays in use, and the window takes no focus when it opens. Closed or folded, it hands the focus on.
- The title bar is a button: the arrow keys move the window by 16 px (with `snap`, to the corner on that side), with Shift they size it, Enter takes it to the next corner, and its folded pill is a button too. At the foot of a narrow screen it has one place, and Enter folds it. Nothing needs a drag.
- Escape during a drag puts it back where it was; otherwise it closes the window the focus is in, after anything that has opened in it. A `<form method="dialog">` in the window closes it once it is valid.
- With reduced motion it is in its new place at once. Without WebGL2 it is a plain frosted panel that moves the same.

Source: https://liquidglasskit.vercel.app/docs/floating-window
