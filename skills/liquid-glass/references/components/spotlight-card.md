<!-- Generated from src/docs/content.ts by scripts/ai-files.ts. Do not edit by hand. -->

# GlassSpotlightCard

> A card with a soft light where the pointer is. In a group one light goes over all of them.

```tsx
import { HugeiconsIcon } from '@hugeicons/react'
import { CloudUploadIcon, Database01Icon, Globe02Icon, LockIcon } from '@hugeicons/core-free-icons'

import { GlassSpotlightCard, GlassSpotlightGroup } from '@/components/liquid-glass/glass-spotlight-card'

const parts = [
  { icon: Globe02Icon, title: 'Everywhere', text: 'Your site stands in 34 cities, near whoever opens it.' },
  { icon: LockIcon, title: 'Locked', text: 'Certificates are made and renewed without you.' },
  { icon: Database01Icon, title: 'Kept', text: 'A copy every hour, and thirty days to go back.' },
  { icon: CloudUploadIcon, title: 'Published', text: 'Push a change and it is online in a minute.' },
]

// Move the mouse over the cards. The group has one light for all of them, so near an edge it shows on the next
// card too, and on the lines of those around it.
export default function Demo() {
  return (
    <GlassSpotlightGroup className="grid w-full max-w-xl grid-cols-1 gap-3 sm:grid-cols-2">
      {parts.map(({ icon, title, text }) => (
        <GlassSpotlightCard key={title} className="p-5">
          <HugeiconsIcon icon={icon} className="size-6" />
          <h3 className="mt-8 text-[17px] leading-6 font-semibold">{title}</h3>
          <p className="mt-1 text-sm opacity-70">{text}</p>
        </GlassSpotlightCard>
      ))}
    </GlassSpotlightGroup>
  )
}
```

**Use it for**

- A few cards side by side that say what a thing can do.
- One card that is meant before the others: a price, an offer.

**Not for**

- Cards one chooses from: use Choice Card, which says what is chosen.
- Rows of a list or a table: they have a fill of their own under the pointer.
- To say something: on a phone and with the keys the light is not seen.

```bash
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/spotlight-card.json
```

The code on this page also uses Hugeicons:

```bash
npm install @hugeicons/core-free-icons @hugeicons/react
```

## Usage

```tsx
import { GlassSpotlightCard, GlassSpotlightGroup } from '@/components/liquid-glass/glass-spotlight-card'

<GlassSpotlightGroup className="grid grid-cols-2 gap-3">
  <GlassSpotlightCard className="p-5">Everywhere</GlassSpotlightCard>
  <GlassSpotlightCard className="p-5">Locked</GlassSpotlightCard>
</GlassSpotlightGroup>
```

The group is a plain element: how the cards stand is yours, and there may be anything between them. A card needs no group, and then has a light of its own. The light is in the colour of the words, a shade on a light page and a shine on a dark one.

## Examples

### One card over a picture

```tsx
import { GlassSoftButton } from '@/components/liquid-glass/glass-soft-button'
import { GlassSpotlightCard } from '@/components/liquid-glass/glass-spotlight-card'

// One card by itself, over a picture: with `variant="glass"` it is a GlassCard. Its light reaches a little
// less far (`reach`), and is in the colour of the words, so it is right on light glass and on dark.
export default function Demo() {
  return (
    <div className="relative isolate flex w-full max-w-xl items-center justify-center py-10">
      <span aria-hidden className="absolute top-0 left-[14%] -z-10 size-48 rounded-full bg-[#ff9f0a]" />
      <span aria-hidden className="absolute right-[12%] bottom-0 -z-10 size-44 rounded-full bg-[#30b0c7]" />
      <GlassSpotlightCard variant="glass" reach={180} className="w-full max-w-80 p-5">
        <p className="text-sm opacity-70">For small teams</p>
        <p className="mt-6 text-[40px] leading-none font-semibold tracking-tight">$12</p>
        <p className="mt-2 text-sm opacity-70">a month for each of you</p>
        <GlassSoftButton size="lg" className="mt-6 w-full">
          Try it for a month
        </GlassSoftButton>
      </GlassSpotlightCard>
    </div>
  )
}
```

This example also uses Button:

```bash
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/button.json
```

With `variant="glass"` the card is a GlassCard. `reach` says how far the light goes from the pointer.

## API reference

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `GlassSpotlightCard variant` | `'plain' \| 'glass'` | `'plain'` | `plain` is a GlassPanel; `glass` is a GlassCard, for a card over a picture. |
| `GlassSpotlightCard reach` | `number` | `240` | How far the light reaches from the pointer, in px. By default the group's. |
| `GlassSpotlightCard className` | `string` | — | On the card: its size, its room at the edges, its corners. |
| `GlassSpotlightGroup reach` | `number` | `240` | The same for all cards in it. |
| `GlassSpotlightGroup className` | `string` | — | On the group: how the cards stand. |

## Accessibility

- The light says nothing, so nobody misses anything without it, and a screen reader does not hear of it.
- A finger has it as long as it touches.
- With reduced motion nothing goes along with the pointer: the card under it has a fill, evenly.
- In forced colours there is none.

Source: https://liquidglasskit.vercel.app/docs/spotlight-card
