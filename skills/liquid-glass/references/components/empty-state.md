<!-- Generated from src/docs/content.ts by scripts/ai-files.ts. Do not edit by hand. -->

# GlassEmptyState

> Nothing here yet, and what to do about it: a mark on a disc of frosted glass that floats a little, a few words, and a button that puts the first thing there.

```tsx
import { GlassEmptyState, GlassEmptyStateAction } from '@/components/liquid-glass/glass-empty-state'

// What a page shows before there is anything on it: what will stand here, and the button that puts the
// first one there. The disc of glass floats, three px in six seconds: enough to say the page is alive.
export default function Demo() {
  return (
    <GlassEmptyState
      title="No trips yet"
      actions={
        <>
          <GlassEmptyStateAction>Plan a trip</GlassEmptyStateAction>
          <GlassEmptyStateAction variant="quiet">Import a booking</GlassEmptyStateAction>
        </>
      }
    >
      The ones you plan stand here, the next one first, with their tickets and the people who come along.
    </GlassEmptyState>
  )
}
```

**Use it for**

- A page, a list or a table before there is anything in it.
- A search that finds nothing, a list that did not load, a page without a connection.
- A list that is done, when that is good news.

**Not for**

- Something that is on its way: use Skeleton or Spinner.
- A failure beside things that are there: use Alert.

```bash
npx shadcn@4.24.1 add https://liquidglass.onemorethink.dev/r/empty-state.json
```

## Usage

```tsx
import { GlassEmptyState, GlassEmptyStateAction } from '@/components/liquid-glass/glass-empty-state'

<GlassEmptyState
  title="No trips yet"
  actions={
    <>
      <GlassEmptyStateAction onClick={plan}>Plan a trip</GlassEmptyStateAction>
      <GlassEmptyStateAction variant="quiet" asChild><a href="/import">Import a booking</a></GlassEmptyStateAction>
    </>
  }
>
  The ones you plan stand here, the next one first.
</GlassEmptyState>

// In a table, a card or an open list:
<GlassEmptyState size="sm" kind="search" title="Nothing matches" />
```

Say what will stand here, not only that there is nothing, and give one button that begins it. The words are always yours: the component brings none. The disc floats three px in six seconds, moved by the browser alone: the glass is not drawn again for it. The buttons are Buttons of the size of the whole, so it needs `@ui-sdk/core` and `@ui-sdk/react`, which Button is built on.

## Examples

### Five reasons

```tsx
'use client'

import { useState } from 'react'

import { GlassTabs } from '@/components/liquid-glass/glass-tabs'
import { GlassEmptyState, GlassEmptyStateAction, type GlassEmptyStateKind } from '@/components/liquid-glass/glass-empty-state'

const kinds = [
  { value: 'empty', label: 'Empty', title: 'No messages', text: 'When somebody writes to you, it is here.', action: 'Write one' },
  { value: 'search', label: 'Search', title: 'No stays in Omalo in January', text: 'The road is closed until May. Try another valley, or later dates.', action: 'Change the dates' },
  { value: 'error', label: 'Error', title: 'The list did not load', text: 'Something went wrong on our side. Your bookings are safe.', action: 'Try again' },
  { value: 'offline', label: 'Offline', title: 'You are offline', text: 'The tickets you have opened before are still in your bag.', action: 'Open the bag' },
  { value: 'done', label: 'Done', title: 'Everything is packed', text: 'Nothing is left on the list. The taxi comes at 6:40.', action: 'Show the list' },
] as const

// Five reasons to have nothing, each with its own mark and its own way of being said to a screen
// reader: a search that finds nothing is a status, an error interrupts.
export default function Demo() {
  const [kind, setKind] = useState<GlassEmptyStateKind>('search')
  const { title, text, action } = kinds.find(({ value }) => value === kind)!
  return (
    <div className="flex w-full flex-col items-center gap-2">
      <GlassTabs size="sm" options={kinds.map(({ value, label }) => ({ value, label }))} value={kind} onValueChange={setKind} aria-label="Why there is nothing" />
      <GlassEmptyState key={kind} kind={kind} title={title} actions={<GlassEmptyStateAction variant="quiet">{action}</GlassEmptyStateAction>}>
        {text}
      </GlassEmptyState>
    </div>
  )
}
```

This example also uses Tabs:

```bash
npx shadcn@4.24.1 add https://liquidglass.onemorethink.dev/r/tabs.json
```

### In a list

```tsx
'use client'

import { useState } from 'react'

import { GlassEmptyState, GlassEmptyStateAction } from '@/components/liquid-glass/glass-empty-state'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import { GlassPanel } from '@/components/liquid-glass/glass-panel'

const people = ['Ana Beridze', 'Mateo Silva', 'Ngozi Adeyemi', 'Yuki Tanaka']

// In a list: `size="sm"` is plain, takes the colour of the text around it and is no wider than it has
// to be. Write something that nobody is called, then clear it from there.
export default function Demo() {
  const [text, setText] = useState('Omar')
  const found = people.filter((name) => name.toLowerCase().includes(text.trim().toLowerCase()))
  return (
    <div className="flex w-full max-w-xs flex-col gap-3 text-neutral-900 dark:text-white">
      <GlassInput value={text} onValueChange={setText} placeholder="Find a guest" aria-label="Find a guest" className="w-full" />
      <GlassPanel className="flex h-49 flex-col px-4 text-sm">
        {found.length ? (
          <ul>
            {found.map((name) => (
              <li key={name} className="flex h-12 items-center border-b border-current/15 font-medium last:border-0">
                {name}
              </li>
            ))}
          </ul>
        ) : (
          <GlassEmptyState size="sm" kind="search" className="flex-1" title={`Nobody is called ${text}`} actions={<GlassEmptyStateAction variant="quiet" onClick={() => setText('')}>Show everybody</GlassEmptyStateAction>}>
            Only the guests of this trip are here.
          </GlassEmptyState>
        )}
      </GlassPanel>
    </div>
  )
}
```

This example also uses Card and Input:

```bash
npx shadcn@4.24.1 add https://liquidglass.onemorethink.dev/r/card.json https://liquidglass.onemorethink.dev/r/input.json
```

`size="sm"` stands in something: a card, a table, a list that has opened. It has no glass of its own, takes the colour of the text around it, and its buttons are soft pills, so it may lie on glass.

## API reference

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `kind` | `'empty' \| 'search' \| 'error' \| 'offline' \| 'done'` | `'empty'` | Why there is nothing. It brings the mark, and how a screen reader hears it. |
| `size` | `'sm' \| 'md' \| 'lg'` | `'md'` | In a card, a table or a list; in a part of a page; or a whole page. The disc is 40, 64 or 80 px. |
| `title` | `ReactNode` | — | What there is none of, in a few words. Give it a heading (`<h2>`) where it is one. |
| `children` | `ReactNode` | — | One or two lines more: why, or what will stand here. |
| `actions` | `ReactNode` | — | What to do about it: one `GlassEmptyStateAction`, and a `quiet` one beside it. |
| `icon` | `ReactNode` | — | An icon of yours on the disc, in place of the kind's mark. |
| `art` | `ReactNode` | — | A picture of yours in place of the disc. |
| `className` | `string` | — | On the whole of it: its room (`py-*`), its height. |
| `GlassEmptyStateAction variant` | `'solid' \| 'quiet'` | `'solid'` | The main one, in blue, or another way. |
| `GlassEmptyStateAction asChild` | `boolean` | `false` | Puts the button on your own link instead of a `<button>`. Every other prop is the button's. |

## Accessibility

- `search`, `offline` and `done` are a `status`, `error` is an `alert`, and `empty` is plain text of the page. A `role` of yours wins.
- The mark is only for the eye: the title says it in words.
- With reduced motion the disc is still; without WebGL2 it is a plain frosted one.

Source: https://liquidglass.onemorethink.dev/docs/empty-state
