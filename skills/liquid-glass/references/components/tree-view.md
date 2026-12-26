<!-- Generated from src/docs/content.ts by scripts/ai-files.ts. Do not edit by hand. -->

# GlassTreeView

> Things inside things: the folders of a project, the parts of an outline. Folders open by height under a chevron that turns, and a flat highlight slides to the row you choose.

```tsx
import { HugeiconsIcon } from '@hugeicons/react'
import { File01Icon, Folder01Icon, FolderOpenIcon, Image01Icon, Pdf01Icon } from '@hugeicons/core-free-icons'

import { GlassTreeView } from '@/components/liquid-glass/glass-tree-view'

const folder = { icon: <HugeiconsIcon icon={Folder01Icon} />, openIcon: <HugeiconsIcon icon={FolderOpenIcon} /> }
const pdf = <HugeiconsIcon icon={Pdf01Icon} />
const image = <HugeiconsIcon icon={Image01Icon} />
const text = <HugeiconsIcon icon={File01Icon} />

const files = [
  {
    value: 'lisbon',
    label: 'Lisbon',
    ...folder,
    children: [
      {
        value: 'tickets',
        label: 'Tickets',
        ...folder,
        children: [
          { value: 'outbound', label: 'Outbound.pdf', icon: pdf },
          { value: 'return', label: 'Return.pdf', icon: pdf },
        ],
      },
      {
        value: 'photos',
        label: 'Photos',
        ...folder,
        trailing: 3,
        children: [
          { value: 'tram', label: 'Tram 28.jpg', icon: image },
          { value: 'pier', label: 'Pier at dusk.jpg', icon: image },
          { value: 'tiles', label: 'Blue tiles.jpg', icon: image },
        ],
      },
      { value: 'packing', label: 'Packing list.md', icon: text },
    ],
  },
  {
    value: 'porto',
    label: 'Porto',
    ...folder,
    children: [
      { value: 'cellars', label: 'Cellars to visit.md', icon: text },
      { value: 'bridge', label: 'Bridge.jpg', icon: image },
    ],
  },
  { value: 'budget', label: 'Budget.md', icon: text },
]

// Press a folder: its chevron turns, what is in it comes out from under it, and the highlight slides
// over. From the keyboard, ↑ and ↓ go from row to row, → opens a folder and ← shuts it, and typing
// "bu" goes to Budget.
export default function Demo() {
  return <GlassTreeView aria-label="Trips" items={files} defaultExpanded={['lisbon', 'tickets']} defaultValue="outbound" className="h-88 w-64" />
}
```

**Use it for**

- Files in folders, the chapters of a book, the teams of a company: things that hold others.
- Ticking whole groups at once and taking a few out again.

**Not for**

- One level only: use Listbox.
- Rows with several values each: use Table.
- Text that folds away under its heading: use Accordion.

```bash
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/tree-view.json
```

The code on this page also uses Hugeicons:

```bash
npm install @hugeicons/core-free-icons @hugeicons/react
```

> The behaviour (the keys, typing to an item, what is open, chosen and half on, the loading, focus, ARIA) comes from UI SDK's Tree, so Tree View needs `@ui-sdk/core` and `@ui-sdk/react`. The install command adds them at the exact version this was built on: UI SDK is in beta and its API may still change.

## Usage

```tsx
import { GlassTreeView } from '@/components/liquid-glass/glass-tree-view'

const [file, setFile] = useState<string | null>('budget')

<GlassTreeView
  aria-label="Files"
  items={[
    {
      value: 'trip',
      label: 'Trip to Lisbon',
      icon: <FolderIcon />,
      openIcon: <FolderOpenIcon />,
      children: [
        { value: 'packing', label: 'Packing list', icon: <FileIcon /> },
        { value: 'budget', label: 'Budget', icon: <FileIcon />, trailing: 3 },
      ],
    },
  ]}
  defaultExpanded={['trip']}
  value={file}
  onValueChange={setFile}
  className="h-80 w-64"
/>
```

An item with `children` is a folder; an empty list is an empty folder. A press on a folder chooses it and opens or shuts it; its chevron opens or shuts it and chooses nothing. With `multiple` it is a file list, as Listbox is: a press takes one alone, ⌘ or Ctrl adds and takes away, Shift takes all up to it.

## Examples

### Move and rename

```tsx
'use client'

import { useState } from 'react'

import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassTreeView, moveTreeItem, renameTreeItem } from '@/components/liquid-glass/glass-tree-view'

const outline = [
  {
    value: 'opening',
    label: 'Opening',
    children: [
      { value: 'harbour', label: 'The harbour at five' },
      { value: 'letter', label: 'A letter nobody signed' },
    ],
  },
  {
    value: 'crossing',
    label: 'The crossing',
    children: [
      { value: 'storm', label: 'Storm' },
      { value: 'radio', label: 'What the radio said' },
    ],
  },
  { value: 'ending', label: 'Ending', children: [] },
  { value: 'cut', label: 'Scenes cut for now' },
]

// Drag a row (on a phone, hold it first): the line says where it would land, and further left it goes a
// level out; over the middle of a folder it goes into it. From the keyboard, Alt and Shift with the arrow
// keys move it, and F2 writes a new name. The button does it too, for those who have no F2.
export default function Demo() {
  const [items, setItems] = useState(outline)
  const [scene, setScene] = useState<string | null>('letter')
  const [renaming, setRenaming] = useState<string | null>(null)
  return (
    <div className="flex w-full max-w-72 flex-col items-center gap-4">
      <GlassTreeView
        aria-label="Outline"
        items={items}
        value={scene}
        onValueChange={setScene}
        defaultExpanded={['opening', 'crossing']}
        onMove={(value, to) => setItems(moveTreeItem(items, value, to))}
        onRename={(value, label) => setItems(renameTreeItem(items, value, label))}
        renaming={renaming}
        onRenamingChange={setRenaming}
        className="h-80"
      />
      <GlassButton size="sm" disabled={!scene} onClick={() => setRenaming(scene)}>
        Rename
      </GlassButton>
    </div>
  )
}
```

With `onMove` a row can be dragged; on a touch screen it is held first. A line says where it would land, a ring that it goes into a folder, and a shut folder opens if you wait over it. The items stay yours: `moveTreeItem` and `renameTreeItem` hand them back changed. One row moves at a time, with all that is in it.

### Boxes to tick

```tsx
'use client'

import { useState } from 'react'

import { GlassTreeView } from '@/components/liquid-glass/glass-tree-view'

const rooms = [
  {
    value: 'kitchen',
    label: 'Kitchen',
    children: [
      { value: 'walls', label: 'Paint the walls', trailing: '6 h' },
      { value: 'tiles', label: 'New tiles', trailing: '2 days' },
      { value: 'sink', label: 'Change the sink', trailing: '3 h' },
    ],
  },
  {
    value: 'bathroom',
    label: 'Bathroom',
    children: [
      { value: 'mirror', label: 'Hang the mirror', trailing: '1 h' },
      { value: 'shower', label: 'Seal the shower', trailing: '2 h' },
    ],
  },
  { value: 'balcony', label: 'Oil the balcony floor', trailing: '4 h' },
]

// `checkboxes` puts a box before each row. A press on a folder's box ticks all that is in it, and it is
// half on while only some of it is. The value lists what is ticked and holds nothing else: here, the jobs.
export default function Demo() {
  const [jobs, setJobs] = useState(['walls', 'sink', 'balcony'])
  return (
    <div className="flex w-full max-w-72 flex-col gap-3">
      <GlassTreeView aria-label="Jobs" multiple checkboxes items={rooms} value={jobs} onValueChange={setJobs} defaultExpanded={['kitchen', 'bathroom']} />
      <p aria-live="polite" className="px-5 text-[13px] text-neutral-600 dark:text-neutral-400">
        {jobs.length ? `${jobs.length} ${jobs.length === 1 ? 'job' : 'jobs'} for this month` : 'Nothing for this month'}
      </p>
    </div>
  )
}
```

`multiple` with `checkboxes`: a folder's box ticks all that is in it, and is half on while only some of it is. The value lists the items that are ticked and hold no others. A tree sends nothing with a form by itself: put the value in a hidden input there.

### Fetched as it opens

```tsx
'use client'

import { useRef } from 'react'

import { GlassTreeView } from '@/components/liquid-glass/glass-tree-view'

const offices = [
  { value: 'lagos', label: 'Lagos', trailing: 'Two teams', children: [] },
  { value: 'osaka', label: 'Osaka', trailing: 'One team', children: [] },
  { value: 'tbilisi', label: 'Tbilisi', trailing: 'New', children: [] },
]
const people: Record<string, string[]> = { lagos: ['Design', 'Support'], osaka: ['Hardware'], tbilisi: [], Design: ['Amara Okafor', 'Tunde Bello'], Support: ['Ngozi Eze'], Hardware: ['Haruto Sato', 'Yui Mori'] }

// What is in a folder is fetched the first time it opens (here it takes a second): press Lagos, then
// Design. Osaka fails once: it says so, and the next press tries again. In Tbilisi there is nobody yet.
export default function Demo() {
  const failed = useRef(false)
  const load = async (value: string) => {
    await new Promise((resolve) => setTimeout(resolve, 1000))
    if (value === 'osaka' && !failed.current) {
      failed.current = true
      throw new Error('Offline')
    }
    return people[value].map((label) => ({ value: label, label, ...(people[label] && { children: [] }) }))
  }
  return <GlassTreeView aria-label="Offices" items={offices} loadChildren={load} empty="Nobody yet" size="md" className="h-88 w-72" />
}
```

`loadChildren` runs the first time an empty folder opens. Give its items back and the tree keeps them, or put them in `items` yourself (do that where they can also be moved or renamed). If it fails, the row says so and the next press tries again.

## API reference

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `items` | `{ value; label; icon?; openIcon?; trailing?; children?; disabled? }[]` | — | The items, in order, each with what is in it. `openIcon` takes the icon's place while the folder is open; `trailing` is quiet text at the row's end. |
| `multiple` | `boolean` | `false` | Several can be chosen: the value is then an array. |
| `checkboxes` | `boolean` | `false` | With `multiple`: a box to tick before each item. |
| `value` | `string \| null, or string[]` | — | What is chosen (controlled). `null`: nothing. |
| `defaultValue` | `string \| null, or string[]` | — | What is chosen at first, when the tree keeps it itself. |
| `onValueChange` | `(value) => void` | — | Called with the new value. |
| `activation` | `'automatic' \| 'manual'` | `'automatic'` | `automatic`: the arrow keys choose as they go, and with `multiple` a press takes one alone. `manual`: they only move; Space, Enter or a press chooses, and with `multiple` adds or takes away. |
| `expanded / defaultExpanded / onExpandedChange` | `string[] / string[] / (expanded) => void` | — | The folders that are open: yours to control, or only at first. |
| `loadChildren` | `(value, { signal }) => Promise<items \| void>` | — | Fetches what is in an empty folder, the first time it opens. `signal` aborts if it is shut again meanwhile. |
| `onMove` | `(value, { parent, index }) => void` | — | Lets the rows be moved, and is called with where one is to go: into which folder (`null`: none), and its place there. |
| `onRename` | `(value, label) => void` | — | Lets the items be renamed with F2, and is called with the new name. |
| `renaming / onRenamingChange` | `string \| null / (value) => void` | — | The item whose name is being written, to begin it from a menu or a button of yours. |
| `size` | `'sm' \| 'md' \| 'lg'` | `'sm'` | Rows of 32, 40 or 48 px. |
| `variant` | `'plain' \| 'glass'` | `'plain'` | A glass panel that lies on the page, or a pane that floats over what is behind it. |
| `empty` | `ReactNode` | `'Nothing here'` | Shown in an open folder with nothing in it, and in a tree with no items. |
| `disabled` | `boolean` | `false` | Dimmed and not interactive. |
| `controller` | `TreeController` | — | `createTreeController()`: `expandAll`, `collapseAll`, `reveal(value)`… from elsewhere. |
| `renameLabel / errorLabel` | `string` | `'Name' / 'Not loaded'` | The accessible name of the field a name is written in, and the words beside a folder that could not be fetched. |
| `moveLabel` | `(label, { parent, position, total }) => string` | `'Storm, 2 of 5 in The crossing'` | What a screen reader hears once an item has moved. |
| `announcement` | `({ type, value, label }) => string \| null` | — | What a screen reader hears when a folder opens, shuts, loads or fails to: a few English words by default. |
| `className` | `string` | — | On the panel: its width (that of what it stands in by default), its height, its corners. |
| `…` | `div props` | — | Every other native prop goes to the tree: `aria-label`, `onDoubleClick`… |

## Accessibility

- The WAI-ARIA tree pattern: each item says its level, its place, and whether it is open and chosen or ticked. Name the tree with an `aria-label`.
- One tab stop. Up and down go from row to row, right opens a folder and then goes into it, left shuts it or goes out; Home, End, typing the first letters, and `*` to open all beside it. Space ticks a box.
- What can be dragged can be moved with Alt and Shift and the arrow keys: up and down among its own and past them, left out of the folder, right into the one above. F2 renames; Enter keeps the name and Escape does not.
- A touch screen has no F2, and not everyone can drag: offer both in a menu too, with `renaming` and `moveTreeItem`.
- With reduced motion folders open at once and no row or highlight travels. Without WebGL2 the glass is a plain frosted panel.

Source: https://liquidglasskit.vercel.app/docs/tree-view
