<!-- Generated from src/docs/content.ts by scripts/ai-files.ts. Do not edit by hand. -->

# GlassChoiceCard

> A choice that needs explaining, as a card with a name, a few words, a price or a picture. All of it can be pressed, and the blue edge of the chosen one goes over from the card before it.

```tsx
import { GlassChoiceCard, GlassChoiceCardGroup } from '@/components/liquid-glass/glass-choice-card'

// Press anywhere on a card: its well swells, and the blue edge goes over to it from the card that was
// chosen before. The arrow keys do the same, one after the other.
export default function Demo() {
  return (
    <GlassChoiceCardGroup aria-label="Delivery" defaultValue="standard" className="max-w-2xl">
      <GlassChoiceCard value="standard" title="Standard" trailing="Free" description="With you on Thursday or Friday." />
      <GlassChoiceCard value="express" title="Express" trailing="$12" description="Tomorrow before noon, with a text on the way." />
      <GlassChoiceCard value="pickup" title="Pick up" trailing="Free" description="Today from five, at the shop on Kiacheli Street." />
    </GlassChoiceCardGroup>
  )
}
```

**Use it for**

- Two to six choices that people weigh against each other: a plan, a delivery, a room.
- A choice best made by its picture (`media`).
- Extras of which any number can be taken (`multiple`).

**Not for**

- Choices that a word or two explain: use Radio Group, or Checkbox.
- More than fit on a screen: use Select or Listbox.
- A card that opens something: use Card with a link in it.

```bash
npx shadcn@4.24.1 add https://liquidglass.onemorethink.dev/r/choice-card.json
```

> The behaviour (one tab stop and the arrow keys, or a checkbox for each card, the form, the ARIA) comes from UI SDK's Radio Group and Checkbox Group, so Choice Card needs `@ui-sdk/core` and `@ui-sdk/react`. The install command adds them at the exact version this was built on: UI SDK is in beta and its API may still change.

## Usage

```tsx
import { GlassChoiceCard, GlassChoiceCardGroup } from '@/components/liquid-glass/glass-choice-card'

<GlassChoiceCardGroup aria-label="Delivery" name="delivery" defaultValue="standard">
  <GlassChoiceCard value="standard" title="Standard" trailing="Free" description="5 to 7 days" />
  <GlassChoiceCard value="express" title="Express" trailing="$12" description="Tomorrow before noon" />
</GlassChoiceCardGroup>
```

The cards stand side by side, as many of 200 px as fit, and those of one row are as tall as each other. The well in the corner is Radio Group's and swells wherever the card is pressed. Each card is a GlassPanel, frosted enough to read on.

## Examples

### With a picture

```tsx
import { GlassChoiceCard, GlassChoiceCardGroup } from '@/components/liquid-glass/glass-choice-card'
import { GlassField, GlassFieldLabel } from '@/components/liquid-glass/glass-field'

const line = 'rounded-full bg-current/15'
const block = 'rounded-[8px] bg-[#8ec5ff] dark:bg-[#1d4f86]'

const layouts = [
  {
    value: 'cover',
    title: 'Cover',
    description: 'One large picture first',
    picture: (
      <>
        <span className={`h-14 ${block}`} />
        <span className={`h-1.5 w-3/5 ${line}`} />
        <span className={`h-1.5 w-2/5 ${line}`} />
      </>
    ),
  },
  {
    value: 'columns',
    title: 'Columns',
    description: 'Text beside pictures',
    picture: (
      <span className="grid flex-1 grid-cols-2 gap-2">
        <span className="flex flex-col gap-2 pt-1">
          <span className={`h-1.5 ${line}`} />
          <span className={`h-1.5 w-4/5 ${line}`} />
          <span className={`h-1.5 ${line}`} />
          <span className={`h-1.5 w-3/5 ${line}`} />
        </span>
        <span className={block} />
      </span>
    ),
  },
  {
    value: 'grid',
    title: 'Grid',
    description: 'Many pictures, few words',
    picture: (
      <span className="grid flex-1 grid-cols-3 gap-2">
        {Array.from({ length: 6 }, (_, i) => (
          <span key={i} className={block} />
        ))}
      </span>
    ),
  },
]

// `media` is a picture over the words, from edge to edge: a photo, a drawing or, as here, a few plain
// shapes. The label of the field names the group.
export default function Demo() {
  return (
    <GlassField name="layout" className="max-w-2xl">
      <GlassFieldLabel>Start your journal with</GlassFieldLabel>
      <GlassChoiceCardGroup defaultValue="cover">
        {layouts.map(({ picture, ...layout }) => (
          <GlassChoiceCard key={layout.value} {...layout} media={<div className="flex h-28 flex-col gap-2 border-b border-current/15 bg-current/5 p-4">{picture}</div>} />
        ))}
      </GlassChoiceCardGroup>
    </GlassField>
  )
}
```

This example also uses Field:

```bash
npx shadcn@4.24.1 add https://liquidglass.onemorethink.dev/r/field.json
```

`media` stands over the words, as wide as the card and cut to its corners: an `<img>`, or anything you draw. Give the pictures of a group one height. In a GlassField the label names the group.

### Any number of them

```tsx
'use client'

import { useState } from 'react'

import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassChoiceCard, GlassChoiceCardGroup } from '@/components/liquid-glass/glass-choice-card'

const extras = [
  { value: 'guide', title: 'A guide', price: 90, description: 'All day, in English or Georgian.', parts: ['Up to six people', 'Knows the snow'] },
  { value: 'horse', title: 'A horse', price: 60, description: 'For the bags, or for tired legs.', parts: ['Carries 60 kg', 'With its owner'] },
  { value: 'lunch', title: 'Lunch at the hut', price: 18, description: 'Khachapuri, soup and tea at noon.', parts: ['Without meat too'] },
  { value: 'drone', title: 'A drone', price: 40, description: 'Not flying until the wind drops.', parts: ['Back on Saturday'], disabled: true },
]

// With `multiple` the wells are Checkbox's and every chosen card keeps an edge of its own: Tab goes from
// card to card, Space adds and takes away. What is in each is a list under the words (`children`).
export default function Demo() {
  const [chosen, setChosen] = useState<string[]>(['guide'])
  const total = extras.reduce((sum, { value, price }) => sum + (chosen.includes(value) ? price : 0), 0)
  return (
    <div className="flex w-full max-w-xl flex-col gap-4">
      <GlassChoiceCardGroup multiple aria-label="Extras for the walk" name="extras" value={chosen} onValueChange={setChosen}>
        {extras.map(({ value, title, price, description, parts, disabled }) => (
          <GlassChoiceCard key={value} value={value} title={title} trailing={`$${price}`} description={description} disabled={disabled}>
            <ul className="mt-3 list-disc space-y-1 ps-4 text-[13px] leading-5">
              {parts.map((part) => (
                <li key={part}>{part}</li>
              ))}
            </ul>
          </GlassChoiceCard>
        ))}
      </GlassChoiceCardGroup>
      <div className="flex items-center justify-between gap-4 ps-4">
        <span aria-live="polite" className="text-sm font-medium text-neutral-900 tabular-nums dark:text-white">
          ${total} more
        </span>
        <GlassButton material="tinted" className="bg-[#0088ff] text-white dark:bg-[#0091ff]">
          Add to the trip
        </GlassButton>
      </div>
    </div>
  )
}
```

With `multiple` the wells are Checkbox's, each chosen card has an edge of its own, and the value is an array. `children` stand under the words. Something to press among them needs `className="relative z-1"`, which puts it above the label that covers the card.

### Over a picture

```tsx
'use client'

import { useState } from 'react'

import { GlassChoiceCard, GlassChoiceCardGroup } from '@/components/liquid-glass/glass-choice-card'

const walks = [
  { value: 'dawn', title: 'At dawn', trailing: '05:40', description: 'Cold, and nobody else on the path.' },
  { value: 'dusk', title: 'At dusk', trailing: '19:20', description: 'Warm stones, and a lamp for the way back.' },
]

// `variant="glass"` for cards that lie over a picture, here a valley in plain shapes: the sun stands
// where it will at the hour that is chosen.
export default function Demo() {
  const [walk, setWalk] = useState<string | null>('dawn')
  const at = (value: string) => `absolute size-24 rounded-full transition-opacity duration-150 ${walk === value ? '' : 'opacity-0'}`
  return (
    <div className="relative isolate flex h-[26rem] w-full max-w-xl items-end overflow-hidden rounded-3xl bg-orange-200 p-5 dark:bg-indigo-950">
      <div aria-hidden className="absolute inset-0 -z-10">
        <span className={`top-16 left-12 bg-amber-50 dark:bg-orange-100 ${at('dawn')}`} />
        <span className={`top-20 right-14 bg-orange-500 dark:bg-orange-600 ${at('dusk')}`} />
        <span className="absolute -right-16 -bottom-40 size-[28rem] rounded-full bg-lime-600 dark:bg-lime-950" />
        <span className="absolute -bottom-56 -left-28 size-[30rem] rounded-full bg-emerald-700 dark:bg-emerald-950" />
        <span className="absolute right-24 bottom-52 h-12 w-3 rounded-full bg-emerald-900 dark:bg-emerald-800" />
        <span className="absolute right-16 bottom-48 h-16 w-4 rounded-full bg-emerald-900 dark:bg-emerald-800" />
      </div>
      <GlassChoiceCardGroup aria-label="When to walk" variant="glass" value={walk} onValueChange={setWalk}>
        {walks.map((one) => (
          <GlassChoiceCard key={one.value} {...one} />
        ))}
      </GlassChoiceCardGroup>
    </div>
  )
}
```

`variant="glass"` makes each card a pane of the glass that opens over the page. Keep it for a few cards that lie over something.

## API reference

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `GlassChoiceCardGroup value` | `string \| null, string[] with multiple` | — | What is chosen (controlled). `null`: nothing. |
| `GlassChoiceCardGroup defaultValue` | `as value` | — | What is chosen at first, and again when the form resets. By default nothing. |
| `GlassChoiceCardGroup onValueChange` | `(value) => void` | — | Called with the new value. |
| `GlassChoiceCardGroup multiple` | `boolean` | `false` | Any number can be chosen: the value is an array. |
| `GlassChoiceCardGroup variant` | `'plain' \| 'glass'` | `'plain'` | Glass panels that lie on the page, or panes that float over what is behind them. |
| `GlassChoiceCardGroup name / form` | `string` | — | Sends the value with the form under this name, one entry for each chosen card; a GlassField's `name` does it too. |
| `GlassChoiceCardGroup disabled / readOnly / required` | `boolean` | `false` | For the whole group, as on a native control. |
| `GlassChoiceCardGroup className` | `string` | — | On the grid: its columns (`grid-cols-1`), its `gap-*`, its width. |
| `GlassChoiceCard value` | `string` | — | What the value becomes. |
| `GlassChoiceCard title` | `ReactNode` | — | What it is called, and what a screen reader calls it. An icon can stand before the words. |
| `GlassChoiceCard description` | `ReactNode` | — | What the name cannot say. |
| `GlassChoiceCard trailing` | `ReactNode` | — | At the end of the title's line: a price, a time. |
| `GlassChoiceCard media` | `ReactNode` | — | A picture over the words, as wide as the card. |
| `GlassChoiceCard children` | `ReactNode` | — | Anything more, under the words. |
| `GlassChoiceCard disabled` | `boolean` | `false` | This one cannot be chosen. Say why in its `description`. |
| `GlassChoiceCard className` | `string` | — | On the card: its corners (`rounded-*`; the edge takes them too), its place in the grid. |

## Accessibility

- One choice is a radio group: one tab stop, and the arrow keys choose the next or the previous card, around the ends. With `multiple` every card is a checkbox: Tab goes from one to the next and Space ticks it.
- A card is named by its title and described by `trailing` and `description`. What stands in `children` is read as the page is.
- Name the group with an `aria-label` or a GlassField's label.
- With reduced motion the edge is on the other card at once. Without script the chosen card draws its own, and without WebGL2 the wells are plain and the cards frosted by CSS.

Source: https://liquidglass.onemorethink.dev/docs/choice-card
