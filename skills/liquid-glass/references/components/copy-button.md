<!-- Generated from src/docs/content.ts by scripts/ai-files.ts. Do not edit by hand. -->

# GlassCopyButton

> Copies a text and says so on itself: its two sheets give way to a check that draws itself in, and two seconds later they are back.

```tsx
'use client'

import { GlassCopyButton } from '@/components/liquid-glass/glass-copy-button'

const COLS = 13
const ROWS = 7

/** 1 around the middle of the grid, falling to 0 at its edge. */
const fade = (col: number, row: number) => {
  const distance = Math.hypot((col - (COLS - 1) / 2) / (COLS / 2), (row - (ROWS - 1) / 2) / (ROWS / 2))
  return Math.min(1, Math.max(0, (1 - distance) / 0.45))
}

// Press one: its two sheets give way to a check that draws itself in, the word follows letter by
// letter, and two seconds later both are back. The button keeps its width all the while.
// Behind them, the Press demo's fine grid on the page's own colour, centred on the row: plain DOM,
// every cell draws its own top and left line, fainter towards the edge.
export default function Demo() {
  return (
    <div className="relative isolate flex h-[18rem] w-full max-w-xl items-center justify-center gap-3">
      <div aria-hidden className="absolute top-1/2 left-1/2 -z-10 grid -translate-x-1/2 -translate-y-1/2 grid-cols-[repeat(13,40px)]">
        {Array.from({ length: COLS * ROWS }, (_, i) => (
          <span key={i} className="relative size-10" style={{ opacity: fade(i % COLS, Math.floor(i / COLS)) }}>
            <span className="absolute inset-x-0 top-0 h-px bg-black/10 dark:bg-white/10" />
            <span className="absolute inset-y-0 left-0 w-px bg-black/10 dark:bg-white/10" />
          </span>
        ))}
      </div>
      <GlassCopyButton size="lg" value="https://tide.app/i/7QK2" label="Copy link" copiedLabel="Copied" />
      <GlassCopyButton size="lg" iconOnly value="https://tide.app/i/7QK2" label="Copy link" />
    </div>
  )
}
```

**Use it for**

- A link, a code, an address: anything one would otherwise select by hand.
- A booking number in a sentence, pressed where it stands.

**Not for**

- Sending something to someone: use Button with the system's share sheet.
- Another action whose success should show on the button: use Action Button.

```bash
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/copy-button.json
```

> The glass one is a GlassButton, so Copy Button needs `@ui-sdk/core` and `@ui-sdk/react`. The install command adds them at the exact version this was built on: UI SDK is in beta and its API may still change.

## Usage

```tsx
import { GlassCopyButton } from '@/components/liquid-glass/glass-copy-button'

<GlassCopyButton value={url} label="Copy link" />

<GlassCopyButton variant="soft" size="sm" value={code} />

<p>
  Your booking is <GlassCopyButton variant="text" value="NX-4821" />.
</p>

<GlassCopyButton value={() => fetchInvite()} label="Copy invite" />
```

The button has room for both words from the start, so nothing beside it moves. A `value` can be a function that is called on the press, and may return a promise: a spinner shows if it takes more than a moment. On a page without https, where the browser has no clipboard for you, it copies in the old way.

## Examples

### In a panel, in a sentence, and refused

```tsx
'use client'

import { GlassCopyButton } from '@/components/liquid-glass/glass-copy-button'
import { GlassPanel } from '@/components/liquid-glass/glass-panel'
import { GlassScrollBar, NO_BARS } from '@/components/liquid-glass/glass-scroll-bar'

const steps = 'ssh deck@harbour.local\ncd ~/tides && git pull\npnpm start --port 4100'

/** Stands in for a request that is turned down. */
const invite = () => new Promise<string>((_, refuse) => setTimeout(() => refuse(new Error('403')), 900))

// Top: `soft` in the head of a panel. Middle: `text`, where the code itself is what you press.
// Bottom: a value that is fetched when you press, and refused, so the button says that it has not
// copied anything.
export default function Demo() {
  return (
    <div className="flex w-full max-w-md flex-col gap-6 text-neutral-900 dark:text-white">
      <GlassPanel>
        <div className="flex items-center justify-between py-2 ps-4 pe-2">
          <span className="text-[13px] font-medium opacity-70">start.sh</span>
          <GlassCopyButton variant="soft" size="sm" value={steps} />
        </div>
        <pre dir="ltr" className={`overflow-x-auto px-4 pb-4 font-mono text-[13px] leading-6 ${NO_BARS}`}>{steps}</pre>
        <GlassScrollBar axis="x" />
      </GlassPanel>
      <p className="text-[15px] leading-6 text-pretty">
        Your booking is <GlassCopyButton variant="text" value="NX-4821" className="font-mono" />. Show it to Eleni at the blue door, or give her your phone number, <GlassCopyButton variant="text" value="+306900000000">690 000 0000</GlassCopyButton>.
      </p>
      <div className="flex items-center justify-between gap-4">
        <span className="text-[15px]">Invite for a guest</span>
        <GlassCopyButton value={invite} label="Copy invite" errorLabel="Not allowed" />
      </div>
    </div>
  )
}
```

This example also uses Card and Dropdown Menu:

```bash
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/card.json https://liquidglasskit.vercel.app/r/dropdown-menu.json
```

Inside something that is glass or a panel already, take `soft`: a GlassSoftButton, never glass on glass. `text` makes the text itself the button; `children` shows it another way than it is copied, as the phone number here. When the value cannot be had or the browser refuses, the button says `errorLabel` and `onCopyError` gets the reason.

## API reference

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value` | `string \| (() => string \| Promise<string>)` | — | The text to copy, or a function that gives it when the button is pressed. |
| `variant` | `'glass' \| 'soft' \| 'text'` | `'glass'` | On the page, inside another surface, or the text itself. |
| `label` | `string` | `'Copy'` | What it says, and its name. |
| `copiedLabel` | `string` | `'Copied'` | What it says once the text is copied. |
| `errorLabel` | `string` | `'Not copied'` | What it says when it could not be. |
| `iconOnly` | `boolean` | `false` | The icon alone, in a square; the labels are for a screen reader then. |
| `children` | `ReactNode` | — | With `text`: the words to show, when they are not the value. |
| `size` | `'sm' \| 'md' \| 'lg'` | `'md'` | 32, 40 or 48 px tall; `soft` 28, 32 or 40. `text` is as large as the text around it. |
| `resetAfter` | `number` | `2000` | How long it says so (ms). `0` stays. |
| `onCopied` | `(text: string) => void` | — | Runs with the text once it is copied. |
| `onCopyError` | `(error: unknown) => void` | — | Runs with the reason when it could not be. |
| `material` | `'clear' \| 'tinted'` | `'clear'` | With `glass`: `tinted` takes the colour of your own `bg-*` class. |
| `surface` | `'hybrid' \| 'liquid' \| 'frosted'` | `'hybrid'` | With `glass`: which glass it is. Without it, the nearest `GlassSurfaceProvider` decides. |
| `tint` | `number` | — | With `glass`: how much tint covers what lies behind (0–1). Giving it makes the glass `liquid`; `hybrid` and `frosted` do not take it. |
| `pull` | `boolean` | `true` | With `glass`: held and dragged, it follows the pointer a little way. |
| `tempo` | `'default' \| 'quick'` | `'default'` | `quick`: the words change in 250 ms. Left out: the page's tempo. |
| `className` | `string` | — | On the button. |
| `…` | `button props` | — | Every other native prop goes to the button. A press you prevent in `onClick` copies nothing. |

## Accessibility

- A native button whose name stays `label`. What has happened is said once, politely, by a status beside it.
- With `text` it is a `span` with the role and the keys of a button, so that a long text wraps with the sentence; its name is the label and the text: "Copy NX-4821".
- Give each its own label where several stand on a page: "Copy link", "Copy code".
- With reduced motion the check is there at once; without WebGL2 it is a plain frosted button.

Source: https://liquidglasskit.vercel.app/docs/copy-button
