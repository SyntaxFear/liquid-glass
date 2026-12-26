<!-- Generated from src/docs/content.ts by scripts/ai-files.ts. Do not edit by hand. -->

# GlassChip

> A short word in a capsule that marks a thing or narrows a list. Press one that filters and it fills with blue as a check draws in; take one away and the ones after it slide into its place.

```tsx
'use client'

import { useState } from 'react'

import { GlassChip, GlassChipGroup } from '@/components/liquid-glass/glass-chip'

const stays = [
  { name: 'Harbour House', has: ['By the water', 'Breakfast', 'Parking'] },
  { name: 'Pine Lodge', has: ['Dogs welcome', 'Parking', 'Fireplace'] },
  { name: 'The Old Mill', has: ['By the water', 'Dogs welcome', 'Breakfast', 'Fireplace'] },
  { name: 'Studio Nine', has: ['Breakfast', 'Late check-in'] },
  { name: 'Cliff Cabin', has: ['By the water', 'Dogs welcome', 'Late check-in', 'Parking'] },
]
const filters = ['By the water', 'Dogs welcome', 'Breakfast', 'Parking', 'Fireplace', 'Late check-in']

// Press a few: each fills with blue as its check draws in, and the stays below are the ones that
// have them all. The word steps aside for the check, so the chip keeps its width and the row never
// breaks anew. From the keyboard the row is one stop: Tab, then the arrow keys and Space.
export default function Demo() {
  const [chosen, setChosen] = useState(['By the water'])
  const found = stays.filter((stay) => chosen.every((filter) => stay.has.includes(filter)))
  return (
    <div className="flex w-full max-w-sm flex-col gap-5">
      <GlassChipGroup aria-label="Filter the stays" size="lg">
        {filters.map((filter) => (
          <GlassChip key={filter} pressed={chosen.includes(filter)} onPressedChange={(on) => setChosen((was) => (on ? [...was, filter] : was.filter((other) => other !== filter)))}>
            {filter}
          </GlassChip>
        ))}
      </GlassChipGroup>
      <div className="min-h-16 text-sm leading-5" aria-live="polite">
        <p className="font-medium text-neutral-900 dark:text-white">
          {found.length} of {stays.length} stays
        </p>
        <p className="mt-0.5 text-neutral-600 dark:text-neutral-400">{found.map((stay) => stay.name).join(', ') || 'None has all of these.'}</p>
      </div>
    </div>
  )
}
```

**Use it for**

- The state of a thing in a list: Paid, Waiting, Draft.
- Filters that can be on together, shown side by side.
- What has been chosen or typed, each with a way to take it off.

**Not for**

- Something that happens when it is pressed: use Button.
- News that should catch the eye: use Badge, whose text flows.
- One of a few views, where one is always chosen: use Tabs.

```bash
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/chip.json
```

## Usage

```tsx
import { GlassChip, GlassChipGroup } from '@/components/liquid-glass/glass-chip'

<GlassChip tone="green" dot>Paid</GlassChip>

<GlassChipGroup aria-label="Filter the stays">
  <GlassChip defaultPressed>By the water</GlassChip>
  <GlassChip pressed={dogs} onPressedChange={setDogs}>Dogs welcome</GlassChip>
</GlassChipGroup>

<GlassChipGroup aria-label="Invited">
  {people.map((name) => (
    <GlassChip key={name} onRemove={() => take(name)}>{name}</GlassChip>
  ))}
</GlassChipGroup>
```

A chip is what you give it: `pressed`, `defaultPressed` or `onPressedChange` make it a button that stays down, `onClick` alone a plain button, `onRemove` gives it a button that takes it away, and with none of them it only marks. The check draws in over 250 ms, as Checkbox's does, in the room the word leaves it, or in the place of the dot or the icon.

## Examples

### Taken away

```tsx
'use client'

import { useState } from 'react'

import { GlassAvatar } from '@/components/liquid-glass/glass-avatar'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassChip, GlassChipGroup } from '@/components/liquid-glass/glass-chip'

const people = ['Ana Beridze', 'Kofi Mensah', 'Yuki Tanaka', 'Mateo Silva', 'Priya Nair', 'Omar Haddad']

// Take someone off the list: the chip shrinks away and the ones after it slide into its place,
// from the next line too. Press several fast, or use Delete from the keyboard. Reset puts them back.
export default function Demo() {
  const [invited, setInvited] = useState(people)
  return (
    <div className="flex w-full max-w-sm flex-col gap-4">
      <div className="flex items-center justify-between">
        <p className="text-sm font-medium text-neutral-900 dark:text-white">Invited, {invited.length}</p>
        <GlassButton size="sm" onClick={() => setInvited(people)} disabled={invited.length === people.length}>
          Reset
        </GlassButton>
      </div>
      <GlassChipGroup aria-label="Invited" className="min-h-[100px] content-start">
        {invited.map((name) => (
          <GlassChip key={name} icon={<GlassAvatar size="xs" name={name} aria-hidden />} onRemove={() => setInvited((was) => was.filter((other) => other !== name))}>
            {name}
          </GlassChip>
        ))}
      </GlassChipGroup>
    </div>
  )
}
```

This example also uses Avatar and Button:

```bash
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/avatar.json https://liquidglasskit.vercel.app/r/button.json
```

Take the chip out of your list at once; the group does the rest. The chip shrinks away in 150 ms and the ones after it slide into its place, from the next line too, whoever took it away: its own button, Delete on the keyboard or a "Clear all" of yours. Outside a GlassChipGroup it is simply gone.

### Chips that only mark

```tsx
import { HugeiconsIcon } from '@hugeicons/react'
import { Clock01Icon, Tag01Icon } from '@hugeicons/core-free-icons'

import { GlassChip } from '@/components/liquid-glass/glass-chip'

const orders = [
  { id: '#2041', chip: <GlassChip tone="green" dot>Paid</GlassChip> },
  { id: '#2042', chip: <GlassChip tone="orange" icon={<HugeiconsIcon icon={Clock01Icon} strokeWidth={2} />}>Waiting</GlassChip> },
  { id: '#2043', chip: <GlassChip tone="red" dot>Refused</GlassChip> },
  { id: '#2044', chip: <GlassChip tone="blue" dot>Sent</GlassChip> },
  { id: '#2045', chip: <GlassChip icon={<HugeiconsIcon icon={Tag01Icon} strokeWidth={2} />}>Draft</GlassChip> },
]

// Chips that only mark: a tone, with a dot or an icon so the colour is not all that tells them
// apart. Under them, the three sizes.
export default function Demo() {
  return (
    <div className="flex w-full max-w-xs flex-col gap-6">
      <ul className="flex flex-col gap-2.5">
        {orders.map(({ id, chip }) => (
          <li key={id} className="flex items-center justify-between text-sm text-neutral-900 tabular-nums dark:text-white">
            Order {id}
            {chip}
          </li>
        ))}
      </ul>
      <div className="flex items-center justify-center gap-2">
        {(['sm', 'md', 'lg'] as const).map((size) => (
          <GlassChip key={size} size={size} tone="blue">
            {{ sm: '24 px', md: '28 px', lg: '32 px' }[size]}
          </GlassChip>
        ))}
      </div>
    </div>
  )
}
```

This example also uses Hugeicons:

```bash
npm install @hugeicons/core-free-icons @hugeicons/react
```

The tones are Apple's system colours as a quiet ground, with words dark enough to read. Give a tone a dot or an icon too, or a word that says it: colour alone is not seen by everyone.

## API reference

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `tone` | `'neutral' \| 'blue' \| 'green' \| 'orange' \| 'red'` | `'neutral'` | The colour of a chip that marks. |
| `size` | `'sm' \| 'md' \| 'lg'` | `'md'` | 24, 28 or 32 px tall. In a group, the group's, unless it has its own. |
| `dot` | `boolean` | `false` | A dot in the tone's colour before the word. |
| `icon` | `ReactNode` | — | An icon before the word, or an Avatar (`xs`; `sm` in an `lg` chip). |
| `pressed / defaultPressed` | `boolean` | — | Whether a chip that filters is on: yours to keep, or only what it starts with. |
| `onPressedChange` | `(pressed: boolean) => void` | — | Runs with the new state when it is pressed. |
| `onRemove` | `() => void` | — | Gives it a button that takes it away, and runs when that, Delete or Backspace is pressed. |
| `removeLabel` | `string` | `'Remove'` | What a screen reader says for that button, before the chip's own words. Write it in the page's language. |
| `tabStop` | `boolean` | `true` | Whether Tab reaches the remove button. `false` in a field with keys of its own for its chips. |
| `disabled` | `boolean` | `false` | It cannot be pressed or taken away. |
| `className` | `string` | — | Corners or a colour of your own (`rounded-lg`, `bg-*`). A chip that is on is always blue. |
| `GlassChipGroup size` | `'sm' \| 'md' \| 'lg'` | `'md'` | The size of the chips in it. `gap-*` in its `className` sets the space between them, 8 px by default. |

## Accessibility

- A chip that filters is a native button with `aria-pressed`: Space and Enter turn it. The one that takes it away says what it takes: "Remove Lisbon". It is 16 px to see and 24 to press.
- A group is one tab stop, and a toolbar to a screen reader where its chips can be pressed: the arrow keys, Home and End move along it. Give it an `aria-label`.
- When the chip with the focus is taken away, the one in its place has the focus.
- With reduced motion chips change, come and go where they stand.

Source: https://liquidglasskit.vercel.app/docs/chip
