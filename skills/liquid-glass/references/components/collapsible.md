<!-- Generated from src/docs/content.ts by scripts/ai-files.ts. Do not edit by hand. -->

# GlassCollapsible

> One part of a page that is shown or put away. Press its row, and what is under it opens to its own height; press again, and it is gone. A long text can be cut after a few lines, with a button for the rest.

```tsx
import { GlassCollapsible, GlassCollapsibleContent, GlassCollapsibleTrigger } from '@/components/liquid-glass/glass-collapsible'
import { GlassPanel } from '@/components/liquid-glass/glass-panel'
import { GlassSeparator } from '@/components/liquid-glass/glass-separator'

const costs = [
  { what: '3 nights at €120', price: '€360' },
  { what: 'Cleaning', price: '€45' },
  { what: 'City tax, 2 guests', price: '€15' },
]

// Press the row: the chevron turns and what the price is made of folds away; press it again, and the
// panel grows by what is in it, no more. The browser's own find (⌘F) opens it too: look for
// "Cleaning" while it is shut.
export default function Demo() {
  return (
    <div className="h-72 w-full max-w-sm">
      <GlassPanel className="p-1.5 text-sm leading-5">
        <div className="px-3.5 pt-2 pb-3">
          <p className="text-[17px] leading-6 font-semibold">Harbour House</p>
          <p className="mt-0.5 opacity-70">12 to 15 June, 2 guests</p>
        </div>
        <GlassCollapsible defaultOpen>
          <GlassCollapsibleTrigger className="tabular-nums">€420 in all</GlassCollapsibleTrigger>
          <GlassCollapsibleContent>
            <dl className="flex flex-col gap-2 tabular-nums">
              {costs.map(({ what, price }) => (
                <div key={what} className="flex justify-between gap-4">
                  <dt className="opacity-70">{what}</dt>
                  <dd>{price}</dd>
                </div>
              ))}
            </dl>
          </GlassCollapsibleContent>
        </GlassCollapsible>
        <GlassSeparator className="mx-3.5 my-2" />
        <p className="px-3.5 pt-1 pb-2 opacity-70">Free to cancel until 5 June.</p>
      </GlassPanel>
    </div>
  )
}
```

**Use it for**

- Details that some people want and most do not: what a price is made of, the settings few change.
- The rest of a list that begins with its first few.
- A long text among other things, such as a review or a description: `GlassReadMore`.

**Not for**

- Several that belong together, such as questions and answers: use Accordion, a set in glass.
- Things inside things, to any depth: use Tree View.
- What everybody has to read: leave it on the page.

```bash
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/collapsible.json
```

The code on this page also uses Card and Separator:

```bash
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/card.json https://liquidglasskit.vercel.app/r/separator.json
```

> The behaviour (what is open, the keys, the ARIA and find in page) comes from UI SDK's Collapsible, so Collapsible needs `@ui-sdk/core` and `@ui-sdk/react`. The install command adds them at the exact version this was built on: UI SDK is in beta and its API may still change.

## Usage

```tsx
import { GlassCollapsible, GlassCollapsibleContent, GlassCollapsibleTrigger, GlassReadMore } from '@/components/liquid-glass/glass-collapsible'

<GlassCollapsible>
  <GlassCollapsibleTrigger>€420 in all</GlassCollapsibleTrigger>
  <GlassCollapsibleContent>3 nights at €120, cleaning €45, city tax €15.</GlassCollapsibleContent>
</GlassCollapsible>

<GlassReadMore lines={4} className="text-sm leading-6">{review}</GlassReadMore>
```

It opens in 250 ms and folds in 200, on the curve of Alert and Tree View, and its words have faded before it is shut. Pressed again on the way, it turns round from where it is. It is plain and takes the colour of the text around it, so it is right on the page, on a panel and on glass. Put away, it is still in the page: the browser's own find opens it where it holds the word.

## Examples

### Read more

```tsx
import { GlassReadMore } from '@/components/liquid-glass/glass-collapsible'
import { GlassAvatar } from '@/components/liquid-glass/glass-avatar'

const reviews = [
  {
    name: 'Tariq Aziz',
    stay: 'Stayed in May',
    text: 'We came for two nights and stayed for five. The rooms look over the harbour, and from six in the morning you can watch the boats come in with the night’s catch. Breakfast is on the roof when the wind allows it: bread from the corner, white cheese, and tomatoes that taste of something. The stairs are steep and there is no lift, so pack light or ask Ines at the desk, who will carry more than you can. If you sleep lightly, take a room at the back.',
  },
  { name: 'Mei Chen', stay: 'Stayed in April', text: 'Quiet, clean, and five minutes from the ferry. We would come back.' },
]

// The first review is cut after three lines, the last of them fading out; the button opens it to its
// whole length, and puts it away again. The second is short, so it has no button.
export default function Demo() {
  return (
    <ul className="flex w-full max-w-md flex-col gap-7 text-neutral-900 dark:text-white">
      {reviews.map(({ name, stay, text }) => (
        <li key={name} className="flex flex-col gap-3">
          <div className="flex items-center gap-3 text-sm leading-5">
            <GlassAvatar name={name} aria-hidden />
            <div>
              <p className="font-medium">{name}</p>
              <p className="text-neutral-600 dark:text-neutral-400">{stay}</p>
            </div>
          </div>
          <GlassReadMore lines={3} className="text-[15px] leading-6">
            {text}
          </GlassReadMore>
        </li>
      ))}
    </ul>
  )
}
```

This example also uses Avatar:

```bash
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/avatar.json
```

`GlassReadMore` cuts a text after `lines` lines and lets the last of them fade. They are lines of its own text, so give the size of the text to it. A text with no more than one line over that is simply shown. If Tab or the browser's find comes to something in what is cut, all of it opens.

### With a button of yours

```tsx
'use client'

import { useState } from 'react'
import { HugeiconsIcon } from '@hugeicons/react'
import { FerryBoatIcon } from '@hugeicons/core-free-icons'

import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassCollapsible, GlassCollapsibleContent, GlassCollapsibleTrigger } from '@/components/liquid-glass/glass-collapsible'

const boats = [
  { at: '09:10', to: 'Capri' },
  { at: '10:40', to: 'Ischia' },
  { at: '12:05', to: 'Capri' },
  { at: '14:30', to: 'Procida' },
  { at: '17:15', to: 'Sorrento' },
]

const Boat = ({ at, to }: { at: string; to: string }) => (
  <li className="flex h-11 items-center gap-3 px-3.5">
    <HugeiconsIcon icon={FerryBoatIcon} size={18} className="opacity-60" />
    <span className="font-medium">{to}</span>
    <span className="ms-auto text-neutral-600 tabular-nums dark:text-neutral-400">{at}</span>
  </li>
)

// The trigger can be a button of yours (`asChild`), and stand after what it shows. `open` is kept here,
// so that the button can say what it does next. The glass goes with the edge that pushes it down.
export default function Demo() {
  const [open, setOpen] = useState(false)
  return (
    <GlassCollapsible open={open} onOpenChange={setOpen} className="flex h-72 w-full max-w-sm flex-col text-sm text-neutral-900 dark:text-white">
      <ul>{boats.slice(0, 2).map((boat) => <Boat key={boat.at} {...boat} />)}</ul>
      <GlassCollapsibleContent className="p-0">
        <ul>{boats.slice(2).map((boat) => <Boat key={boat.at} {...boat} />)}</ul>
      </GlassCollapsibleContent>
      <GlassCollapsibleTrigger asChild>
        <GlassButton size="sm" className="mt-3 self-center">
          {open ? 'Fewer boats' : 'All of today'}
        </GlassButton>
      </GlassCollapsibleTrigger>
    </GlassCollapsible>
  )
}
```

This example also uses Button and Hugeicons:

```bash
npm install @hugeicons/core-free-icons @hugeicons/react
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/button.json
```

`asChild` puts the trigger on an element of yours, which can also stand after what it shows. It has `data-open` while that is open. The glass that is pushed down goes with the edge that pushes it.

## API reference

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `GlassCollapsible open / defaultOpen / onOpenChange` | `boolean / boolean / (open, details) => void` | — | Whether it is open, when that is yours to keep, or at first; and the change, with its reason. |
| `GlassCollapsible disabled` | `boolean` | `false` | The row does nothing and its words are dim. It can still be reached. |
| `GlassCollapsible …` | `UI SDK Collapsible` | — | `onOpenChangeComplete`, and `controller` from `createCollapsibleController()`, which opens it from anywhere. |
| `GlassCollapsibleTrigger asChild` | `boolean` | `false` | Puts it on your own element instead of the row with its chevron. |
| `GlassCollapsibleContent className` | `string` | — | On the box inside: any `p-*` replaces its room, which lines its words up with the row's. |
| `GlassCollapsibleContent hiddenUntilFound` | `boolean` | `true` | Put away, it stays in the page for the browser's find. With `false` it leaves the page. |
| `GlassReadMore lines` | `number` | `3` | How many lines show before the rest is asked for. |
| `GlassReadMore open / defaultOpen / onOpenChange` | `boolean / boolean / (open) => void` | — | Whether all of it shows, yours or its own. |
| `GlassReadMore moreLabel / lessLabel` | `string` | `'Read more' / 'Show less'` | What its button says. Write it in the page's language. |
| `GlassReadMore className` | `string` | — | On the whole of it: the size of its text, in which the lines are counted, and its width. |

## Accessibility

- The row is a button with `aria-expanded` that points to what it shows: Enter and Space open it. It is 44 px tall on a phone, enough for a finger, and 40 on a wider screen.
- What is put away cannot be reached with Tab. If the focus was in it, it goes back to the row.
- A screen reader reads all of a text in `GlassReadMore`, cut or not.
- With reduced motion it is there at once and only fades. It has no glass, so without WebGL2 it is the same.

Source: https://liquidglasskit.vercel.app/docs/collapsible
