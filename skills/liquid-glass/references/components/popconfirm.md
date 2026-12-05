<!-- Generated from src/docs/content.ts by scripts/ai-files.ts. Do not edit by hand. -->

# GlassPopconfirm

> "Delete this row?", asked right where the button was pressed. The button unfolds into a small question with two answers and folds back once one is given.

```tsx
import { useState } from 'react'
import { HugeiconsIcon } from '@hugeicons/react'
import { MailSend01Icon } from '@hugeicons/core-free-icons'

import { GlassPopconfirm } from '@/components/liquid-glass/glass-popconfirm'

const COLS = 13
const ROWS = 7

/** 1 around the middle of the grid, falling to 0 at its edge. */
const fade = (col: number, row: number) => {
  const distance = Math.hypot((col - (COLS - 1) / 2) / (COLS / 2), (row - (ROWS - 1) / 2) / (ROWS / 2))
  return Math.min(1, Math.max(0, (1 - distance) / 0.45))
}

/** Sends the letter. Yours asks a server. */
const send = () => new Promise((done) => setTimeout(done, 1400))

// Press it: the button unfolds into the question. The focus is on "Not yet", the answer that changes
// nothing; Escape and a press outside are the same answer. Press Send and the question waits, with a
// spinner in the answer, until the letter is out; then it folds back into the button, which says so.
// Behind it, only the Press demo's fine grid on the page's own colour, centred on the button: plain
// DOM, every cell draws its own top and left line, fainter towards the edge.
export default function Demo() {
  const [sent, setSent] = useState(false)
  return (
    <div className="relative isolate flex h-[20rem] w-full max-w-xl items-center justify-center">
      <div aria-hidden className="absolute top-1/2 left-1/2 -z-10 grid -translate-x-1/2 -translate-y-1/2 grid-cols-[repeat(13,40px)]">
        {Array.from({ length: COLS * ROWS }, (_, i) => (
          <span key={i} className="relative size-10" style={{ opacity: fade(i % COLS, Math.floor(i / COLS)) }}>
            <span className="absolute inset-x-0 top-0 h-px bg-black/10 dark:bg-white/10" />
            <span className="absolute inset-y-0 left-0 w-px bg-black/10 dark:bg-white/10" />
          </span>
        ))}
      </div>
      <GlassPopconfirm
        size="lg"
        title={sent ? 'Send it once more?' : 'Send to all 214 guests?'}
        description="They get the letter at once. It cannot be called back."
        confirmLabel="Send"
        cancelLabel="Not yet"
        pendingLabel="Sending"
        onConfirm={async () => {
          await send()
          setSent(true)
        }}
      >
        <HugeiconsIcon icon={MailSend01Icon} />
        {sent ? 'Letter sent' : 'Send the letter'}
      </GlassPopconfirm>
    </div>
  )
}
```

**Use it for**

- A small action that is hard to take back and belongs to the thing beside it: delete a row, leave a trip, send a letter.
- A row of a list or a table: the question stays with its row, and the page stays usable.

**Not for**

- A question that everything else has to wait for: use Dialog with `alert`.
- What can be undone: do it at once and offer Undo in a Toast.
- A step that should take effort, like closing an account: use Slide to Confirm.

```bash
npx shadcn@4.24.1 add https://liquidglass.onemorethink.dev/r/popconfirm.json
```

> The behaviour (the top layer, the placement, the focus, Escape, the outside press and the ARIA) comes from UI SDK's Popover, so Popconfirm needs `@ui-sdk/core` and `@ui-sdk/react`. The install command adds them at the exact version this was built on: UI SDK is in beta and its API may still change.

## Usage

```tsx
import { GlassPopconfirm } from '@/components/liquid-glass/glass-popconfirm'

<GlassPopconfirm
  title="Leave this trip?"
  description="Your seat goes to the next in line."
  confirmLabel="Leave"
  cancelLabel="Stay"
  tone="red"
  onConfirm={() => leave(trip.id)}
>
  Leave trip
</GlassPopconfirm>
```

The title asks, the button that does it answers with a verb, and the other one changes nothing: the focus starts there. Return a promise from `onConfirm` and the question stays open with a spinner in the answer until it settles; nothing closes it meanwhile. If the promise fails the question is still there, says `errorLabel` in place of its description, and can be answered again. The second half of a double click on the button answers nothing.

## Examples

### In the rows of a list

```tsx
import { useState } from 'react'
import { HugeiconsIcon } from '@hugeicons/react'
import { Delete02Icon } from '@hugeicons/core-free-icons'

import { GlassPopconfirm } from '@/components/liquid-glass/glass-popconfirm'

const all = [
  { id: 'hut', name: 'Hut on the glacier', note: '2 nights · $120' },
  { id: 'jeep', name: 'Jeep to Stepantsminda', note: 'Friday, 06:00 · $80' },
  { id: 'guide', name: 'Guide, Ana Beridze', note: '3 days · $300' },
]

/** Takes a booking back. The first try for the guide fails, as a server sometimes does. */
let tries = 0
const cancel = (id: string) => new Promise<void>((done, fail) => setTimeout(() => (id === 'guide' && !tries++ ? fail(new Error('No answer')) : done()), 1000))

// Every row has the question on a button of its own (`asChild`), and it opens beside it, lined up with
// the row's end. While the promise runs neither answer can be pressed. Remove the guide: the first try
// fails, and the question says so and stays; the second works.
export default function Demo() {
  const [bookings, setBookings] = useState(all)
  return (
    <div className="flex min-h-[18rem] w-full max-w-md flex-col items-center gap-4">
      <ul className="w-full divide-y divide-black/8 rounded-[20px] border border-black/10 bg-white text-neutral-900 dark:divide-white/10 dark:border-white/12 dark:bg-[#1c1d20] dark:text-white">
        {bookings.map(({ id, name, note }) => (
          <li key={id} className="flex items-center gap-3 py-2.5 ps-4 pe-2.5">
            <span className="min-w-0 flex-1 text-sm leading-5">
              <span className="block truncate font-medium">{name}</span>
              <span className="block text-neutral-600 dark:text-neutral-400">{note}</span>
            </span>
            <GlassPopconfirm
              asChild
              align="end"
              tone="red"
              title={`Remove “${name}”?`}
              description="The place goes back on sale."
              confirmLabel="Remove"
              cancelLabel="Keep"
              pendingLabel="Removing"
              onConfirm={async () => {
                await cancel(id)
                setBookings((rows) => rows.filter((row) => row.id !== id))
              }}
            >
              <button
                type="button"
                aria-label={`Remove ${name}`}
                className="grid size-10 shrink-0 cursor-pointer place-items-center rounded-full text-neutral-600 outline-none hover:bg-black/5 hover:text-neutral-900 focus-visible:outline-2 focus-visible:outline-[#3291FF] data-[open]:bg-black/8 data-[open]:text-neutral-900 dark:text-neutral-400 dark:hover:bg-white/8 dark:hover:text-white dark:data-[open]:bg-white/12 dark:data-[open]:text-white [&_svg]:size-[18px]"
              >
                <HugeiconsIcon icon={Delete02Icon} />
              </button>
            </GlassPopconfirm>
          </li>
        ))}
        {bookings.length === 0 && <li className="px-4 py-6 text-center text-sm text-neutral-600 dark:text-neutral-400">Nothing is booked.</li>}
      </ul>
      {bookings.length < all.length && (
        <button
          type="button"
          onClick={() => setBookings(all)}
          className="cursor-pointer rounded-full px-3 py-1.5 text-sm font-medium text-neutral-600 outline-none hover:text-neutral-900 focus-visible:outline-2 focus-visible:outline-[#3291FF] dark:text-neutral-400 dark:hover:text-white"
        >
          Put them back
        </button>
      )}
    </div>
  )
}
```

`asChild` puts it on your own button, and the question opens beside that button on a card of its own. Nothing is drawn until it is asked, so every row of a long table can have one. `align="end"` lines it up with the end of the row, and what the row does when it is pressed is not set off by the answers.

## API reference

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title` | `ReactNode` | — | The question, in a few words. |
| `description` | `ReactNode` | — | What the question cannot say: what is lost, who is told. |
| `confirmLabel` | `ReactNode` | `'Confirm'` | The answer that does it: a verb. |
| `cancelLabel` | `ReactNode` | `'Cancel'` | The answer that leaves everything as it is. |
| `tone` | `'blue' \| 'red'` | `'blue'` | The colour of the answer that does it: `red` where something is destroyed. |
| `onConfirm` | `() => unknown` | — | Does it. Return a promise and the question stays, busy, until it settles. |
| `pendingLabel` | `string` | `'Loading'` | What a screen reader hears while the promise runs. Write it in the page's language. |
| `errorLabel` | `ReactNode` | `'That did not work. Try again.'` | What the question says when the promise has failed. |
| `asChild` | `boolean` | `false` | Puts it on the single child element, your own button; the question then opens beside it. |
| `size` | `'sm' \| 'md' \| 'lg'` | `'md'` | The glass button: 32, 40 or 48 px tall, as Button. |
| `side` | `'top' \| 'bottom'` | `'bottom'` | Which way the question opens. It turns round when there is no room. |
| `align` | `'start' \| 'center' \| 'end'` | `'center'` | How it lines up with the button. |
| `open / defaultOpen / onOpenChange` | `boolean / (open) => void` | — | Whether it is asked, when that is yours to keep, or at first; and the change. |
| `disabled` | `boolean` | `false` | The button cannot be pressed. |
| `surface` | `'hybrid' \| 'liquid' \| 'frosted'` | `'hybrid'` | Which glass the button is made of. Without it, the nearest `GlassSurfaceProvider` decides. |
| `tempo` | `'default' \| 'quick'` | `'default'` | `quick`: it opens in 250 ms and shuts in 200. Left out: the page's tempo. |
| `…` | `button props` | — | `aria-label`, `id`, `className` and every other button prop go to the button. |

## Accessibility

- A dialog named by its question and described by what is under it. The focus goes to the answer that changes nothing, Tab to the other; Escape and a press outside cancel, and the focus is back on the button.
- Busy, the answers keep the focus they have, the one at work has `aria-busy`, and a status says `pendingLabel`. A failure is said at once.
- If the row goes with its question, the focus is on the button that took its place.
- With reduced motion it fades in where it is; without WebGL2 it is a plain frosted panel.

Source: https://liquidglass.onemorethink.dev/docs/popconfirm
