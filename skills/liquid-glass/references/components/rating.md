<!-- Generated from src/docs/content.ts by scripts/ai-files.ts. Do not edit by hand. -->

# GlassRating

> A row of stars, given by hand or shown. They fill up to the pointer; the one you press swells on a spring and settles.

```tsx
'use client'

import { useState } from 'react'

import { GlassRating } from '@/components/liquid-glass/glass-rating'

const words = ['Tap a star', 'Would not go again', 'Not for me', 'It was fine', 'Very good', 'One of the best']

// Move along the stars and they fill up to the pointer. Press one: it swells and settles, and a light
// runs over the ones before it. Press the same one again to take the score away. With the keyboard, Tab
// goes to the row and the arrow keys give a star more or less.
export default function Demo() {
  const [stars, setStars] = useState<number | null>(4)
  return (
    <div className="flex flex-col items-center gap-3">
      <span className="text-[17px] font-semibold text-neutral-900 dark:text-white">How was the night train?</span>
      <GlassRating size="lg" aria-label="The night train" value={stars} onValueChange={setStars} />
      <span aria-live="polite" className="text-sm text-neutral-600 dark:text-neutral-400">
        {words[stars ?? 0]}
      </span>
    </div>
  )
}
```

**Use it for**

- Asking how good something was: a meal, a ride, an answer.
- Showing what many people gave it, beside its name.

**Not for**

- A value on a scale that is no judgement, like a volume: use Slider.
- Yes or no, liked or not: use Toggle, or Switch.
- How far something has come: use Progress.

```bash
npx shadcn@4.24.1 add https://liquidglass.onemorethink.dev/r/rating.json
```

> The behaviour (a radio for each star or half star, the arrow keys, the form, ARIA) comes from UI SDK's Rating, so Rating needs `@ui-sdk/core` and `@ui-sdk/react`. The install command adds them at the exact version this was built on: UI SDK is in beta and its API may still change.

## Usage

```tsx
import { GlassRating } from '@/components/liquid-glass/glass-rating'

const [stars, setStars] = useState<number | null>(null)

<GlassRating aria-label="Your rating" value={stars} onValueChange={setStars} />
<GlassRating readOnly value={4.3} count={128} />
```

The value is a number, or `null` while there is none. The same star pressed again takes the score away; `clearable={false}` keeps it. It is plain and not glass, since it is mostly read.

## Examples

### Shown in a list

```tsx
import { GlassPanel } from '@/components/liquid-glass/glass-panel'
import { GlassRating } from '@/components/liquid-glass/glass-rating'

const hotels = [
  { name: 'Hotel Aurora', place: 'By the old harbour', stars: 4.3, count: 128 },
  { name: 'The Linden', place: 'Two streets from the station', stars: 3.8, count: 2041 },
  { name: 'Casa Mirto', place: 'Up on the hill', stars: 4.9, count: 36 },
]

// `readOnly` shows any score to its last fraction, and is one image to a screen reader. `count` writes
// the figure and how many have rated after the stars, in the language of the page.
export default function Demo() {
  return (
    <GlassPanel className="w-full max-w-md px-5">
      <ul className="divide-y divide-current/15">
        {hotels.map(({ name, place, stars, count }) => (
          <li key={name} className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1.5 py-4">
            <span className="flex flex-col">
              <span className="text-[15px] font-medium">{name}</span>
              <span className="text-[13px] opacity-70">{place}</span>
            </span>
            <GlassRating readOnly size="sm" value={stars} count={count} />
          </li>
        ))}
      </ul>
    </GlassPanel>
  )
}
```

This example also uses Card:

```bash
npx shadcn@4.24.1 add https://liquidglass.onemorethink.dev/r/card.json
```

With `readOnly` it shows any score to its last fraction. `count` writes the figure and how many have rated after it, as the language of the page writes numbers.

### Halves, hearts and a form

```tsx
'use client'

import { FavouriteIcon } from '@hugeicons/core-free-icons'
import { HugeiconsIcon } from '@hugeicons/react'
import { useState } from 'react'

import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassField, GlassFieldError, GlassFieldHint, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { GlassRating } from '@/components/liquid-glass/glass-rating'

// In a GlassField each row is named by its label. `allowHalf` splits a star in two, `icon` and `tone` make
// it something else, and one that is `required` keeps the form until it has a score: press Send at once.
export default function Demo() {
  const [sent, setSent] = useState('')
  return (
    <form
      className="flex w-72 max-w-full flex-col gap-6"
      onSubmit={(event) => {
        event.preventDefault()
        const data = new FormData(event.currentTarget)
        setSent(`Food ${data.get('food')}, service ${data.get('service') ?? 'none'}, again ${data.get('again') ?? 'none'}`)
      }}
    >
      <GlassField name="food">
        <GlassFieldLabel>The food</GlassFieldLabel>
        <GlassRating required />
        <GlassFieldError match="valueMissing">Give it a star or more.</GlassFieldError>
      </GlassField>
      <GlassField name="service">
        <GlassFieldLabel>The service</GlassFieldLabel>
        <GlassRating allowHalf defaultValue={3.5} />
        <GlassFieldHint>Half a star counts too.</GlassFieldHint>
      </GlassField>
      <GlassField name="again">
        <GlassFieldLabel>Would you come again?</GlassFieldLabel>
        <GlassRating max={3} tone="red" icon={<HugeiconsIcon icon={FavouriteIcon} />} valueLabel={(value, max) => `${value} of ${max} hearts`} />
      </GlassField>
      <div className="flex min-h-10 items-center justify-between gap-4">
        <span aria-live="polite" className="text-[13px] text-neutral-600 dark:text-neutral-400">
          {sent}
        </span>
        <GlassButton type="submit" material="tinted" className="bg-[#0088ff] text-white dark:bg-[#0091ff]">
          Send
        </GlassButton>
      </div>
    </form>
  )
}
```

This example also uses Button, Field and Hugeicons:

```bash
npm install @hugeicons/core-free-icons @hugeicons/react
npx shadcn@4.24.1 add https://liquidglass.onemorethink.dev/r/button.json https://liquidglass.onemorethink.dev/r/field.json
```

In a GlassField the label names the row and a missing score is said under it. `icon` takes any svg that is drawn in the text's colour: an outline where the row is empty, filled with the `tone` where it is full.

## API reference

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value` | `number \| null` | — | The score (controlled). `null`: none yet. |
| `defaultValue` | `number \| null` | `null` | The score at first, when the row keeps it itself. |
| `onValueChange` | `(value: number \| null) => void` | — | Called with the new score, or `null` when it is taken away. |
| `max` | `number` | `5` | How many stars there are. |
| `allowHalf` | `boolean` | `false` | A press on the first half of a star gives half of it. |
| `clearable` | `boolean` | `true, false when required` | The same star pressed again takes the score away. |
| `readOnly` | `boolean` | `false` | Only shows the score. |
| `count` | `number` | — | How many have rated: writes `4.3 (128)` after the stars. |
| `size` | `'sm' \| 'md' \| 'lg'` | `'md'` | Stars of 16, 24 or 32 px. |
| `icon` | `ReactNode` | — | An svg in place of the star. |
| `tone` | `'yellow' \| 'neutral' \| 'blue' \| 'green' \| 'orange' \| 'red'` | `'yellow'` | The colour of what is full. On a light page a darker line round it keeps it in sight. |
| `disabled` | `boolean` | `false` | Dimmed and not interactive. |
| `required` | `boolean` | `false` | The form is not sent without a score. |
| `name` | `string` | — | Submits the score with the form under this name; a GlassField's `name` does it too. |
| `form` | `string` | — | The id of a form elsewhere on the page. |
| `valueLabel` | `(value, max) => string` | `'4 of 5 stars'` | What a score is called, for each star and for a row that is only shown. |
| `countLabel` | `(count) => string` | `'128 ratings'` | What a screen reader says for `count`. |
| `className` | `string` | — | On the whole of it: its place, and the size of the figures. |
| `…` | `div props` | — | Every other native prop goes to the row: `aria-label`, `id`… |

## Accessibility

- To give a score it is a radio group: one tab stop, the arrow keys give a star (or half of one) more or less, and Space on the score you have takes it away. Name it with an `aria-label` or a GlassField's label.
- Shown, it is one image with the score as its name; an `aria-label` of yours is read before it.
- There is no gap between two stars to press into, and each reaches 10 px above and below itself. On a phone, take `md` or `lg`.
- With reduced motion no star swells.

Source: https://liquidglass.onemorethink.dev/docs/rating
