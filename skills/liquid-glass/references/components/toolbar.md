<!-- Generated from src/docs/content.ts by scripts/ai-files.ts. Do not edit by hand. -->

# GlassToolbar

> The tools of an editor in one row: buttons, toggles, a choice of style, a menu. It measures the room it has, and what does not fit folds into a menu behind three dots, the least important first.

```tsx
'use client'

import { HugeiconsIcon } from '@hugeicons/react'
import { Image01Icon, Link01Icon, Redo03Icon, TextAlignCenterIcon, TextAlignLeftIcon, TextAlignRightIcon, TextBoldIcon, TextItalicIcon, TextUnderlineIcon, Undo03Icon } from '@hugeicons/core-free-icons'
import { useState } from 'react'

import { FOCUS_INSIDE } from '@/components/liquid-glass/glass-parts'
import { GlassToolbar, GlassToolbarButton, GlassToolbarGroup, GlassToolbarSelect, GlassToolbarToggle, GlassToolbarToggleGroup } from '@/components/liquid-glass/glass-toolbar'
import { GlassScrollBar, NO_BARS } from '@/components/liquid-glass/glass-scroll-bar'

const styles = [
  { value: 'title', label: 'Title' },
  { value: 'heading', label: 'Heading' },
  { value: 'body', label: 'Body' },
] as const
const SIZE = { title: 'text-[22px] leading-7 tracking-tight', heading: 'text-lg leading-6', body: 'text-[15px] leading-6' }
const ALIGN = { left: 'text-left', center: 'text-center', right: 'text-right' }

type Look = { style: keyof typeof SIZE; bold: boolean; italic: boolean; underline: boolean; align: keyof typeof ALIGN }

const lines = [
  'The night train leaves Tbilisi at nine and is by the sea before breakfast. Take the lower berth: the window is yours in the morning.',
  'Amara has the tickets, Joaquín brings the coffee, and the flat on Rustaveli Street has room for five.',
  'On Friday we walk up to the fort. It is an hour each way and there is no shade after ten, so we start early.',
  'The market is on the way back. Aiko wants the sour plums; everybody else wants the bread.',
]

// The bar floats over the page it writes in, and the lines go by under its glass. Change the first
// paragraph: its style, its weight, its side. Undo takes the last change back. Rest the pointer on a
// tool for its name and its keys. On a phone what does not fit is behind the three dots.
export default function Demo() {
  const [past, setPast] = useState<Look[]>([])
  const [next, setNext] = useState<Look[]>([])
  const [look, setLook] = useState<Look>({ style: 'body', bold: true, italic: false, underline: false, align: 'left' })
  const change = (part: Partial<Look>) => {
    setPast([...past, look])
    setNext([])
    setLook({ ...look, ...part })
  }
  const undo = () => {
    setNext([look, ...next])
    setLook(past[past.length - 1])
    setPast(past.slice(0, -1))
  }
  const redo = () => {
    setPast([...past, look])
    setLook(next[0])
    setNext(next.slice(1))
  }
  // A page, whose lines go by under the bar
  return (
    <div className="relative h-72 w-full max-w-xl overflow-hidden rounded-[20px] border border-black/10 bg-white text-neutral-900 dark:border-white/12 dark:bg-[#1c1d20] dark:text-white">
      <div tabIndex={0} role="region" aria-label="Note" className={`h-full space-y-4 overflow-y-auto px-6 pt-6 pb-24 text-[15px] leading-6 text-pretty rounded-[19px] ${FOCUS_INSIDE} ${NO_BARS}`}>
        <p className={`${SIZE[look.style]} ${ALIGN[look.align]} ${look.bold ? 'font-semibold' : ''} ${look.italic ? 'italic' : ''} ${look.underline ? 'underline underline-offset-4' : ''}`}>{lines[0]}</p>
        {lines.slice(1).map((line) => (
          <p key={line}>{line}</p>
        ))}
      </div>
      <GlassScrollBar />
      <GlassToolbar aria-label="Text" slack={{ y: 64 }} className="absolute inset-x-4 bottom-4 w-auto justify-items-center">
        <GlassToolbarGroup label="History">
          <GlassToolbarButton label="Undo" icon={<HugeiconsIcon icon={Undo03Icon} />} shortcut="mod+z" disabled={!past.length} onSelect={undo} />
          <GlassToolbarButton label="Redo" icon={<HugeiconsIcon icon={Redo03Icon} />} shortcut="mod+shift+z" disabled={!next.length} onSelect={redo} />
        </GlassToolbarGroup>
        <GlassToolbarSelect priority={2} label="Style" options={styles} value={look.style} onValueChange={(style) => change({ style })} />
        <GlassToolbarGroup priority={3} label="Letters">
          <GlassToolbarToggle label="Bold" icon={<HugeiconsIcon icon={TextBoldIcon} />} shortcut="mod+b" pressed={look.bold} onPressedChange={(bold) => change({ bold })} />
          <GlassToolbarToggle label="Italic" icon={<HugeiconsIcon icon={TextItalicIcon} />} shortcut="mod+i" pressed={look.italic} onPressedChange={(italic) => change({ italic })} />
          <GlassToolbarToggle label="Underline" icon={<HugeiconsIcon icon={TextUnderlineIcon} />} shortcut="mod+u" pressed={look.underline} onPressedChange={(underline) => change({ underline })} />
        </GlassToolbarGroup>
        <GlassToolbarToggleGroup priority={1} label="Align" deselectable={false} value={look.align} onValueChange={(align) => align && change({ align })}>
          <GlassToolbarToggle value="left" label="Left" icon={<HugeiconsIcon icon={TextAlignLeftIcon} />} />
          <GlassToolbarToggle value="center" label="Centre" icon={<HugeiconsIcon icon={TextAlignCenterIcon} />} />
          <GlassToolbarToggle value="right" label="Right" icon={<HugeiconsIcon icon={TextAlignRightIcon} />} />
        </GlassToolbarToggleGroup>
        <GlassToolbarGroup label="Insert">
          <GlassToolbarButton label="Link" icon={<HugeiconsIcon icon={Link01Icon} />} shortcut="mod+k" />
          <GlassToolbarButton label="Picture" icon={<HugeiconsIcon icon={Image01Icon} />} />
        </GlassToolbarGroup>
      </GlassToolbar>
    </div>
  )
}
```

**Use it for**

- An editor or a board: many small tools in groups, used again and again while the work stays in view.
- A row of actions that has to fit a phone and a wide window with the same code.

**Not for**

- Two to five actions on one thing: use Button Group.
- All the commands of an app by kind: use Menubar, with a Toolbar under it for the usual ones.
- What can be done with chosen rows: use Action Bar.

```bash
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/toolbar.json
```

The code on this page also uses Hugeicons:

```bash
npm install @hugeicons/core-free-icons @hugeicons/react
```

> The behaviour (one tab stop, the arrow keys, toggles, menus, tooltips, focus, ARIA) comes from UI SDK's Toolbar, Toggle, Menu and Tooltip, so Toolbar needs `@ui-sdk/core` and `@ui-sdk/react`. The install command adds them at the exact version this was built on: UI SDK is in beta and its API may still change.

## Usage

```tsx
import { useShortcut } from '@ui-sdk/react/shortcuts'
import {
  GlassToolbar, GlassToolbarButton, GlassToolbarGroup, GlassToolbarSelect, GlassToolbarToggle, GlassToolbarToggleGroup,
} from '@/components/liquid-glass/glass-toolbar'

// A toolbar only writes its shortcuts down: bind them where the action is.
useShortcut('mod+z', undo)

<GlassToolbar aria-label="Text">
  <GlassToolbarGroup label="History">
    <GlassToolbarButton label="Undo" icon={<UndoIcon />} shortcut="mod+z" onSelect={undo} />
    <GlassToolbarButton label="Redo" icon={<RedoIcon />} shortcut="mod+shift+z" onSelect={redo} />
  </GlassToolbarGroup>
  <GlassToolbarSelect priority={2} label="Style" options={styles} value={style} onValueChange={setStyle} />
  <GlassToolbarGroup priority={3} label="Letters">
    <GlassToolbarToggle label="Bold" icon={<BoldIcon />} shortcut="mod+b" pressed={bold} onPressedChange={setBold} />
    <GlassToolbarToggle label="Italic" icon={<ItalicIcon />} shortcut="mod+i" pressed={italic} onPressedChange={setItalic} />
  </GlassToolbarGroup>
  <GlassToolbarToggleGroup priority={1} label="Align" value={align} onValueChange={setAlign}>
    <GlassToolbarToggle value="left" label="Left" icon={<AlignLeftIcon />} />
    <GlassToolbarToggle value="center" label="Centre" icon={<AlignCenterIcon />} />
  </GlassToolbarToggleGroup>
</GlassToolbar>
```

What stands directly in the bar folds as a whole: the lowest `priority` first, and of equals the last. A tool that keeps its own state (`defaultPressed`, `defaultValue`) keeps it as it folds and comes back, and so does the focus. In the bar a tool is its icon, and its name and keys come in a tooltip; `showLabel` writes the name too. By itself the bar is one body of glass that floats over the page. Over a page that scrolls under it, give it `slack={{ y: 64 }}`.

In a text editor give the bar `onMouseDown={(event) => event.preventDefault()}`: a press on a tool then leaves the caret and the selection where they are.

## Examples

### Less and less room

```tsx
'use client'

import { HugeiconsIcon } from '@hugeicons/react'
import { ArchiveIcon, Clock01Icon, Delete02Icon, Flag02Icon, MailOpenIcon, Tag01Icon, UserAdd01Icon } from '@hugeicons/core-free-icons'
import { useState } from 'react'

import { RangeSlider } from '@/components/liquid-glass/controls/RangeSlider'
import { GlassMenuItem } from '@/components/liquid-glass/glass-menu'
import { GlassToolbar, GlassToolbarButton, GlassToolbarGroup, GlassToolbarMenu } from '@/components/liquid-glass/glass-toolbar'

// Drag the slider: the window gets narrower, and the groups fold into the three dots, the least
// important first (`priority`). Archive and Delete go last. The bar is `plain`: a row along the top of
// what it is for, each group a body by itself, and the dots' glass is what grows into the menu.
export default function Demo() {
  const [width, setWidth] = useState(100)
  return (
    <div className="flex min-h-[26rem] w-full max-w-xl flex-col items-center gap-6">
      {/* A window, with bars of glass at its top */}
      <div className="flex-1 self-start overflow-hidden rounded-[20px] border border-black/10 bg-white dark:border-white/12 dark:bg-[#1c1d20]" style={{ width: `${width}%` }}>
        <GlassToolbar variant="plain" aria-label="Message" className="bg-sky-300 px-3 pt-3 pb-8 dark:bg-sky-900">
          <GlassToolbarGroup priority={3} label="Message">
            <GlassToolbarButton label="Archive" icon={<HugeiconsIcon icon={ArchiveIcon} />} showLabel shortcut="e" />
            <GlassToolbarButton label="Delete" icon={<HugeiconsIcon icon={Delete02Icon} />} shortcut="mod+backspace" destructive />
          </GlassToolbarGroup>
          <GlassToolbarGroup priority={1} label="Later">
            <GlassToolbarButton label="Snooze" icon={<HugeiconsIcon icon={Clock01Icon} />} shortcut="h" />
            <GlassToolbarButton label="Mark as unread" icon={<HugeiconsIcon icon={MailOpenIcon} />} shortcut="shift+u" />
            <GlassToolbarButton label="Flag" icon={<HugeiconsIcon icon={Flag02Icon} />} />
          </GlassToolbarGroup>
          <GlassToolbarMenu priority={2} label="Label" icon={<HugeiconsIcon icon={Tag01Icon} />} showLabel>
            <GlassMenuItem>Travel</GlassMenuItem>
            <GlassMenuItem>Receipts</GlassMenuItem>
            <GlassMenuItem>Family</GlassMenuItem>
          </GlassToolbarMenu>
          <GlassToolbarGroup label="Share" className="ms-auto">
            <GlassToolbarButton label="Invite" icon={<HugeiconsIcon icon={UserAdd01Icon} />} showLabel />
          </GlassToolbarGroup>
        </GlassToolbar>
        <div className="p-5 text-neutral-900 dark:text-white">
          <p className="text-[15px] font-medium">Keys for the flat</p>
          <p className="mt-1 text-sm text-pretty text-neutral-600 dark:text-neutral-400">Come any time after four. The keys are with Nino in the shop downstairs, and the heating takes an hour to notice you.</p>
        </div>
      </div>
      <div className="w-full max-w-64">
        <RangeSlider label="Width" showValue={false} min={52} max={100} value={width} onChange={setWidth} />
      </div>
    </div>
  )
}
```

This example also uses Slider:

```bash
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/slider.json
```

`variant="plain"` is a row along the top of what it is for: the bar itself is nothing, and each group is a body of glass, as nested Button Groups are. It is as wide as its place, so `ms-auto` on a group sends it to the far end. A `GlassToolbarMenu` opens a menu of its own, and is a submenu where it has folded.

### Down the side

```tsx
'use client'

import { HugeiconsIcon } from '@hugeicons/react'
import { CircleIcon, GridIcon, PaintBoardIcon, RotateClockwiseIcon, SquareIcon, TriangleIcon } from '@hugeicons/core-free-icons'
import { useState } from 'react'

import { GlassMenuRadioGroup, GlassMenuRadioItem } from '@/components/liquid-glass/glass-menu'
import { GlassToolbar, GlassToolbarButton, GlassToolbarGroup, GlassToolbarMenu, GlassToolbarToggle, GlassToolbarToggleGroup } from '@/components/liquid-glass/glass-toolbar'

const COLOURS = { Coral: '#ff6b5e', Saffron: '#f5a524', Lagoon: '#12a594' }
const SHAPES = { circle: 'M50 4a46 46 0 1 1 0 92a46 46 0 1 1 0-92z', square: 'M12 12h76v76H12z', triangle: 'M50 8 96 90H4z' }

// Down the side of a board, at `size="lg"`. One shape is always chosen (`deselectable={false}`), the
// colours are in a menu that opens beside the bar, and the grid is a tool that is on or off. The tools
// keep to one tab stop: the up and down arrows go along them.
export default function Demo() {
  const [shape, setShape] = useState<keyof typeof SHAPES>('circle')
  const [colour, setColour] = useState<keyof typeof COLOURS>('Coral')
  const [turn, setTurn] = useState(0)
  const [grid, setGrid] = useState(true)
  // A board, under the bar
  return (
    <div className="relative flex h-80 w-full max-w-lg items-center justify-center overflow-hidden rounded-[20px] border border-black/10 bg-white dark:border-white/12 dark:bg-[#1c1d20]">
      {grid && (
        <div aria-hidden className="absolute -inset-px grid grid-cols-[repeat(auto-fill,32px)]">
          {Array.from({ length: 160 }, (_, i) => (
            <span key={i} className="size-8 border-e border-b border-black/8 dark:border-white/8" />
          ))}
        </div>
      )}
      <svg viewBox="0 0 100 100" role="img" aria-label={`${colour} ${shape}`} className="relative size-40 transition-[rotate] duration-[250ms] ease-[cubic-bezier(0.2,0.8,0.2,1)] motion-reduce:transition-none" style={{ rotate: `${turn * 45}deg` }}>
        <path d={SHAPES[shape]} fill={COLOURS[colour]} />
      </svg>
      <GlassToolbar aria-label="Board" orientation="vertical" size="lg" className="absolute start-3 top-3 h-[calc(100%-1.5rem)] content-center">
        <GlassToolbarToggleGroup priority={1} label="Shape" deselectable={false} value={shape} onValueChange={(next) => next && setShape(next)}>
          <GlassToolbarToggle value="circle" label="Circle" icon={<HugeiconsIcon icon={CircleIcon} />} />
          <GlassToolbarToggle value="square" label="Square" icon={<HugeiconsIcon icon={SquareIcon} />} />
          <GlassToolbarToggle value="triangle" label="Triangle" icon={<HugeiconsIcon icon={TriangleIcon} />} />
        </GlassToolbarToggleGroup>
        <GlassToolbarGroup label="Board">
          <GlassToolbarMenu label="Colour" icon={<HugeiconsIcon icon={PaintBoardIcon} />}>
            <GlassMenuRadioGroup value={colour} onValueChange={(next) => setColour(next as keyof typeof COLOURS)}>
              {Object.entries(COLOURS).map(([name, hex]) => (
                <GlassMenuRadioItem key={name} value={name} closeOnSelect>
                  <span aria-hidden className="size-4 rounded-full" style={{ background: hex }} />
                  {name}
                </GlassMenuRadioItem>
              ))}
            </GlassMenuRadioGroup>
          </GlassToolbarMenu>
          <GlassToolbarButton label="Turn" icon={<HugeiconsIcon icon={RotateClockwiseIcon} />} shortcut="r" onSelect={() => setTurn(turn + 1)} />
          <GlassToolbarToggle label="Grid" icon={<HugeiconsIcon icon={GridIcon} />} pressed={grid} onPressedChange={setGrid} />
        </GlassToolbarGroup>
      </GlassToolbar>
    </div>
  )
}
```

With `orientation="vertical"` it folds by its height, and menus and tooltips open beside it. Give a select or a menu an `icon` there: it shows that alone.

## API reference

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `variant` | `'glass' \| 'plain'` | `'glass'` | One floating body of glass, or a row as wide as its place in which each group is a body by itself. |
| `size` | `'sm' \| 'md' \| 'lg'` | `'md'` | The height of all of it: 32, 40 or 48 px, as Button Group. |
| `orientation` | `'horizontal' \| 'vertical'` | `'horizontal'` | Across, or down the side of what it is for. |
| `tone` | `'blue' \| 'neutral' \| 'green' \| 'orange' \| 'red'` | `'blue'` | The colour of a tool that is on, as Toggle's. |
| `aria-label` | `string` | `'Tools'` | Names the bar for a screen reader. |
| `moreLabel` | `string` | `'More tools'` | What a screen reader says for the three dots, and their tooltip. |
| `disabled` | `boolean` | `false` | No tool can be used. They can still be reached. |
| `loop` | `boolean` | `true` | Whether the arrow keys go round from the last tool to the first. |
| `controller` | `ToolbarController` | — | `createToolbarController()`: puts the focus on the bar from outside, for Alt+F10. |
| `slack` | `number \| { x?: number; y?: number }` | `0` | `glass`: room in its picture of the page (px), for a bar that stays while the page scrolls under it. |
| `tempo` | `'default' \| 'quick'` | `'default'` | `quick`: what opens and what changes in it takes 250 ms. Left out: the page's tempo. |
| `surface` | `'hybrid' \| 'liquid' \| 'frosted'` | `'hybrid'` | Which glass it is. Without it, the nearest `GlassSurfaceProvider` decides. |
| `className` | `string` | — | On the room it stands in (`w-full` by default, `h-full` down a side): it folds where it does not fit in it. `justify-items-center` puts it in the middle. |
| `priority` | `number` | `0` | On whatever stands directly in the bar, a component of your own too: how long it stays. The lowest folds first; `Infinity` never does. What is not one of these parts (a field, faces) never folds. |
| `GlassToolbarGroup label` | `string` | — | What its tools are for: for a screen reader, and over their rows in the menu. |
| `GlassToolbarGroup disabled` | `boolean` | `false` | None of its tools can be used. |
| `GlassToolbarButton label / icon / shortcut` | `string / ReactNode / string` | — | Its name, its icon, and the keys that do the same (`mod+z`): shown, not bound. A toggle takes them too, a select and a menu the first two. |
| `GlassToolbarButton showLabel` | `boolean` | — | Writes the name in the bar, beside the icon. Default: where there is no icon. `GlassToolbarToggle` and `GlassToolbarMenu` take it too. |
| `GlassToolbarButton onSelect` | `() => void` | — | Runs when it is chosen, in the bar or in the menu. |
| `GlassToolbarButton destructive` | `boolean` | `false` | Red, for what cannot be undone. |
| `GlassToolbarButton disabled` | `boolean` | `false` | It cannot be used; the arrow keys still reach it. Every tool takes it. |
| `GlassToolbarButton asChild` | `boolean` | `false` | Renders it on your own link, empty: `<GlassToolbarButton asChild label="Help"><a href="/help" /></GlassToolbarButton>`. |
| `GlassToolbarToggle pressed / defaultPressed / onPressedChange` | `boolean / boolean / (pressed: boolean) => void` | — | By itself: whether it is on, yours to keep or its own. |
| `GlassToolbarToggle value` | `string` | — | In a `GlassToolbarToggleGroup`: what it adds to the group's value. |
| `GlassToolbarToggleGroup value / defaultValue / onValueChange` | `string \| null (string[] with multiple)` | — | What is on, yours to keep or its own. |
| `GlassToolbarToggleGroup multiple` | `boolean` | `false` | Several can be on at once: the value is then an array. |
| `GlassToolbarToggleGroup deselectable` | `boolean` | `true` | Without `multiple`: whether pressing the one that is on lets it go. |
| `GlassToolbarSelect options` | `{ value, label, icon?, disabled? }[]` | — | What there is to choose from. The bar shows the chosen one and keeps room for the longest, so nothing beside it moves. |
| `GlassToolbarSelect value / defaultValue / onValueChange` | `string \| null` | — | The chosen one, yours to keep or its own. With none it shows its `label`. |
| `GlassToolbarMenu children` | `ReactNode` | — | Menu's parts: items, checkboxes, radios, groups. See its page. |
| `GlassToolbarToggle / GlassToolbarToggleGroup / GlassToolbarMenu / GlassToolbarSelect disabled` | `boolean` | `false` | Off: it dims and takes no press, in the bar and in the menu it folds into. |

## Accessibility

- The WAI-ARIA toolbar pattern: one tab stop for all of it, entered again where it was left. ← and → (↑ and ↓ down a side, turned round where the text runs right to left), Home and End go along the tools.
- Every tool has its `label` as its name; a select says its name and what is chosen. A toggle says whether it is on, in the bar and as a row of the menu.
- When a tool that has the focus folds, the three dots have it; when the dots go, the last tool does. A disabled tool can still be reached.
- With reduced motion menus are there at once and the colour of a toggle fades in; without WebGL2 it is a plain frosted bar.

Source: https://liquidglasskit.vercel.app/docs/toolbar
