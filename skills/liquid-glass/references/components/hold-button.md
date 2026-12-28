<!-- Generated from src/docs/content.ts by scripts/ai-files.ts. Do not edit by hand. -->

# GlassHoldButton

> A button that has to be held. A colour runs over it for as long as it is, the words change where it passes them, and what cannot be undone happens only at the end. Let go sooner, and it runs back.

```tsx
'use client'

import { HugeiconsIcon } from '@hugeicons/react'
import { Delete02Icon } from '@hugeicons/core-free-icons'

import { GlassHoldButton } from '@/components/liquid-glass/glass-hold-button'

/** The work of yours it waits on. */
const remove = () => new Promise((done) => setTimeout(done, 1100))

const COLS = 13
const ROWS = 7

/** 1 around the middle of the grid, falling to 0 at its edge. */
const fade = (col: number, row: number) => {
  const distance = Math.hypot((col - (COLS - 1) / 2) / (COLS / 2), (row - (ROWS - 1) / 2) / (ROWS / 2))
  return Math.min(1, Math.max(0, (1 - distance) / 0.45))
}

// Hold it: red runs over the button, and the words change colour as it passes them. Let go too soon,
// and it runs back. Here it is ready to be held again after a moment.
// Behind them, the Press demo's fine grid on the page's own colour, centred on the row: plain DOM,
// every cell draws its own top and left line, fainter towards the edge.
export default function Demo() {
  return (
    <div className="relative isolate flex h-[18rem] w-full max-w-xl flex-wrap content-center items-center justify-center gap-3 px-4">
      <div aria-hidden className="absolute top-1/2 left-1/2 -z-10 grid -translate-x-1/2 -translate-y-1/2 grid-cols-[repeat(13,40px)]">
        {Array.from({ length: COLS * ROWS }, (_, i) => (
          <span key={i} className="relative size-10" style={{ opacity: fade(i % COLS, Math.floor(i / COLS)) }}>
            <span className="absolute inset-x-0 top-0 h-px bg-black/10 dark:bg-white/10" />
            <span className="absolute inset-y-0 left-0 w-px bg-black/10 dark:bg-white/10" />
          </span>
        ))}
      </div>
      <GlassHoldButton size="lg" icon={<HugeiconsIcon icon={Delete02Icon} />} pendingLabel="Deleting" successLabel="Deleted" resetAfter={1600} onConfirm={remove}>
        Hold to delete
      </GlassHoldButton>
    </div>
  )
}
```

**Use it for**

- What cannot be undone, where a dialog would be too much: deleting, leaving, stopping.
- Actions in a row or a panel, where Slide to Confirm has no room.
- What one could set off by accident with a tap.

**Not for**

- What can be undone: do it at once, and offer Undo in a Toast.
- A choice that needs explaining first: use Alert Dialog, or Popconfirm beside the button.
- The one large step at the end, such as paying: use Slide to Confirm.

```bash
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/hold-button.json
```

The code on this page also uses Hugeicons:

```bash
npm install @hugeicons/core-free-icons @hugeicons/react
```

> The press is UI SDK's, so it needs `@ui-sdk/core` and `@ui-sdk/react`. The install command adds them at the exact version this was built on: UI SDK is in beta and its API may still change.

## Usage

```tsx
import { GlassHoldButton } from '@/components/liquid-glass/glass-hold-button'

<GlassHoldButton
  pendingLabel="Deleting"
  successLabel="Deleted"
  onConfirm={() => deleteProject(project.id)}
>
  Hold to delete
</GlassHoldButton>
```

Say in the words that it is held. `onConfirm` runs once the colour has reached the end, with the finger still down. Return a promise, and the button waits for it: a spinner, then a check. It stays done; `resetAfter` opens it again.

## Examples

### In a panel

```tsx
'use client'

import { GlassHoldButton } from '@/components/liquid-glass/glass-hold-button'
import { GlassPanel } from '@/components/liquid-glass/glass-panel'

/** A request that fails, as one does on a train. */
const fail = () => new Promise((_, no) => setTimeout(() => no(new Error('Offline')), 900))

// On a panel the button is `soft`. The second one's request fails: the fill runs back, the button
// shakes, and it says what happened until it is held again.
export default function Demo() {
  return (
    <GlassPanel className="flex w-full max-w-md flex-col gap-5 p-6 text-sm">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="font-semibold">Leave the island</p>
          <p className="opacity-70">The others keep the map.</p>
        </div>
        <GlassHoldButton variant="soft" successLabel="You have left" resetAfter={2000} onConfirm={() => {}}>
          Hold to leave
        </GlassHoldButton>
      </div>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="font-semibold">Erase the log</p>
          <p className="opacity-70">Every entry, for good.</p>
        </div>
        <GlassHoldButton variant="soft" pendingLabel="Erasing" errorLabel="Not erased" onConfirm={fail}>
          Hold to erase
        </GlassHoldButton>
      </div>
    </GlassPanel>
  )
}
```

This example also uses Card:

```bash
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/card.json
```

On a panel, a card or in a dialog use `variant="soft"`: it has no glass of its own. The second one here fails: the colour runs back, the button shakes, and `errorLabel` stands there until it is held again.

### Tones and time

```tsx
'use client'

import { HugeiconsIcon } from '@hugeicons/react'
import { Rocket01Icon, SquareLock02Icon } from '@hugeicons/core-free-icons'

import { GlassHoldButton } from '@/components/liquid-glass/glass-hold-button'

const done = () => {}

// `tone` is the colour that runs, `duration` how long it takes. With `iconOnly` the words are its name.
export default function Demo() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-3">
      <GlassHoldButton tone="blue" icon={<HugeiconsIcon icon={Rocket01Icon} />} successLabel="Lift-off" resetAfter={1600} duration={2000} onConfirm={done}>
        Hold to launch
      </GlassHoldButton>
      <GlassHoldButton tone="green" successLabel="Approved" resetAfter={1600} duration={800} onConfirm={done}>
        Hold to approve
      </GlassHoldButton>
      <GlassHoldButton tone="neutral" iconOnly icon={<HugeiconsIcon icon={SquareLock02Icon} />} resetAfter={1600} onConfirm={done}>
        Hold to lock
      </GlassHoldButton>
    </div>
  )
}
```

`tone` is the colour that runs and `duration` how long it takes, 1200 ms unless you say otherwise. The longer, the heavier the step feels; over two seconds it is a test of patience.

## API reference

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `children` | `string` | — | The words, and its name: Hold to delete. |
| `onConfirm` | `() => unknown` | — | Runs once it has been held to the end. Return a promise to stay pending until it settles. |
| `onConfirmError` | `(error: unknown) => void` | — | Runs with the reason when `onConfirm` throws or rejects. |
| `duration` | `number` | `1200` | How long it is held, in milliseconds. |
| `pendingLabel / successLabel` | `string` | — | What it says while it waits and once it is done. Without them the words stay. |
| `errorLabel` | `string` | — | Takes the place of the words after a failure, until the next press. |
| `againLabel` | `string` | `'Press again'` | What it says to someone who sent a click and cannot hold. A second click confirms. |
| `resetAfter` | `number` | `0` | Milliseconds after a success before it can be held again. 0: it stays done. |
| `icon / iconOnly` | `ReactNode / boolean` | — | An icon before the words, or alone in a circle; the words are its name then. |
| `tone` | `'red' \| 'blue' \| 'green' \| 'orange' \| 'neutral'` | `'red'` | The colour that runs over it. |
| `variant` | `'glass' \| 'soft'` | `'glass'` | `soft` stands on a panel or in a list and has no glass of its own. |
| `size` | `'sm' \| 'md' \| 'lg'` | `'md'` | 32, 40 or 48 px tall; `soft` is 28, 32 or 40. |
| `disabled` | `boolean` | `false` | Dimmed, and it cannot be held. A hold under way counts no more. |
| `surface / tint / pull` | `GlassSurfaceOptions / number / boolean` | — | Button's own, for the `glass` variant. |
| `className` | `string` | — | On the button. |

## Accessibility

- Space and Enter hold it as a finger does. Escape lets go, and leaves a dialog around it open.
- A screen reader, a switch or a voice sends a click and cannot hold: it is asked to press again, and the second click confirms.
- What it waits for, what is done and what failed are said aloud.
- With reduced motion the colour comes up all over instead of running, in the same time.

Source: https://liquidglasskit.vercel.app/docs/hold-button
