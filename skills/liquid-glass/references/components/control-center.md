<!-- Generated from src/docs/content.ts by scripts/ai-files.ts. Do not edit by hand. -->

# GlassControlCenter

> The switches and levels one reaches for all day, as large tiles on one pane of glass: toggles, sliders, buttons and anything of yours.

```tsx
'use client'

import { HugeiconsIcon } from '@hugeicons/react'
import { AirplaneModeIcon, BluetoothIcon, Camera01Icon, CellularNetworkIcon, FlashlightIcon, Moon02Icon, Note01Icon, Sun03Icon, Timer02Icon, VolumeHighIcon, Wifi01Icon } from '@hugeicons/core-free-icons'
import { useState } from 'react'

import { GlassControlButton, GlassControlCenter, GlassControlGroup, GlassControlSlider, GlassControlToggle } from '@/components/liquid-glass/glass-control-center'

const COLS = 13
const ROWS = 11

/** 1 around the middle of the grid, falling to 0 at its edge. */
const fade = (col: number, row: number) => {
  const distance = Math.hypot((col - (COLS - 1) / 2) / (COLS / 2), (row - (ROWS - 1) / 2) / (ROWS / 2))
  return Math.min(1, Math.max(0, (1 - distance) / 0.45))
}

// Press a tile: it fills from where you pressed it. Pull a slider up or down, from anywhere on it.
// Aeroplane mode takes the other connections along: which of them are on is ours to keep.
// Behind the pane, the Press demo's fine grid on the page's own colour, centred on it: plain DOM,
// every cell draws its own top and left line, fainter towards the edge.
export default function Demo() {
  const [on, setOn] = useState({ plane: false, cell: true, wifi: true, blue: false })
  const [focus, setFocus] = useState(true)
  const turn = (what: keyof typeof on) => (next: boolean) => setOn(what === 'plane' && next ? { plane: true, cell: false, wifi: false, blue: false } : { ...on, [what]: next })
  return (
    <div className="relative isolate flex h-[30rem] w-full max-w-xl items-center justify-center">
      <div aria-hidden className="absolute inset-x-0 top-1/2 -z-10 flex -translate-y-1/2 justify-center overflow-clip">
        <div className="grid shrink-0 grid-cols-[repeat(13,40px)]">
          {Array.from({ length: COLS * ROWS }, (_, i) => (
            <span key={i} className="relative size-10" style={{ opacity: fade(i % COLS, Math.floor(i / COLS)) }}>
              <span className="absolute inset-x-0 top-0 h-px bg-black/10 dark:bg-white/10" />
              <span className="absolute inset-y-0 left-0 w-px bg-black/10 dark:bg-white/10" />
            </span>
          ))}
        </div>
      </div>
      <GlassControlCenter aria-label="Controls">
        <GlassControlGroup label="Connections">
          <GlassControlToggle label="Aeroplane mode" tone="orange" icon={<HugeiconsIcon icon={AirplaneModeIcon} />} pressed={on.plane} onPressedChange={turn('plane')} />
          <GlassControlToggle label="Mobile data" tone="green" icon={<HugeiconsIcon icon={CellularNetworkIcon} />} pressed={on.cell} onPressedChange={turn('cell')} />
          <GlassControlToggle label="Wi-Fi" icon={<HugeiconsIcon icon={Wifi01Icon} />} pressed={on.wifi} onPressedChange={turn('wifi')} />
          <GlassControlToggle label="Bluetooth" icon={<HugeiconsIcon icon={BluetoothIcon} />} pressed={on.blue} onPressedChange={turn('blue')} />
        </GlassControlGroup>
        <GlassControlSlider label="Brightness" icon={<HugeiconsIcon icon={Sun03Icon} />} defaultValue={64} />
        <GlassControlSlider label="Volume" icon={<HugeiconsIcon icon={VolumeHighIcon} />} defaultValue={40} />
        <GlassControlToggle columns={2} label="Focus" description={focus ? 'Until 6 pm' : 'Off'} icon={<HugeiconsIcon icon={Moon02Icon} />} pressed={focus} onPressedChange={setFocus} />
        <GlassControlToggle label="Torch" icon={<HugeiconsIcon icon={FlashlightIcon} />} />
        <GlassControlButton label="Timer" icon={<HugeiconsIcon icon={Timer02Icon} />} />
        <GlassControlButton columns={2} label="Notes" icon={<HugeiconsIcon icon={Note01Icon} />} />
        <GlassControlButton columns={2} label="Camera" icon={<HugeiconsIcon icon={Camera01Icon} />} />
      </GlassControlCenter>
    </div>
  )
}
```

**Use it for**

- The quick settings of an app, a device or a house: a handful of switches and levels in one place
- They are changed often, at a glance and with a thumb

**Not for**

- Settings that need words to explain them: GlassField with Switch
- Two to five modes of one thing: GlassToggleGroup
- Tools for what is on the page: GlassToolbar

```bash
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/control-center.json
```

The code on this page also uses Hugeicons:

```bash
npm install @hugeicons/core-free-icons @hugeicons/react
```

> The behaviour (the switches, the keys of a slider, forms, the names, ARIA) comes from UI SDK's Toggle, Slider and Tooltip, so Control Center needs `@ui-sdk/core` and `@ui-sdk/react`. The install command adds them at the exact version this was built on: UI SDK is in beta and its API may still change.

## Usage

```tsx
import { GlassControlButton, GlassControlCenter, GlassControlGroup, GlassControlSlider, GlassControlToggle } from '@/components/liquid-glass/glass-control-center'

<GlassControlCenter aria-label="Controls">
  <GlassControlGroup label="Connections">
    <GlassControlToggle label="Wi-Fi" icon={<WifiIcon />} defaultPressed />
    <GlassControlToggle label="Bluetooth" icon={<BluetoothIcon />} />
  </GlassControlGroup>
  <GlassControlSlider label="Brightness" icon={<SunIcon />} defaultValue={60} />
  <GlassControlToggle columns={2} label="Focus" description="Until 6 pm" icon={<MoonIcon />} />
  <GlassControlButton label="Torch" icon={<TorchIcon />} onClick={light} />
</GlassControlCenter>
```

## Behaviour

The pane is a grid of square cells: four across, six or eight where it is wider. Each part says how many it takes with `columns` and `rows`. One of a single cell shows its icon and has its `label` in a tooltip; from two columns on a toggle or a button shows its words, beside the icon or, with two rows, under it. A slider always shows its icon alone.

A touch screen shows no tooltip: give a control whose icon does not speak for itself two columns.

The whole of a slider is its handle. Pull it from anywhere, and it goes on from where it is; press it without pulling, and it goes to that place. Escape in the middle of a pull puts it back. A finger that moves the other way scrolls the page.

By itself it rests on the page. `variant="glass"` floats over what is behind it, and `variant="bare"` has no pane, for the inside of a GlassPopover or a GlassSheet, whose glass it then lies on.

## Examples

### Out of a button

```tsx
'use client'

import { HugeiconsIcon } from '@hugeicons/react'
import { BookOpen01Icon, Door01Icon, Home01Icon, KitchenUtensilsIcon, Moon02Icon, Sun03Icon, VolumeHighIcon } from '@hugeicons/core-free-icons'
import { useState } from 'react'

import { GlassControlCenter, GlassControlSlider, GlassControlToggle } from '@/components/liquid-glass/glass-control-center'
import { GlassPopover, GlassPopoverContent, GlassPopoverTitle, GlassPopoverTrigger } from '@/components/liquid-glass/glass-popover'

const rooms = [
  { id: 'kitchen', label: 'Kitchen', icon: KitchenUtensilsIcon, light: 80 },
  { id: 'hall', label: 'Hall', icon: Door01Icon, light: 0 },
  { id: 'study', label: 'Study', icon: BookOpen01Icon, light: 35 },
]

// Press the button: the controls come out of it with no pane of their own (`bare`), on the popover's glass.
// Each lamp's slider and its switch are one value. The wall behind is flat colour, for the glass to bend.
export default function Demo() {
  const [light, setLight] = useState<Record<string, number>>(Object.fromEntries(rooms.map((room) => [room.id, room.light])))
  const lit = rooms.filter((room) => light[room.id] > 0).length
  return (
    <div className="relative isolate flex h-[32rem] w-full max-w-md items-center justify-center overflow-clip rounded-[28px] bg-[#f0dcc4] dark:bg-[#33271b]">
      <div aria-hidden className="absolute -bottom-16 -left-16 -z-10 size-72 rounded-full bg-[#e08a4f]" />
      <div aria-hidden className="absolute top-24 -right-12 -z-10 size-52 rounded-full bg-[#3f7f8c]" />
      <GlassPopover>
        <GlassPopoverTrigger>
          <HugeiconsIcon icon={Home01Icon} />
          {lit ? `${lit} ${lit === 1 ? 'light' : 'lights'} on` : 'All dark'}
        </GlassPopoverTrigger>
        <GlassPopoverContent className="w-80">
          <GlassPopoverTitle>Home</GlassPopoverTitle>
          <GlassControlCenter variant="bare" aria-label="Home">
            {rooms.map(({ id, label, icon }) => (
              <GlassControlSlider key={id} label={label} tone="orange" icon={<HugeiconsIcon icon={icon} />} value={light[id]} onValueChange={(next) => setLight((was) => ({ ...was, [id]: next }))} />
            ))}
            <GlassControlToggle label="Night" icon={<HugeiconsIcon icon={Moon02Icon} />} />
            <GlassControlToggle label="Blinds" icon={<HugeiconsIcon icon={Sun03Icon} />} defaultPressed />
            {rooms.slice(0, 2).map(({ id, label, icon }) => (
              <GlassControlToggle key={id} columns={2} tone="orange" label={label} description={light[id] ? `${light[id]}%` : 'Off'} icon={<HugeiconsIcon icon={icon} />} pressed={light[id] > 0} onPressedChange={(on) => setLight((was) => ({ ...was, [id]: on ? 80 : 0 }))} />
            ))}
            <GlassControlSlider orientation="horizontal" label="Music" icon={<HugeiconsIcon icon={VolumeHighIcon} />} defaultValue={30} />
          </GlassControlCenter>
        </GlassPopoverContent>
      </GlassPopover>
    </div>
  )
}
```

This example also uses Popover:

```bash
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/popover.json
```

With `bare` in a popover. A lamp's slider and its switch show one value, kept by the page.

## API reference

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `children` | `ReactNode` | — | The controls, in the order they stand and are reached. |
| `variant` | `'panel' \| 'glass' \| 'bare'` | `'panel'` | Rests on the page, floats over it, or has no pane. |
| `aria-label` | `string` | — | What the controls are about, for a screen reader. |
| `className` | `string` | — | On the pane: its width (20rem by default). Other attributes go to the same element. |
| `GlassControlToggle label` | `string` | — | What it is, on every part: shown where there is room, else in a tooltip, and read out. On a group or a tile it is only read out. |
| `GlassControlToggle icon` | `ReactNode` | — | Its icon, on a button and a slider too. |
| `GlassControlToggle columns` | `1 \| 2 \| 3 \| 4` | `1` | How many cells wide it is, on every part. A group is 2, a tile and a horizontal slider 4. |
| `GlassControlToggle rows` | `1 \| 2 \| 3 \| 4` | `1` | How many cells tall it is, on every part. A group and a vertical slider are 2. |
| `GlassControlToggle className` | `string` | — | On the part, whichever it is. Other attributes go to the same element. |
| `GlassControlToggle description` | `ReactNode` | — | A second line under the label, from two columns on. |
| `GlassControlToggle pressedIcon` | `ReactNode` | ``icon`` | The icon while it is on. |
| `GlassControlToggle tone` | `'blue' \| 'green' \| 'orange' \| 'red' \| 'neutral'` | `'blue'` | Its colour while it is on. |
| `GlassControlToggle pressed` | `boolean` | — | Whether it is on, when it is yours to keep. |
| `GlassControlToggle defaultPressed` | `boolean` | `false` | Whether it is on at first. |
| `GlassControlToggle onPressedChange` | `(pressed: boolean, details) => void` | — | Runs with the new state; `details.cancel()` leaves it as it was. |
| `GlassControlToggle disabled` | `boolean` | `false` | Dimmed, and it keeps its state. The keyboard still reaches it. |
| `GlassControlSlider value` | `number` | — | The value, when it is yours to keep. |
| `GlassControlSlider defaultValue` | `number` | ``min`` | The value at first. |
| `GlassControlSlider onValueChange` | `(value: number) => void` | — | Runs all the while it moves. |
| `GlassControlSlider onValueCommit` | `(value: number) => void` | — | Runs once, with the value it is left at. One you keep that comes back late is waited for; one you refuse is not told. |
| `GlassControlSlider min, max, step` | `number` | `0, 100, 1` | Its range, and the least it moves by. |
| `GlassControlSlider orientation` | `'vertical' \| 'horizontal'` | `'vertical'` | Fills from the foot, or from where the text starts. |
| `GlassControlSlider tone` | `'blue' \| 'green' \| 'orange' \| 'red' \| 'neutral'` | `'blue'` | The colour of what is filled. |
| `GlassControlSlider format` | `Intl.NumberFormatOptions \| ((value: number) => string)` | `a percentage` | How the value is read out. |
| `GlassControlSlider name` | `string` | — | The name it is submitted under in a form. |
| `GlassControlSlider disabled` | `boolean` | `false` | Dimmed; it cannot be moved. |
| `GlassControlButton description` | `ReactNode` | — | A second line under the label, from two columns on. |
| `GlassControlButton onClick` | `(event) => void` | — | What a press does. |
| `GlassControlButton asChild` | `boolean` | `false` | Renders on the one child, an empty link of yours, which gets the icon and the words. |
| `GlassControlButton disabled` | `boolean` | `false` | Dimmed; a press does nothing. |

GlassControlGroup puts single cells that belong together on a ground of their own. GlassControlTile is an empty place on the grid for anything of yours, such as what is playing.

## Accessibility

- Every control is a tab stop, in the order it stands. Space and Enter turn a toggle on and off, and its state is read out.
- A slider goes with the arrow keys, Page Up, Page Down, Home and End, and is read out as a percentage unless you say how.
- The tooltip shows the name a tile already has and is not read twice.
- With reduced motion what is on only fades in, and a slider goes to its place at once.
- In forced colours every tile has a line round it, and what is on or filled takes the system's highlight.

Source: https://liquidglasskit.vercel.app/docs/control-center
