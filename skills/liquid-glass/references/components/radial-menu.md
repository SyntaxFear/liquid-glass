<!-- Generated from src/docs/content.ts by scripts/ai-files.ts. Do not edit by hand. -->

# GlassRadialMenu

> A round button whose actions come out around it. Press and choose, or pull towards one and let go.

```tsx
'use client'

import { useState } from 'react'
import { HugeiconsIcon } from '@hugeicons/react'
import { Calendar03Icon, Camera01Icon, Location01Icon, MusicNote01Icon, Note01Icon, UserAdd01Icon } from '@hugeicons/core-free-icons'

import { GlassRadialMenu } from '@/components/liquid-glass/glass-radial-menu'

const COLS = 13
const ROWS = 9

/** 1 around the middle of the grid, falling to 0 at its edge. */
const fade = (col: number, row: number) => {
  const distance = Math.hypot((col - (COLS - 1) / 2) / (COLS / 2), (row - (ROWS - 1) / 2) / (ROWS / 2))
  return Math.min(1, Math.max(0, (1 - distance) / 0.45))
}

const KINDS = [
  { label: 'Photo', icon: Camera01Icon },
  { label: 'Note', icon: Note01Icon },
  { label: 'Place', icon: Location01Icon },
  { label: 'Date', icon: Calendar03Icon },
  { label: 'Song', icon: MusicNote01Icon },
  { label: 'Friend', icon: UserAdd01Icon },
]

// Press the plus, and the actions bud off it on all sides. Or press, pull towards one and let go: the
// one that is pointed at swells and says its name. Try it a second time without looking.
// Behind it is Popover's grid: plain DOM, fainter towards the edge.
export default function Demo() {
  const [last, setLast] = useState('')
  return (
    <div className="relative isolate flex h-[22rem] w-full max-w-xl items-center justify-center">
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
      <GlassRadialMenu label="Add" items={KINDS.map(({ label, icon }) => ({ label, icon: <HugeiconsIcon icon={icon} />, onSelect: () => setLast(label) }))} />
      <p role="status" className="absolute inset-x-0 bottom-3 text-center text-[13px] text-neutral-600 dark:text-neutral-400">
        {last && `${last} added`}
      </p>
    </div>
  )
}
```

**Use it for**

- Three to eight actions that are used again and again, each known by its icon
- A canvas, a map or a picture, where the hand should not travel far

**Not for**

- The one main action of a screen, with others in words: GlassFloatingActionButton
- More than about eight, or names that no icon tells: GlassMenu
- A choice that should stay in sight: GlassToggleGroup

```bash
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/radial-menu.json
```

The code on this page also uses Hugeicons:

```bash
npm install @hugeicons/core-free-icons @hugeicons/react
```

> The button comes from GlassButton, which stands on UI SDK's, so Radial Menu needs `@ui-sdk/core` and `@ui-sdk/react`. The install command adds them at the exact version this was built on: UI SDK is in beta and its API may still change. The menu itself is written here, UI SDK has no such part.

## Usage

```tsx
import { GlassRadialMenu } from '@/components/liquid-glass/glass-radial-menu'

<GlassRadialMenu
  label="Add"
  items={[
    { label: 'Photo', icon: <CameraIcon />, onSelect: addPhoto },
    { label: 'Note', icon: <NoteIcon />, onSelect: addNote },
    { label: 'Place', icon: <PinIcon />, onSelect: addPlace },
  ]}
/>
```

## Behaviour

A press lets the actions out and a second press chooses one. Or all in one move: press, pull towards one, let go. Only the direction counts, not how far. Pull back to the button and let go, and nothing is chosen. Held without a pull, the button lets them out too.

Keep the order the same: it is what the hand learns. They stand clockwise from the top, and in a right-to-left page the other way round.

The ring makes do with the room there is, up to the edges of the window and of any box that cuts it: at an edge it is half a ring, in a corner a quarter. With more actions it grows wider, and then a second ring goes round it. `spread` keeps it to one side where something beside it should stay in sight.

It lies over what is beside it, so give it some room: another glass button that it covers melts into it. Where a small box cuts more actions than it can hold, let the box show what stands out of it (`overflow-visible`), or take a GlassMenu. Scrolled along with the page they stay out until the button is out of sight.

## Examples

### In the corner of a canvas

```tsx
'use client'

import { useState } from 'react'
import { HugeiconsIcon } from '@hugeicons/react'
import { CircleIcon, Cursor02Icon, PencilEdit02Icon, SquareIcon, TextFontIcon } from '@hugeicons/core-free-icons'

import { GlassRadialMenu } from '@/components/liquid-glass/glass-radial-menu'

const TOOLS = [
  { label: 'Select', icon: Cursor02Icon },
  { label: 'Draw', icon: PencilEdit02Icon },
  { label: 'Text', icon: TextFontIcon },
  { label: 'Square', icon: SquareIcon },
  { label: 'Circle', icon: CircleIcon },
]

// In a corner there is no room for a ring, so the tools come out in an arc, by themselves. The button
// shows the tool that is in use. The colours are plain shapes for the glass to bend.
export default function Demo() {
  const [tool, setTool] = useState(TOOLS[0])
  return (
    <div className="relative h-80 w-full max-w-md overflow-clip rounded-[28px] bg-[#dfe7f5] dark:bg-[#1b2436]">
      <div aria-hidden>
        <span className="absolute top-8 right-10 size-28 rounded-full bg-[#ff8a5c]" />
        <span className="absolute top-24 left-10 h-24 w-40 rounded-2xl bg-[#5b8cff]" />
        <span className="absolute right-20 bottom-8 h-20 w-32 rounded-2xl bg-[#3fbf8f]" />
        <span className="absolute bottom-24 left-32 size-16 rounded-full bg-[#ffd25c]" />
      </div>
      <p role="status" className="absolute top-5 left-6 text-sm font-semibold text-neutral-900 dark:text-white">
        {tool.label}
      </p>
      <GlassRadialMenu
        label={`Tools: ${tool.label}`}
        icon={<HugeiconsIcon icon={tool.icon} />}
        items={TOOLS.map((one) => ({ label: one.label, icon: <HugeiconsIcon icon={one.icon} />, onSelect: () => setTool(one) }))}
        className="absolute bottom-4 left-4"
      />
    </div>
  )
}
```

Give the button the icon of the tool that is in use, and say its name in `label`.

## API reference

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `label` | `string` | — | What the button is for: its name, and that of the menu. |
| `items` | `readonly GlassRadialMenuItem[]` | — | The actions, clockwise from the top. |
| `GlassRadialMenuItem label` | `string` | — | Its name: read out, and shown beside it while it is pointed at. |
| `GlassRadialMenuItem icon` | `ReactNode` | — | Its icon. |
| `GlassRadialMenuItem onSelect` | `() => void` | — | Runs when it is chosen. The actions go back in. |
| `GlassRadialMenuItem disabled` | `boolean` | `false` | It cannot be chosen, and can still be reached with the arrow keys. |
| `icon` | `ReactNode` | `a plus` | The button's icon. It turns into a cross while the actions are out. |
| `spread` | `'around' \| 'top' \| 'bottom' \| 'start' \| 'end'` | `'around'` | All round, or half round on one side. Less where there is no room. |
| `radius` | `number` | — | From the button's middle to an action's, in px. Without one: as near as they fit. |
| `size` | `'sm' \| 'md' \| 'lg'` | `'lg'` | The button and its actions: 32, 40 or 48 px. Keep `lg` for a finger. |
| `open` | `boolean` | — | Whether the actions are out. Yours to keep, with `onOpenChange`. |
| `defaultOpen` | `boolean` | `false` | Whether they are out at first. |
| `onOpenChange` | `(open: boolean) => void` | — | Runs as they come out and go back in. |
| `disabled` | `boolean` | `false` | It cannot be pressed. |
| `material` | `'clear' \| 'tinted'` | `'clear'` | `tinted` with a `bg-*` class in `buttonClassName` colours the button and its actions. |
| `surface` | `'hybrid' \| 'liquid' \| 'frosted'` | `'hybrid'` | What the glass is made of. Default: the nearest GlassSurfaceProvider's. |
| `tint` | `number` | — | How much tint covers what is behind clear glass (0 to 1). |
| `tempo` | `'default' \| 'quick'` | `'default'` | How fast an icon of yours gives way to the cross. |
| `className` | `string` | — | On its place: `absolute right-4 bottom-4`. A `style` goes there too. |
| `buttonClassName` | `string` | — | On the glass of the button and of its actions. Other attributes and `ref` go to the button. |

## Accessibility

- A menu button. Enter, Space or the down arrow opens it at the first action, the up arrow at the last.
- The arrow keys go round the ring, Home and End to its ends, a letter to the action that begins with it. Enter chooses, Escape and Tab close.
- Nothing needs a pull: every action can be reached with a press or a key.
- With reduced motion the actions fade in where they stand.

Source: https://liquidglasskit.vercel.app/docs/radial-menu
