<!-- Generated from src/docs/content.ts by scripts/ai-files.ts. Do not edit by hand. -->

# GlassListbox

> A list of choices that is always in view: the folders of a sidebar, the two panes of a picker. A flat highlight lies on the chosen row and slides to the next one.

```tsx
import { HugeiconsIcon } from '@hugeicons/react'
import { ArchiveIcon, Delete02Icon, InboxIcon, PencilEdit02Icon, SentIcon } from '@hugeicons/core-free-icons'

import { GlassListbox } from '@/components/liquid-glass/glass-listbox'

const folders = [
  { value: 'inbox', label: 'Inbox', icon: <HugeiconsIcon icon={InboxIcon} />, trailing: 12, group: 'Mail' },
  { value: 'drafts', label: 'Drafts', icon: <HugeiconsIcon icon={PencilEdit02Icon} />, trailing: 3, group: 'Mail' },
  { value: 'sent', label: 'Sent', icon: <HugeiconsIcon icon={SentIcon} />, group: 'Mail' },
  { value: 'archive', label: 'Archive', icon: <HugeiconsIcon icon={ArchiveIcon} />, group: 'Mail' },
  { value: 'trash', label: 'Trash', icon: <HugeiconsIcon icon={Delete02Icon} />, group: 'Mail' },
  { value: 'family', label: 'Family', group: 'Labels' },
  { value: 'invoices', label: 'Invoices', trailing: 1, group: 'Labels' },
  { value: 'school', label: 'School', group: 'Labels' },
  { value: 'trips', label: 'Trips', trailing: 4, group: 'Labels' },
]

// Press another folder: the highlight slides over to it. From the keyboard, the arrow keys choose as
// they go, and typing "tr" goes to Trash. Scroll, and the name of the group stays in sight.
export default function Demo() {
  return <GlassListbox aria-label="Folders" options={folders} defaultValue="inbox" className="h-[306px] w-64" />
}
```

**Use it for**

- A choice that decides what the rest of the screen shows: a folder, a chapter, a conversation.
- Picking several rows as in a file list, to do something with them.

**Not for**

- A choice in a form that can stay folded away: use Select.
- Things inside things: use Tree View.
- Actions rather than a choice: use Menu.

```bash
npx shadcn@4.24.1 add https://liquidglass.onemorethink.dev/r/listbox.json
```

The code on this page also uses Hugeicons:

```bash
npm install @hugeicons/core-free-icons @hugeicons/react
```

> The behaviour (the keys, the ranges, typing to an option, focus, the form, ARIA) comes from UI SDK's Listbox, so Listbox needs `@ui-sdk/core` and `@ui-sdk/react`. The install command adds them at the exact version this was built on: UI SDK is in beta and its API may still change.

## Usage

```tsx
import { GlassListbox } from '@/components/liquid-glass/glass-listbox'

const [folder, setFolder] = useState<string | null>('inbox')

<GlassListbox
  aria-label="Folders"
  options={[
    { value: 'inbox', label: 'Inbox', icon: <InboxIcon />, trailing: 12 },
    { value: 'drafts', label: 'Drafts', icon: <PencilIcon />, trailing: 3 },
    { value: 'sent', label: 'Sent', icon: <SentIcon /> },
  ]}
  value={folder}
  onValueChange={setFolder}
  className="h-80 w-64"
/>
```

It rests on one glass panel, however many rows there are. The highlight is one flat element that slides to the row you choose, a few pixels past it, and settles; held down, an arrow key has it hurry after the choice. Options of one `group` stand under its name, which stays in sight while they scroll by: give the list a height, `h-80` or `max-h-80`.

## Examples

### Several at once

```tsx
'use client'

import { HugeiconsIcon } from '@hugeicons/react'
import { ArrowLeft02Icon, ArrowRight02Icon } from '@hugeicons/core-free-icons'
import { useState } from 'react'

import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassListbox } from '@/components/liquid-glass/glass-listbox'

const columns = ['Arrival', 'Departure', 'Driver', 'Group size', 'Guide', 'Hotel', 'Language', 'Price', 'Status'].map((label) => ({ value: label, label }))

// Choose as in a file list: a press takes one, ⌘ or Ctrl adds, Shift takes all up to it (on a touch
// screen a tap adds). Then send them over to the other side.
export default function Demo() {
  const [shown, setShown] = useState(['Arrival', 'Guide', 'Status'])
  const [picked, setPicked] = useState<string[]>([])
  const inTable = picked.filter((c) => shown.includes(c))
  const outside = picked.filter((c) => !shown.includes(c))
  const pane = (label: string, own: typeof columns, chosen: string[]) => (
    <div className="flex w-full min-w-0 flex-col gap-2 sm:flex-1">
      <span className="px-5 text-sm font-medium text-neutral-900 dark:text-white">{label}</span>
      <GlassListbox aria-label={label} multiple options={own} value={chosen} onValueChange={setPicked} className="h-52 sm:h-72" />
    </div>
  )
  return (
    <div className="flex w-full max-w-lg flex-col items-center gap-3 sm:flex-row">
      {pane('Columns', columns.filter((c) => !shown.includes(c.value)), outside)}
      <div className="flex gap-2 sm:flex-col">
        <GlassButton aria-label="Show in the table" disabled={!outside.length} onClick={() => setShown([...shown, ...outside])} className="w-10 px-0!">
          <HugeiconsIcon icon={ArrowRight02Icon} className="max-sm:rotate-90 rtl:sm:-scale-x-100" />
        </GlassButton>
        <GlassButton aria-label="Take out of the table" disabled={!inTable.length} onClick={() => setShown(shown.filter((c) => !inTable.includes(c)))} className="w-10 px-0!">
          <HugeiconsIcon icon={ArrowLeft02Icon} className="max-sm:rotate-90 rtl:sm:-scale-x-100" />
        </GlassButton>
      </div>
      {pane('In the table', columns.filter((c) => shown.includes(c.value)), inTable)}
    </div>
  )
}
```

With `multiple` it works as a file list does: a press takes one alone, ⌘ or Ctrl adds and takes away, Shift takes all up to it, and rows next to each other are one shape. On a touch screen a tap adds and takes away. For a list to tick, `activation="manual"` does that with every press, and the arrow keys only move.

### Over a map

```tsx
'use client'

import { useState } from 'react'

import { GlassListbox } from '@/components/liquid-glass/glass-listbox'

const stops = [
  { value: 'pier', label: 'Pier 7', description: 'Every 15 min', trailing: '4 min', at: 'top-[12%] left-[92%]' },
  { value: 'market', label: 'Fish market', description: 'Every 15 min', trailing: '9 min', at: 'top-[calc(42%+6px)] left-[91%]' },
  { value: 'bridge', label: 'Old bridge', description: 'Every 30 min', trailing: '16 min', at: 'top-[78%] left-[calc(58%+6px)]' },
  { value: 'park', label: 'Botanic park', description: 'Weekends', trailing: '25 min', at: 'top-[90%] left-[24%]' },
]

// `variant="glass"` for a list that lies over something: a map, here in plain shapes. Choose a stop,
// and its mark on the map takes the colour.
export default function Demo() {
  const [stop, setStop] = useState<string | null>('market')
  return (
    <div className="relative isolate h-[26rem] w-full max-w-xl overflow-hidden rounded-3xl bg-sky-200 dark:bg-sky-950">
      <div aria-hidden className="absolute inset-0 -z-10">
        <span className="absolute -top-10 -left-10 h-64 w-72 rounded-[64px] bg-lime-100 dark:bg-emerald-950" />
        <span className="absolute top-1/2 left-10 h-72 w-80 rounded-[72px] bg-lime-100 dark:bg-emerald-950" />
        <span className="absolute top-0 left-[58%] h-full w-3 bg-neutral-50 dark:bg-sky-900" />
        <span className="absolute top-[42%] left-0 h-3 w-full bg-neutral-50 dark:bg-sky-900" />
        <span className="absolute top-16 left-20 size-24 rounded-full bg-orange-300 dark:bg-orange-800" />
        <span className="absolute top-72 left-32 h-10 w-40 rounded-2xl bg-rose-300 dark:bg-rose-900" />
        {stops.map(({ value, at }) => (
          <span key={value} className={`absolute size-5 -translate-1/2 rounded-full border-4 border-white transition-colors duration-150 ${at} ${value === stop ? 'bg-[#1e6ef4]' : 'bg-neutral-500'}`} />
        ))}
      </div>
      <GlassListbox aria-label="Stops" variant="glass" options={stops} value={stop} onValueChange={setStop} className="absolute top-6 left-6 w-64" />
    </div>
  )
}
```

`variant="glass"` is for a list that lies over something: a pane of the glass that everything opening over the page is made of.

## API reference

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `options` | `{ value; label; description?; icon?; trailing?; group?; disabled? }[]` | — | The choices, in order. `trailing` is quiet text at the row's end: a count, a date. |
| `multiple` | `boolean` | `false` | Several can be chosen: the value is then an array. |
| `value` | `string \| null, or string[]` | — | What is chosen (controlled). `null`: nothing. |
| `defaultValue` | `string \| null, or string[]` | — | What is chosen at first, when the list keeps it itself. |
| `onValueChange` | `(value) => void` | — | Called with the new value. |
| `activation` | `'automatic' \| 'manual'` | `'automatic'` | `automatic`: the arrow keys choose as they go, and with `multiple` a press takes one alone. `manual`: they only move; Space, Enter or a press chooses, and with `multiple` adds or takes away. |
| `size` | `'sm' \| 'md' \| 'lg'` | `'md'` | Rows of 32, 40 or 48 px; with a second line 44, 52 or 60. |
| `variant` | `'plain' \| 'glass'` | `'plain'` | A glass panel that lies on the page, or a pane that floats over what is behind it. |
| `marks` | `'fill' \| 'check'` | `'fill'` | How a chosen row is told: its ground, or a check at its end, as in the lists that open. |
| `empty` | `ReactNode` | `'Nothing here'` | Shown while there are no options. |
| `disabled` | `boolean` | `false` | Dimmed and not interactive. |
| `readOnly` | `boolean` | `false` | It can be moved through and not changed. |
| `required` | `boolean` | `false` | The form is not sent without a value. |
| `name` | `string` | — | Submits the value, or each of them, under this name; a GlassField's `name` does it too. |
| `form` | `string` | — | The id of a form elsewhere on the page. |
| `className` | `string` | — | On the panel: its width (that of what it stands in by default), its height, its corners. |
| `…` | `div props` | — | Every other native prop goes to the list: `aria-label`, `onDoubleClick`… |

## Accessibility

- The WAI-ARIA listbox pattern: a `listbox` of `option`s in named groups. Name it with an `aria-label` or a GlassField's label.
- One tab stop. Arrow keys, Home, End, Page Up and Page Down move, typing goes to the option that begins so, and disabled ones are skipped. With `multiple`, Shift with an arrow key reaches on and ⌘A or Ctrl+A takes all.
- What `trailing` holds is only read: put nothing to press in a row.
- With reduced motion the highlight does not travel. Without WebGL2 the glass is a plain frosted panel.

Source: https://liquidglass.onemorethink.dev/docs/listbox
