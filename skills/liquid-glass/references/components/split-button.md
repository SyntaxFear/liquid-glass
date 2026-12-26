<!-- Generated from src/docs/content.ts by scripts/ai-files.ts. Do not edit by hand. -->

# GlassSplitButton

> The usual action, and its variations behind a chevron. One body of glass with a hairline in it, and the list swells out of all of it.

```tsx
'use client'

import { HugeiconsIcon } from '@hugeicons/react'
import { AlarmClockIcon, BellOffIcon, EyeIcon, SentIcon } from '@hugeicons/core-free-icons'

import { GlassSplitButton } from '@/components/liquid-glass/glass-split-button'

const actions = [
  { value: 'now', label: 'Send', icon: <HugeiconsIcon icon={SentIcon} /> },
  { value: 'morning', label: 'Send tomorrow at 9:00', icon: <HugeiconsIcon icon={AlarmClockIcon} /> },
  { value: 'quiet', label: 'Send without a sound', icon: <HugeiconsIcon icon={BellOffIcon} /> },
  { value: 'receipt', label: 'Send and ask for a receipt', icon: <HugeiconsIcon icon={EyeIcon} /> },
]

const COLS = 13
const ROWS = 7

/** 1 around the middle of the grid, falling to 0 at its edge. */
const fade = (col: number, row: number) => {
  const distance = Math.hypot((col - (COLS - 1) / 2) / (COLS / 2), (row - (ROWS - 1) / 2) / (ROWS / 2))
  return Math.min(1, Math.max(0, (1 - distance) / 0.45))
}

/** Stands in for your request. */
const send = () => new Promise((done) => setTimeout(done, 1600))

// Press Send: it is busy until the message has gone. Press the chevron, and the other ways of sending
// it come out of the whole button; a press on one of them does that one.
// Behind it, the Press demo's fine grid on the page's own colour, centred on the glass: plain DOM,
// every cell draws its own top and left line, fainter towards the edge.
export default function Demo() {
  return (
    <div className="relative isolate flex h-[21rem] w-full max-w-xl justify-center pt-16">
      <div aria-hidden className="absolute top-1/2 left-1/2 -z-10 grid -translate-x-1/2 -translate-y-1/2 grid-cols-[repeat(13,40px)]">
        {Array.from({ length: COLS * ROWS }, (_, i) => (
          <span key={i} className="relative size-10" style={{ opacity: fade(i % COLS, Math.floor(i / COLS)) }}>
            <span className="absolute inset-x-0 top-0 h-px bg-black/10 dark:bg-white/10" />
            <span className="absolute inset-y-0 left-0 w-px bg-black/10 dark:bg-white/10" />
          </span>
        ))}
      </div>
      <GlassSplitButton size="lg" aria-label="Send" className="self-start" actions={actions} onAction={send} pendingLabel="Sending" menuLabel="Other ways to send" />
    </div>
  )
}
```

**Use it for**

- One action people almost always want, with a few variations of the same: send, send later, send quietly.
- A way of doing something that is chosen once and then used again and again: squash and merge.

**Not for**

- Actions that have nothing to do with each other: use Button Group.
- A button that only opens a list, with no usual action: use Dropdown Menu.
- An action done once, whose success should show on the button: use Action Button.

```bash
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/split-button.json
```

The code on this page also uses Hugeicons:

```bash
npm install @hugeicons/core-free-icons @hugeicons/react
```

> The behaviour (the menu, its keys, the focus, ARIA) comes from UI SDK's Menu and Toolbar, so Split Button needs `@ui-sdk/core` and `@ui-sdk/react`. The install command adds them at the exact version this was built on: UI SDK is in beta and its API may still change.

## Usage

```tsx
import { GlassSplitButton } from '@/components/liquid-glass/glass-split-button'

<GlassSplitButton
  aria-label="Send"
  actions={[
    { value: 'now', label: 'Send', icon: <SendIcon /> },
    { value: 'morning', label: 'Send tomorrow at 9:00', icon: <ClockIcon /> },
    { value: 'quiet', label: 'Send without a sound', icon: <BellOffIcon /> },
  ]}
  onAction={(value) => send(message, value)}
  pendingLabel="Sending"
  menuLabel="Other ways to send"
/>
```

The first of `actions` is the usual one and stands on the button; the others are in the list, and a press on one does it at once. Return a promise from `onAction` and the button is busy until it settles: a spinner takes the icon's place, `pendingLabel` the label's, and neither part takes a press. Where it fails the button is simply free again and says nothing, so catch the failure in `onAction` and tell it yourself, with a Toast for one.

## Examples

### One that remembers

```tsx
'use client'

import { useState } from 'react'

import { GlassSplitButton } from '@/components/liquid-glass/glass-split-button'

const ways = [
  { value: 'merge', label: 'Merge', description: 'Keep all six commits, and add one that joins them.' },
  { value: 'squash', label: 'Squash and merge', description: 'Put the six commits into one.' },
  { value: 'rebase', label: 'Rebase and merge', description: 'Put the six commits on top of main, one by one.' },
]

const wait = () => new Promise((done) => setTimeout(done, 1400))

// With `remember` the list only says what the button does: choose Squash and merge, and the button
// takes its name; nothing is merged until you press it. The glass is tinted here, and so is its list:
// a blue on which the small words of the list still read.
export default function Demo() {
  const [merged, setMerged] = useState('')
  return (
    <div className="flex h-[21rem] w-full max-w-md flex-col items-center gap-4 pt-10">
      <GlassSplitButton
        remember
        aria-label="Merge"
        material="tinted"
        className="bg-[#1763e0] text-white"
        actions={ways}
        pendingLabel="Merging"
        menuLabel="How to merge"
        onAction={async (value) => {
          await wait()
          setMerged(ways.find((way) => way.value === value)?.label ?? '')
        }}
      />
      <p className="text-sm text-neutral-600 dark:text-neutral-400">{merged ? `Done: ${merged}` : 'Amina approved these changes'}</p>
    </div>
  )
}
```

With `remember` the list says which action the button does: choosing there changes the button, letter by letter, and does nothing yet, so a merge is never one slip away. `value` and `onValueChange` keep the choice where you want it, in the person's settings for instance. A `description` tells the rows apart. `material="tinted"` with a `bg-*` class colours the button, and the list with it.

## API reference

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `actions` | `{ value; label; icon?; description?; destructive?; disabled? }[]` | — | The usual action first, then its variations. `destructive` makes a row red. |
| `onAction` | `(value) => unknown` | — | Does the action with this value. Return a promise and the button is busy until it settles. |
| `remember` | `boolean` | `false` | The list says which action the button does, and does none itself. |
| `value` | `V` | — | With `remember`: the action the button does, when it is yours to keep. |
| `defaultValue` | `V` | `actions[0].value` | With `remember`: the action it does at first. |
| `onValueChange` | `(value) => void` | — | With `remember`: runs with the new choice. |
| `pendingLabel` | `string` | — | What the button says while it is busy, and what a screen reader hears. Default: its label. |
| `menuLabel` | `string` | `'More options'` | What a screen reader says for the chevron. Write it in the page's language. |
| `size` | `'sm' \| 'md' \| 'lg'` | `'md'` | 32, 40 or 48 px tall, as Button Group. |
| `material` | `'clear' \| 'tinted'` | `'clear'` | `tinted` takes the colour of the `bg-*` class in `className`. |
| `surface` | `'hybrid' \| 'liquid' \| 'frosted'` | `'hybrid'` | Which glass it is. Without it, the nearest `GlassSurfaceProvider` decides. |
| `tint` | `number` | — | How much tint covers what lies behind (0–1). Giving it makes the glass `liquid`; `hybrid` and `frosted` do not take it. |
| `disabled` | `boolean` | `false` | Neither part can be pressed. |
| `side` | `'top' \| 'right' \| 'bottom' \| 'left'` | `'bottom'` | The side the list opens on. It flips when there is no room. |
| `align` | `'start' \| 'center' \| 'end'` | `'center'` | How the list lines up with the button. |
| `tempo` | `'default' \| 'quick'` | `'default'` | `quick`: the list opens in 250 ms and shuts in 200. Left out: the page's tempo. |
| `className` | `string` | — | On the body: its place, its width, its colour with `tinted`. |

## Accessibility

- A toolbar of two buttons with one tab stop: ← and → go between them. Give it an `aria-label`.
- The chevron is a menu button with a name of its own (`menuLabel`): ↓, Enter and Space open the list, Escape shuts it and the focus is back on the chevron. With `remember` its rows are radio items, and the one in use is checked.
- Busy, the button keeps the focus, has `aria-busy`, and a status says `pendingLabel`.
- Without WebGL2 it is a plain frosted pill and list.

Source: https://liquidglasskit.vercel.app/docs/split-button
