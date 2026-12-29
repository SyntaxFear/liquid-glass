<!-- Generated from src/docs/content.ts by scripts/ai-files.ts. Do not edit by hand. -->

# GlassCardStack

> Cards in a pile, one on top of the other. Flick the top one away to either side and the next comes up from under it.

```tsx
import { GlassCardStack } from '@/components/liquid-glass/glass-card-stack'

const tips = [
  { title: 'Pack the tent last', text: 'It is the first thing you want when it rains, so it goes on top of all the rest.' },
  { title: 'Eat before you are hungry', text: 'A handful of nuts every hour keeps the legs going. A large lunch does not.' },
  { title: 'Turn back at two', text: 'Whatever the top looks like by then. The way down takes longer than it seems.' },
  { title: 'Ask at the last house', text: 'They know if the bridge is still there. The map was drawn before the winter.' },
  { title: 'Dry one pair of socks', text: 'Keep them at the bottom of the sleeping bag, and never walk in them.' },
]

// Flick the top card to either side, or drag it slowly and let it come back: the cards behind rise with
// it. A card that comes back can be caught on its way. The buttons and the arrow keys go both ways, and a card that comes
// back comes from the side it left by.
export default function Demo() {
  return (
    <GlassCardStack aria-label="Tips for the hike" className="max-w-72">
      {tips.map(({ title, text }) => (
        <article key={title} className="flex h-36 flex-col gap-2">
          <h3 className="text-[17px] leading-6 font-semibold">{title}</h3>
          <p className="text-sm leading-6 opacity-70">{text}</p>
        </article>
      ))}
    </GlassCardStack>
  )
}
```

**Use it for**

- A few things that are read one at a time: tips, questions, requests to answer.
- Pictures that are leafed through in little room.

**Not for**

- Things that are compared, or looked for: use a List or a Table, where all are seen.
- A row where the next one shows at the side: use Carousel.
- Messages that come by themselves: use Toast.

```bash
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/card-stack.json
```

> The empty state stands on the kit's button, so Card Stack needs `@ui-sdk/core` and `@ui-sdk/react`. The install command adds them at the exact version this was built on: UI SDK is in beta and its API may still change.

## Usage

```tsx
import { GlassCardStack } from '@/components/liquid-glass/glass-card-stack'

<GlassCardStack aria-label="Tips" className="max-w-72">
  {tips.map((tip) => (
    <article key={tip.id}>
      <h3>{tip.title}</h3>
      <p>{tip.text}</p>
    </article>
  ))}
</GlassCardStack>
```

Each child is a card. All are as large as the largest of the three that show, so give the pile a height where they differ much. Only those three are in the page, so there may be hundreds: what a visitor writes in a card is yours to keep.

## Examples

### Pictures that go round

```tsx
import { GlassCardStack } from '@/components/liquid-glass/glass-card-stack'

const views = [
  { place: 'Kazbegi', sky: 'bg-[#8ec5e8]', far: 'bg-[#5b87a6]', near: 'bg-[#2f5d46]' },
  { place: 'Vashlovani', sky: 'bg-[#f6d6a8]', far: 'bg-[#d99a5b]', near: 'bg-[#9c5a33]' },
  { place: 'Batumi', sky: 'bg-[#f2b5a7]', far: 'bg-[#4d7ea8]', near: 'bg-[#22405f]' },
  { place: 'Mestia', sky: 'bg-[#cfd8ea]', far: 'bg-[#8794b8]', near: 'bg-[#3d4a6b]' },
]

// With `variant="bare"` a picture is the whole card, and the edges of the next ones show under it. The
// pile goes round (`loop`): after the last card the first is there again, from the bottom of the pile.
export default function Demo() {
  return (
    <GlassCardStack variant="bare" loop aria-label="Places" className="h-88 max-w-60">
      {views.map(({ place, sky, far, near }) => (
        <figure key={place} className={`relative size-full overflow-hidden rounded-[28px] ${sky}`}>
          <span className={`absolute top-[38%] left-[8%] size-[90%] rotate-45 rounded-[28px] ${far}`} />
          <span className={`absolute top-[62%] -left-[30%] size-full rotate-45 rounded-[28px] ${near}`} />
          <figcaption className={`absolute inset-x-0 bottom-0 px-5 pt-3 pb-5 text-[17px] leading-6 font-semibold text-white ${near}`}>{place}</figcaption>
        </figure>
      ))}
    </GlassCardStack>
  )
}
```

With `variant="bare"` a child is the whole card, without glass: a picture with corners of its own. One that can be seen through shows the cards behind it. With `loop` the first one comes again after the last.

### Answered, and gone

```tsx
'use client'

import { useState } from 'react'

import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassCardStack } from '@/components/liquid-glass/glass-card-stack'
import { GlassSoftButton } from '@/components/liquid-glass/glass-soft-button'

const all = [
  { id: 'nino', name: 'Nino', ask: 'Two nights, 12 to 14 October', note: 'We come by bicycle. Is there a dry place for three of them?' },
  { id: 'tom', name: 'Tom', ask: 'One night, 15 October', note: 'We arrive late, after ten. Is that all right?' },
  { id: 'aylin', name: 'Aylin', ask: 'Four nights, 20 to 24 October', note: 'Four of us and a small dog, who sleeps a lot.' },
]

// Requests to be answered. An answer takes the card out of the pile, and the next one comes up: the list
// is the page's own, and the pile follows it. Put one aside with a flick to look at the next first.
export default function Demo() {
  const [open, setOpen] = useState(all)
  // (Begun again it is a new pile, with the first request on top.)
  const [round, setRound] = useState(0)
  const startAgain = () => {
    setOpen(all)
    setRound(round + 1)
  }
  const answer = (id: string) => setOpen(open.filter((request) => request.id !== id))
  return (
    <div className="flex w-full flex-col items-center gap-6">
      <GlassCardStack key={round} aria-label="Requests" className="min-h-60 max-w-80" empty="All answered">
        {open.map(({ id, name, ask, note }) => (
          <article key={id} className="flex h-full flex-col gap-1">
            <h3 className="text-[17px] leading-6 font-semibold">{name}</h3>
            <p className="text-[13px] leading-5 opacity-70">{ask}</p>
            <p className="mt-2 text-sm leading-6">{note}</p>
            <div className="mt-auto flex gap-2 pt-4">
              <GlassSoftButton size="lg" variant="solid" className="flex-1" onClick={() => answer(id)}>
                Accept
              </GlassSoftButton>
              <GlassSoftButton size="lg" className="flex-1" onClick={() => answer(id)}>
                Decline
              </GlassSoftButton>
            </div>
          </article>
        ))}
      </GlassCardStack>
      <GlassButton size="sm" onClick={startAgain}>
        Start again
      </GlassButton>
    </div>
  )
}
```

Take a card out of your list and the next one comes up in its place. Give each a `key`: the card on top is remembered by it, also when others come before it.

## API reference

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `children` | `ReactNode` | — | The cards, the first one on top. Give each a `key` where they come and go. |
| `value` | `number` | — | The card on top, by its place among them, from 0 (yours to keep, with `onValueChange`). |
| `defaultValue` | `number` | `0` | The card on top at first. |
| `onValueChange` | `(value: number) => void` | — | Runs with the place of the card that comes on top. Not when your own list changes. |
| `loop` | `boolean` | `false` | After the last card the first one comes again. |
| `variant` | `'glass' \| 'bare'` | `'glass'` | `glass` lays each child on a GlassCard; `bare` takes it as it is. |
| `controls` | `boolean` | `true` | The two buttons and how far one is. Without them the pile itself is the stop for Tab. |
| `previousLabel` | `string` | `'Previous card'` | The name of the button back. |
| `nextLabel` | `string` | `'Next card'` | The name of the button on. |
| `countLabel` | `(card, count) => string` | — | How far one is, for the eye and for a screen reader. "2 of 5" by default. |
| `empty` | `ReactNode` | `'Nothing here'` | What stands there when there are no cards. |
| `cardClassName` | `string` | — | On each GlassCard: its room at the edges, its corners. |
| `className` | `string` | — | On the pile: its size. |

## Accessibility

- Everything the hand does the buttons and the keys do too: the arrow keys, Home and End. In a right-to-left page the arrows turn round.
- Only the top card can be reached. If the focus is in a card that goes, it moves to the one that comes.
- How far one is ("2 of 5") is announced when it changes. Give the pile an `aria-label`.
- Escape in the middle of a drag lays the card back.
- With reduced motion the cards fade and nothing travels.

Source: https://liquidglasskit.vercel.app/docs/card-stack
