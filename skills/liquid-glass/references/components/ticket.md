<!-- Generated from src/docs/content.ts by scripts/ai-files.ts. Do not edit by hand. -->

# GlassTicket

> What lets somebody in: a show, a train, a match, with the code that is read at the door.

```tsx
import { GlassTicket } from '@/components/liquid-glass/glass-ticket'

// The code stands on the stub, larger on a phone, where it is under the rest.
export default function Demo() {
  return (
    <GlassTicket
      title="Night of the Tides"
      description="Harbour Hall, main floor"
      details={[
        { label: 'Date', value: '14 Feb' },
        { label: 'Doors', value: '19:30' },
        { label: 'Seat', value: 'C 12' },
      ]}
      code="https://harbourhall.example/t/48213"
      number="NT-48213"
      className="max-w-lg"
    />
  )
}
```

**Use it for**

- A ticket or a boarding pass that is shown on a phone.
- A booking with a number that is read out at a desk.

**Not for**

- A code for a discount: use Coupon.
- What was paid for it: use Receipt.
- A link for a camera and nothing else: use QR Code.

```bash
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/ticket.json
```

> Parts of the kit that it stands on are UI SDK's, so Ticket needs `@ui-sdk/core` and `@ui-sdk/react`. The install command adds them at the exact version this was built on: UI SDK is in beta and its API may still change.

## Usage

```tsx
import { GlassTicket } from '@/components/liquid-glass/glass-ticket'

<GlassTicket
  title="Night of the Tides"
  description="Harbour Hall, main floor"
  details={[
    { label: 'Date', value: '14 Feb' },
    { label: 'Doors', value: '19:30' },
    { label: 'Seat', value: 'C 12' },
  ]}
  code="https://harbourhall.example/t/48213"
  number="NT-48213"
/>
```

The code is dark on light on every page, and larger where it stands under the rest: on a phone at a door. Give a `number` too, to be read out where a camera fails. Keep the text of the code short: the shorter it is, the larger its squares.

## Examples

### Once it is used

```tsx
'use client'

'use client'

import { useState } from 'react'

import { GlassTicket } from '@/components/liquid-glass/glass-ticket'
import { GlassToggle } from '@/components/liquid-glass/glass-toggle'

// As it is read at the gate its code goes, and a word says why: there is nothing left to scan.
export default function Demo() {
  const [used, setUsed] = useState(false)
  return (
    <div className="flex w-full max-w-lg flex-col items-center gap-6">
      <GlassTicket
        title="Harbour to Hill"
        description="The slow train along the coast"
        details={[
          { label: 'Leaves', value: '08:12' },
          { label: 'Platform', value: '3' },
          { label: 'Coach', value: 'B, 41' },
        ]}
        code="https://coastrail.example/t/7710"
        number="CR-7710"
        status={used ? 'used' : 'valid'}
      />
      <GlassToggle pressed={used} onPressedChange={setUsed}>
        Read at the gate
      </GlassToggle>
    </div>
  )
}
```

This example also uses Toggle:

```bash
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/toggle.json
```

With `status` it is `used`, `expired` or `cancelled`: the code is gone from the page and a word says why. That is what is seen; whether a ticket still counts is for your server to say when it is read.

### Over a picture

```tsx
import { GlassSoftButton } from '@/components/liquid-glass/glass-soft-button'
import { GlassTicket } from '@/components/liquid-glass/glass-ticket'

// Over a picture it is a card of glass, and the picture is seen in its notches. What is pressed on it is soft.
export default function Demo() {
  return (
    <div className="relative isolate flex w-full max-w-2xl items-center justify-center overflow-clip rounded-[20px] bg-[#2b7a99] px-6 py-14">
      <span aria-hidden className="absolute -top-16 left-16 -z-10 size-60 rounded-full bg-[#f2c14e]" />
      <span aria-hidden className="absolute -right-10 -bottom-20 -z-10 size-72 rounded-full bg-[#e4573d]" />
      <GlassTicket
        variant="glass"
        title="Open day at the lighthouse"
        description="North Pier"
        details={[
          { label: 'Guest', value: 'Maria Papadopoulou' },
          { label: 'Day', value: '3 May' },
          { label: 'From', value: '10:00' },
        ]}
        code="https://northpier.example/t/12"
        number="LH-0012"
        className="max-w-lg"
      >
        <GlassSoftButton>Show the way</GlassSoftButton>
      </GlassTicket>
    </div>
  )
}
```

This example also uses Button:

```bash
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/button.json
```

With `variant="glass"` it is a card of glass, and the picture is seen in its notches. Buttons in it are soft ones, since it is glass already.

## API reference

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title` | `ReactNode` | — | What it is for: the name of the show, "Harbour to Hill". |
| `description` | `ReactNode` | — | A quieter line under it: where. |
| `details` | `GlassTicketDetail[]` | — | Short names and values (`label`, `value`): the day, the gate, the seat. A long one, a name, has a line of its own; `wide` says it for each. |
| `code` | `string` | — | The text of its QR code. With neither it nor a `number` there is no stub. |
| `number` | `string` | — | Its number, to be read out where a camera fails. |
| `status` | `'valid' \| 'used' \| 'expired' \| 'cancelled'` | `'valid'` | Whether it still lets somebody in. Else there is no code to scan, and a word says why. |
| `children` | `ReactNode` | — | Under the details: buttons of yours, a line about the way in. |
| `variant` | `'plain' \| 'glass'` | `'plain'` | `plain` is a plate, for many. `glass` is a card of glass, for one over a picture. |
| `labels` | `Partial<GlassTicketLabels>` | — | Its words, for another language: `used`, `expired`, `cancelled`, `code`, `number`. |
| `className` | `string` | — | On the ticket: its width (that of its place by default), its corners. |

## Accessibility

- An article with the name of the title, a list of names and values, the code as a picture with a name, and the number as text.
- A status that changes while it is on the screen is announced; the word stands over the code for everyone.
- The stitches and the notches are only seen.

Source: https://liquidglasskit.vercel.app/docs/ticket
