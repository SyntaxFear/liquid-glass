<!-- Generated from src/docs/content.ts by scripts/ai-files.ts. Do not edit by hand. -->

# GlassFlipCard

> A card with two sides. Press it and it turns over, in the place it has.

```tsx
import { GlassFlipCard } from '@/components/liquid-glass/glass-flip-card'

// Press the card anywhere, or the button in its corner: it turns over. Press again on its way, and it turns
// back from where it is. The coloured shapes are only there for the glass to have something behind it.
export default function Demo() {
  return (
    <div className="relative isolate flex w-full max-w-xl items-center justify-center py-10">
      <span aria-hidden className="absolute top-0 left-[12%] -z-10 size-40 rounded-full bg-[#0a84ff]" />
      <span aria-hidden className="absolute right-[10%] bottom-0 -z-10 size-48 rounded-full bg-[#ff9f0a]" />
      <GlassFlipCard
        aria-label="Word of the day"
        className="h-56 w-full max-w-80 p-5"
        front={
          <div className="flex h-full flex-col justify-between">
            <p className="text-[13px] font-medium opacity-70">Portuguese</p>
            <div>
              <p lang="pt" className="text-[34px] leading-tight font-semibold tracking-[-0.03em]">
                Saudade
              </p>
              <p className="mt-1 text-sm opacity-70">What does it mean?</p>
            </div>
          </div>
        }
        back={
          <div className="flex h-full flex-col justify-between">
            <p className="text-[13px] font-medium opacity-70">Noun</p>
            <div>
              <p className="text-[17px] leading-6 font-semibold">A longing for someone, or something, that is far away.</p>
              <p lang="pt" className="mt-2 text-sm opacity-70">
                Tenho saudades do mar.
              </p>
            </div>
          </div>
        }
      />
    </div>
  )
}
```

**Use it for**

- A question and its answer, a word and its meaning.
- A widget with its settings on the back.
- A picture with what there is to say about it.

**Not for**

- What everybody has to read: put it on a Card, where it is seen at once.
- Two views that are compared or changed often: use Tabs.
- More than two sides: use Card Stack.

```bash
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/flip-card.json
```

## Usage

```tsx
import { GlassFlipCard } from '@/components/liquid-glass/glass-flip-card'

<GlassFlipCard
  aria-label="Porto"
  className="h-56 w-72 p-5"
  front={<h3 className="pe-8">Porto</h3>}
  back={<p className="pe-8">Three nights, two trains, one long lunch.</p>}
/>
```

Both sides lie in the same box, which is as large as the larger one, so nothing around the card moves. `className` is the card's: its size, its room at the edges, its corners. Leave room for the button in the corner: `pe-8` on a title. A `transform` of yours is lost, for the card writes its own: use `translate`, `rotate` and `scale`, which are left alone.

For the next card of a pile give it a `key`: it then lies with its front up at once. New words on a card that turns back are seen on their way.

## Examples

### Settings on the back

```tsx
'use client'

import { useState } from 'react'

import { Switch } from '@/components/liquid-glass/controls/Switch'
import { GlassFlipCard } from '@/components/liquid-glass/glass-flip-card'
import { GlassSoftButton } from '@/components/liquid-glass/glass-soft-button'

// A widget with its settings on the back. Those are pressed themselves, so the card is turned by its button
// alone (`pressable={false}`), and Done turns it back: which side is up is this example's to keep.
export default function Demo() {
  const [flipped, setFlipped] = useState(false)
  const [fahrenheit, setFahrenheit] = useState(false)
  const [wind, setWind] = useState(true)
  return (
    <div className="relative isolate flex w-full max-w-xl items-center justify-center py-8">
      <span aria-hidden className="absolute top-2 right-[14%] -z-10 size-44 rounded-full bg-[#30d158]" />
      <span aria-hidden className="absolute bottom-0 left-[12%] -z-10 size-52 rounded-full bg-[#5e5ce6]" />
      <GlassFlipCard
        aria-label="Weather in Tbilisi"
        className="size-60 p-5"
        flipped={flipped}
        onFlippedChange={setFlipped}
        pressable={false}
        toggleLabel="Settings"
        front={
          <div className="flex h-full flex-col justify-between">
            <p className="pe-8 text-[17px] leading-6 font-semibold">Tbilisi</p>
            <div>
              <p className="text-[56px] leading-none font-light tracking-[-0.04em]">{fahrenheit ? '75°' : '24°'}</p>
              <p className="mt-2 text-sm font-medium">Clear until the evening</p>
              {wind && <p className="text-sm opacity-70">Wind from the north, 12 km/h</p>}
            </div>
          </div>
        }
        back={
          <div className="flex h-full flex-col justify-between">
            <p className="pe-8 text-[17px] leading-6 font-semibold">Settings</p>
            <div className="flex flex-col gap-3">
              <Switch label="Fahrenheit" checked={fahrenheit} onChange={setFahrenheit} />
              <Switch label="Wind" checked={wind} onChange={setWind} />
            </div>
            <GlassSoftButton size="lg" onClick={() => setFlipped(false)}>
              Done
            </GlassSoftButton>
          </div>
        }
      />
    </div>
  )
}
```

This example also uses Switch:

```bash
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/switch.json
```

Links, buttons and fields on a card keep their own press. Where a side is full of them, take the press off the card with `pressable={false}` and let the button turn it.

### Pictures

```tsx
import { GlassFlipCard } from '@/components/liquid-glass/glass-flip-card'

const postcards = [
  { place: 'Batumi', from: 'Nino', text: 'The sea was warm until ten at night. Come in September.', sky: 'bg-[#f2b5a7]', far: 'bg-[#4d7ea8]', near: 'bg-[#22405f]' },
  { place: 'Kazbegi', from: 'Mateo', text: 'We walked up before breakfast and had the hill to ourselves.', sky: 'bg-[#8ec5e8]', far: 'bg-[#5b87a6]', near: 'bg-[#2f5d46]' },
]

// Postcards: with `variant="bare"` each side is a whole card, a picture here and what is written on it there.
// `controls={false}` leaves the picture alone. Tab still reaches the card, and Enter turns it.
export default function Demo() {
  return (
    <div className="flex flex-wrap justify-center gap-5">
      {postcards.map(({ place, from, text, sky, far, near }) => (
        <GlassFlipCard
          key={place}
          variant="bare"
          controls={false}
          aria-label={`Postcard from ${place}`}
          className="h-44 w-66"
          front={
            <div className={`relative size-full overflow-hidden rounded-[28px] ${sky}`}>
              <span className={`absolute top-[30%] left-[30%] size-full rotate-45 rounded-[28px] ${far}`} />
              <span className={`absolute top-[62%] -left-[20%] size-full rotate-45 rounded-[28px] ${near}`} />
              <p className={`absolute inset-x-0 bottom-0 px-5 pt-3 pb-4 text-[17px] leading-6 font-semibold text-white ${near}`}>{place}</p>
            </div>
          }
          back={
            <div className={`flex size-full flex-col justify-between rounded-[28px] p-5 text-white ${near}`}>
              <p className="text-[15px] leading-6">{text}</p>
              <p className="text-sm font-medium">{from}</p>
            </div>
          }
        />
      ))}
    </div>
  )
}
```

With `variant="bare"` each side is a whole card of its own, without glass. With `controls={false}` the button is out of sight; Tab still reaches it, and the ring is then round the card.

## API reference

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `front` | `ReactNode` | — | What is on the side one sees first. |
| `back` | `ReactNode` | — | What is on the other side. |
| `flipped` | `boolean` | — | Whether the back is up (yours to keep, with `onFlippedChange`). |
| `defaultFlipped` | `boolean` | `false` | Whether the back is up at first. |
| `onFlippedChange` | `(flipped: boolean) => void` | — | Runs with the side that comes up: `true` for the back. |
| `pressable` | `boolean` | `true` | A press anywhere on the card turns it. Without it only the button does. |
| `controls` | `boolean` | `true` | The button in the corner. Without it there is one for the keys and a screen reader, out of sight, as long as the card is `pressable`. |
| `variant` | `'glass' \| 'bare'` | `'glass'` | `glass` lays both sides on one GlassCard; `bare` takes each as it is. |
| `toggleLabel` | `string` | `'Turn over'` | The name of the button. |
| `className` | `string` | — | On the card: its size, its room at the edges, its corners. |

## Accessibility

- The button does all that a press on the card does, with Enter or Space, and says whether the card is turned. The focus stays on it.
- The side that is away can be neither reached with Tab nor read. If the focus was in it, it moves to the button.
- In a form both sides are sent. If a field that must be filled in is on the side that is away, the card turns to it.
- Give the card an `aria-label`.
- With reduced motion nothing turns: the other side fades in.

Source: https://liquidglasskit.vercel.app/docs/flip-card
