<!-- Generated from src/docs/content.ts by scripts/ai-files.ts. Do not edit by hand. -->

# GlassDescriptionList

> Names and their values: an order, a booking, a profile. In one, two or three columns, by the room there is.

```tsx
import { GlassDescriptionItem, GlassDescriptionList } from '@/components/liquid-glass/glass-description-list'

// Names beside their values, a hairline between the rows. The booking and the address can be copied. The
// time of arrival is not known yet: a value that is not there is a dash, and is read out as one.
export default function Demo() {
  return (
    <GlassDescriptionList className="max-w-md">
      <GlassDescriptionItem label="Booking" copy>
        NX-4821
      </GlassDescriptionItem>
      <GlassDescriptionItem label="Guests">Ana Beridze, Kwame Mensah</GlassDescriptionItem>
      <GlassDescriptionItem label="Nights">3, from Friday 9 January</GlassDescriptionItem>
      <GlassDescriptionItem label="Arrives">{null}</GlassDescriptionItem>
      <GlassDescriptionItem label="Address" copy="Rua dos Remédios 42, 1100-441 Lisbon">
        Rua dos Remédios 42, Alfama
      </GlassDescriptionItem>
    </GlassDescriptionList>
  )
}
```

**Use it for**

- The facts about one thing: what was ordered, who is coming, where to.
- A profile or a setting that is read more often than changed.

**Not for**

- The same facts about many things: use Table.
- A form to fill in: use Field.
- Rows to press: use Item.

```bash
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/description-list.json
```

> The button that copies is GlassCopyButton, so Description List needs `@ui-sdk/core` and `@ui-sdk/react`. The install command adds them at the exact version this was built on: UI SDK is in beta and its API may still change.

## Usage

```tsx
import { GlassDescriptionItem, GlassDescriptionList } from '@/components/liquid-glass/glass-description-list'

<GlassDescriptionList>
  <GlassDescriptionItem label="Booking" copy>NX-4821</GlassDescriptionItem>
  <GlassDescriptionItem label="Guests">Ana, Kwame and Yuki</GlassDescriptionItem>
  <GlassDescriptionItem label="Arrives">{arrives}</GlassDescriptionItem>
</GlassDescriptionList>
```

In one column the names stand beside the values, and a row is 44 px. In two or three they stand above; `layout` says otherwise. `columns` is the most there are: three from 720 px of room, two from 480, one under that. The room is what is left inside the panel, 32 px less than its width. It goes by the width of the place, not of the window, and works before the script does.

`copy` puts a button at the end of the value: `true` copies its text, a string copies that. A value that is `null` or empty is the dash of the list (`empty`) and has no button.

## Examples

### Up to three columns

```tsx
import { GlassChip } from '@/components/liquid-glass/glass-chip'
import { GlassDescriptionItem, GlassDescriptionList } from '@/components/liquid-glass/glass-description-list'

// Three columns where there is room for them, two in a narrower place, one on a phone: make the window
// smaller. In more than one column the names stand above. The note has a row for itself (`wide`).
export default function Demo() {
  return (
    <GlassDescriptionList columns={3} className="max-w-3xl">
      <GlassDescriptionItem label="Status">
        <GlassChip size="sm" tone="green" dot>
          Paid
        </GlassChip>
      </GlassDescriptionItem>
      <GlassDescriptionItem label="Total">$1,480.00</GlassDescriptionItem>
      <GlassDescriptionItem label="Paid with">Visa 4821</GlassDescriptionItem>
      <GlassDescriptionItem label="Guest">Mateo Silva</GlassDescriptionItem>
      <GlassDescriptionItem label="Email" copy>
        mateo@tide.app
      </GlassDescriptionItem>
      <GlassDescriptionItem label="Phone" />
      <GlassDescriptionItem label="Note" wide>
        Two of us eat no meat, and one is afraid of dogs. We come with the last ferry on Friday, so please leave the key with the neighbour.
      </GlassDescriptionItem>
    </GlassDescriptionList>
  )
}
```

This example also uses Chip:

```bash
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/chip.json
```

An item with `wide` has the whole row, for a note or an address. Values may be anything: a chip, a link, a row of avatars.

### Values that change

```tsx
'use client'

import { useState } from 'react'

import { GlassCard } from '@/components/liquid-glass/glass-card'
import { GlassDescriptionItem, GlassDescriptionList } from '@/components/liquid-glass/glass-description-list'
import { GlassEditableText } from '@/components/liquid-glass/glass-editable-text'
import { GlassItemAction } from '@/components/liquid-glass/glass-item'

/** Stands in for a request to your server. */
const save = () => new Promise<void>((done) => setTimeout(done, 700))

// A profile on a card of glass. Press the name or the town: it becomes a field where it stands, and no
// row grows. The plan changes somewhere else, so it has a button at its end.
export default function Demo() {
  const [plan, setPlan] = useState('Solo')
  return (
    <div className="relative isolate flex h-[20rem] w-full max-w-xl items-center justify-center overflow-clip rounded-[28px] bg-[#f3d9c4] px-4 dark:bg-[#3a2a20]">
      <span aria-hidden className="absolute -top-16 -left-12 -z-10 size-64 rounded-full bg-[#e8836b] dark:bg-[#6a3529]" />
      <span aria-hidden className="absolute -right-10 -bottom-24 -z-10 size-72 rounded-full bg-[#6a8fd0] dark:bg-[#2f4677]" />
      <GlassCard className="w-full max-w-md px-5 py-1.5">
        <GlassDescriptionList variant="bare">
          <GlassDescriptionItem label="Name">
            <GlassEditableText label="Name" defaultValue="Yuki Tanaka" required onSave={save} />
          </GlassDescriptionItem>
          <GlassDescriptionItem label="Town">
            <GlassEditableText label="Town" placeholder="Add a town" onSave={save} />
          </GlassDescriptionItem>
          <GlassDescriptionItem label="Plan" action={<GlassItemAction onClick={() => setPlan(plan === 'Solo' ? 'Family' : 'Solo')}>Change</GlassItemAction>}>
            {plan}
          </GlassDescriptionItem>
          <GlassDescriptionItem label="With us since">March 2024</GlassDescriptionItem>
        </GlassDescriptionList>
      </GlassCard>
    </div>
  )
}
```

This example also uses Editable Text and Item:

```bash
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/editable-text.json https://liquidglasskit.vercel.app/r/item.json
```

A GlassEditableText in place of the text is written where it stands, and no row grows. What changes somewhere else has a button of yours in `action`. On a card of glass the list is `bare`.

## API reference

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `columns` | `1 \| 2 \| 3` | `1` | The most columns there are: two from 480 px of room, three from 720. |
| `layout` | `'beside' \| 'above'` | — | Where the names stand. Default: beside in one column, above in more. |
| `variant` | `'panel' \| 'bare'` | `'panel'` | On a GlassPanel of its own, or with nothing under it, for a card or a panel of yours. |
| `size` | `'sm' \| 'md' \| 'lg'` | `'md'` | Rows of 36, 44 or 52 px where the names stand beside; the text goes along. |
| `empty` | `ReactNode` | `'–'` | What stands for a value that is not there. |
| `emptyLabel` | `string` | `'None'` | What a screen reader says for it. |
| `className` | `string` | — | On the list: its width (that of its place by default), its room (`px-*`), its corners (`rounded-*`). |
| `GlassDescriptionItem label` | `ReactNode` | — | The name of the value. |
| `GlassDescriptionItem copy` | `boolean \| string` | `false` | A button that copies the value: `true` for one that is text, or the text to copy. |
| `GlassDescriptionItem copyLabel` | `string` | `'Copy'` | What that button is called, before the name of the value. |
| `GlassDescriptionItem action` | `ReactNode` | — | At the end of the value: a button of yours, such as Change. |
| `GlassDescriptionItem wide` | `boolean` | `false` | It has the whole row in a list of more than one column. |
| `…` | `dl / div props` | — | Every other native prop goes to the `<dl>`, or to the element around a name and its value. |

## Accessibility

- A real `<dl>`: each value is read with its name. Put a heading over it, or give it an `aria-label`.
- The dash is not read as a dash: a screen reader says `emptyLabel`.
- Each copy button is named after what it copies: "Copy Booking".
- Nothing in it moves. Without WebGL2 the panel is a plain frosted one.

Source: https://liquidglasskit.vercel.app/docs/description-list
