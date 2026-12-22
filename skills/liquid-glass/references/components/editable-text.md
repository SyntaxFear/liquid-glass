<!-- Generated from src/docs/content.ts by scripts/ai-files.ts. Do not edit by hand. -->

# GlassEditableText

> Text on the page that becomes a field where it stands: the name of a board, a heading, a note. Press it, and Input's glass comes in round the very same letters.

```tsx
'use client'

import { useState } from 'react'

import { GlassEditableText } from '@/components/liquid-glass/glass-editable-text'

const COLS = 13
const ROWS = 7

/** 1 around the middle of the grid, falling to 0 at its edge. */
const fade = (col: number, row: number) => {
  const distance = Math.hypot((col - (COLS - 1) / 2) / (COLS / 2), (row - (ROWS - 1) / 2) / (ROWS / 2))
  return Math.min(1, Math.max(0, (1 - distance) / 0.45))
}

// Press the title: the glass comes in round the letters, and none of them moves. Write, and Enter saves it,
// Escape puts back what there was. The line under it is one of its own, and may be empty.
// Behind them, only the Press demo's fine grid on the page's own colour: plain DOM, every cell draws its own
// top and left line, fainter towards the edge.
export default function Demo() {
  const [name, setName] = useState('Weekend in Lisbon')
  return (
    <div className="relative isolate flex h-[18rem] w-full max-w-xl items-center justify-center">
      <div aria-hidden className="absolute top-1/2 left-1/2 -z-10 grid -translate-x-1/2 -translate-y-1/2 grid-cols-[repeat(13,40px)]">
        {Array.from({ length: COLS * ROWS }, (_, i) => (
          <span key={i} className="relative size-10" style={{ opacity: fade(i % COLS, Math.floor(i / COLS)) }}>
            <span className="absolute inset-x-0 top-0 h-px bg-black/10 dark:bg-white/10" />
            <span className="absolute inset-y-0 left-0 w-px bg-black/10 dark:bg-white/10" />
          </span>
        ))}
      </div>
      <div className="flex w-80 max-w-full flex-col gap-3">
        <GlassEditableText as="h2" label="Trip name" required value={name} onSave={setName} className="text-3xl font-semibold tracking-tight text-neutral-900 dark:text-white" />
        <GlassEditableText as="p" label="Description" placeholder="Add a description" defaultValue="Four days, two trams, one long lunch." className="text-[15px] leading-6 text-neutral-600 dark:text-neutral-400" />
      </div>
    </div>
  )
}
```

**Use it for**

- A name that is read all day and changed now and then: of a list, a file, a trip.
- A line or a note that should not look like a form.

**Not for**

- Something a form asks for: use Input or Textarea, in a Field.
- Text with headings, lists and links: use Rich Text Editor.
- A choice from a list: use Select.

```bash
npx shadcn@4.24.1 add https://liquidglass.onemorethink.dev/r/editable-text.json
```

> The glass and the message are Input's, which is built on UI SDK, so Editable Text needs `@ui-sdk/core` and `@ui-sdk/react`. The install command adds them at the exact version this was built on: UI SDK is in beta and its API may still change.

## Usage

```tsx
import { GlassEditableText } from '@/components/liquid-glass/glass-editable-text'

<GlassEditableText
  as="h1"
  label="Board name"
  required
  className="text-3xl font-semibold tracking-tight"
  value={board.name}
  onSave={(name) => renameBoard(board.id, name)}
/>
```

The font, the size and the colour are your classes, on the element you name with `as`; the component brings no look of its own to the text. The field lies over it in the same font and on the same lines, and the caret is where you pressed. Enter saves, Escape puts back what there was, and going somewhere else saves too, unless `submitOnBlur` is false.

It keeps 28 px at its end for the pencil, so nothing moves when that comes; centred text has the same room on both sides. On a touch screen the pencil is always there. Give text that will be written on an iPhone 16 px or more: Safari zooms the page in on a smaller field.

## Examples

### A server that may refuse

```tsx
'use client'

import { useState } from 'react'

import { GlassEditableText } from '@/components/liquid-glass/glass-editable-text'

const start = [
  { id: 1, name: 'Tickets', count: 4 },
  { id: 2, name: 'Places to stay', count: 7 },
  { id: 3, name: 'Packing', count: 12 },
]

/** What your server would do: it takes a moment, and refuses a name that is there already. */
const rename = (names: string[], next: string) =>
  new Promise<void>((done, refuse) => setTimeout(() => (names.includes(next) ? refuse(new Error(`There is a “${next}” already`)) : done()), 1200))

// Rename a list: the new name is there at once, and a spinner turns until the server has it. Now call one
// “Packing”: it is refused, the old name comes back with a shake, and the message says why. Press it again
// and what you wrote is still in the field.
export default function Demo() {
  const [lists, setLists] = useState(start)
  return (
    <ul className="flex w-full max-w-xs flex-col gap-5 text-neutral-900 dark:text-white">
      {lists.map(({ id, name, count }) => (
        <li key={id} className="flex items-baseline justify-between gap-4">
          <GlassEditableText
            label="List name"
            required
            className="min-w-0 text-lg leading-7 font-medium"
            value={name}
            onSave={async (next) => {
              await rename(lists.filter((list) => list.id !== id).map((list) => list.name), next)
              setLists((was) => was.map((list) => (list.id === id ? { ...list, name: next } : list)))
            }}
            errorLabel={(error) => (error as Error).message}
          />
          <span className="text-sm text-neutral-600 tabular-nums dark:text-neutral-400">{count}</span>
        </li>
      ))}
    </ul>
  )
}
```

Return a Promise from `onSave` and the new text shows at once, with a spinner in the pencil's place until it settles. If it fails, the old text comes back with Input's shake, and its message says why (`errorLabel`). What was written is not lost: it is in the field when the text is pressed again. Have your own `value` changed by the time the Promise is done.

### From a menu, and with lines

```tsx
'use client'

import { HugeiconsIcon } from '@hugeicons/react'
import { Delete02Icon, Edit02Icon, MoreHorizontalIcon } from '@hugeicons/core-free-icons'
import { useState } from 'react'

import { GlassEditableText } from '@/components/liquid-glass/glass-editable-text'
import { GlassMenu, GlassMenuContent, GlassMenuItem, GlassMenuTrigger } from '@/components/liquid-glass/glass-menu'

// `editing` opens it from somewhere else: take Rename in the menu, and the whole name is marked, ready
// for another. The note under it has lines: Enter is a new one, ⌘ or Ctrl with Enter saves.
export default function Demo() {
  const [name, setName] = useState('Ferry to Naxos')
  const [renaming, setRenaming] = useState(false)
  return (
    <div className="flex min-h-[20rem] w-full max-w-sm flex-col gap-3 text-neutral-900 dark:text-white">
      <div className="flex items-center justify-between gap-4">
        <GlassEditableText as="h3" label="Name" required className="min-w-0 text-2xl leading-8 font-semibold tracking-tight" value={name} onSave={setName} editing={renaming} onEditingChange={setRenaming} />
        <GlassMenu>
          <GlassMenuTrigger aria-label={`More about ${name}`} className="h-10! w-10 px-0!">
            <HugeiconsIcon icon={MoreHorizontalIcon} />
          </GlassMenuTrigger>
          <GlassMenuContent align="end">
            <GlassMenuItem onSelect={() => setRenaming(true)}>
              <HugeiconsIcon icon={Edit02Icon} />
              Rename
            </GlassMenuItem>
            <GlassMenuItem destructive>
              <HugeiconsIcon icon={Delete02Icon} />
              Delete
            </GlassMenuItem>
          </GlassMenuContent>
        </GlassMenu>
      </div>
      <GlassEditableText
        as="p"
        multiline
        label="Note"
        placeholder="Add a note"
        className="text-[15px] leading-6 text-neutral-600 dark:text-neutral-400"
        defaultValue={'Leaves at 07:25 from gate E7.\nMateo has the tickets, Yuki the biscuits.'}
      />
    </div>
  )
}
```

This example also uses Menu and Hugeicons:

```bash
npm install @hugeicons/core-free-icons @hugeicons/react
npx shadcn@4.24.1 add https://liquidglass.onemorethink.dev/r/menu.json
```

`editing` opens it from somewhere else, and the whole text is marked then, ready for another. With `multiline` Enter is a new line, and ⌘ or Ctrl with Enter saves; the glass takes the height of the text as it is written.

## API reference

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value / defaultValue / onValueChange` | `string` | `''` | The text. `onValueChange` runs once it is saved. |
| `onSave` | `(value: string) => unknown` | — | Saves the new text; not called when nothing has changed. A Promise shows a spinner until it settles, and one that fails brings the old text back. |
| `as` | `'h1' … 'h6' \| 'p' \| 'div' \| 'span'` | `'span'` | The element the text is. |
| `multiline` | `boolean` | `false` | Room for more than one line. |
| `submitOnBlur` | `boolean` | `true` | Whether going somewhere else saves. `false` puts the old text back. |
| `required` | `boolean` | `false` | An empty text is not taken: the field shakes and stays. |
| `maxLength` | `number` | — | The most letters it takes. |
| `placeholder` | `string` | `'Add text'` | Stands there quietly while there is no text. |
| `editing / defaultEditing / onEditingChange` | `boolean` | `false` | Whether it is being written. |
| `disabled` | `boolean` | `false` | It is text and nothing more: no pencil, and a press does nothing. |
| `label` | `string` | `'Text'` | What the text is, for a screen reader in the field: `Board name`. |
| `editLabel` | `string` | `'Edit'` | The pencil's name, read out before the text. |
| `pendingLabel` | `string` | `'Saving'` | What a screen reader says while it is being saved. |
| `errorLabel` | `string \| (error) => string` | `'Could not save'` | The message when saving fails, or a function that makes one from what `onSave` threw. |
| `className` | `string` | — | On the element: its font, its size, its colour, its width. |
| `…` | `HTML` | — | Every other native prop goes to the element. |

## Accessibility

- A heading stays a heading: its text is plain text that can be marked and copied, and beside it stands a button, “Edit Weekend in Lisbon”.
- Tab reaches the pencil, Enter, Space or F2 opens the field with the text marked, and after Enter or Escape the focus is on the pencil again.
- In a dialog Escape leaves the field and not the dialog.
- While it is saved the element is `aria-busy`, and a message about a failure is read out at once.
- With reduced motion the glass fades in where it stands and nothing shakes. Without WebGL2 it is a plain frosted field.

Source: https://liquidglass.onemorethink.dev/docs/editable-text
