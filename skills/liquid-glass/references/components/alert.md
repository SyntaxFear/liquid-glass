<!-- Generated from src/docs/content.ts by scripts/ai-files.ts. Do not edit by hand. -->

# GlassAlert

> A message that stays on the page, where it matters: over the form it is about or at the head of a list. Close it and it folds away while what is under it moves up into its place.

```tsx
'use client'

import { useState } from 'react'

import { GlassAlert, GlassAlertAction } from '@/components/liquid-glass/glass-alert'
import { GlassPanel } from '@/components/liquid-glass/glass-panel'

const legs = [
  { from: 'Tbilisi', to: 'Kutaisi', at: 'Fri 8:40' },
  { from: 'Kutaisi', to: 'Batumi', at: 'Sun 14:15' },
]

// The message stands over the trip it is about. Close it: it folds away and the trip moves up into its
// place. Press "Move to 9:55" and it turns into the answer, where it stands.
export default function Demo() {
  const [moved, setMoved] = useState(false)
  return (
    <div className="flex h-72 w-full max-w-md flex-col gap-4 text-neutral-900 dark:text-white">
      {moved ? (
        <GlassAlert tone="green" title="You are on the 9:55" dismissible>
          The new ticket is in your inbox. The seat is the same.
        </GlassAlert>
      ) : (
        <GlassAlert tone="orange" title="The 8:40 to Kutaisi is cancelled" dismissible actions={<GlassAlertAction onClick={() => setMoved(true)}>Move to 9:55</GlassAlertAction>}>
          Snow on the Rikoti pass. The next train leaves an hour and a quarter later.
        </GlassAlert>
      )}
      <GlassPanel className="px-4 text-sm">
        <ul>
        {legs.map(({ from, to, at }) => (
          <li key={to} className="flex h-12 items-center justify-between gap-4 border-b border-current/15 last:border-0">
            <span className="font-medium">
              {from} to {to}
            </span>
            <span className="tabular-nums opacity-70">{at === 'Fri 8:40' && moved ? 'Fri 9:55' : at}</span>
          </li>
        ))}
        </ul>
      </GlassPanel>
    </div>
  )
}
```

**Use it for**

- Something to know before going on, beside what it is about: a cancelled train, a card that was turned down.
- A state that lasts, with one or two things to do about it.

**Not for**

- News that may go by itself: use Toast.
- A question that must be answered first: use Dialog.
- News for everybody, across the whole page: use Banner.

```bash
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/alert.json
```

The code on this page also uses Card:

```bash
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/card.json
```

## Usage

```tsx
import { GlassAlert, GlassAlertAction } from '@/components/liquid-glass/glass-alert'

<GlassAlert tone="orange" title="Your passport ends in April">
  Georgia lets you in until the day it ends.
</GlassAlert>

<GlassAlert
  tone="red"
  title="The payment did not go through"
  actions={<GlassAlertAction onClick={retry}>Try again</GlassAlertAction>}
  open={failed}
  onOpenChange={setFailed}
  dismissible
>
  The bank turned the card down.
</GlassAlert>
```

It is read, not touched, so by default it is plain: a plate with a wash of its tone, the tone's mark, and soft buttons. A line that is alone keeps its button at its end; with a title and a text the buttons stand under them. Closing takes 250 ms, and the gap it had in its column goes with it, so nothing jumps when it has gone. With `open` it unfolds the same way. Given other words and another tone, the trouble and then the answer, it is the same alert: it glides to its new height.

## Examples

### Five tones

```tsx
import { GlassAlert, GlassAlertAction } from '@/components/liquid-glass/glass-alert'

// The five tones, each with its own mark: the colour is never all there is to tell them apart by. A
// single line keeps its button at its end, and lets it down under the words where there is no room.
export default function Demo() {
  return (
    <div className="flex w-full max-w-lg flex-col gap-3">
      <GlassAlert title="Quiet hours are from 23:00 to 7:00" />
      <GlassAlert tone="blue" title="A new version is ready" actions={<GlassAlertAction>Reload</GlassAlertAction>} />
      <GlassAlert tone="green" title="Your booking is confirmed">
        Four nights at Pine Lodge, 12 to 16 March.
      </GlassAlert>
      <GlassAlert tone="orange">Two of the guests have not sent their passports yet.</GlassAlert>
      <GlassAlert
        tone="red"
        title="The payment did not go through"
        actions={
          <>
            <GlassAlertAction>Try again</GlassAlertAction>
            <GlassAlertAction>Use another card</GlassAlertAction>
          </>
        }
      >
        The bank turned down the card that ends in 4821. Nothing was taken.
      </GlassAlert>
    </div>
  )
}
```

### Over a picture

```tsx
import { GlassAlert, GlassAlertAction } from '@/components/liquid-glass/glass-alert'

// Over a picture the plain wash would be lost. `variant="glass"` is a card of glass in the tone's
// colour: the shapes show through it, bent at its rim, and the words follow what is behind them.
export default function Demo() {
  return (
    <div className="relative grid w-full max-w-lg gap-4 overflow-hidden rounded-3xl bg-[#17607a] px-5 py-10 sm:px-10">
      <div aria-hidden className="absolute inset-0">
        <span className="absolute -top-20 -left-6 size-40 rounded-full bg-[#ffd60a]" />
        <span className="absolute top-20 -right-10 size-56 rounded-full bg-[#f2f0e6]" />
        <span className="absolute -bottom-12 left-1/4 size-48 rounded-full bg-[#2596ab]" />
      </div>
      <GlassAlert variant="glass" tone="red" title="Strong wind on the lake" dismissible actions={<GlassAlertAction>See the forecast</GlassAlertAction>}>
        The boats stay in until Thursday morning.
      </GlassAlert>
      <GlassAlert variant="glass" tone="blue" title="The upper path is open again" />
    </div>
  )
}
```

`variant="glass"` is a Card in a glass of the tone, for an alert that stands over a picture or a map. On a plain page there is nothing for it to bend: leave it plain there.

## API reference

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `tone` | `'neutral' \| 'blue' \| 'green' \| 'orange' \| 'red'` | `'neutral'` | What kind of news it is: good to know (blue), it worked (green), take care (orange), it failed (red). It brings the mark. |
| `variant` | `'plain' \| 'glass'` | `'plain'` | A plate with a quiet wash of the tone, or a card of glass in it, for over a picture. |
| `title` | `ReactNode` | — | The news in a few words. Give it a heading (`<h3>`) where it is one. |
| `children` | `ReactNode` | — | What the title cannot say. |
| `actions` | `ReactNode` | — | What can be done about it: one or two `GlassAlertAction`. |
| `icon` | `ReactNode` | — | An icon of yours in place of the tone's mark; `null` for none. |
| `dismissible` | `boolean` | `false` | Gives it a button that closes it. |
| `open / defaultOpen` | `boolean` | `true` | Whether it is there: yours to keep, or only what it starts with. |
| `onOpenChange` | `(open: boolean) => void` | — | Runs with `false` when its button is pressed. |
| `closeLabel` | `string` | `'Close'` | What a screen reader says for that button. Write it in the page's language. |
| `className` | `string` | — | Its width, its margins, its corners (20 px by default). |
| `GlassAlertAction asChild` | `boolean` | `false` | Puts the button's look on your own link instead of a `<button>`. Every other prop is the button's. |
| `GlassAlertAction variant / size` | `'quiet' \| 'bare' \| 'solid' \| 'destructive' / 'sm' \| 'md' \| 'lg' \| 'xl'` | `'quiet' / 'md'` | GlassSoftButton's: `solid` for the one that is meant; 28, 32, 40 or 48 px. With `iconOnly` it is round, around an icon that needs an `aria-label`. |

## Accessibility

- A `status`; one in orange or red that comes while the page is open is an `alert` and is read at once. Give it a `role` of your own to change that.
- A colour is not heard, and not seen by everybody: say in the title what happened. Each tone also has a mark of its own.
- When it is closed from the keyboard, Tab goes on from where it stood.
- With reduced motion it fades and nothing folds; without WebGL2 the glass is a plain frosted panel.

Source: https://liquidglasskit.vercel.app/docs/alert
