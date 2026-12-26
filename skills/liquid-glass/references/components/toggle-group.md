<!-- Generated from src/docs/content.ts by scripts/ai-files.ts. Do not edit by hand. -->

# GlassToggleGroup

> Toggles that belong together, in one body of glass. Any number of them stay down, or one, or none; two that are pressed side by side become one shape.

```tsx
'use client'

import { HugeiconsIcon } from '@hugeicons/react'
import { TextAlignCenterIcon, TextAlignLeftIcon, TextAlignRightIcon, TextBoldIcon, TextItalicIcon, TextUnderlineIcon } from '@hugeicons/core-free-icons'
import { useState } from 'react'

import { GlassToggleGroup, GlassToggleGroupItem } from '@/components/liquid-glass/glass-toggle-group'

const ALIGN = { left: 'text-left', center: 'text-center', right: 'text-right' }

// A note and its two bars. In the first any number stay down: press Bold, then Italic beside it, and
// their fills join into one shape. In the second there is one, or none: press it again to let it go.
export default function Demo() {
  const [style, setStyle] = useState(['bold'])
  const [align, setAlign] = useState<keyof typeof ALIGN | null>('left')
  const has = (name: string) => style.includes(name)
  return (
    <div className="flex w-full max-w-md flex-col items-center gap-8">
      <p
        className={`w-full text-lg leading-7 text-pretty text-neutral-900 dark:text-white ${has('bold') ? 'font-semibold' : ''} ${has('italic') ? 'italic' : ''} ${has('underline') ? 'underline underline-offset-4' : ''} ${align ? ALIGN[align] : 'text-justify'}`}
      >
        Meet at the east gate at half past seven. Amara has the tickets, Joaquín brings the rope, and the bus back leaves at five.
      </p>
      <div className="flex flex-wrap items-center justify-center gap-3">
        <GlassToggleGroup multiple size="lg" aria-label="Style" value={style} onValueChange={setStyle}>
          <GlassToggleGroupItem value="bold" aria-label="Bold" icon={<HugeiconsIcon icon={TextBoldIcon} />} />
          <GlassToggleGroupItem value="italic" aria-label="Italic" icon={<HugeiconsIcon icon={TextItalicIcon} />} />
          <GlassToggleGroupItem value="underline" aria-label="Underline" icon={<HugeiconsIcon icon={TextUnderlineIcon} />} />
        </GlassToggleGroup>
        <GlassToggleGroup size="lg" aria-label="Align" value={align} onValueChange={setAlign}>
          <GlassToggleGroupItem value="left" aria-label="Left" icon={<HugeiconsIcon icon={TextAlignLeftIcon} />} />
          <GlassToggleGroupItem value="center" aria-label="Centre" icon={<HugeiconsIcon icon={TextAlignCenterIcon} />} />
          <GlassToggleGroupItem value="right" aria-label="Right" icon={<HugeiconsIcon icon={TextAlignRightIcon} />} />
        </GlassToggleGroup>
      </div>
    </div>
  )
}
```

**Use it for**

- How something is set, where several go together: bold and italic, the layers of a map, the days of a week.
- One of a few, or none of them: how a paragraph is aligned.

**Not for**

- Views of which one is always shown: use Tabs.
- Actions that do not stay down: use Button Group.
- An answer in a form: use Radio Group or Checkbox, which are sent with it.

```bash
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/toggle-group.json
```

The code on this page also uses Hugeicons:

```bash
npm install @hugeicons/core-free-icons @hugeicons/react
```

> The behaviour (the value, the arrow keys, the one tab stop, ARIA) comes from UI SDK's Toggle Group, so Toggle Group needs `@ui-sdk/core` and `@ui-sdk/react`. The install command adds them at the exact version this was built on: UI SDK is in beta and its API may still change.

## Usage

```tsx
import { GlassToggleGroup, GlassToggleGroupItem } from '@/components/liquid-glass/glass-toggle-group'

const [style, setStyle] = useState(['bold'])
const [align, setAlign] = useState<string | null>('left')

<GlassToggleGroup multiple aria-label="Style" value={style} onValueChange={setStyle}>
  <GlassToggleGroupItem value="bold" aria-label="Bold" icon={<BoldIcon />} />
  <GlassToggleGroupItem value="italic" aria-label="Italic" icon={<ItalicIcon />} />
</GlassToggleGroup>

<GlassToggleGroup aria-label="Align" value={align} onValueChange={setAlign}>
  <GlassToggleGroupItem value="left" aria-label="Left" icon={<AlignLeftIcon />} />
  <GlassToggleGroupItem value="center" aria-label="Centre" icon={<AlignCenterIcon />} />
</GlassToggleGroup>
```

With `multiple` the value is an array, in the order the items stand in; without it, one item's value, or `null` once it is pressed again (`deselectable={false}` keeps one down). The body is Button Group's: point at any item and all of it swells. A pressed item has a fill in the glass, which floods it from the press as Toggle's does. Two next to each other lose the corners that face each other, in a row and in a stack.

## Examples

### A stack, words, sizes

```tsx
import { HugeiconsIcon } from '@hugeicons/react'
import { BicycleIcon, Building03Icon, Layers01Icon, TrafficLightIcon, Train01Icon, WalkingIcon } from '@hugeicons/core-free-icons'

import { GlassToggleGroup, GlassToggleGroupItem } from '@/components/liquid-glass/glass-toggle-group'

// Left: the layers of a map in a stack, and the map between them flat colour in plain DOM. Two that are
// next to each other and on are one shape, down the stack too. Right: words, in the three sizes; the
// last keeps one pressed (`deselectable={false}`).
export default function Demo() {
  return (
    <div className="flex w-full max-w-xl flex-wrap items-center justify-center gap-10">
      <div className="relative isolate h-64 w-72 overflow-hidden rounded-[28px] bg-[#dfe8d5] dark:bg-[#26301f]">
        <span aria-hidden className="absolute inset-y-0 left-[38%] -z-10 w-9 bg-[#f7d774] dark:bg-[#8a6d1d]" />
        <span aria-hidden className="absolute inset-x-0 top-[58%] -z-10 h-6 bg-[#f6f3ea] dark:bg-[#454a4d]" />
        <span aria-hidden className="absolute top-0 right-0 -z-10 h-[48%] w-[44%] rounded-bl-[64px] bg-[#8fc7e8] dark:bg-[#1d4a66]" />
        <span aria-hidden className="absolute bottom-6 left-6 -z-10 size-14 rounded-full bg-[#c9d8b8] dark:bg-[#35452b]" />
        <GlassToggleGroup multiple orientation="vertical" size="lg" aria-label="Layers" defaultValue={['transit', 'traffic']} className="absolute top-4 right-4">
          <GlassToggleGroupItem value="terrain" aria-label="Terrain" icon={<HugeiconsIcon icon={Layers01Icon} />} />
          <GlassToggleGroupItem value="transit" aria-label="Transit" icon={<HugeiconsIcon icon={Train01Icon} />} />
          <GlassToggleGroupItem value="traffic" aria-label="Traffic" icon={<HugeiconsIcon icon={TrafficLightIcon} />} />
          <GlassToggleGroupItem value="buildings" aria-label="Buildings" icon={<HugeiconsIcon icon={Building03Icon} />} />
        </GlassToggleGroup>
      </div>
      <div className="flex flex-col items-start gap-4">
        <GlassToggleGroup multiple size="sm" aria-label="Days" defaultValue={['tue', 'wed']} tone="green">
          <GlassToggleGroupItem value="mon">Mon</GlassToggleGroupItem>
          <GlassToggleGroupItem value="tue">Tue</GlassToggleGroupItem>
          <GlassToggleGroupItem value="wed">Wed</GlassToggleGroupItem>
        </GlassToggleGroup>
        <GlassToggleGroup aria-label="Seat" defaultValue="window">
          <GlassToggleGroupItem value="window">Window</GlassToggleGroupItem>
          <GlassToggleGroupItem value="aisle">Aisle</GlassToggleGroupItem>
        </GlassToggleGroup>
        <GlassToggleGroup size="lg" aria-label="Travel by" defaultValue="walk" deselectable={false} tone="neutral">
          <GlassToggleGroupItem value="walk" icon={<HugeiconsIcon icon={WalkingIcon} />}>
            Walk
          </GlassToggleGroupItem>
          <GlassToggleGroupItem value="cycle" icon={<HugeiconsIcon icon={BicycleIcon} />}>
            Cycle
          </GlassToggleGroupItem>
        </GlassToggleGroup>
      </div>
    </div>
  )
}
```

`orientation="vertical"` stacks them, and ↑ and ↓ move through them then. An item takes an `icon`, a word or both; a Tooltip can go round one that is an icon. In a Button Group of groups it stands as one more body, and the arrow keys go on into it.

## API reference

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `multiple` | `boolean` | `false` | Several can be pressed at once: the value is then an array. |
| `value` | `V \| null, V[]` | — | What is pressed, when it is yours to keep. `null`: none. |
| `defaultValue` | `V \| null, V[]` | — | What is pressed at first, when the group keeps it itself. |
| `onValueChange` | `(value) => void` | — | Runs with the new value. |
| `deselectable` | `boolean` | `true` | Without `multiple`: whether pressing the pressed one lets it go. |
| `tone` | `'blue' \| 'green' \| 'orange' \| 'red' \| 'neutral'` | `'blue'` | The colour of what is pressed, as Toggle's. |
| `size` | `'sm' \| 'md' \| 'lg'` | `'md'` | Button Group's sizes: 32, 40 or 48 px tall, its items 28, 32 or 40. |
| `orientation` | `'horizontal' \| 'vertical'` | `'horizontal'` | Side by side, or stacked. |
| `disabled` | `boolean` | `false` | No item can be pressed. The arrow keys still reach them. |
| `loop` | `boolean` | `true` | Whether the arrow keys go on from the last item to the first. |
| `surface` | `'hybrid' \| 'liquid' \| 'frosted'` | `'hybrid'` | Which glass the body is. Without it, the nearest `GlassSurfaceProvider` decides. |
| `tint` | `number` | — | How much tint covers what lies behind (0–1). Giving it makes the glass `liquid`; `hybrid` and `frosted` do not take it. |
| `tempo` | `'default' \| 'quick'` | `'default'` | `quick`: an icon changes in 250 ms. Left out: the page's tempo. |
| `controller` | `ToggleGroupController` | — | Presses items from anywhere; made with `createToggleGroupController()`. |
| `className` | `string` | — | On the body: its place, or corners of your own. |
| `GlassToggleGroupItem value` | `string` | — | What it adds to the group's value. |
| `GlassToggleGroupItem icon` | `ReactNode` | — | An icon before the word. Alone, the item is square and needs an `aria-label`. |
| `GlassToggleGroupItem pressedIcon` | `ReactNode` | `icon` | The icon while it is pressed. |
| `GlassToggleGroupItem disabled` | `boolean` | `false` | It cannot be pressed. |
| `GlassToggleGroup bare` | `boolean` | `false` | No glass of its own, for a group that lies in another body of glass (a Toolbar). |
| `GlassToggleGroupItem pressed` | `boolean` | — | Only for an item that stands by itself, outside a group: whether it is on. In a group its `value` decides, and this does nothing. |

## Accessibility

- A `group` of native buttons, each with `aria-pressed`. Give the group an `aria-label`.
- One tab stop: the arrow keys (turned round in right-to-left text), Home and End move, Space and Enter press.
- On a fill the focus ring lies inside it, in the colour of the words, so it is seen on blue too.
- With reduced motion a fill fades in where it stands; without WebGL2 the body is a plain frosted pill.

Source: https://liquidglasskit.vercel.app/docs/toggle-group
