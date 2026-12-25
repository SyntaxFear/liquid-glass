<!-- Generated from src/docs/content.ts by scripts/ai-files.ts. Do not edit by hand. -->

# GlassIconPicker

> A round button that shows an icon, and a pane of your own icons to take another one from: write what you look for, or scroll through their kinds.

```tsx
'use client'

import { HugeiconsIcon, type IconSvgElement } from '@hugeicons/react'
import {
  Airplane01Icon,
  AnchorIcon,
  Apple01Icon,
  BankIcon,
  Basketball01Icon,
  Bicycle01Icon,
  Bread01Icon,
  Briefcase01Icon,
  Bus01Icon,
  CakeIcon,
  Calculator01Icon,
  Camera01Icon,
  Car01Icon,
  CarrotIcon,
  ChartLineIcon,
  ChessKnightIcon,
  CloudIcon,
  Coffee01Icon,
  CompassIcon,
  DiceFaces01Icon,
  DropletIcon,
  Film01Icon,
  FireIcon,
  FishIcon,
  Flag01Icon,
  Flower01Icon,
  FootballIcon,
  GameController01Icon,
  GiftIcon,
  GuitarIcon,
  HeadphonesIcon,
  HeartIcon,
  Home01Icon,
  IceCream01Icon,
  Idea01Icon,
  Key01Icon,
  Lamp01Icon,
  Leaf01Icon,
  Mail01Icon,
  MailboxIcon,
  Medal01Icon,
  MoonIcon,
  MountainIcon,
  MusicNote01Icon,
  Notebook01Icon,
  PaintBrush01Icon,
  Pen01Icon,
  PinIcon,
  PineTreeIcon,
  Pizza01Icon,
  Plant01Icon,
  Rocket01Icon,
  SailboatIcon,
  Scissor01Icon,
  ShoppingCart01Icon,
  SnowflakeIcon,
  StarIcon,
  Sun01Icon,
  TentIcon,
  Ticket01Icon,
  Train01Icon,
  Tree01Icon,
  TreePalmIcon,
  UmbrellaIcon,
  Wrench01Icon,
} from '@hugeicons/core-free-icons'
import { useState } from 'react'

import { GlassIconPicker, type GlassIcon } from '@/components/liquid-glass/glass-icon-picker'

const SETS: Record<string, [string, IconSvgElement, string][]> = {
  Places: [
    ['home', Home01Icon, 'house'],
    ['bank', BankIcon, 'money'],
    ['mailbox', MailboxIcon, 'post'],
    ['tent', TentIcon, 'camping'],
    ['shopping-cart', ShoppingCart01Icon, 'shop'],
    ['mountain', MountainIcon, 'hike'],
    ['compass', CompassIcon, 'travel way'],
    ['flag', Flag01Icon, 'goal'],
    ['pin', PinIcon, 'place map'],
    ['tree-palm', TreePalmIcon, 'holiday beach'],
  ],
  Nature: [
    ['plant', Plant01Icon, 'garden'],
    ['leaf', Leaf01Icon, 'green'],
    ['flower', Flower01Icon, 'garden'],
    ['tree', Tree01Icon, 'forest'],
    ['pine-tree', PineTreeIcon, 'forest'],
    ['sun', Sun01Icon, 'day weather'],
    ['moon', MoonIcon, 'night'],
    ['cloud', CloudIcon, 'weather'],
    ['snowflake', SnowflakeIcon, 'winter cold'],
    ['umbrella', UmbrellaIcon, 'rain'],
    ['fire', FireIcon, 'hot'],
    ['droplet', DropletIcon, 'water'],
    ['fish', FishIcon, 'animal sea'],
  ],
  Food: [
    ['coffee', Coffee01Icon, 'cup breakfast'],
    ['pizza', Pizza01Icon, 'dinner'],
    ['bread', Bread01Icon, 'bakery'],
    ['ice-cream', IceCream01Icon, 'summer'],
    ['apple', Apple01Icon, 'fruit'],
    ['carrot', CarrotIcon, 'vegetable'],
    ['cake', CakeIcon, 'birthday'],
  ],
  Travel: [
    ['airplane', Airplane01Icon, 'flight'],
    ['train', Train01Icon, 'rail'],
    ['bus', Bus01Icon, 'public'],
    ['car', Car01Icon, 'drive'],
    ['bicycle', Bicycle01Icon, 'bike ride'],
    ['sailboat', SailboatIcon, 'sea'],
    ['rocket', Rocket01Icon, 'space launch'],
    ['anchor', AnchorIcon, 'harbour sea'],
    ['ticket', Ticket01Icon, 'trip'],
  ],
  Hobbies: [
    ['camera', Camera01Icon, 'photo'],
    ['music-note', MusicNote01Icon, 'song'],
    ['guitar', GuitarIcon, 'band'],
    ['headphones', HeadphonesIcon, 'listen'],
    ['paint-brush', PaintBrush01Icon, 'art'],
    ['film', Film01Icon, 'cinema'],
    ['game-controller', GameController01Icon, 'play'],
    ['dice-faces', DiceFaces01Icon, 'game'],
    ['chess-knight', ChessKnightIcon, 'game horse'],
    ['football', FootballIcon, 'sport'],
    ['basketball', Basketball01Icon, 'sport'],
    ['medal', Medal01Icon, 'prize'],
  ],
  Work: [
    ['briefcase', Briefcase01Icon, 'job'],
    ['notebook', Notebook01Icon, 'notes'],
    ['pen', Pen01Icon, 'write'],
    ['calculator', Calculator01Icon, 'sum'],
    ['chart-line', ChartLineIcon, 'figures'],
    ['mail', Mail01Icon, 'letter'],
    ['lamp', Lamp01Icon, 'light desk'],
    ['idea', Idea01Icon, 'bulb light'],
    ['key', Key01Icon, 'lock'],
    ['wrench', Wrench01Icon, 'tool repair'],
    ['scissor', Scissor01Icon, 'cut'],
    ['gift', GiftIcon, 'present'],
    ['star', StarIcon, 'favourite'],
    ['heart', HeartIcon, 'love'],
  ],
}
const ICONS: GlassIcon[] = Object.entries(SETS).flatMap(([group, list]) => list.map(([name, icon, words]) => ({ name, group, keywords: words.split(' '), icon: <HugeiconsIcon icon={icon} strokeWidth={1.8} /> })))

const COLS = 13
const ROWS = 13

/** 1 around the middle of the grid, falling to 0 at its edge. */
const fade = (col: number, row: number) => {
  const distance = Math.hypot((col - (COLS - 1) / 2) / (COLS / 2), (row - (ROWS - 1) / 2) / (ROWS / 2))
  return Math.min(1, Math.max(0, (1 - distance) / 0.45))
}

// Press the plant: the pane swells out of its button, at the icon that is chosen. Write a word (`sea`, `game`) and
// go down with the arrow keys, or scroll: the kinds at the foot follow. The bin beside the search takes the icon
// away. Behind it, only the Press demo's fine grid on the page's own colour: plain DOM, every cell draws its own
// top and left line, fainter towards the edge.
export default function Demo() {
  const [icon, setIcon] = useState<string | null>('plant')
  return (
    <div className="relative isolate flex h-[33rem] w-full max-w-xl justify-center pt-10">
      <div aria-hidden className="absolute top-1/2 left-1/2 -z-10 grid -translate-x-1/2 -translate-y-1/2 grid-cols-[repeat(13,40px)]">
        {Array.from({ length: COLS * ROWS }, (_, i) => (
          <span key={i} className="relative size-10" style={{ opacity: fade(i % COLS, Math.floor(i / COLS)) }}>
            <span className="absolute inset-x-0 top-0 h-px bg-black/10 dark:bg-white/10" />
            <span className="absolute inset-y-0 left-0 w-px bg-black/10 dark:bg-white/10" />
          </span>
        ))}
      </div>
      <div className="flex h-fit w-78 max-w-full items-center gap-3">
        <GlassIconPicker size="lg" aria-label="Icon of the project" icons={ICONS} value={icon} onValueChange={setIcon} />
        <div className="text-neutral-900 dark:text-white">
          <p className="text-[17px] leading-6 font-semibold">Harbour garden</p>
          <p className="text-[13px] leading-5 text-neutral-600 dark:text-neutral-400">Amara, Jonas and 9 others</p>
        </div>
      </div>
    </div>
  )
}
```

**Use it for**

- The icon of a folder, a project, a category, a habit.
- Any set of icons, from a dozen to thousands.
- Choosing one in a page of settings, always open: `GlassIconPanel`.

**Not for**

- Emoji: use Emoji Picker.
- Three or four pictures: use Radio Group or Choice Card.
- A picture of somebody's own: use File Upload.

```bash
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/icon-picker.json
```

The code on this page also uses Hugeicons:

```bash
npm install @hugeicons/core-free-icons @hugeicons/react
```

> The pane (its place, its focus, Escape, ARIA) is UI SDK's Popover, so Icon Picker needs `@ui-sdk/core` and `@ui-sdk/react`; the search and the grid are the kit's own. The install command adds them at the exact version this was built on: UI SDK is in beta and its API may still change. No icons come with it.

## Usage

```tsx
import { GlassIconPicker } from '@/components/liquid-glass/glass-icon-picker'

const ICONS = [
  { name: 'sun', icon: <SunIcon />, group: 'Weather', keywords: ['day', 'bright'] },
  { name: 'cloud-rain', icon: <CloudRainIcon />, group: 'Weather' },
]

const [icon, setIcon] = useState<string | null>('sun')

<GlassIconPicker aria-label="Icon of the folder" icons={ICONS} value={icon} onValueChange={setIcon} />
```

The value is the icon's `name`, and that is what the form sends. An icon is found by its name in words (`cloud-rain` and `CloudRainIcon` are both “cloud rain”), its `label`, its `keywords` and its `group`. Keep `icons` outside the component, or in a `useMemo`, so that it stays the same array.

A `group` is the heading an icon stands under, and the groups come in the order in which `icons` first has them. Icons of one group alone, or of none, stand there without headings. The bin beside the search takes the icon away; with `required` or `clearable={false}` it is not there.

## Examples

### The pane alone

```tsx
'use client'

import { HugeiconsIcon } from '@hugeicons/react'
import { Book01Icon, Briefcase01Icon, Camera01Icon, CloudIcon, Coffee01Icon, Flag01Icon, Folder01Icon, GiftIcon, HeartIcon, Home01Icon, Key01Icon, Leaf01Icon, Mail01Icon, Medal01Icon, MoonIcon, MusicNote01Icon, Rocket01Icon, StarIcon, Sun01Icon, Ticket01Icon } from '@hugeicons/core-free-icons'
import { useState } from 'react'

import { GlassIconPanel, type GlassIcon } from '@/components/liquid-glass/glass-icon-picker'

const ICONS: GlassIcon[] = [
  { name: 'folder', icon: <HugeiconsIcon icon={Folder01Icon} /> },
  { name: 'briefcase', icon: <HugeiconsIcon icon={Briefcase01Icon} /> },
  { name: 'book', icon: <HugeiconsIcon icon={Book01Icon} /> },
  { name: 'home', icon: <HugeiconsIcon icon={Home01Icon} /> },
  { name: 'star', icon: <HugeiconsIcon icon={StarIcon} /> },
  { name: 'heart', icon: <HugeiconsIcon icon={HeartIcon} /> },
  { name: 'flag', icon: <HugeiconsIcon icon={Flag01Icon} /> },
  { name: 'camera', icon: <HugeiconsIcon icon={Camera01Icon} /> },
  { name: 'music-note', icon: <HugeiconsIcon icon={MusicNote01Icon} /> },
  { name: 'mail', icon: <HugeiconsIcon icon={Mail01Icon} /> },
  { name: 'key', icon: <HugeiconsIcon icon={Key01Icon} /> },
  { name: 'rocket', icon: <HugeiconsIcon icon={Rocket01Icon} /> },
  { name: 'coffee', icon: <HugeiconsIcon icon={Coffee01Icon} /> },
  { name: 'leaf', icon: <HugeiconsIcon icon={Leaf01Icon} /> },
  { name: 'sun', icon: <HugeiconsIcon icon={Sun01Icon} /> },
  { name: 'moon', icon: <HugeiconsIcon icon={MoonIcon} /> },
  { name: 'cloud', icon: <HugeiconsIcon icon={CloudIcon} /> },
  { name: 'gift', icon: <HugeiconsIcon icon={GiftIcon} /> },
  { name: 'medal', icon: <HugeiconsIcon icon={Medal01Icon} /> },
  { name: 'ticket', icon: <HugeiconsIcon icon={Ticket01Icon} /> },
]

// The pane alone, in the page. Twenty icons of one kind: no headings, no row of kinds, and it is no taller than they are.
export default function Demo() {
  const [icon, setIcon] = useState<string | null>('folder')
  return (
    <div className="flex w-full flex-col items-center gap-4">
      <div className="flex h-10 items-center gap-2 text-[15px] font-medium text-neutral-900 [&_svg]:size-5 dark:text-white">
        {ICONS.find((one) => one.name === icon)?.icon}
        Invoices
      </div>
      <GlassIconPanel icons={ICONS} value={icon} onValueChange={setIcon} />
    </div>
  )
}
```

GlassIconPanel is the same pane, always open in the page, and no taller than its icons need. To put the picker on a button of your own use `asChild`.

## API reference

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `icons` | `{ name; icon; label?; keywords?; group? }[]` | — | The icons, in your order. `icon` is the element, `label` what it is called where that is not its name in words, `keywords` other words that find it, `group` its heading. |
| `value` | `string \| null` | — | The name of the icon (controlled). `null`: none. |
| `defaultValue` | `string \| null` | — | The icon at first, when the picker keeps it itself. |
| `onValueChange` | `(value: string \| null) => void` | — | Called with the name of the icon that is taken, `null` when it is taken away. |
| `suggested` | `string[]` | — | The ones that stand first under a heading of their own, by their names, in your order. |
| `groupIcons` | `Record<string, ReactNode>` | — | What stands for a group in the row at the foot, by its heading. Default its first icon. |
| `clearable` | `boolean` | `true` | The bin beside the search, which takes the icon away. |
| `labels` | `Partial<GlassIconPickerLabels>` | — | Every word it brings itself, for a page in another language. |
| `name / form` | `string` | — | Submits the icon's name under this name; a GlassField's `name` does it too. `form` is the id of a form elsewhere on the page. |
| `required` | `boolean` | `false` | The form is not sent without an icon. |
| `disabled` | `boolean` | `false` | Dimmed, and opens nothing. |
| `children` | `ReactNode` | — | What the button shows while no icon is chosen. Default a plus. |
| `asChild` | `boolean` | `false` | Puts the picker on your own button, which then shows what you say. The pane comes in as a tooltip does. |
| `size` | `'sm' \| 'md' \| 'lg'` | `'md'` | The button: 32, 40 or 48 px. |
| `closeOnSelect` | `boolean` | `true` | Closes once an icon is taken. |
| `open / defaultOpen / onOpenChange` | `boolean / boolean / (open) => void` | — | Whether the pane is open: yours to control, or only at first. |
| `side` | `'top' \| 'bottom'` | `'bottom'` | The side of the button it opens on; it takes the other one where there is no room. |
| `finalFocus` | `UI SDK Popover` | — | Where the focus goes as it closes (an element, a selector, a function). Default the button. |
| `surface` | `'hybrid' \| 'liquid' \| 'frosted'` | `'hybrid'` | Which glass the button is made of. |
| `tempo` | `'default' \| 'quick'` | — | `quick`: it opens in 250 ms and shuts in 200. |
| `id / aria-label` | `string` | — | On the button, yours too with `asChild`. What is chosen is said after its name; a GlassField's label names it too. |
| `className` | `string` | — | On the button, or on the pane of GlassIconPanel: its size, its corners, its place. The panel is always open and takes `icons`, `value`, `defaultValue`, `onValueChange`, `suggested`, `groupIcons`, `clearable`, `labels`, `name`, `form`, `required` and `disabled`, as the picker does. |

## Accessibility

- The button says what is chosen: “Icon of the folder, sun”.
- The focus stays in the search field, a `combobox` with a grid. Down goes into the icons, to the one that is chosen first; from there the arrow keys move through them, Home and End to the ends of a row (with ⌘ or Ctrl to the first and the last), Page Up and Page Down by what is in sight, and Enter takes one.
- Each is read by its name, the chosen one as the current one, and how many a search has found is announced. The first Escape empties the search, the second shuts the pane and the focus returns to the button.
- On a touch screen the pane opens without the keyboard: press the search for it.
- With reduced motion nothing swells or slides. Without WebGL2 the pane is frosted.

Source: https://liquidglasskit.vercel.app/docs/icon-picker
