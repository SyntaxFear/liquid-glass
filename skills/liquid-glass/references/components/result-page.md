<!-- Generated from src/docs/content.ts by scripts/ai-files.ts. Do not edit by hand. -->

# GlassResultPage

> How it went, after something was paid, booked or sent: a mark, what it came to, the facts to keep and where to go from here. It may still be on its way as the page comes.

```tsx
'use client'

import { useEffect, useState } from 'react'

import { GlassDescriptionItem, GlassDescriptionList } from '@/components/liquid-glass/glass-description-list'
import { GlassResultPage, GlassResultPageAction } from '@/components/liquid-glass/glass-result-page'

// A trip has been booked, and the bank takes three seconds more to say yes. The drop on its ring becomes
// a check that draws itself, and the words come in with it.
export default function Demo() {
  const [paid, setPaid] = useState(false)
  useEffect(() => {
    if (paid) return
    const timer = setTimeout(() => setPaid(true), 3000)
    return () => clearTimeout(timer)
  }, [paid])
  return (
    <GlassResultPage
      kind={paid ? 'done' : 'pending'}
      level={3}
      title={paid ? 'You are going to Svaneti' : 'Waiting for your bank'}
      details={
        <GlassDescriptionList>
          <GlassDescriptionItem label="Booking" copy>
            SV-2041
          </GlassDescriptionItem>
          <GlassDescriptionItem label="Leaves">Friday 9 January, 07:40</GlassDescriptionItem>
          <GlassDescriptionItem label="Paid">{paid ? '€ 412.00' : null}</GlassDescriptionItem>
        </GlassDescriptionList>
      }
      actions={
        paid ? (
          <>
            <GlassResultPageAction>To my trips</GlassResultPageAction>
            <GlassResultPageAction variant="quiet" onClick={() => setPaid(false)}>
              Once more
            </GlassResultPageAction>
          </>
        ) : (
          <GlassResultPageAction variant="quiet" onClick={() => setPaid(true)}>
            Do not wait
          </GlassResultPageAction>
        )
      }
    >
      {paid ? 'The tickets are on their way to mina@example.com.' : 'This takes a few seconds. Leave the page open.'}
    </GlassResultPage>
  )
}
```

**Use it for**

- The page after an order, a payment, a booking or a form.
- The last step in a dialog or a panel.

**Not for**

- Nothing here yet, or nothing found: use Empty State.
- Good news about something small, while one goes on working: use Toast.
- A line about the page one is on: use Alert.

```bash
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/result-page.json
```

The code on this page also uses Description List:

```bash
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/description-list.json
```

## Usage

```tsx
import { GlassDescriptionItem, GlassDescriptionList } from '@/components/liquid-glass/glass-description-list'
import { GlassResultPage, GlassResultPageAction } from '@/components/liquid-glass/glass-result-page'

<GlassResultPage
  kind={order.paid ? 'done' : 'pending'}
  title={order.paid ? 'You are going to Svaneti' : 'Waiting for your bank'}
  details={
    <GlassDescriptionList>
      <GlassDescriptionItem label="Booking" copy>{order.number}</GlassDescriptionItem>
      <GlassDescriptionItem label="Paid">{order.sum}</GlassDescriptionItem>
    </GlassDescriptionList>
  }
  actions={<GlassResultPageAction asChild><a href="/trips">To my trips</a></GlassResultPageAction>}
>
  The tickets are on their way to your mail.
</GlassResultPage>
```

Leave it where it is and give it another `kind` when the answer comes: the mark changes, the words come in, and a screen reader is told. If it takes the place of a form on the same page, `autoFocus` puts the focus on its title, or it would be lost with the button that was pressed.

> The buttons are UI SDK's underneath, so Result Page needs `@ui-sdk/core` and `@ui-sdk/react`. The install command adds them at the exact version this was built on: UI SDK is in beta and its API may still change.

## Examples

### In a panel

```tsx
'use client'

import { useState } from 'react'

import { GlassDescriptionItem, GlassDescriptionList } from '@/components/liquid-glass/glass-description-list'
import { GlassPanel } from '@/components/liquid-glass/glass-panel'
import { GlassResultPage, GlassResultPageAction } from '@/components/liquid-glass/glass-result-page'

// In a panel, a card or a dialog it is `md` and has no glass of its own. The card was refused: nothing
// was paid, and the first button is the way out of it. Press it, and it goes well.
export default function Demo() {
  const [paid, setPaid] = useState(false)
  return (
    <GlassPanel className="w-full max-w-sm p-2">
      <GlassResultPage
        size="md"
        level={3}
        kind={paid ? 'done' : 'error'}
        title={paid ? 'Paid' : 'Your card was refused'}
        details={
          <GlassDescriptionList variant="bare">
            <GlassDescriptionItem label="Amount">€ 412.00</GlassDescriptionItem>
            <GlassDescriptionItem label="Card">{paid ? 'Ending in 7003' : 'Ending in 4021'}</GlassDescriptionItem>
          </GlassDescriptionList>
        }
        actions={
          <>
            <GlassResultPageAction onClick={() => setPaid(!paid)}>{paid ? 'Start again' : 'Use another card'}</GlassResultPageAction>
            <GlassResultPageAction variant="quiet">Close</GlassResultPageAction>
          </>
        }
      >
        {paid ? 'The receipt is on its way to you.' : 'Nothing was paid. Your bank can say why.'}
      </GlassResultPage>
    </GlassPanel>
  )
}
```

`size="md"` is for a dialog, a panel or a card. Those are glass, so it has none of its own, and its list of facts is `variant="bare"`. If something went wrong, say what did not happen ("Nothing was paid") and let the first button be the way out.

## API reference

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `kind` | `'done' \| 'pending' \| 'warning' \| 'error'` | `'done'` | How it went. It brings the mark and its colour. |
| `title` | `ReactNode` | — | What it came to, in a few words: a heading. |
| `children` | `ReactNode` | — | One or two lines more: what happens next, or what to do. |
| `details` | `ReactNode` | — | The facts to keep: a GlassDescriptionList. A count of seconds stands here too, not in `children`: a screen reader hears each change of those. |
| `actions` | `ReactNode` | — | Where to go from here: one GlassResultPageAction, and a `quiet` one beside it. |
| `size` | `'md' \| 'lg'` | `'lg'` | `lg` for a page, `md` in a dialog, a panel or a card. |
| `icon` | `ReactNode` | — | An icon of yours on the disc. |
| `art` | `ReactNode` | — | A picture of yours in place of the disc. |
| `level` | `1 \| 2 \| 3 \| 4 \| 5 \| 6` | `1` | What the title is on the page, `h1` to `h6`; 2 in `md`. Its size stays. |
| `autoFocus` | `boolean` | `false` | Puts the focus on the title as it comes. |
| `className` | `string` | — | On the whole of it: its room (`py-*`), its height, its width. |
| `GlassResultPageAction variant` | `'solid' \| 'quiet'` | `'solid'` | The main one, in blue, or another way. |
| `GlassResultPageAction onClick` | `(event) => void` | — | Runs on a press. |
| `GlassResultPageAction asChild` | `boolean` | `false` | Puts it on the single child element: a link. |

## Accessibility

- What is there from the start is read with the page. What it becomes later is said: an error at once, the rest when there is a pause.
- The mark and its colour are for the eye. Say in the title how it went.
- On paper there are the facts, and no buttons.
- Under reduced motion the check is there at once and the words only fade.

Source: https://liquidglasskit.vercel.app/docs/result-page
