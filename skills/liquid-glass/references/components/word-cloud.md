<!-- Generated from src/docs/content.ts by scripts/ai-files.ts. Do not edit by hand. -->

# GlassWordCloud

> Words, each as large as it is often said, close around the largest. Clear glass lies over the one you read.

```tsx
'use client'

import { GlassWordCloud } from '@/components/liquid-glass/glass-word-cloud'

const words = [
  { label: 'quiet', value: 64 },
  { label: 'breakfast', value: 41, tone: 'orange' as const },
  { label: 'garden', value: 33, tone: 'green' as const },
  { label: 'the view', value: 27 },
  { label: 'friendly', value: 25 },
  { label: 'apricot jam', value: 19, tone: 'orange' as const },
  { label: 'old stairs', value: 14 },
  { label: 'swallows', value: 13, tone: 'green' as const },
  { label: 'linen', value: 12 },
  { label: 'coffee', value: 12, tone: 'orange' as const },
  { label: 'the bells', value: 9 },
  { label: 'fig tree', value: 9, tone: 'green' as const },
  { label: 'slow', value: 8 },
  { label: 'warm bread', value: 7, tone: 'orange' as const },
  { label: 'cool rooms', value: 7 },
  { label: 'bicycles', value: 6 },
  { label: 'lavender', value: 6, tone: 'green' as const },
  { label: 'candles', value: 5 },
  { label: 'the dog', value: 5 },
  { label: 'honey', value: 5, tone: 'orange' as const },
  { label: 'rain', value: 4 },
  { label: 'books', value: 4 },
  { label: 'a long table', value: 4 },
  { label: 'olives', value: 3, tone: 'orange' as const },
  { label: 'roses', value: 3, tone: 'green' as const },
  { label: 'parking', value: 3 },
]

// Point at a word and clear glass goes over it. A word that was said four times as often is twice as tall. The
// colours tell kinds: what there was to eat, and what grows.
export default function Demo() {
  return <GlassWordCloud aria-label="What guests wrote" data={words} format={(n) => `${n} times`} />
}
```

**Use it for**

- What many people wrote in their own words: answers, reviews, a guest book.
- A first look at a text: which words come again.

**Not for**

- Numbers to compare: use Bar Chart.
- Words to press, to filter by them: use Chip or Filters.

```bash
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/word-cloud.json
```

## Usage

```tsx
import { GlassWordCloud } from '@/components/liquid-glass/glass-word-cloud'

<GlassWordCloud
  aria-label="What guests wrote"
  data={[
    { label: 'quiet', value: 64 },
    { label: 'breakfast', value: 41, tone: 'orange' },
    { label: 'garden', value: 27, tone: 'green' },
  ]}
/>
```

Count the words yourself, and leave out the small ones ("and", "the"). A word that was said four times as often is twice as tall. Where there are more words than have room, those that count least are only in the table a screen reader has. Needs UI SDK's packages (`@ui-sdk/core` and `@ui-sdk/react`).

## Examples

### Other words

```tsx
'use client'

import { useState } from 'react'

import { GlassTabs } from '@/components/liquid-glass/glass-tabs'
import { GlassWordCloud } from '@/components/liquid-glass/glass-word-cloud'

const said: Record<string, Record<string, number>> = {
  Spring: { rain: 40, umbrellas: 26, magnolia: 24, boots: 12, seeds: 11, wind: 10, tulips: 9, mud: 8, asparagus: 7, light: 6, bicycles: 5, 'open windows': 4 },
  Summer: { beach: 44, ice: 30, heat: 26, wind: 14, bicycles: 13, 'open windows': 12, thunder: 9, peaches: 9, light: 8, sandals: 6, rain: 5, late: 4 },
  Autumn: { leaves: 42, rain: 30, soup: 22, wind: 20, boots: 14, pumpkins: 12, umbrellas: 11, chestnuts: 10, light: 7, fog: 7, late: 5, mud: 5 },
}
const seasons = Object.keys(said)

// Other words, the same cloud: what stays goes to its new place and size, and what is new fades in.
export default function Demo() {
  const [season, setSeason] = useState(seasons[0])
  return (
    <div className="flex w-full flex-col items-center gap-6">
      <GlassTabs aria-label="Season" options={seasons.map((value) => ({ value, label: value }))} value={season} onValueChange={setSeason} />
      <GlassWordCloud aria-label={`Words of the ${season.toLowerCase()}`} height={220} data={Object.entries(said[season]).map(([label, value]) => ({ label, value }))} />
    </div>
  )
}
```

This example also uses Tabs:

```bash
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/tabs.json
```

With other `data` a word with the same `label` is the same word: it goes to where it stands now. What is new fades in.

## API reference

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `data` | `GlassWord[]` | — | The words, in any order: `label`, `value` (how often), and a `tone` for a kind of word. What is nothing, or less, is not drawn. |
| `height` | `number` | `280` | How tall it is, in px. The words are as large as this and the width let them be. |
| `format` | `Intl.NumberFormatOptions \| (value: number) => string` | — | How the numbers are written. |
| `locale` | `string` | `<html lang>` | The language of the numbers. |
| `active` | `number \| null` | — | The word that is read, by its place in `data`. `defaultActive` for the first one, `onActiveChange` to know. It is `null` again once the pointer leaves or a press lands elsewhere: for a button that acts on it, keep the last one yourself. |
| `wordLabel` | `string` | `'Word'` | Over the words, in the table a screen reader has. |
| `valueLabel` | `string` | `'Value'` | Over the numbers there. |
| `empty` | `ReactNode` | `'Nothing here'` | What is said when there are no words. |
| `className` | `string` | — | On the whole: its width. |

## Accessibility

- It is one stop for Tab. The arrow keys go from the word that counts most to the least, Home and End to the first and the last, and each is read out with its number. Give it an `aria-label`.
- A table of all the words is there for screen readers, also of those that had no room.
- No word is smaller than 12 px, and all of them lie level.
- With reduced motion the words are at their new places at once. Without WebGL2 the glass is a plain ring.

Source: https://liquidglasskit.vercel.app/docs/word-cloud
