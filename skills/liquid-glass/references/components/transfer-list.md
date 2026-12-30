<!-- Generated from src/docs/content.ts by scripts/ai-files.ts. Do not edit by hand. -->

# GlassTransferList

> Two lists side by side: what there is, and what has been taken from it. Tick some, press the arrow, and they go over.

```tsx
'use client'

import { GlassTransferList } from '@/components/liquid-glass/glass-transfer-list'

const COLS = 13
const ROWS = 11

/** 1 around the middle of the grid, falling to 0 at its edge. */
const fade = (col: number, row: number) => {
  const distance = Math.hypot((col - (COLS - 1) / 2) / (COLS / 2), (row - (ROWS - 1) / 2) / (ROWS / 2))
  return Math.min(1, Math.max(0, (1 - distance) / 0.45))
}

const things = ['Projector', 'Whiteboard', 'Microphone', 'Camera', 'Coffee', 'Tea', 'Water', 'Fruit', 'Paper and pens', 'Name badges'].map((label) => ({ value: label, label }))

// Tick a few and press the arrow: they go over, and stand among the others in their own order. A double
// press sends one alone, and the box over a list ticks all of it.
// Behind it, only the Press demo's fine grid on the page's own colour: plain DOM, every cell draws its
// own top and left line, fainter towards the edge.
export default function Demo() {
  return (
    <div className="relative isolate flex min-h-[26rem] w-full max-w-xl items-center justify-center">
      <div aria-hidden className="absolute top-1/2 left-1/2 -z-10 grid -translate-x-1/2 -translate-y-1/2 grid-cols-[repeat(13,40px)]">
        {Array.from({ length: COLS * ROWS }, (_, i) => (
          <span key={i} className="relative size-10" style={{ opacity: fade(i % COLS, Math.floor(i / COLS)) }}>
            <span className="absolute inset-x-0 top-0 h-px bg-black/10 dark:bg-white/10" />
            <span className="absolute inset-y-0 left-0 w-px bg-black/10 dark:bg-white/10" />
          </span>
        ))}
      </div>
      <GlassTransferList aria-label="For the room" options={things} defaultValue={['Coffee', 'Tea', 'Water']} toLabel="In the room" />
    </div>
  )
}
```

**Use it for**

- Taking a good number from many, where what was taken should be seen by itself: people for a team, columns for a report.
- Rights, features or channels that somebody has or has not.

**Not for**

- A few of a few: use Checkbox, or Listbox with `multiple`.
- Little room: use Multi Select.
- Putting things in an order: use Sortable List.

```bash
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/transfer-list.json
```

> The lists come from UI SDK, so Transfer List needs `@ui-sdk/core` and `@ui-sdk/react`. The install command adds them at the exact version this was built on: UI SDK is in beta and its API may still change.

## Usage

```tsx
import { GlassTransferList } from '@/components/liquid-glass/glass-transfer-list'

<GlassTransferList
  aria-label="Columns of the report"
  options={[
    { value: 'name', label: 'Name' },
    { value: 'city', label: 'City' },
    { value: 'total', label: 'Total' },
  ]}
  value={columns}
  onValueChange={setColumns}
/>
```

`value` is what is in the second list, in the order of `options`: that is the order on both sides, so what is sent back stands where it stood. An option with `disabled` stays on its side.

A press ticks a row, and the arrow takes all that are ticked over. A double press sends one alone. The box over a list ticks all that it shows.

## Examples

### In a form, with a filter

```tsx
'use client'

import { useState } from 'react'

import { GlassAvatar } from '@/components/liquid-glass/glass-avatar'
import { GlassField, GlassFieldError, GlassFieldHint, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { GlassForm, GlassFormSubmit } from '@/components/liquid-glass/glass-form'
import { GlassTransferList } from '@/components/liquid-glass/glass-transfer-list'

const people = [
  { name: 'Ana Beridze', does: 'Design', away: false },
  { name: 'Chidi Okafor', does: 'Design', away: false },
  { name: 'Farah Aziz', does: 'Design', away: true },
  { name: 'Ingrid Dahl', does: 'Engineering', away: false },
  { name: 'Kwame Mensah', does: 'Engineering', away: false },
  { name: 'Lucía Ortega', does: 'Engineering', away: false },
  { name: 'Mateo Silva', does: 'Engineering', away: false },
  { name: 'Mei Chen', does: 'Support', away: false },
  { name: 'Yuki Tanaka', does: 'Support', away: false },
].map(({ name, does, away }) => ({ value: name, label: name, group: does, disabled: away, trailing: away ? 'Away' : undefined, icon: <GlassAvatar name={name} size="xs" aria-hidden /> }))

// Write "an" in the first field, tick who is left, and press the arrow. Farah is away and stays where
// they are. The form asks for one at least: send it with nobody in the team, and it says so.
export default function Demo() {
  const [team, setTeam] = useState<string[]>([])
  return (
    <GlassForm className="max-w-xl" onSubmit={() => new Promise((done) => setTimeout(done, 800))}>
      <GlassField name="team">
        <GlassFieldLabel>Team for the spring release</GlassFieldLabel>
        <GlassTransferList options={people} value={team} onValueChange={setTeam} fromLabel="Everybody" toLabel="Team" filterable required size="sm" empty="Nobody yet" />
        <GlassFieldHint>They get a letter once you save.</GlassFieldHint>
        <GlassFieldError match="valueMissing">Take one person at least.</GlassFieldError>
      </GlassField>
      <GlassFormSubmit pendingLabel="Saving" successLabel="Saved" className="self-end">
        Save
      </GlassFormSubmit>
    </GlassForm>
  )
}
```

This example also uses Avatar and Form:

```bash
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/avatar.json https://liquidglasskit.vercel.app/r/form.json
```

With `filterable` each list has a field over it. What it hides stays ticked, and goes along. In a Field the whole has its label, its name and its message; a form gets one entry for each that was taken.

## API reference

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `options` | `GlassListboxOption[]` | — | All there is, as in Listbox: `value`, `label`, and if you like `description`, `icon`, `trailing`, `group`, `disabled`. |
| `value / defaultValue` | `string[]` | — | What is in the second list. |
| `onValueChange` | `(value: string[]) => void` | — | Runs with what is in it now. |
| `fromLabel / toLabel` | `string` | `'Available' / 'Chosen'` | The names of the two lists. |
| `filterable` | `boolean` | `false` | A field over each list: only what has every word in it is shown. |
| `size` | `'sm' \| 'md' \| 'lg'` | `'md'` | Rows of 32, 40 or 48 px. |
| `name / form / required` | `string / string / boolean` | — | For a form, as on any field. By default the name of the Field around it. |
| `disabled / readOnly` | `boolean` | `false` | Turned off, or only to be read. |
| `empty` | `ReactNode` | `'Nothing here'` | Shown in a list with nothing in it. |
| `addLabel / removeLabel` | `string` | `'Add' / 'Remove'` | The accessible names of the arrows. |
| `filterLabel / clearFilterLabel / selectAllLabel` | `string` | `'Filter' / 'Clear the filter' / 'Select all'` | The words of the fields and of the boxes. |
| `countLabel` | `(ticked, all) => string` | — | Beside a list's name: `6`, or `2 of 6` while some are ticked. |
| `movedLabel` | `(count, list) => string` | — | What a screen reader hears once some have gone over: `2 moved to Chosen`. |
| `noMatchLabel` | `(filter) => string` | — | Where nothing matches the filter. |
| `className` | `string` | — | On the whole: its width (that of its place by default) and its height (`h-96`); the lists are 15rem high by default. In a Dialog give it a height: one above the other they are over 510 px, more than a low window has. |
| `ref` | `Ref<HTMLDivElement>` | — | The whole. |
| `…` | `div props` | — | Every other native prop goes to the whole: `aria-label`, `id`, `data-*`… |

## Accessibility

- It is a group with its name, and in it two lists with theirs. Name it with `aria-label`, or by a Field.
- In a list the arrow keys move and Space ticks; Tab goes on to the arrows. The arrow that was pressed keeps the focus.
- What has gone over is said once: 2 moved to Chosen.
- Send a form that asks for one at least with none, and the focus goes to the first list.
- With reduced motion rows are at their places at once. Without WebGL2 the panes and the arrows are frosted ones.

Source: https://liquidglasskit.vercel.app/docs/transfer-list
