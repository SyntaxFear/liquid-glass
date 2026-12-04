<!-- Generated from src/docs/content.ts by scripts/ai-files.ts. Do not edit by hand. -->

# GlassButton

> A button made of glass. Clear glass bends the page behind it; tinted glass takes your background colour.

```tsx
import { HugeiconsIcon } from '@hugeicons/react'
import { PlayIcon } from '@hugeicons/core-free-icons'

import { GlassButton } from '@/components/liquid-glass'

const COLS = 13
const ROWS = 7

/** 1 around the middle of the grid, falling to 0 at its edge. */
const fade = (col: number, row: number) => {
  const distance = Math.hypot((col - (COLS - 1) / 2) / (COLS / 2), (row - (ROWS - 1) / 2) / (ROWS / 2))
  return Math.min(1, Math.max(0, (1 - distance) / 0.45))
}

// Clear glass bends whatever sits behind it: here, only a fine grid centred on the glass,
// on the page's own colour. Watch its lines bend at the rim. The grid is plain DOM: every
// cell draws its own top and left line, fainter the further it is from the glass.
export default function Demo() {
  return (
    <div className="relative isolate flex h-72 w-full max-w-xl items-center justify-center">
      <div aria-hidden className="absolute top-1/2 left-1/2 -z-10 grid -translate-x-1/2 -translate-y-1/2 grid-cols-[repeat(13,40px)]">
        {Array.from({ length: COLS * ROWS }, (_, i) => (
          <span key={i} className="relative size-10" style={{ opacity: fade(i % COLS, Math.floor(i / COLS)) }}>
            <span className="absolute inset-x-0 top-0 h-px bg-black/10 dark:bg-white/10" />
            <span className="absolute inset-y-0 left-0 w-px bg-black/10 dark:bg-white/10" />
          </span>
        ))}
      </div>
      <GlassButton size="xl" tint={0} icon={<HugeiconsIcon icon={PlayIcon} />} iconPosition="start">
        Play
      </GlassButton>
    </div>
  )
}
```

**Use it for**

- One action: a call to action, a toolbar button, a link that looks like a button.
- Clear glass over imagery or colour, where the bend shows.

**Not for**

- An async action whose result should show on the button: use GlassActionButton.
- Choosing between options: use GlassTabs.
- Every button of a dense form: keep the glass for the action that matters.

```bash
npx shadcn@4.24.1 add https://liquidglass.onemorethink.dev/r/button.json
```

> The button underneath is UI SDK's, so Button needs `@ui-sdk/core` and `@ui-sdk/react`. Return a Promise from `onClick` and the button stays pending until it settles: it ignores further presses and says so to screen readers. The install command adds both packages at the exact version this was built on: UI SDK is in beta and its API may still change.

## Usage

```tsx
import { GlassButton } from '@/components/liquid-glass'

<GlassButton>Get started</GlassButton>
<GlassButton material="tinted" className="bg-sky-500 text-white">Save</GlassButton>
<GlassButton asChild>
  <Link href="/docs">Read the docs</Link>
</GlassButton>
```

## Examples

### Every prop, side by side

```tsx
import { HugeiconsIcon } from '@hugeicons/react'
import { ArrowLeft02Icon, ArrowRight02Icon, PlusIcon } from '@hugeicons/core-free-icons'
import type { ReactNode } from 'react'

import { GlassButton } from '@/components/liquid-glass'

// One row per prop, its values side by side. The buttons of a row sit 10 px apart: hold one
// and pull it towards its neighbour, and under 6 px the two melt into one body.
function Row({ prop, children }: { prop: string; children: ReactNode }) {
  return (
    <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-6">
      <code className="w-20 shrink-0 font-mono text-xs text-neutral-600 dark:text-neutral-400">{prop}</code>
      <div className="relative isolate flex flex-wrap items-center gap-2.5">{children}</div>
    </div>
  )
}

export default function Demo() {
  return (
    <div className="flex w-full max-w-xl flex-col gap-10">
      {/* Clear glass bends the page; tinted glass takes the button's own background class. */}
      <Row prop="material">
        <GlassButton size="lg">Clear</GlassButton>
        <GlassButton size="lg" material="tinted" className="bg-blue-600 text-white">
          Save
        </GlassButton>
        <GlassButton size="lg" material="tinted" className="bg-rose-600 text-white">
          Delete
        </GlassButton>
        <GlassButton size="lg" material="tinted" className="border border-black/15 bg-white text-neutral-900">
          Share
        </GlassButton>
      </Row>

      {/* Clear glass only: 0 lets what lies behind it through, 1 covers it, and the steps between
          cover it by that much. A flat disc behind each to see it by, the page at both its ends. */}
      <Row prop="tint">
        {[0, 0.25, 0.5, 0.75, 1].map((tint) => (
          <span key={tint} className="relative isolate">
            <span aria-hidden className="absolute top-1/2 left-1/2 -z-10 size-16 -translate-1/2 rounded-full bg-[#ff6b35]" />
            <GlassButton size="lg" tint={tint} className="w-20 px-0">
              {tint}
            </GlassButton>
          </span>
        ))}
      </Row>

      <Row prop="size">
        <GlassButton size="sm" material="tinted" className="bg-emerald-600 text-white">
          sm
        </GlassButton>
        <GlassButton size="md" material="tinted" className="bg-emerald-600 text-white">
          md
        </GlassButton>
        <GlassButton size="lg" material="tinted" className="bg-emerald-600 text-white">
          lg
        </GlassButton>
        <GlassButton size="xl" material="tinted" className="bg-emerald-600 text-white">
          xl
        </GlassButton>
      </Row>

      {/* `icon` with `iconPosition`; an icon alone needs an `aria-label`. */}
      <Row prop="icon">
        <GlassButton size="lg" icon={<HugeiconsIcon icon={ArrowLeft02Icon} />} iconPosition="start">
          Back
        </GlassButton>
        <GlassButton size="lg" material="tinted" className="bg-violet-600 text-white" icon={<HugeiconsIcon icon={ArrowRight02Icon} />}>
          Next
        </GlassButton>
        <GlassButton size="lg" material="tinted" aria-label="Add" className="w-12 bg-amber-500 !px-0 text-neutral-950">
          <HugeiconsIcon icon={PlusIcon} />
        </GlassButton>
      </Row>

      {/* Held and dragged, a button follows the pointer a little way; `pull={false}` keeps it in place. */}
      <Row prop="pull">
        <GlassButton size="lg" material="tinted" className="bg-neutral-900 text-white dark:bg-white dark:text-neutral-900">
          Hold and drag
        </GlassButton>
        <GlassButton size="lg" pull={false}>
          Stays put
        </GlassButton>
      </Row>
    </div>
  )
}
```

One row per prop, its values next to each other: `material` (clear glass and three colours of tinted glass), `tint` in five steps from 0 to 1 over flat colour, the four of `size`, `icon` with `iconPosition`, and `pull`. The buttons of a row sit 10 px apart: hold one and pull it towards its neighbour, and the two melt into one body.

### Tinted colours and sizes

```tsx
import { GlassButton } from '@/components/liquid-glass'

// Tinted glass takes the button's own background class, then adds light and shadow.
// Top row: your colours. Bottom row: the four sizes.
export default function Demo() {
  return (
    <div className="flex flex-col items-center gap-10">
      <div className="flex flex-wrap items-center justify-center gap-3">
        <GlassButton material="tinted" size="lg" className="bg-blue-600 text-white">
          Continue
        </GlassButton>
        <GlassButton material="tinted" size="lg" className="bg-neutral-900 text-white dark:bg-white dark:text-neutral-900">
          Publish
        </GlassButton>
        <GlassButton material="tinted" size="lg" className="bg-rose-600 text-white">
          Delete
        </GlassButton>
        <GlassButton material="tinted" size="lg" className="border border-black/15 bg-white text-neutral-900">
          Cancel
        </GlassButton>
      </div>
      <div className="flex flex-wrap items-center justify-center gap-3">
        <GlassButton material="tinted" size="sm" className="bg-emerald-600 text-white">
          Small
        </GlassButton>
        <GlassButton material="tinted" size="md" className="bg-emerald-600 text-white">
          Medium
        </GlassButton>
        <GlassButton material="tinted" size="lg" className="bg-emerald-600 text-white">
          Large
        </GlassButton>
        <GlassButton material="tinted" size="xl" className="bg-emerald-600 text-white">
          Extra large
        </GlassButton>
      </div>
    </div>
  )
}
```

Colour tinted glass with a normal class such as `bg-sky-500`; the glass paints itself in that colour and adds light and shadow. A `border-*` class becomes the glass rim.

### As a link (asChild)

```tsx
import { HugeiconsIcon } from '@hugeicons/react'
import { ArrowRight02Icon } from '@hugeicons/core-free-icons'

import { GlassButton } from '@/components/liquid-glass'

// `asChild` puts the glass on your own element. The same works with a Next.js or
// TanStack Router <Link>: it stays a real link with its own navigation.
export default function Demo() {
  return (
    <div className="flex flex-col items-center gap-6 text-center">
      <div>
        <p className="text-3xl font-semibold tracking-tight text-neutral-900 dark:text-white">Start building</p>
        <p className="mt-2 text-base text-neutral-600 dark:text-neutral-400">Everything you need is in the docs.</p>
      </div>
      <GlassButton asChild material="tinted" size="lg" icon={<HugeiconsIcon icon={ArrowRight02Icon} />} className="bg-violet-600 text-white">
        <a href="/docs">Read the docs</a>
      </GlassButton>
    </div>
  )
}
```

With `asChild` the glass goes on your single child element instead of a `<button>`: an `<a>`, a Next.js `<Link>`, a TanStack Router `<Link>`. Your element keeps its own props and navigation.

### Over colour with a scrim

```tsx
import { HugeiconsIcon } from '@hugeicons/react'
import { ArrowRight02Icon, PlayIcon } from '@hugeicons/core-free-icons'

import { GlassButton } from '@/components/liquid-glass'

// Clear glass over colour. The backdrop is plain DOM: flat discs of colour on a dark scene
// and a dark scrim over them. The glass sees both, and the text, so the buttons sit in the scene.
export default function Demo() {
  return (
    <div className="relative isolate flex h-96 w-full max-w-2xl flex-col items-start justify-end overflow-hidden rounded-3xl bg-[#0b1030] p-8">
      <div aria-hidden className="absolute inset-0 -z-20">
        <span className="absolute -top-24 -left-16 size-80 rounded-full bg-[#22d3ee]" />
        <span className="absolute -top-32 right-4 size-72 rounded-full bg-[#a855f7]" />
        <span className="absolute -right-20 -bottom-28 size-96 rounded-full bg-[#ec4899]" />
        <span className="absolute -bottom-40 left-24 size-80 rounded-full bg-[#1d4ed8]" />
      </div>
      <div aria-hidden className="absolute inset-0 -z-10 bg-black/35" />
      <p className="text-xs font-semibold tracking-[0.18em] text-white/70">TROMSØ · WINTER SEASON</p>
      <h3 className="mt-2 max-w-sm text-4xl leading-[1.05] font-semibold tracking-tight text-white">Chase the northern lights</h3>
      <div className="mt-6 flex flex-wrap gap-3">
        <GlassButton size="lg" tint={0.35} icon={<HugeiconsIcon icon={ArrowRight02Icon} />}>
          Plan the trip
        </GlassButton>
        <GlassButton size="lg" tint={0.15} icon={<HugeiconsIcon icon={PlayIcon} />} iconPosition="start">
          Watch the film
        </GlassButton>
      </div>
    </div>
  )
}
```

Clear glass repaints what lies behind it: background colours, gradients and images, `<img>` and `<video>` the way the page crops them (`object-fit`), text, inline SVG icons and backdrop blur, in their stacking order. Shadows, `::before`/`::after` and conic gradients are not painted.

> An image from another origin must be served with CORS headers (image CDNs usually send them): the glass requests it again with CORS, and leaves it out if the server refuses.

### Square corners

```tsx
import { HugeiconsIcon } from '@hugeicons/react'
import { PlusIcon } from '@hugeicons/core-free-icons'

import { GlassButton } from '@/components/liquid-glass'

// The glass takes the button's own corners: add a `rounded-*` class and the lens follows.
// Fine ruled lines show the bend running along the straight edges and around each corner.
export default function Demo() {
  return (
    <div className="relative isolate flex h-72 w-full max-w-2xl flex-wrap items-center justify-center gap-4 overflow-hidden rounded-3xl">
      <div aria-hidden className="absolute inset-0 -z-10 flex flex-col justify-between">
        {Array.from({ length: 33 }, (_, i) => (
          <span key={i} className="h-px bg-black/10 dark:bg-white/10" />
        ))}
      </div>
      <GlassButton size="xl" className="rounded-2xl" icon={<HugeiconsIcon icon={PlusIcon} />} iconPosition="start">
        New project
      </GlassButton>
      <GlassButton size="xl" material="tinted" className="rounded-2xl bg-neutral-900 text-white dark:bg-white dark:text-neutral-900">
        Open
      </GlassButton>
    </div>
  )
}
```

The glass takes the corners of the element it sits on. Add a `rounded-*` class and the lens, its rim and its shadow follow; the bend stays as deep as on a pill.

### Hold and drag (pull)

```tsx
import { HugeiconsIcon } from '@hugeicons/react'
import { Mic01Icon, PlusIcon } from '@hugeicons/core-free-icons'

import { GlassButton } from '@/components/liquid-glass'

const TICKS = 61

// Hold a button and drag away (`pull`, on by default). It comes after the pointer a little way through a rubber
// band, stretches along the pull and thins across it, and swings back like gel when you let go.
// The round ones are small, so they follow from the very point you pressed; the wide one waits
// until the pointer is past its edge. Behind them a ruler to read the stretch against: plain
// DOM, one thin line per tick, fainter towards the ends.
export default function Demo() {
  return (
    <div className="relative isolate flex h-72 w-full max-w-xl items-center justify-center gap-4 overflow-hidden">
      <div aria-hidden className="absolute top-1/2 left-1/2 -z-10 flex -translate-x-1/2 -translate-y-1/2 items-center gap-[7px]">
        {Array.from({ length: TICKS }, (_, i) => (
          <span
            key={i}
            className={`w-px bg-black/15 dark:bg-white/15 ${i % 10 === 0 ? 'h-28' : i % 5 === 0 ? 'h-20' : 'h-10'}`}
            style={{ opacity: Math.min(1, (1 - Math.abs(i - (TICKS - 1) / 2) / ((TICKS - 1) / 2)) / 0.4) }}
          />
        ))}
      </div>
      <GlassButton size="lg" aria-label="Add" className="w-12 !px-0">
        <HugeiconsIcon icon={PlusIcon} />
      </GlassButton>
      <GlassButton size="lg">
        Hold and drag
      </GlassButton>
      <GlassButton size="lg" material="tinted" aria-label="Record" className="w-12 bg-neutral-900 !px-0 text-white dark:bg-white dark:text-neutral-900">
        <HugeiconsIcon icon={Mic01Icon} />
      </GlassButton>
    </div>
  )
}
```

A pointer that holds the button and drags away pulls it after itself. The button follows a little way through a rubber band (10 px at most on a wide button), stretches along the pull and thins across it, and swings back like gel when you let go. A button up to 72 px follows from the point it was pressed at; a wider one moves only once the pointer is past its edge. On by default (`pull={false}` keeps the button in its place), and still under reduced motion. Let go outside the button and nothing is clicked, as with any button.

Two buttons that come near each other melt into one body, as two drops of liquid do: pull the round button towards the wide one above. Within reach the sides that face each other lean out, nearer still a bridge forms, and it thins and lets go as they part. They begin to melt once the gap between them is under 6 px, and join under half of that (`COHESION` in `engine.ts`). Joined, hold one and part of its light runs on into the other. Every button of the kit does it, Action Button and Button Group included; a card, a menu or a lens never melts.

> Speed: the kit has two, Default and Quick. Quick plays Emil Kowalski's timings; the default is the speed the glass was made with. Set it on one component with `tempo`, or for the whole page once with `setGlassTempo('quick')`; the prop wins over the page. Nothing extra to install.

## API reference

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `tempo` | `'default' \| 'quick'` | `'default'` | On `GlassButton`: `quick`: the label changes in 250 ms instead of about 400 (Emil Kowalski's timings). Left out: the page's tempo (`setGlassTempo`), else `default`, the speed it was made with. |
| `material` | `'clear' \| 'tinted'` | `'clear'` | Clear bends the page; tinted uses the background colour. |
| `surface` | `'hybrid' \| 'liquid' \| 'frosted'` | `'hybrid'` | Which glass: `hybrid`, frosted with a clear rim, the clear `liquid` or the milky `frosted`; clear glass only. Without it, the nearest `GlassSurfaceProvider` decides, else `hybrid`, or `liquid` where you give a `tint`. |
| `size` | `'sm' \| 'md' \| 'lg' \| 'xl'` | `'md'` | Height 32, 40, 48 or 64 px. |
| `icon` | `ReactNode` | — | An icon element (e.g. a Hugeicons icon). |
| `iconPosition` | `'start' \| 'end'` | `'end'` | Which side the icon sits on. |
| `tint` | `number` | `0.6` | Clear glass only: how much tint covers the backdrop (0–1). Left out, glass with text behind it covers 0.85 and blurs by 3 px, as Card does, so the label reads. |
| `asChild` | `boolean` | `false` | Put the glass on the single child element instead of a `<button>`. |
| `pull` | `boolean` | `true` | Hold and drag: the button follows the pointer a little way, stretches along the pull and swings back when let go. |
| `…rest` | `button attributes` | — | Passed to the button: `onClick`, `disabled`, `type`, and UI SDK's `pendingAnnouncement` and `focusableWhenDisabled`. |

## Accessibility

- A real `<button>` (or your own element with `asChild`): focus, Enter and Space work as usual.
- The glass canvas is `aria-hidden`; only your label is announced.
- Icon-only buttons need an `aria-label`.

Source: https://liquidglass.onemorethink.dev/docs/button

# GlassActionButton

> A button for one async action. Its arrow floats apart as a glass droplet; press it and the droplet melts into the body, and stays.

```tsx
import { HugeiconsIcon } from '@hugeicons/react'
import { RotateCcwIcon } from '@hugeicons/core-free-icons'
import { useState } from 'react'

import { GlassActionButton } from '@/components/liquid-glass'

const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms))

// The wave in blue: deep, vivid, light and pale, as `colors` reads them.
const BLUE = ['#0b3fb8', '#0a6cff', '#5aa9ff', '#d6e9ff']

// Press it: the arrow droplet melts into the button and stays merged.
// "Start over" changes `resetKey`: the droplet splits off again and the label morphs back.
// Each new label comes in letter by letter.
// `sweep` is for the one action that changes the whole screen: on the success the page is drawn
// a little towards the button and the wave opens as a ring from the button
// (`from: 'center'`) with the kit's own settings, only its colours turned blue (`colors`).
// Give it `change` too to turn the page behind the wave; leave `sweep` out for an ordinary action.
export default function Demo() {
  const [run, setRun] = useState(0)
  return (
    <div className="flex flex-col items-center gap-6">
      <GlassActionButton
        resetKey={run}
        size="lg"
        material="tinted"
        className="bg-[#0a6cff] text-white"
        pendingLabel="Deploying"
        successLabel="Deployed"
        onAction={() => wait(1400)}
        sweep={{ from: 'center', colors: BLUE }}
      >
        Deploy to production
      </GlassActionButton>
      <button
        type="button"
        onClick={() => setRun((n) => n + 1)}
        className="flex cursor-pointer items-center gap-1.5 text-sm text-neutral-600 hover:text-neutral-900 dark:text-neutral-400 dark:hover:text-white"
      >
        <HugeiconsIcon icon={RotateCcwIcon} className="size-3.5" />
        Start over
      </button>
    </div>
  )
}
```

**Use it for**

- One async commit whose result belongs on the button: Deploy, Publish, Add to cart, Subscribe.
- Actions that stay done: the merged "Deployed ✓" is the new state of the page.

**Not for**

- Plain links and instant actions: use GlassButton.
- Toggling back and forth between two states: use GlassTabs.
- More than one per screen: the droplet is the kit's one gooey effect, keep it special.

```bash
npx shadcn@4.24.1 add https://liquidglass.onemorethink.dev/r/action-button.json
```

The button itself (no second press while the action runs, the busy state, focus, a disabled `<fieldset>`) is UI SDK's Button, so Action Button needs `@ui-sdk/core` and `@ui-sdk/react`. The install command adds them at the exact version this was built on: UI SDK is in beta and its API may still change.

## Usage

```tsx
import { GlassActionButton } from '@/components/liquid-glass'

<GlassActionButton
  material="tinted"
  className="bg-neutral-900 text-white"
  pendingLabel="Deploying"
  successLabel="Deployed"
  onAction={deploy} // return the promise
>
  Deploy
</GlassActionButton>
```

## The flow

- **Idle.** The arrow floats apart from the body as a separate glass droplet.
- **Press.** The droplet stretches back on a gooey bridge and melts into the body.
- **Pending.** One body; the label morphs to `pendingLabel` and a spinner turns where the arrow was, until the promise from `onAction` settles.
- **Success.** Still one body: `successLabel` and a check that draws itself in. As it lands the glass swells, as if hovered and pressed at the same time, lights up from its middle as a press lights it, and stretches the label and the check with it; it lets go a moment after the label is in. It stays merged, unless you set `resetAfter`.
- **Error.** If `onAction` throws, the droplet splits off again, `errorLabel` takes the label's place until the next press and `onActionError` gets the error.
- **Start over.** Change `resetKey` and the droplet splits off again from any state. Don't remount the button with `key`: that snaps it back.

## Examples

### Reset after success, and a failing action

```tsx
import { HugeiconsIcon } from '@hugeicons/react'
import { PlusIcon } from '@hugeicons/core-free-icons'

import { GlassActionButton } from '@/components/liquid-glass'

const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms))

// Left: `resetAfter` splits the droplet off again after a success.
// Right: a rejected action splits it off at once, `errorLabel` says so until the next press,
// and `onActionError` gets the error.
export default function Demo() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-5">
      <GlassActionButton
        size="lg"
        material="tinted"
        className="bg-blue-600 text-white"
        icon={<HugeiconsIcon icon={PlusIcon} />}
        pendingLabel="Adding"
        successLabel="Added"
        resetAfter={2400}
        onAction={() => wait(900)}
      >
        Add to cart
      </GlassActionButton>
      <GlassActionButton
        size="lg"
        material="tinted"
        className="bg-rose-600 text-white"
        pendingLabel="Sending"
        errorLabel="Not sent, retry"
        onAction={() => wait(900).then(() => Promise.reject(new Error('Offline')))}
        onActionError={(error) => console.warn(error)}
      >
        Send (fails)
      </GlassActionButton>
    </div>
  )
}
```

With `resetAfter={2400}` the droplet splits off again 2.4 seconds after a success, ready for the next press. Any icon element can be the droplet with `icon`; the spinner and the check are built in.

## An action that turns the page

Some actions change everything on the screen: Publish, Pay, Sign in. Give that one button `sweep`. The button shows its `pendingLabel` and its spinner for as long as the action runs; when the action succeeds the page is drawn a little towards where the wave will leave from (the top of the screen, unless `from` says otherwise), a wave of colour crosses the screen, and behind it the success has landed and the page is the next one. The button at the top of this page has it, as a ring opening from under the button (`from: 'center'`) in four blues of its own (`colors`): press Deploy.

```tsx
<GlassActionButton
  pendingLabel="Publishing"
  successLabel="Published"
  onAction={publish}                                   // what the page waits on
  sweep={{
    change: () => router.push('/published'),           // what turns the page
    from: 'top',                                       // or bottom, left, right, center
    colors: ['#cb30e0', '#ff2d55', '#ff8d28', '#ffcc00'],
  }}
>
  Publish
</GlassActionButton>
```

This is Sweep (`sweepPage` of `glass-sweep.ts`), called from the button: `onAction` is the work the page waits on, and `sweep.change` is what turns the page, a navigation or a state update (flushed for you). `from` and `colors` are Sweep's own, and default to `SWEEP`'s; `sweep` alone, with no `change`, sends the band across the page as it is. The page is given a second and a half to lean in however soon the action is done, so keep `sweep` for an action worth that wait. An action that fails lets the page go without turning it. Where no sweep can play (reduced motion, no WebGL, no view transitions) the button behaves as it does without `sweep`, and `change` is still called. It is the same motion as glimm's Publish demo (glimm.dev, MIT), from which Sweep is ported.

## API reference

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `children` | `ReactNode` | — | The idle label, and the button's accessible name. |
| `onAction` | `() => unknown` | — | Required. Runs on press; return a promise to stay pending until it settles. |
| `onActionError` | `(error) => void` | — | Called when `onAction` throws; the button returns to idle. |
| `pendingLabel` | `ReactNode` | `children` | Label while `onAction` runs. |
| `successLabel` | `ReactNode` | `children` | Label after it succeeds. |
| `errorLabel` | `ReactNode` | `children` | Replaces the idle label after a failure, until the next press. Say what went wrong and that a press tries again. |
| `resetAfter` | `number` | `0` | Milliseconds before splitting off again after a success. `0` stays merged. |
| `resetKey` | `unknown` | — | Change it to return to idle: the droplet splits off again. A running action's result is dropped. |
| `icon` | `ReactNode` | `arrow` | The droplet's idle icon. |
| `sweep` | `boolean \| { change?: () => unknown; from?: SweepFrom; colors?: string[] \| null; tune?: Partial<typeof SWEEP> }` | `false` | Turns the page on a success: when the action is done the page is drawn a little towards where the wave will leave from, then a wave of colour crosses the screen with the success, and what `change` did, behind it. `from`, `colors` and `tune` (numbers of `SWEEP` for this turn alone) as on Sweep. |
| `material` | `'clear' \| 'tinted'` | `'clear'` | As on GlassButton. |
| `surface` | `'hybrid' \| 'liquid' \| 'frosted'` | `'hybrid'` | Which glass: `hybrid`, frosted with a clear rim, the clear `liquid` or the milky `frosted`; clear glass only. Without it, the nearest `GlassSurfaceProvider` decides, else `hybrid`, or `liquid` where you give a `tint`. |
| `size` | `'sm' \| 'md' \| 'lg'` | `'md'` | Height 32, 40 or 48 px. |
| `…rest` | `UI SDK Button props` | — | Passed to UI SDK's Button and on to the `<button>`: `disabled`, `focusableWhenDisabled`, `type`, `ref` and any attribute (not `onClick`: use `onAction`). |

## Accessibility

- A real `<button>`; Enter and Space run the action.
- Pending sets `aria-busy`, and pending or done sets `aria-disabled` instead of `disabled`, so focus stays on the button.
- While it is pending or done a press does nothing: `onAction` does not run again and, with `type="submit"`, its form is not sent again.
- A `role="status"` region announces the pending, success and error labels.
- With reduced motion the droplet and labels switch without animation, and `sweep` plays nothing: the page just turns.

Source: https://liquidglass.onemorethink.dev/docs/action-button

# GlassTabs

> A segmented control whose selection travels as a glass lens.

```tsx
import { useState, useSyncExternalStore } from 'react'

import { GlassTabs } from '@/components/liquid-glass'
import { GlassCounter } from '@/components/liquid-glass/glass-counter'

const distance = { day: 8.4, week: 52.1, month: 214, year: 2480 }

// On a phone under 360px the four large segments are wider than the screen: the small ones fit.
const NARROW = '(max-width: 359px)'
const watchNarrow = (change: () => void) => {
  const query = matchMedia(NARROW)
  query.addEventListener('change', change)
  return () => query.removeEventListener('change', change)
}

// Click or drag: the selection slides as a lens that bends the labels it passes.
// The figure rolls to its new value: GlassCounter turns each digit on a drum (it ships with the kit).
export default function Demo() {
  const [range, setRange] = useState<keyof typeof distance>('week')
  const narrow = useSyncExternalStore(watchNarrow, () => matchMedia(NARROW).matches, () => false)
  return (
    <div className="flex flex-col items-center gap-8">
      <div className="text-center">
        <p className="text-6xl font-semibold tracking-tight text-neutral-900 tabular-nums dark:text-white">
          <GlassCounter value={distance[range]} locales="en-US" />
          <span className="ml-1.5 text-2xl font-medium text-neutral-500">km</span>
        </p>
        <p className="mt-2 text-sm text-neutral-600 dark:text-neutral-400">Distance this {range}</p>
      </div>
      <GlassTabs
        aria-label="Range"
        size={narrow ? 'sm' : 'lg'}
        value={range}
        onValueChange={setRange}
        options={[
          { value: 'day', label: 'Day' },
          { value: 'week', label: 'Week' },
          { value: 'month', label: 'Month' },
          { value: 'year', label: 'Year' },
        ]}
      />
    </div>
  )
}
```

**Use it for**

- Switching a view or a range in place: Day / Week / Month, List / Grid.
- Two to five short options.

**Not for**

- Navigating between pages: use links.
- Long lists of options: use a select.

```bash
npx shadcn@4.24.1 add https://liquidglass.onemorethink.dev/r/tabs.json
```

> The behaviour (one tab stop, arrow keys, a hidden radio per option for forms) comes from UI SDK's segmented control, so Tabs needs `@ui-sdk/core` and `@ui-sdk/react`. The install command adds them at the exact version this was built on: UI SDK is in beta and its API may still change.

## Usage

```tsx
import { GlassTabs } from '@/components/liquid-glass'

const [view, setView] = useState('week')

<GlassTabs
  aria-label="Range"
  value={view}
  onValueChange={setView}
  options={[
    { value: 'day', label: 'Day' },
    { value: 'week', label: 'Week' },
  ]}
/>
```

## Examples

### With icons

```tsx
import { HugeiconsIcon } from '@hugeicons/react'
import { LayoutGridIcon, ListIcon, Rows3Icon } from '@hugeicons/core-free-icons'
import { useState } from 'react'

import { GlassTabs } from '@/components/liquid-glass'

// What each layout looks like: how many blocks, in how many columns, how tall.
const layouts = {
  list: { blocks: 4, columns: 'grid-cols-1', block: 'h-6' },
  grid: { blocks: 6, columns: 'grid-cols-3', block: 'h-14' },
  rows: { blocks: 2, columns: 'grid-cols-1', block: 'h-14' },
}

// Icons next to the labels, at a larger size.
export default function Demo() {
  const [layout, setLayout] = useState<keyof typeof layouts>('grid')
  const { blocks, columns, block } = layouts[layout]
  return (
    <div className="flex flex-col items-center gap-8">
      <div aria-hidden className={`grid h-[120px] w-72 content-start gap-2 ${columns}`}>
        {Array.from({ length: blocks }, (_, i) => (
          <span key={i} className={`rounded-lg bg-black/10 dark:bg-white/10 ${block}`} />
        ))}
      </div>
      <GlassTabs
        aria-label="Layout"
        size="lg"
        value={layout}
        onValueChange={setLayout}
        options={[
          { value: 'list', label: 'List', icon: <HugeiconsIcon icon={ListIcon} /> },
          { value: 'grid', label: 'Grid', icon: <HugeiconsIcon icon={LayoutGridIcon} /> },
          { value: 'rows', label: 'Rows', icon: <HugeiconsIcon icon={Rows3Icon} /> },
        ]}
      />
    </div>
  )
}
```

### Vertical

```tsx
import { HugeiconsIcon } from '@hugeicons/react'
import { CropIcon, Cursor01Icon, Layers01Icon, TextIcon } from '@hugeicons/core-free-icons'
import { useState } from 'react'

import { GlassTabs } from '@/components/liquid-glass'

/** Words in the page's language (its `lang`), chosen by CSS so the first paint is already right. */
const Say = ({ en, tr }: { en: string; tr: string }) => (
  <>
    <span className="[&:lang(tr)]:hidden">{en}</span>
    <span className="hidden [&:lang(tr)]:inline">{tr}</span>
  </>
)

const tools = {
  select: { title: <Say en="Select" tr="Seç" />, hint: <Say en="Move, align and resize layers" tr="Katmanları taşı, hizala, boyutlandır" /> },
  crop: { title: <Say en="Crop" tr="Kırp" />, hint: <Say en="Trim frame to 16:9 or 4:5" tr="Kareyi 16:9 ya da 4:5 olarak kırp" /> },
  text: { title: <Say en="Type" tr="Yazı" />, hint: <Say en="Add heading or caption text" tr="Başlık ya da alt yazı ekle" /> },
  layers: { title: <Say en="Layers" tr="Katmanlar" />, hint: <Say en="Group, mask and reorder" tr="Grupla, maskele, yeniden sırala" /> },
}

// `orientation="vertical"` stacks the options and drags the lens up and down. The labels and the
// card beside them speak the page's language.
export default function Demo() {
  const [tool, setTool] = useState<keyof typeof tools>('select')
  const { title, hint } = tools[tool]
  return (
    <div className="flex items-center gap-8">
      <GlassTabs
        aria-label="Tools"
        orientation="vertical"
        size="lg"
        value={tool}
        onValueChange={setTool}
        options={[
          { value: 'select', label: tools.select.title, icon: <HugeiconsIcon icon={Cursor01Icon} /> },
          { value: 'crop', label: tools.crop.title, icon: <HugeiconsIcon icon={CropIcon} /> },
          { value: 'text', label: tools.text.title, icon: <HugeiconsIcon icon={TextIcon} /> },
          { value: 'layers', label: tools.layers.title, icon: <HugeiconsIcon icon={Layers01Icon} /> },
        ]}
      />
      <div className="w-44 rounded-2xl bg-black/[0.04] p-4 dark:bg-white/[0.06]">
        <p className="text-sm font-semibold text-neutral-900 dark:text-white">{title}</p>
        <p className="mt-1 text-xs leading-relaxed text-neutral-500 dark:text-neutral-400">{hint}</p>
      </div>
    </div>
  )
}
```

`orientation="vertical"` stacks the segments and turns the lens to drag up and down (`ArrowUp` / `ArrowDown` move between them). `GlassLens` also follows `aria-orientation="vertical"` or a vertical column of options on its own.

When the selection changes, the highlight leaves its option, becomes clear glass that bends the labels it passes, and settles as a flat pill again. Press and hold, and the glass opens where the press lands: on the selected option the lens opens in place; on another, glass grows out of the press while the highlight fades, and settles there when you let go. Drag it and release to choose.

## Your own markup

Already have tabs (Radix Tabs, your own radio group)? Put the lens on them with `GlassLens`, which ships with GlassTabs:

- The container is `relative isolate` and `<GlassLens value={value} />` is its first child.
- Options carry `role="radio"` or `role="tab"` (Radix Tabs works as is)
- The selected option contains the resting highlight, marked `data-glass-highlight`. Its background colour is the lens colour and its corners are the lens corners: `rounded-full` travels as a pill, `rounded-lg` as a rounded rectangle.
- Hide the highlight while the lens moves: `[[data-glass-moving]_&]:opacity-0`.
- Under the lens a label reads in the selected colour, cut to the shape of the glass; give the selected label its unselected colour while the lens is away from it with `[[data-glass-traveling]_&]:…`, and leave colour transitions off the labels.

Where the page has text behind the track, the track covers it and the labels turn a shade stronger, so the options read. A `bg-*` class of your own on the track turns that off.

## API reference

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `options` | `{ value, label, icon?, aria-label? }[]` | — | The segments. |
| `value` | `string \| null` | — | Selected value (controlled). |
| `onValueChange` | `(value) => void` | — | Called with the new value. |
| `aria-label` | `string` | — | Required: names the group for screen readers. |
| `name` | `string` | — | Submits the selected value under this name with the form around it. |
| `size` | `'sm' \| 'md' \| 'lg'` | `'md'` | Segment height 28, 32 or 40 px. |
| `surface` | `'hybrid' \| 'liquid' \| 'frosted'` | `'hybrid'` | Which glass: `hybrid`, frosted with a clear rim, the clear `liquid` or the milky `frosted`; `hybrid` and `frosted` make the track glass too. Without it, the nearest `GlassSurfaceProvider` decides, else `hybrid`, or `liquid` where you colour it with your own classes. |
| `orientation` | `'horizontal' \| 'vertical'` | `'horizontal'` | Side by side or stacked. |
| `highlightClassName` | `string` | `'bg-white dark:bg-neutral-700'` | Classes of the resting pill; its background is the lens colour. |
| `GlassLens value` | `string \| number \| null` | — | Your own markup: the selected value; any change moves the lens. |
| `GlassLens orientation` | `'horizontal' \| 'vertical'` | — | Drag axis. Omit to follow `aria-orientation` or the options' layout. |
| `GlassLens options` | `string` | `'[role="radio"], [role="tab"]'` | CSS selector of the options, where they are neither radios nor tabs. |
| `GlassLens disabled` | `boolean` | `false` | No lens; the highlight simply jumps. |

## Accessibility

- Radiogroup pattern: one tab stop, arrow keys move the selection.
- Icon-only options take an `aria-label` each.
- With reduced motion the pill simply jumps.

Source: https://liquidglass.onemorethink.dev/docs/tabs

# GlassTabBar

> A floating bar of glass for the main sections of an app.

```tsx
import { HugeiconsIcon } from '@hugeicons/react'
import { FavouriteIcon, LibraryIcon, MusicNote03Icon, UserIcon } from '@hugeicons/core-free-icons'

import { GlassTabBar, GlassTabBarPanel } from '@/components/liquid-glass/glass-tab-bar'

const items = [
  { value: 'music', label: 'Music', icon: <HugeiconsIcon icon={MusicNote03Icon} /> },
  { value: 'library', label: 'Library', icon: <HugeiconsIcon icon={LibraryIcon} /> },
  { value: 'saved', label: 'Saved', icon: <HugeiconsIcon icon={FavouriteIcon} /> },
  { value: 'profile', label: 'Profile', icon: <HugeiconsIcon icon={UserIcon} /> },
] as const

const COLS = 13
const ROWS = 7

/** 1 around the middle of the grid, falling to 0 at its edge. */
const fade = (col: number, row: number) => {
  const distance = Math.hypot((col - (COLS - 1) / 2) / (COLS / 2), (row - (ROWS - 1) / 2) / (ROWS / 2))
  return Math.min(1, Math.max(0, (1 - distance) / 0.45))
}

// Press a tab, or drag the chosen one along the bar and past either end: the bar stretches after
// the pointer and springs back. The panels hold each section's content; only their names here.
// Behind the bar, only the Press demo's fine grid on the page's own colour, centred on it: plain
// DOM, every cell draws its own top and left line, fainter towards the edge.
export default function Demo() {
  return (
    <div className="relative isolate flex h-[22rem] w-full max-w-xl items-center justify-center">
      <div aria-hidden className="absolute top-1/2 left-1/2 -z-10 grid -translate-x-1/2 -translate-y-1/2 grid-cols-[repeat(13,40px)]">
        {Array.from({ length: COLS * ROWS }, (_, i) => (
          <span key={i} className="relative size-10" style={{ opacity: fade(i % COLS, Math.floor(i / COLS)) }}>
            <span className="absolute inset-x-0 top-0 h-px bg-black/10 dark:bg-white/10" />
            <span className="absolute inset-y-0 left-0 w-px bg-black/10 dark:bg-white/10" />
          </span>
        ))}
      </div>
      <GlassTabBar items={items} aria-label="Music library">
        {items.map((item) => (
          <GlassTabBarPanel key={item.value} value={item.value} className="sr-only">
            {item.label}
          </GlassTabBarPanel>
        ))}
      </GlassTabBar>
    </div>
  )
}
```

**Use it for**

- The main sections of an app, always in reach: Home, Library, Saved, Profile.
- Two to five sections, each with an icon and one short word.

**Not for**

- Switching a view or a range inside one section: use `GlassTabs`.
- Actions such as New or Share: use `GlassButtonGroup`.

```bash
npx shadcn@4.24.1 add https://liquidglass.onemorethink.dev/r/tab-bar.json
```

> The behaviour (one tab stop, arrow keys, each tab tied to its panel) comes from UI SDK's Tabs, so Tab Bar needs `@ui-sdk/core` and `@ui-sdk/react`. The install command adds them at the exact version this was built on: UI SDK is in beta and its API may still change.

## Usage

```tsx
import { GlassTabBar, GlassTabBarPanel } from '@/components/liquid-glass/glass-tab-bar'

const [tab, setTab] = useState('home')

<GlassTabBar
  aria-label="Sections"
  value={tab}
  onValueChange={setTab}
  items={[
    { value: 'home', label: 'Home', icon: <HomeIcon /> },
    { value: 'saved', label: 'Saved', icon: <HeartIcon /> },
  ]}
  className="fixed bottom-6 left-1/2 -translate-x-1/2"
>
  <GlassTabBarPanel value="home">…</GlassTabBarPanel>
  <GlassTabBarPanel value="saved">…</GlassTabBarPanel>
</GlassTabBar>
```

## Motion

Press a tab and the selection comes to it and lifts into a lens that magnifies the icon and its word in the selected colour. Drag, and the lens follows, longer and thinner while it speeds up; let go, and it lands on the tab under the pointer. The bar swells a little under the press. Dragged past an end it stretches after the pointer, ever more slowly, and springs back when you let go. The arrow keys slide the selection without lifting it.

The motion, its numbers and the way the lens bends the bar are those of the tab bar in moerat's Liquid Glass (`unzoid/liquid-glass` on GitHub, MIT), taken from its source. The glass, its light, rim and shadow, is this kit's own.

## Placing it

The panels come before the bar in the page, and `className` places the bar: pinned to the bottom of the window, or `absolute` in a frame of your own. Each tab asks for 86 px and they share less evenly, so five fill a phone. Leave the last row of a panel room to scroll clear of the bar.

## API reference

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `items` | `{ value, label, icon, disabled? }[]` | — | The sections, in order. Icons are drawn at 28 px. |
| `value` | `string` | — | Selected section (controlled). |
| `defaultValue` | `string` | `items[0].value` | Where to start when the bar keeps its own value. |
| `onValueChange` | `(value) => void` | — | Called with the new value, when the press is let go. |
| `aria-label` | `string` | — | Required: names the bar for screen readers. |
| `surface` | `'hybrid' \| 'liquid' \| 'frosted'` | `'hybrid'` | Which glass: `hybrid`, frosted with a clear rim, the clear `liquid` or the milky `frosted`. Without it, the nearest `GlassSurfaceProvider` decides, else `hybrid`, or `liquid` where you give `tint`, `blur` or `optics`. |
| `tint` | `number` | `0.6` | How much of the glass's own colour covers what is behind the bar (0–1). With neither this nor `blur`, a bar over text covers 0.85 and blurs by 3 px, as Card does. |
| `blur` | `number` | `0` | How much the bar frosts what is behind it, in px. |
| `live` | `boolean` | `false` | Read the page on every frame, for something that moves behind the bar by itself. |
| `optics` | `GlassOptics` | — | Fine-tuning of the bar's glass. |
| `className / style` | `string / CSSProperties` | — | Places and sizes the bar. `--tab-bar-accent` is the selected tab's colour (default: a deep blue, light on a dark page, that reads on the glass). |
| `GlassTabBarPanel value` | `string` | — | The section this content belongs to. |
| `GlassTabBarPanel keepMounted` | `boolean` | `true` | Keeps the section's state while another is shown. |

## Accessibility

- Tabs pattern: one tab stop, the arrow keys, Home and End move the selection, and each tab names its panel.
- Every tab has a visible word; its icon is hidden from screen readers.
- With reduced motion, or without WebGL2, the selection simply jumps.

Source: https://liquidglass.onemorethink.dev/docs/tab-bar

# GlassNavbar

> The bar at the top of a site: its name, its links and what one comes to do, in one floating pill of glass that the page goes by under. Scrolled, it gives back 8 px and frosts more.

```tsx
import { useState } from 'react'
import { HugeiconsIcon } from '@hugeicons/react'
import { Compass01Icon } from '@hugeicons/core-free-icons'

import { GlassNavbar, GlassNavbarAction, GlassNavbarActions, GlassNavbarBrand, GlassNavbarLink, GlassNavbarLinks } from '@/components/liquid-glass/glass-navbar'

const sections = [
  { name: 'Trips', line: 'Four ways to spend a week in May.', cards: [['Svaneti', '6 days on foot', '#0f766e'], ['Lofoten', '8 days by boat', '#0a5fd6'], ['Oaxaca', '5 days, all food', '#b45309'], ['Shikoku', '9 days by bicycle', '#be123c'], ['Puglia', '7 days by the sea', '#7e22ce'], ['Azores', '10 days, two islands', '#15803d']] },
  { name: 'Places', line: 'Where our guides live.', cards: [['Tbilisi', '14 guides', '#be123c'], ['Bergen', '6 guides', '#0f766e'], ['Kyoto', '9 guides', '#7e22ce'], ['Lisbon', '11 guides', '#b45309'], ['Cusco', '5 guides', '#15803d'], ['Hobart', '3 guides', '#0a5fd6']] },
  { name: 'Journal', line: 'Written on the way.', cards: [['Rain in Mestia', 'Nino, 4 min', '#15803d'], ['The last ferry', 'Ingrid, 6 min', '#7e22ce'], ['Nine kinds of mole', 'Mateo, 5 min', '#0a5fd6'], ['Tyres and tea', 'Haruka, 3 min', '#be123c'], ['Bread at five', 'Chiara, 4 min', '#0f766e'], ['Whales, maybe', 'Tiago, 7 min', '#b45309']] },
]

// A page in a window: scroll it, and it goes by under the bar, which gives back 8 px and frosts more.
// Press another section and the highlight travels there; hold it, and drag it along the links.
// On a phone the links are behind the two lines at its end, in a sheet from the top.
export default function Demo() {
  const [at, setAt] = useState('Trips')
  const { line, cards } = sections.find(({ name }) => name === at)!
  return (
    <div className="w-full max-w-2xl overflow-hidden rounded-[20px] border border-black/10 bg-white text-neutral-900 dark:border-white/12 dark:bg-[#1c1d20] dark:text-white">
      <div className="h-[26rem] overflow-y-auto" tabIndex={0} role="group" aria-label="The page">
        <GlassNavbar skipTo="#wayfare">
          <GlassNavbarBrand href="#wayfare">
            <HugeiconsIcon icon={Compass01Icon} strokeWidth={2} />
            Wayfare
          </GlassNavbarBrand>
          <GlassNavbarLinks aria-label="Wayfare">
            {sections.map(({ name }) => (
              <GlassNavbarLink key={name} href="#wayfare" current={name === at} onClick={(event) => (event.preventDefault(), setAt(name))}>
                {name}
              </GlassNavbarLink>
            ))}
          </GlassNavbarLinks>
          <GlassNavbarActions>
            <GlassNavbarAction variant="solid">Book</GlassNavbarAction>
          </GlassNavbarActions>
        </GlassNavbar>
        <div id="wayfare" className="scroll-mt-20 px-5 pt-7 pb-8">
          <h3 className="text-[28px] leading-9 font-semibold">{at}</h3>
          <p className="mt-1 text-[15px] text-neutral-600 dark:text-neutral-400">{line}</p>
          <ul className="mt-5 grid grid-cols-2 gap-3">
            {cards.map(([name, more, colour]) => (
              <li key={name} className="flex h-36 flex-col justify-end rounded-2xl p-4 text-white" style={{ background: colour }}>
                <span className="text-[17px] leading-6 font-semibold">{name}</span>
                <span className="text-sm">{more}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  )
}
```

**Use it for**

- A site with a handful of sections: a product, a shop, a magazine.
- A long page whose way elsewhere has to stay at hand.

**Not for**

- An app one works in all day, with many places to go: use Sidebar.
- The three to five sections of an app on a phone: use Tab Bar.
- Views of one thing on one page: use Tabs.

```bash
npx shadcn@4.24.1 add https://liquidglass.onemorethink.dev/r/navbar.json
```

> The sheet that holds the links on a phone is UI SDK's Drawer, so Navbar needs `@ui-sdk/core` and `@ui-sdk/react`. The install command adds them at the exact version this was built on: UI SDK is in beta and its API may still change.

## Usage

```tsx
import { GlassNavbar, GlassNavbarAction, GlassNavbarActions, GlassNavbarBrand, GlassNavbarLink, GlassNavbarLinks } from '@/components/liquid-glass/glass-navbar'

<html className="scroll-pt-20">
  …
  <GlassNavbar>
    <GlassNavbarBrand href="/"><Logo /> Wayfare</GlassNavbarBrand>
    <GlassNavbarLinks>
      {sections.map(({ href, name }) => (
        <GlassNavbarLink key={href} asChild current={path === href}>
          <Link href={href}>{name}</Link>
        </GlassNavbarLink>
      ))}
    </GlassNavbarLinks>
    <GlassNavbarActions>
      <GlassNavbarAction variant="solid" asChild><Link href="/book">Book</Link></GlassNavbarAction>
    </GlassNavbarActions>
  </GlassNavbar>
  <main id="main">…</main>
</html>
```

Put it first in the page. It takes its own room there, stays 12 px from the top of the window as the page goes by, and goes from 56 to 48 px within 250 ms once the page is scrolled; its controls stay concentric with it all the way, and nothing on the page moves. The current link lies under Tabs' highlight: another one, and it travels there as a lens. Hold it, and it can be dragged along the links.

What is on it are soft fills, since glass never lies on glass: `GlassNavbarAction`, a GlassAvatar. `scroll-pt-20` on the page keeps what is jumped to out from under the bar.

## Examples

### No room for the links

```tsx
import { useState } from 'react'

import { GlassAvatar } from '@/components/liquid-glass/glass-avatar'
import { GlassNavbar, GlassNavbarAction, GlassNavbarActions, GlassNavbarBrand, GlassNavbarLink, GlassNavbarLinks } from '@/components/liquid-glass/glass-navbar'

const rooms = [
  { name: 'Today', beds: ['Room 4, Ines', 'Room 7, Kofi', 'Room 9, Aiko'] },
  { name: 'Bookings', beds: ['2 May, Lars', '4 May, Priya', '11 May, Tomas'] },
  { name: 'Guests', beds: ['Aiko, from Kobe', 'Kofi, from Accra', 'Ines, from Porto'] },
  { name: 'Prices', beds: ['Single, €64', 'Double, €92', 'Family, €130'] },
]

// The same parts where the links do not fit between the name and the actions: press the two lines, and
// they come in a sheet from the top of the screen. Every bar does this on a phone.
export default function Demo() {
  const [at, setAt] = useState('Today')
  return (
    <div className="w-full max-w-[22.5rem] overflow-hidden rounded-[36px] border border-black/10 bg-white text-neutral-900 dark:border-white/12 dark:bg-[#1c1d20] dark:text-white">
      <div className="h-[22rem] overflow-y-auto" tabIndex={0} role="group" aria-label="The app">
        <GlassNavbar skipTo={null}>
          <GlassNavbarBrand href="#guest-house">Casa Lume</GlassNavbarBrand>
          <GlassNavbarLinks aria-label="Casa Lume">
            {rooms.map(({ name }) => (
              <GlassNavbarLink key={name} href="#guest-house" current={name === at} onClick={(event) => (event.preventDefault(), setAt(name))}>
                {name}
              </GlassNavbarLink>
            ))}
          </GlassNavbarLinks>
          <GlassNavbarActions>
            <GlassNavbarAction aria-label="Ines Duarte" className="px-0">
              <GlassAvatar name="Ines Duarte" className="size-8" />
            </GlassNavbarAction>
          </GlassNavbarActions>
        </GlassNavbar>
        <div id="guest-house" className="px-5 pt-6 pb-6">
          <h3 className="text-[22px] leading-7 font-semibold">{at}</h3>
          <ul className="mt-4 flex flex-col gap-3">
            {rooms.find(({ name }) => name === at)!.beds.map((bed, i) => (
              <li key={bed} className="flex h-24 items-end rounded-2xl p-4 font-medium text-white" style={{ background: ['#0f766e', '#7e22ce', '#b45309'][i] }}>
                {bed}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  )
}
```

Under 768 px, and wherever the links do not fit between the name and the actions, they go into a Sheet from the top, behind a button whose two lines turn into a cross. They are written once. The actions stay in the bar: hide what a phone has no room for with `max-md:hidden`, and put a link that is only for the sheet beside the others with `md:hidden`.

### A strip that goes out of the way

```tsx
import { useState } from 'react'

import { GlassNavbar, GlassNavbarAction, GlassNavbarActions, GlassNavbarBrand, GlassNavbarLink, GlassNavbarLinks } from '@/components/liquid-glass/glass-navbar'

const issues = ['Night trains', 'Harbours', 'Borders']

const text = [
  'The 23:55 to Batumi leaves from the far platform, and everybody on it seems to know everybody else. Somebody has brought a watermelon. By Mtskheta it has been cut, and there is a slice of it on every knee in the carriage.',
  'You sleep in pieces. The train stops at stations that have a lamp, a bench and a dog, waits there for no reason that anybody can give, and goes on. At four the window is black, at five it is grey, and then all at once it is green and there are palms in it.',
  'Manana, who has worked this line for thirty-one years, wakes each compartment with tea and the same sentence: the sea is on the left. She has seen it, she says, about nine thousand times. She still looks.',
  'On the way back we took the day train. It is faster, it has screens, and nobody spoke to us at all.',
]

// A strip from side to side in place of the pill. Read down the page and it goes out of the way;
// scroll up a little, anywhere, and it is back. Tab into it brings it back too.
export default function Demo() {
  const [at, setAt] = useState(issues[0])
  return (
    <div className="w-full max-w-2xl overflow-hidden rounded-[20px] border border-black/10 bg-white text-neutral-900 dark:border-white/12 dark:bg-[#1c1d20] dark:text-white">
      <div className="h-96 overflow-y-auto" tabIndex={0} role="group" aria-label="The article">
        <GlassNavbar variant="bar" hideOnScroll skipTo="#slow-line">
          <GlassNavbarBrand href="#slow-line">Slow Line</GlassNavbarBrand>
          <GlassNavbarLinks aria-label="Slow Line">
            {issues.map((name) => (
              <GlassNavbarLink key={name} href="#slow-line" current={name === at} onClick={(event) => (event.preventDefault(), setAt(name))}>
                {name}
              </GlassNavbarLink>
            ))}
          </GlassNavbarLinks>
          <GlassNavbarActions>
            <GlassNavbarAction>Subscribe</GlassNavbarAction>
          </GlassNavbarActions>
        </GlassNavbar>
        <article id="slow-line" className="mx-auto max-w-lg px-6 pt-8 pb-12">
          <div aria-hidden className="grid h-36 grid-cols-6 overflow-hidden rounded-2xl">
            {['#0b3b5c', '#0f766e', '#eab308', '#c2410c', '#be123c', '#4c1d95'].map((colour) => (
              <span key={colour} style={{ background: colour }} />
            ))}
          </div>
          <h3 className="mt-6 text-[28px] leading-9 font-semibold">The sea is on the left</h3>
          {text.map((paragraph) => (
            <p key={paragraph} className="mt-4 text-[15px] leading-6 text-neutral-700 dark:text-neutral-300">
              {paragraph}
            </p>
          ))}
        </article>
      </div>
    </div>
  )
}
```

`variant="bar"` is a strip from side to side. With `hideOnScroll` it leaves the page to the reader on the way down and is back at the first scroll up, when Tab reaches it, and for as long as something of it is open.

## API reference

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `variant` | `'pill' \| 'bar'` | `'pill'` | A pill that floats 12 px from the edges, or a strip from side to side. |
| `hideOnScroll` | `boolean` | `false` | It goes out of the way while the page is scrolled down, and is back on the way up. |
| `skipTo` | `string \| null` | `'#main'` | Where the link past the bar goes, its first stop for Tab. `null` leaves it out. |
| `skipLabel` | `string` | `'Skip to content'` | The words of that link. Write them in the page's language. |
| `surface` | `'frosted' \| 'hybrid' \| 'liquid'` | `'frosted'` | Which glass, as on Card. Frosted keeps the links readable over any page, and is the one that frosts more once scrolled. |
| `className` | `string` | — | On the whole of it: its width (66rem at most by default), its place (`fixed` over a picture, `top-14` under a banner), its layer (`z-*`, 40 by default). |
| `GlassNavbarBrand href` | `string` | `'/'` | Where the name goes. |
| `GlassNavbarLinks aria-label` | `string` | `'Main'` | What a screen reader calls the links. |
| `GlassNavbarLinks menuLabel / closeLabel` | `string` | `'Menu' / 'Close'` | The name of the button and of its sheet, and of the cross in it. |
| `GlassNavbarLink current` | `boolean` | `false` | It is the page one is on: it lies under the highlight. |
| `GlassNavbarAction variant` | `'quiet' \| 'solid'` | `'quiet'` | A soft fill, or the one thing the site is for. An icon alone takes `px-0` and an `aria-label`. |
| `GlassNavbarBrand / Link / Action asChild` | `boolean` | `false` | Puts it on your own element (a router's link). Its class and its `onClick` stay. |
| `GlassNavbarActions …` | `div props` | — | What stands at the end of the bar, on a phone too. |

## Accessibility

- A `<header>` with a named `<nav>` and a list of links; the current one is `aria-current="page"`.
- The first stop for Tab is a link past the bar, seen when it is reached; it puts the focus on the page's content.
- The sheet is a `dialog`: the focus goes in and comes back to the button, and Escape, the cross, a press outside or a link close it.
- With reduced motion it changes its size at once, the highlight jumps, and out of the way it only fades. Without WebGL2 it is a plain frosted bar.

Source: https://liquidglass.onemorethink.dev/docs/navbar

# GlassSidebar

> The navigation of an app, down its side: links in groups, with counts and links under them. It folds to a strip of icons that keep their place, and on a phone it is a sheet.

```tsx
import { useState } from 'react'
import { HugeiconsIcon } from '@hugeicons/react'
import { Calendar03Icon, CargoShipIcon, InboxIcon, Invoice01Icon, Route01Icon, Settings01Icon, UserGroupIcon } from '@hugeicons/core-free-icons'

import { GlassAvatar } from '@/components/liquid-glass/glass-avatar'
import { GlassSidebar, GlassSidebarContent, GlassSidebarFooter, GlassSidebarGroup, GlassSidebarGroupContent, GlassSidebarGroupLabel, GlassSidebarHeader, GlassSidebarMenu, GlassSidebarMenuBadge, GlassSidebarMenuButton, GlassSidebarMenuItem, GlassSidebarMenuSub, GlassSidebarMenuSubButton, GlassSidebarMenuSubItem, GlassSidebarProvider, GlassSidebarRail, GlassSidebarTrigger } from '@/components/liquid-glass/glass-sidebar'

const work = [
  { name: 'Inbox', icon: InboxIcon, count: 12 },
  { name: 'Calendar', icon: Calendar03Icon },
  { name: 'Routes', icon: Route01Icon, routes: ['Porto to Bergen', 'Batumi to Varna', 'Kobe to Busan'] },
]
const office = [
  { name: 'Crew', icon: UserGroupIcon },
  { name: 'Invoices', icon: Invoice01Icon, count: 3 },
  { name: 'Settings', icon: Settings01Icon },
]

// Press another page and the highlight slides there. Then fold it: with the button in the page, with
// ⌘B, or by its edge, which can be pressed and dragged. The icons keep their place, and each says its
// name when the pointer rests on it. On a phone the button brings it in from the side.
export default function Demo() {
  const [at, setAt] = useState('Inbox')
  const page = (name: string) => ({ href: '#harbour', current: name === at, onClick: (event: React.MouseEvent) => (event.preventDefault(), setAt(name)) })
  const links = (list: typeof work) =>
    list.map(({ name, icon, count, routes }) => (
      <GlassSidebarMenuItem key={name} collapsible={!!routes} defaultOpen>
        <GlassSidebarMenuButton {...page(name)}>
          <HugeiconsIcon icon={icon} />
          {name}
        </GlassSidebarMenuButton>
        {count && <GlassSidebarMenuBadge>{count}</GlassSidebarMenuBadge>}
        {routes && (
          <GlassSidebarMenuSub>
            {routes.map((route) => (
              <GlassSidebarMenuSubItem key={route}>
                <GlassSidebarMenuSubButton {...page(route)}>{route}</GlassSidebarMenuSubButton>
              </GlassSidebarMenuSubItem>
            ))}
          </GlassSidebarMenuSub>
        )}
      </GlassSidebarMenuItem>
    ))
  return (
    <GlassSidebarProvider storageKey="harbour-sidebar" className="h-[34rem] max-w-2xl overflow-hidden rounded-[20px] border border-black/10 bg-neutral-50 text-neutral-900 dark:border-white/12 dark:bg-[#141517] dark:text-white">
      <GlassSidebar className="w-60">
        <GlassSidebarHeader>
          <GlassSidebarMenuButton size="lg" href="#harbour" onClick={(event) => event.preventDefault()} tooltip="Harbour">
            <span className="grid size-8 shrink-0 place-items-center rounded-lg bg-[#1e6ef4] text-white">
              <HugeiconsIcon icon={CargoShipIcon} size={18} />
            </span>
            <span className="text-[15px] font-semibold">Harbour</span>
          </GlassSidebarMenuButton>
        </GlassSidebarHeader>
        <GlassSidebarContent aria-label="Harbour">
          <GlassSidebarMenu>{links(work)}</GlassSidebarMenu>
          <GlassSidebarGroup collapsible>
            <GlassSidebarGroupLabel>Office</GlassSidebarGroupLabel>
            <GlassSidebarGroupContent>
              <GlassSidebarMenu>{links(office)}</GlassSidebarMenu>
            </GlassSidebarGroupContent>
          </GlassSidebarGroup>
        </GlassSidebarContent>
        <GlassSidebarFooter>
          <GlassSidebarMenuButton size="lg" tooltip="Ines Duarte">
            <GlassAvatar name="Ines Duarte" className="size-8" />
            <span className="min-w-0 leading-[18px]">
              <span className="block truncate">Ines Duarte</span>
              <span className="block truncate text-xs font-normal opacity-70">Porto, day shift</span>
            </span>
          </GlassSidebarMenuButton>
        </GlassSidebarFooter>
        <GlassSidebarRail />
      </GlassSidebar>
      <div id="harbour" className="min-w-0 flex-1 p-3">
        <GlassSidebarTrigger />
        <div className="px-3 pt-4">
          <h3 className="truncate text-[22px] leading-7 font-semibold">{at}</h3>
          <div aria-hidden className="mt-5 flex flex-col gap-3">
            {[72, 100, 88, 94].map((width) => (
              <span key={width} className="h-3 rounded-full bg-current/10" style={{ width: `${width}%` }} />
            ))}
          </div>
        </div>
      </div>
    </GlassSidebarProvider>
  )
}
```

**Use it for**

- An app one works in for hours, with more places to go than a bar has room for.
- Places that come in groups, or have places of their own under them.

**Not for**

- A site with a handful of pages: use Navbar.
- An app on a phone with three to five sections: use Tab Bar.
- Files in folders in folders: use Tree View.

```bash
npx shadcn@4.24.1 add https://liquidglass.onemorethink.dev/r/sidebar.json
```

> The sheet on a phone, the names beside the icons and ⌘B are UI SDK's Drawer, Tooltip and Shortcuts, so Sidebar needs `@ui-sdk/core` and `@ui-sdk/react`. The install command adds them at the exact version this was built on: UI SDK is in beta and its API may still change.

## Usage

```tsx
import { GlassSidebar, GlassSidebarContent, GlassSidebarFooter, GlassSidebarGroup, GlassSidebarGroupContent, GlassSidebarGroupLabel, GlassSidebarInset, GlassSidebarMenu, GlassSidebarMenuBadge, GlassSidebarMenuButton, GlassSidebarMenuItem, GlassSidebarProvider, GlassSidebarRail, GlassSidebarTrigger } from '@/components/liquid-glass/glass-sidebar'

<GlassSidebarProvider>
  <GlassSidebar>
    <GlassSidebarContent>
      <GlassSidebarGroup collapsible>
        <GlassSidebarGroupLabel>Office</GlassSidebarGroupLabel>
        <GlassSidebarGroupContent>
          <GlassSidebarMenu>
            <GlassSidebarMenuItem>
              <GlassSidebarMenuButton asChild current={path === '/invoices'}>
                <Link href="/invoices"><InvoiceIcon /> Invoices</Link>
              </GlassSidebarMenuButton>
              <GlassSidebarMenuBadge>3</GlassSidebarMenuBadge>
            </GlassSidebarMenuItem>
          </GlassSidebarMenu>
        </GlassSidebarGroupContent>
      </GlassSidebarGroup>
    </GlassSidebarContent>
    <GlassSidebarFooter>…</GlassSidebarFooter>
    <GlassSidebarRail />
  </GlassSidebar>
  <GlassSidebarInset>
    <GlassSidebarTrigger />
    {children}
  </GlassSidebarInset>
</GlassSidebarProvider>
```

It goes from 256 to 64 px in 250 ms. Begin each row with an icon or an avatar: that is what is left of it, exactly where it was, and it says its name when the pointer rests on it. A count becomes a dot on its icon. The trigger folds it, and so do ⌘B and the rail along its edge, which can be pressed or dragged. The provider remembers it in this browser; a page that comes from a server has it right before the first paint.

The parts have the names of shadcn/ui's Sidebar with `Glass` before them, so an app moves over by its imports. Two things are different: the page one is on is `current` and not `isActive`, and groups and items fold by themselves with `collapsible`.

## Examples

### Glass over a map

```tsx
import { useState } from 'react'
import { HugeiconsIcon } from '@hugeicons/react'
import { Bicycle01Icon, Bus01Icon, Logout01Icon, Settings01Icon, Train01Icon, Tree06Icon, WalkingIcon } from '@hugeicons/core-free-icons'

import { GlassAvatar } from '@/components/liquid-glass/glass-avatar'
import { GlassMenu, GlassMenuContent, GlassMenuItem, GlassMenuTrigger } from '@/components/liquid-glass/glass-menu'
import { GlassSidebar, GlassSidebarContent, GlassSidebarFooter, GlassSidebarGroup, GlassSidebarGroupContent, GlassSidebarGroupLabel, GlassSidebarMenu, GlassSidebarMenuButton, GlassSidebarMenuItem, GlassSidebarProvider, GlassSidebarRail, GlassSidebarTrigger } from '@/components/liquid-glass/glass-sidebar'

const layers = [
  { name: 'Trams', icon: Train01Icon },
  { name: 'Buses', icon: Bus01Icon },
  { name: 'Bicycles', icon: Bicycle01Icon },
  { name: 'On foot', icon: WalkingIcon },
  { name: 'Parks', icon: Tree06Icon },
]

// Flat blocks for a town: `span` columns by `tall` rows each.
const blocks = [
  [2, 2, '#86c98f'], [1, 1, '#f1c27a'], [2, 1, '#e7e3da'], [3, 2, '#6fb1e4'], [1, 1, '#e98b75'], [2, 1, '#e7e3da'],
  [1, 2, '#e7e3da'], [2, 2, '#e98b75'], [1, 1, '#b69be0'], [2, 1, '#e7e3da'], [3, 1, '#6fb1e4'], [2, 2, '#f1c27a'],
  [1, 1, '#86c98f'], [2, 1, '#e7e3da'], [2, 2, '#86c98f'], [1, 1, '#e98b75'], [2, 2, '#e7e3da'], [1, 1, '#6fb1e4'],
  [3, 1, '#b69be0'], [2, 1, '#e7e3da'], [1, 1, '#f1c27a'], [2, 1, '#e98b75'], [1, 1, '#e7e3da'], [2, 1, '#86c98f'],
] as const

// Over a map the sidebar floats, 12 px from the edges, and the town goes on behind it. Fold it and it
// gives the town back. Press the name at its foot: the glass of a menu grows out of that row.
export default function Demo() {
  const [at, setAt] = useState('Trams')
  return (
    <GlassSidebarProvider storageKey={null} shortcut={null} className="relative isolate h-[30rem] max-w-2xl overflow-hidden rounded-[36px] bg-[#f7f4ec] dark:bg-[#26292e]">
      <div aria-hidden className="absolute inset-0 -z-10 grid auto-rows-[4.5rem] grid-flow-dense grid-cols-8 gap-2.5 overflow-hidden dark:opacity-45">
        {blocks.map(([span, tall, colour], i) => (
          <span key={i} className="rounded-md" style={{ gridColumn: `span ${span}`, gridRow: `span ${tall}`, background: colour }} />
        ))}
      </div>
      <GlassSidebar variant="glass" className="w-59">
        <GlassSidebarContent aria-label="The map" className="pt-3">
          <GlassSidebarGroup>
            <GlassSidebarGroupLabel>On the map</GlassSidebarGroupLabel>
            <GlassSidebarGroupContent>
              <GlassSidebarMenu>
                {layers.map(({ name, icon }) => (
                  <GlassSidebarMenuItem key={name}>
                    <GlassSidebarMenuButton current={name === at} onClick={() => setAt(name)}>
                      <HugeiconsIcon icon={icon} />
                      {name}
                    </GlassSidebarMenuButton>
                  </GlassSidebarMenuItem>
                ))}
              </GlassSidebarMenu>
            </GlassSidebarGroupContent>
          </GlassSidebarGroup>
        </GlassSidebarContent>
        <GlassSidebarFooter>
          <GlassMenu>
            <GlassMenuTrigger asChild>
              <GlassSidebarMenuButton size="lg" tooltip="Aiko Tanaka">
                <GlassAvatar name="Aiko Tanaka" className="size-8" />
                <span>Aiko Tanaka</span>
              </GlassSidebarMenuButton>
            </GlassMenuTrigger>
            <GlassMenuContent side="top">
              <GlassMenuItem>
                <HugeiconsIcon icon={Settings01Icon} />
                Settings
              </GlassMenuItem>
              <GlassMenuItem>
                <HugeiconsIcon icon={Logout01Icon} />
                Sign out
              </GlassMenuItem>
            </GlassMenuContent>
          </GlassMenu>
        </GlassSidebarFooter>
        <GlassSidebarRail />
      </GlassSidebar>
      <div className="min-w-0 flex-1 p-3">
        <GlassSidebarTrigger className="bg-white text-neutral-900 hover:bg-neutral-100" />
      </div>
    </GlassSidebarProvider>
  )
}
```

It is plain by default, since it is read all day. `variant="glass"` floats 12 px from the edges, for an app whose picture goes on behind it. A row in a GlassMenu is that menu's trigger, as the name at its foot is here.

## From your own code

```tsx
import { useGlassSidebar } from '@/components/liquid-glass/glass-sidebar'

// Anywhere in the provider:
const { state, open, setOpen, openMobile, setOpenMobile, isMobile, toggleSidebar } = useGlassSidebar()
```

## API reference

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `GlassSidebarProvider open / defaultOpen` | `boolean` | `true` | Whether it is open: yours to keep, or what it starts with when this browser remembers nothing. |
| `GlassSidebarProvider onOpenChange` | `(open: boolean) => void` | — | Runs when it folds and unfolds. |
| `GlassSidebarProvider storageKey` | `string \| null` | `'glass-sidebar'` | The name it is remembered under in this browser. `null` remembers nothing. |
| `GlassSidebarProvider shortcut` | `string \| null` | `'mod+b'` | The keys that fold it. Not in a text that is being edited, where ⌘B is bold. |
| `side` | `'start' \| 'end'` | `'start'` | The side of the page it stands on, and its sheet comes from. |
| `variant` | `'plain' \| 'glass'` | `'plain'` | A panel of the page, or a pane that floats 12 px from the edges. |
| `label` | `string` | `'Sidebar'` | What a screen reader calls the sheet on a phone. |
| `className` | `string` | — | Its width open (`w-72`; 16rem by default). |
| `GlassSidebarHeader / Content / Footer` | `div props` | — | What stays at the top, the links that scroll (a `<nav>`: name it with `aria-label`), and what stays at the foot. |
| `GlassSidebarInset` | `main props` | — | The page beside it, a `<main>`. |
| `GlassSidebarGroup / MenuItem collapsible` | `boolean` | `false` | A group folds under its label, and an item under its row. |
| `GlassSidebarGroup / MenuItem open / defaultOpen / onOpenChange` | `boolean / boolean / (open: boolean) => void` | `true / false` | Whether it is open: at first a group is, and an item is not. |
| `GlassSidebarMenuButton href` | `string` | — | Where it goes. Without one it is a `<button>`, and in an item that folds, the button that folds it. |
| `GlassSidebarMenuButton current` | `boolean` | `false` | It is the page one is on: the highlight lies on it. Sub-links take it too; folded away, their item has it for them. |
| `GlassSidebarMenuButton size` | `'md' \| 'lg'` | `'md'` | 36 px, or 48 for an avatar and two lines. In the sheet 44 and 48. |
| `GlassSidebarMenuButton tooltip` | `string` | — | Its name beside the folded sidebar. Default: the text of the row. |
| `GlassSidebarMenuButton toggleLabel` | `string` | `'Toggle'` | Said before the row's name for the button that folds an item whose row is a link. |
| `GlassSidebarMenuButton / MenuSubButton asChild` | `boolean` | `false` | Puts it on your own element (a router's link). Its class and its handlers stay. |
| `GlassSidebarMenuBadge` | `span props` | — | A count at the end of the row; a dot on the icon when the sidebar is folded. |
| `GlassSidebarMenuSub / MenuSubItem / MenuSubButton` | `ul / li / a props` | — | The links under an item, in line with its name. |
| `GlassSidebarTrigger label / asChild` | `string / boolean` | `'Toggle sidebar' / false` | The button that folds it and brings the sheet; or your own, a GlassButton. |
| `GlassSidebarRail label` | `string` | `'Toggle sidebar'` | The strip along its inner edge, to press or drag, and what it says when the pointer rests on it. Put it last. |

## Accessibility

- A named `<nav>` of plain lists: Tab goes from link to link, and the current one is `aria-current="page"`.
- What folds has a button with `aria-expanded`. A link that has links under it has that button beside it, so the link still goes to its page. When the focus is in what folds, it goes to that button's row.
- Folded, the names are still read: they are only out of sight. The rail is for the pointer; the trigger and ⌘B do the same.
- On a phone it is a `dialog`, with rows of 44 px. With reduced motion nothing slides; without WebGL2 the glass is a plain frosted panel.

Source: https://liquidglass.onemorethink.dev/docs/sidebar

# GlassNavigationMenu

> The links of a site, with a panel of glass behind some of them. Move along the bar and the panels do not close and open: one surface goes with you, and is as large as each of them on the way.

```tsx
import { HugeiconsIcon } from '@hugeicons/react'
import { BookOpen01Icon, CustomerSupportIcon, Location01Icon, NewsIcon, Route01Icon, Ticket01Icon, Train01Icon } from '@hugeicons/core-free-icons'

import { GlassNavigationMenu, GlassNavigationMenuCard, GlassNavigationMenuContent, GlassNavigationMenuItem, GlassNavigationMenuLink, GlassNavigationMenuTrigger } from '@/components/liquid-glass/glass-navigation-menu'

const travel = [
  { name: 'Routes', line: 'Every line on one map', icon: Route01Icon },
  { name: 'Stations', line: 'Lockers, lifts, first trains', icon: Location01Icon },
  { name: 'Passes', line: 'One ticket for a week or a month', icon: Ticket01Icon },
]
const learn = [
  { name: 'Guides', line: 'How to sleep on a night train', icon: BookOpen01Icon },
  { name: 'News', line: 'New lines and works on old ones', icon: NewsIcon },
]
const help = [
  { name: 'Ask us', line: 'People, from six to midnight', icon: CustomerSupportIcon },
  { name: 'Late trains', line: 'What you get back, and how', icon: Train01Icon },
]

const COLS = 13
const ROWS = 11

/** 1 around the middle of the grid, falling to 0 at its edge. */
const fade = (col: number, row: number) => {
  const distance = Math.hypot((col - (COLS - 1) / 2) / (COLS / 2), (row - (ROWS - 1) / 2) / (ROWS / 2))
  return Math.min(1, Math.max(0, (1 - distance) / 0.45))
}

const links = (list: typeof travel) =>
  list.map(({ name, line, icon }) => (
    <GlassNavigationMenuLink key={name} href="#trains" onClick={(event) => event.preventDefault()} icon={<HugeiconsIcon icon={icon} />} description={line}>
      {name}
    </GlassNavigationMenuLink>
  ))

// Rest the pointer on Travel, then move along the bar: one pane of glass goes with you, and is as
// large as each panel. From the word down to a link the way is safe, also across another word. With
// the keyboard ← and → go along the bar and ↓ goes into the panel; on a phone a press opens it.
export default function Demo() {
  return (
    <div id="trains" className="relative isolate flex h-[26rem] w-full max-w-xl justify-center pt-6">
      <div aria-hidden className="absolute top-1/2 left-1/2 -z-10 grid -translate-x-1/2 -translate-y-1/2 grid-cols-[repeat(13,40px)]">
        {Array.from({ length: COLS * ROWS }, (_, i) => (
          <span key={i} className="relative size-10" style={{ opacity: fade(i % COLS, Math.floor(i / COLS)) }}>
            <span className="absolute inset-x-0 top-0 h-px bg-black/10 dark:bg-white/10" />
            <span className="absolute inset-y-0 left-0 w-px bg-black/10 dark:bg-white/10" />
          </span>
        ))}
      </div>
      <GlassNavigationMenu aria-label="Trains" className="self-start">
        <GlassNavigationMenuItem>
          <GlassNavigationMenuTrigger>Travel</GlassNavigationMenuTrigger>
          <GlassNavigationMenuContent className="w-80 sm:w-[32rem] sm:grid-cols-[1fr_12rem]">
            <div className="grid gap-1">{links(travel)}</div>
            <GlassNavigationMenuCard
              href="#trains"
              onClick={(event) => event.preventDefault()}
              description="Six trains, one ticket"
              media={
                <span aria-hidden className="absolute inset-0 grid grid-rows-[3fr_2fr_1fr] bg-[#8ecae6]">
                  <span className="relative">
                    <span className="absolute end-5 top-4 size-7 rounded-full bg-[#ffd166]" />
                  </span>
                  <span className="bg-[#4f9d69]" />
                  <span className="bg-[#2d6a4f]" />
                </span>
              }
            >
              Spring by rail
            </GlassNavigationMenuCard>
          </GlassNavigationMenuContent>
        </GlassNavigationMenuItem>
        <GlassNavigationMenuItem>
          <GlassNavigationMenuTrigger>Learn</GlassNavigationMenuTrigger>
          <GlassNavigationMenuContent className="w-72">{links(learn)}</GlassNavigationMenuContent>
        </GlassNavigationMenuItem>
        <GlassNavigationMenuItem>
          <GlassNavigationMenuTrigger>Help</GlassNavigationMenuTrigger>
          <GlassNavigationMenuContent className="w-80">
            {links(help)}
            <p className="px-3 pt-2 pb-2 text-[13px] leading-[18px] opacity-70">The office in Tbilisi is closed on 26 May.</p>
          </GlassNavigationMenuContent>
        </GlassNavigationMenuItem>
        <GlassNavigationMenuItem>
          <GlassNavigationMenuLink href="#trains" onClick={(event) => event.preventDefault()}>
            Prices
          </GlassNavigationMenuLink>
        </GlassNavigationMenuItem>
      </GlassNavigationMenu>
    </div>
  )
}
```

**Use it for**

- A site with more pages than a bar has room for, in a few groups people know.
- Places that need a line of text, or a picture, to be chosen well.

**Not for**

- Commands, things that are done and not places to go: use Menubar or Menu.
- A handful of links and nothing behind them: use Navbar alone.
- An app one works in all day: use Sidebar.

```bash
npx shadcn@4.24.1 add https://liquidglass.onemorethink.dev/r/navigation-menu.json
```

> The behaviour (when a panel opens and closes, the safe way of the pointer to it, the keys, the focus, touch and the ARIA) comes from UI SDK's Navigation Menu, so Navigation Menu needs `@ui-sdk/core` and `@ui-sdk/react`. The install command adds them at the exact version this was built on: UI SDK is in beta and its API may still change.

## Usage

```tsx
import { GlassNavigationMenu, GlassNavigationMenuCard, GlassNavigationMenuContent, GlassNavigationMenuItem, GlassNavigationMenuLink, GlassNavigationMenuTrigger } from '@/components/liquid-glass/glass-navigation-menu'

<GlassNavigationMenu aria-label="Main">
  <GlassNavigationMenuItem>
    <GlassNavigationMenuTrigger>Travel</GlassNavigationMenuTrigger>
    <GlassNavigationMenuContent className="w-80 sm:w-[32rem] sm:grid-cols-2">
      <GlassNavigationMenuLink asChild icon={<RouteIcon />} description="Every line on one map">
        <Link href="/routes">Routes</Link>
      </GlassNavigationMenuLink>
      <GlassNavigationMenuCard href="/spring" media={<img src="/spring.jpg" alt="" className="size-full object-cover" />} description="Six trains, one ticket">
        Spring by rail
      </GlassNavigationMenuCard>
    </GlassNavigationMenuContent>
  </GlassNavigationMenuItem>
  <GlassNavigationMenuItem>
    <GlassNavigationMenuLink href="/prices">Prices</GlassNavigationMenuLink>
  </GlassNavigationMenuItem>
</GlassNavigationMenu>
```

The first panel grows out of its word, as Menubar's menus do. From there on the glass is one surface: its place and its size each run on a spring, within 250 ms and never past the next box, while what is on it crosses, the old going 12 px one way and the new coming from the other. Turned round half way, it goes on from where it is. The keyboard changes panels at once.

A panel is a grid as wide as you say (20rem by default): rows of links, a card, or anything of yours. Without a script the words are still links, and a word with a panel opens it under the pointer or with Tab, by CSS alone.

## Examples

### In a Navbar

```tsx
import { useState } from 'react'
import { HugeiconsIcon } from '@hugeicons/react'
import { BookOpen01Icon, CameraIcon, Compass01Icon, GiftIcon, Tree06Icon, UserGroupIcon } from '@hugeicons/core-free-icons'

import { GlassNavbar, GlassNavbarAction, GlassNavbarActions, GlassNavbarBrand } from '@/components/liquid-glass/glass-navbar'
import { GlassNavigationMenu, GlassNavigationMenuContent, GlassNavigationMenuItem, GlassNavigationMenuLink, GlassNavigationMenuTrigger } from '@/components/liquid-glass/glass-navigation-menu'

const panels = [
  {
    word: 'Visit',
    links: [
      { name: 'The garden', line: 'Open till dusk', icon: Tree06Icon },
      { name: 'Walks', line: 'Sundays, with Mateo', icon: Compass01Icon },
      { name: 'Groups', line: 'Up to forty people', icon: UserGroupIcon },
      { name: 'Photographs', line: 'Tripods before ten', icon: CameraIcon },
    ],
  },
  {
    word: 'Shop',
    links: [
      { name: 'Seeds', line: 'Picked and dried here', icon: GiftIcon },
      { name: 'Books', line: 'Ferns, mosses, one on rain', icon: BookOpen01Icon },
    ],
  },
]
const beds = [['Ferns', '#166534'], ['Magnolias', '#be185d'], ['Irises', '#4338ca'], ['Marigolds', '#c2410c'], ['Blue poppies', '#0369a1'], ['Camellias', '#9f1239']]

// In a GlassNavbar the menu stands where the links do: the bar is the glass, and a panel grows out of
// it. The page still goes by under both. On a phone the panels are lists in the bar's sheet.
export default function Demo() {
  const [at, setAt] = useState('Map')
  const go = (name: string) => ({ href: '#garden', current: name === at, onClick: (event: React.MouseEvent) => (event.preventDefault(), setAt(name)) })
  return (
    <div className="w-full max-w-2xl overflow-hidden rounded-[20px] border border-black/10 bg-white text-neutral-900 dark:border-white/12 dark:bg-[#1c1d20] dark:text-white">
      <div className="h-[28rem] overflow-y-auto" tabIndex={0} role="group" aria-label="The page">
        <GlassNavbar skipTo="#garden">
          <GlassNavbarBrand href="#garden">Fern Hill</GlassNavbarBrand>
          <GlassNavigationMenu aria-label="Fern Hill">
            {panels.map(({ word, links }) => (
              <GlassNavigationMenuItem key={word}>
                <GlassNavigationMenuTrigger>{word}</GlassNavigationMenuTrigger>
                <GlassNavigationMenuContent className={links.length > 2 ? 'w-80 sm:w-[27rem] sm:grid-cols-2' : 'w-72'}>
                  {links.map(({ name, line, icon }) => (
                    <GlassNavigationMenuLink key={name} {...go(name)} icon={<HugeiconsIcon icon={icon} />} description={line}>
                      {name}
                    </GlassNavigationMenuLink>
                  ))}
                </GlassNavigationMenuContent>
              </GlassNavigationMenuItem>
            ))}
            {['Map', 'Join'].map((name) => (
              <GlassNavigationMenuItem key={name}>
                <GlassNavigationMenuLink {...go(name)}>{name}</GlassNavigationMenuLink>
              </GlassNavigationMenuItem>
            ))}
          </GlassNavigationMenu>
          <GlassNavbarActions>
            <GlassNavbarAction variant="solid">Tickets</GlassNavbarAction>
          </GlassNavbarActions>
        </GlassNavbar>
        <div id="garden" className="px-5 pt-7 pb-8">
          <h3 className="text-[28px] leading-9 font-semibold">{at}</h3>
          <ul className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3">
            {beds.map(([name, colour]) => (
              <li key={name} className="flex h-56 items-end rounded-2xl p-4 text-[17px] font-semibold text-white" style={{ background: colour }}>
                {name}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  )
}
```

In a GlassNavbar it stands in place of `GlassNavbarLinks` and has no glass of its own: the bar is the glass. Its links take the bar's travelling highlight, and where the words have no room its panels are lists in the bar's sheet, each under its word. Nothing is written twice.

## API reference

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `size` | `'sm' \| 'md' \| 'lg'` | `'md'` | 32, 40 or 48 px tall, as Menubar. In a Navbar its words are that bar's. |
| `aria-label` | `string` | `'Main'` | What a screen reader calls the links. |
| `value / defaultValue` | `string \| null` | — | Which panel is open, by the `value` of its item: yours to keep, or what it starts with. `null`: none. |
| `onValueChange` | `(value: string \| null, details) => void` | — | Runs when a panel opens, changes or closes, with the reason. `details.cancel()` stops it. |
| `delay / closeDelay` | `number` | `50 / 50` | How long the pointer rests on a word before its panel opens, and how long it may be away before it closes, in ms. |
| `openOnHover` | `boolean` | `true` | `false`: panels open with a press alone. |
| `controller` | `NavigationMenuController` | — | `createNavigationMenuController()`: `setValue`, `close`, `focus` and `isOpen` from outside. |
| `surface` | `'hybrid' \| 'liquid' \| 'frosted'` | `'hybrid'` | Which glass the bar is; the panels are always frosted. Without it, the nearest `GlassSurfaceProvider` decides. |
| `menuLabel / closeLabel` | `string` | `'Menu' / 'Close'` | In a Navbar: the name of the button that brings the sheet, and of the cross in it. |
| `GlassNavigationMenuItem value` | `string` | — | What `value` calls it. |
| `GlassNavigationMenuTrigger disabled` | `boolean` | `false` | Dims the word and keeps its panel shut. |
| `GlassNavigationMenuContent className` | `string` | — | On what is in the panel, a grid: its width (`w-[30rem]`) and its columns (`sm:grid-cols-2`). |
| `GlassNavigationMenuContent align` | `'start' \| 'center' \| 'end'` | `'start'` | How it lines up with its word. In a Navbar `center`. It stays inside the screen whatever it is. |
| `GlassNavigationMenuLink icon / description` | `ReactNode` | — | In a panel: an icon before its name, and a line of text under it. |
| `GlassNavigationMenuLink current` | `boolean` | `false` | It is the page one is on. |
| `GlassNavigationMenuCard media` | `ReactNode` | — | What the card shows over its name: a picture, some shapes. It has `description` and `current` as a link has. |
| `GlassNavigationMenuLink / Card asChild` | `boolean` | `false` | Puts it on your own element (a router's link). Its class and its `onClick` stay. |

## Accessibility

- A named `<nav>` with a list: a word with a panel is a button with `aria-expanded`, the others are links. They are places, so nothing in it is a `menu`.
- ← and → (turned round where the text runs right to left), Home and End go along the words. Enter or Space open a panel, ↓ goes into it, and Tab goes through it and on to the next word. Escape closes it and puts the focus back.
- The pointer may go straight from a word to a link in its panel, across other words, and the panel stays. A press keeps it open until the next one; on a touch screen a press is all it takes.
- With reduced motion nothing travels or slides; without WebGL2 it is a plain frosted bar and panels.

Source: https://liquidglass.onemorethink.dev/docs/navigation-menu

# GlassBreadcrumb

> Where this page is: a link for each level above it, and the page itself last. Where there is no room, the levels in the middle fold into three dots that open as a menu.

```tsx
import { HugeiconsIcon } from '@hugeicons/react'
import { Luggage01Icon } from '@hugeicons/core-free-icons'

import { GlassBreadcrumb, GlassBreadcrumbItem } from '@/components/liquid-glass/glass-breadcrumb'

const levels = ['Trips', 'Georgia', 'Kazbegi', 'Hikes']

// The way down to this page, a link for each level and the page itself last. On a phone there is no
// room for all of it: the levels in the middle fold into three dots, whose glass grows into a menu
// with the same links.
export default function Demo() {
  return (
    <div className="flex h-[18rem] w-full max-w-lg flex-col justify-center">
      <GlassBreadcrumb>
        {levels.map((name, i) => (
          <GlassBreadcrumbItem key={name} href={`#${name.toLowerCase()}`} icon={i === 0 && <HugeiconsIcon icon={Luggage01Icon} />}>
            {name}
          </GlassBreadcrumbItem>
        ))}
        <GlassBreadcrumbItem>Gergeti Church</GlassBreadcrumbItem>
      </GlassBreadcrumb>
      <h3 className="mt-3 text-2xl font-semibold tracking-tight text-neutral-900 dark:text-white">Gergeti Church</h3>
      <p className="mt-1.5 text-sm leading-6 text-pretty text-neutral-600 dark:text-neutral-400">6 km there and back, 420 m up. Tamar and Kwame leave from the square at 8:30, before the clouds come in.</p>
    </div>
  )
}
```

**Use it for**

- Pages that lie inside each other, three levels deep or more: folders, a shop, documentation.
- A page people reach from a search or a link, with no idea what is above it.

**Not for**

- The main sections of an app: use Tab Bar.
- The steps of a task, done in order: use Stepper.

```bash
npx shadcn@4.24.1 add https://liquidglass.onemorethink.dev/r/breadcrumb.json
```

## Usage

```tsx
import { GlassBreadcrumb, GlassBreadcrumbItem } from '@/components/liquid-glass/glass-breadcrumb'

<GlassBreadcrumb>
  <GlassBreadcrumbItem href="/trips" icon={<Luggage />}>Trips</GlassBreadcrumbItem>
  <GlassBreadcrumbItem href="/trips/georgia">Georgia</GlassBreadcrumbItem>
  <GlassBreadcrumbItem asChild>
    <Link to="/trips/georgia/kazbegi">Kazbegi</Link>
  </GlassBreadcrumbItem>
  <GlassBreadcrumbItem>Gergeti Church</GlassBreadcrumbItem>
</GlassBreadcrumb>
```

The trail measures itself against the box it stands in, before the first paint and whenever that box or a name changes. The levels nearest the top fold first; the first and the last always stay, and a name with no room even then is cut short. The three dots are a Menu, so the trail needs UI SDK (`@ui-sdk/core` and `@ui-sdk/react`); the install command adds it at the exact version this was built on.

## Examples

### Less room

```tsx
import { useState } from 'react'

import { RangeSlider } from '@/components/liquid-glass/controls/RangeSlider'
import { GlassBreadcrumb, GlassBreadcrumbItem } from '@/components/liquid-glass/glass-breadcrumb'

const levels = ['Home', 'Clients', 'Studio Amara', 'Photos']

// Drag the slider: the panel gets narrower, and the levels fold one by one from the top, never the
// first or the last. The second trail shows three at the most (`maxItems`), however much room it has.
export default function Demo() {
  const [width, setWidth] = useState(92)
  return (
    <div className="flex w-full min-h-[13rem] max-w-lg flex-col items-center justify-center gap-8">
      <div className="flex flex-col gap-1 rounded-[20px] border border-black/10 bg-white p-4 dark:border-white/15 dark:bg-neutral-900" style={{ width: `${width}%` }}>
        {[undefined, 3].map((most) => (
          <GlassBreadcrumb key={most ?? 'all'} aria-label={most ? 'At most three' : 'As many as fit'} maxItems={most}>
            {levels.map((name) => (
              <GlassBreadcrumbItem key={name} href={`#${name.toLowerCase().replace(/ /g, '-')}`}>
                {name}
              </GlassBreadcrumbItem>
            ))}
            <GlassBreadcrumbItem>Cover</GlassBreadcrumbItem>
          </GlassBreadcrumb>
        ))}
      </div>
      <div className="w-full max-w-64">
        <RangeSlider label="Width" showValue={false} min={45} max={100} value={width} onChange={setWidth} />
      </div>
    </div>
  )
}
```

Drag the slider and the levels fold one by one. `maxItems` is a fixed limit instead: the most levels shown, wherever the trail stands.

### In glass

```tsx
import { HugeiconsIcon } from '@hugeicons/react'
import { Folder01Icon } from '@hugeicons/core-free-icons'

import { GlassBreadcrumb, GlassBreadcrumbItem } from '@/components/liquid-glass/glass-breadcrumb'

const COLS = 13
const ROWS = 7

/** 1 around the middle of the grid, falling to 0 at its edge. */
const fade = (col: number, row: number) => {
  const distance = Math.hypot((col - (COLS - 1) / 2) / (COLS / 2), (row - (ROWS - 1) / 2) / (ROWS / 2))
  return Math.min(1, Math.max(0, (1 - distance) / 0.45))
}

// The whole trail in one clear body, for a page whose content runs on behind it. With levels folded
// the three dots grow all of that glass into the menu. Behind it, only the Press demo's fine grid on
// the page's own colour: plain DOM, every cell draws its own top and left line, fainter towards the edge.
export default function Demo() {
  return (
    <div className="relative isolate flex h-[18rem] w-full max-w-xl flex-col items-center justify-center gap-6">
      <div aria-hidden className="absolute top-1/2 left-1/2 -z-10 grid -translate-x-1/2 -translate-y-1/2 grid-cols-[repeat(13,40px)]">
        {Array.from({ length: COLS * ROWS }, (_, i) => (
          <span key={i} className="relative size-10" style={{ opacity: fade(i % COLS, Math.floor(i / COLS)) }}>
            <span className="absolute inset-x-0 top-0 h-px bg-black/10 dark:bg-white/10" />
            <span className="absolute inset-y-0 left-0 w-px bg-black/10 dark:bg-white/10" />
          </span>
        ))}
      </div>
      <GlassBreadcrumb variant="glass" aria-label="Folder" className="justify-center">
        <GlassBreadcrumbItem href="#files" icon={<HugeiconsIcon icon={Folder01Icon} />}>
          Files
        </GlassBreadcrumbItem>
        <GlassBreadcrumbItem href="#contracts">Contracts</GlassBreadcrumbItem>
        <GlassBreadcrumbItem>2027</GlassBreadcrumbItem>
      </GlassBreadcrumb>
      <GlassBreadcrumb variant="glass" aria-label="Folder, folded" maxItems={2} className="justify-center">
        <GlassBreadcrumbItem href="#files" icon={<HugeiconsIcon icon={Folder01Icon} />}>
          Files
        </GlassBreadcrumbItem>
        <GlassBreadcrumbItem href="#contracts">Contracts</GlassBreadcrumbItem>
        <GlassBreadcrumbItem href="#2027">2027</GlassBreadcrumbItem>
        <GlassBreadcrumbItem href="#leases">Leases</GlassBreadcrumbItem>
        <GlassBreadcrumbItem>Office in Batumi</GlassBreadcrumbItem>
      </GlassBreadcrumb>
    </div>
  )
}
```

`variant="glass"` puts the trail in one clear body, as Button Group does with its items, for a trail over a picture or a map. With levels folded, all of that glass grows into the menu and comes back.

## API reference

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `maxItems` | `number` | — | The most levels shown at once, the first and the last always among them (2 at least). Without it, as many as fit. |
| `variant` | `'plain' \| 'glass'` | `'plain'` | Words on the page, or the whole trail in one clear body. |
| `size` | `'sm' \| 'md' \| 'lg'` | `'md'` | Its text, 13, 14 or 15 px; in glass the body is 32, 40 or 48 px tall. |
| `moreLabel` | `string` | `'Show more'` | The accessible name of the three dots. Write it in the page's language. |
| `surface` | `'hybrid' \| 'liquid' \| 'frosted'` | `'hybrid'` | Which glass the body and the three dots are. Without it, the nearest `GlassSurfaceProvider` decides. |
| `className` | `string` | — | On the trail: its width (all there is by default), or `justify-center`. |
| `GlassBreadcrumbItem href` | `string` | — | Where the level leads. Without it, it is plain words, as the page itself usually is. |
| `GlassBreadcrumbItem icon` | `ReactNode` | — | An icon before the name. |
| `GlassBreadcrumbItem asChild` | `boolean` | `false` | Puts the level on your own element: a router's `<Link>`. |

## Accessibility

- A `nav` named Breadcrumb (`aria-label` renames it) around an ordered list; the last level is marked `aria-current="page"`, and the chevrons are not read.
- Folded levels are the same links in the menu: arrow keys move, Enter follows one, Escape closes it and gives the focus back to the dots.
- Right to left the trail and its chevrons turn round. Without WebGL2 the glass is a plain frosted pill.

Source: https://liquidglass.onemorethink.dev/docs/breadcrumb

# GlassPagination

> The pages of a list: their numbers in one body of glass, the current one under a lens that travels to the next, and a round button at each side to go back and on.

```tsx
import { useState } from 'react'

import { GlassPagination } from '@/components/liquid-glass/glass-pagination'

const COLS = 13
const ROWS = 7

/** 1 around the middle of the grid, falling to 0 at its edge. */
const fade = (col: number, row: number) => {
  const distance = Math.hypot((col - (COLS - 1) / 2) / (COLS / 2), (row - (ROWS - 1) / 2) / (ROWS / 2))
  return Math.min(1, Math.max(0, (1 - distance) / 0.45))
}

// Press a number, or drag the lens to it: it travels there as clear glass and settles. Go on with the
// arrow and the row keeps its width: the numbers go by under the current one. On a phone there is only
// "3 of 12" between the arrows. Behind it, only the Press demo's fine grid on the page's own colour:
// plain DOM, every cell draws its own top and left line, fainter towards the edge.
export default function Demo() {
  const [page, setPage] = useState(3)
  return (
    <div className="relative isolate flex h-[18rem] w-full max-w-xl items-center justify-center">
      <div aria-hidden className="absolute top-1/2 left-1/2 -z-10 grid -translate-x-1/2 -translate-y-1/2 grid-cols-[repeat(13,40px)]">
        {Array.from({ length: COLS * ROWS }, (_, i) => (
          <span key={i} className="relative size-10" style={{ opacity: fade(i % COLS, Math.floor(i / COLS)) }}>
            <span className="absolute inset-x-0 top-0 h-px bg-black/10 dark:bg-white/10" />
            <span className="absolute inset-y-0 left-0 w-px bg-black/10 dark:bg-white/10" />
          </span>
        ))}
      </div>
      <GlassPagination pages={12} page={page} onPageChange={setPage} size="lg" />
    </div>
  )
}
```

**Use it for**

- A long list or table shown a part at a time, where people want to come back to the same place.
- Pages with an address of their own: `getHref` makes the numbers links.

**Not for**

- Steps in an order: use Stepper.
- Two to five views of the same thing: use Tabs.

```bash
npx shadcn@4.24.1 add https://liquidglass.onemorethink.dev/r/pagination.json
```

> The behaviour (which pages show, the links, the focus that stays on its page and the ARIA) comes from UI SDK's Pagination, so Pagination needs `@ui-sdk/core` and `@ui-sdk/react`. The install command adds them at the exact version this was built on: UI SDK is in beta and its API may still change.

## Usage

```tsx
import { GlassPagination } from '@/components/liquid-glass/glass-pagination'

const [page, setPage] = useState(1)

<GlassPagination total={118} pageSize={10} page={page} onPageChange={setPage} />
```

Every number, and every gap, has a slot of one size, as wide as the last page's number, so the row never changes its width. In a long list the current page stays in the middle slot, and the numbers go by under it. The numbers show in a container of 420 px and up (more where there are more or longer ones); in a narrower one it says "4 of 12" between the arrows.

## Examples

### Under a list, with links

```tsx
import { useState } from 'react'

import { GlassPagination } from '@/components/liquid-glass/glass-pagination'

const names = ['Amara Obi', 'Mateo Ruiz', 'Yuki Tanaka', 'Tamar Beridze', 'Kwame Mensah', 'Ingrid Dahl', 'Farah Aziz', 'Leilani Kahale']
const SIZE = 4
const TOTAL = 118

const order = (i: number) => ({ id: 4118 - i, name: names[(i * 5) % names.length], total: 24 + ((i * 37) % 180) })

// Under a list: give it how many things there are and how many a page holds. The numbers are links
// (`getHref`), so a page can be opened in a new tab; here a press is kept on this one.
export default function Demo() {
  const [page, setPage] = useState(12)
  const from = (page - 1) * SIZE
  const orders = Array.from({ length: Math.min(SIZE, TOTAL - from) }, (_, i) => order(from + i))
  return (
    <div className="flex w-full max-w-lg flex-col gap-5">
      <ul className="h-[177px] text-sm">
        {orders.map(({ id, name, total }) => (
          <li key={id} className="flex h-11 items-center gap-4 border-b border-black/10 px-1 last:border-0 dark:border-white/15">
            <span className="w-12 text-neutral-600 tabular-nums dark:text-neutral-400">{id}</span>
            <span className="min-w-0 flex-1 truncate font-medium text-neutral-900 dark:text-white">{name}</span>
            <span className="text-neutral-900 tabular-nums dark:text-white">${total}.00</span>
          </li>
        ))}
      </ul>
      <GlassPagination
        total={TOTAL}
        pageSize={SIZE}
        page={page}
        getHref={(to) => `?orders=${to}`}
        onPageChange={(to, { event }) => {
          event?.preventDefault()
          setPage(to)
        }}
        aria-label="Orders"
      />
    </div>
  )
}
```

With `getHref` the numbers and the arrows are real links: they open in a new tab and work before the script does. A router takes a press over in `onPageChange`, with `details.event.preventDefault()`.

## API reference

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `pages` | `number` | — | How many pages there are. Or give `total` and `pageSize`. |
| `total` | `number` | — | How many things the list has. |
| `pageSize` | `number` | `10` | How many of them a page holds. |
| `page` | `number` | — | The current page, from 1. |
| `defaultPage` | `number` | `1` | The page it starts on, when it keeps its own. |
| `onPageChange` | `(page, details) => void` | — | Called with the new page. `details.cancel()` keeps the old one. |
| `getHref` | `(page: number) => string` | — | The address of a page: the numbers and the arrows are links then. |
| `siblings` | `number` | `1` | How many pages show on each side of the current one. |
| `size` | `'sm' \| 'md' \| 'lg'` | `'md'` | The height of the row: 32, 40 or 48 px. |
| `disabled` | `boolean` | `false` | Stops every page and both arrows. |
| `surface` | `'hybrid' \| 'liquid' \| 'frosted'` | `'hybrid'` | Which glass, as on Tabs. Without it, the nearest `GlassSurfaceProvider` decides. |
| `summary` | `(page, pages) => string` | `4 of 12` | The words between the arrows where the numbers have no room, also read out when the page changes. |
| `pageLabel` | `(page: number) => string` | `Page 4` | The accessible name of a page. |
| `previousLabel` | `string` | `'Previous page'` | The accessible name of the button that goes back. |
| `nextLabel` | `string` | `'Next page'` | The accessible name of the button that goes on. |
| `className` | `string` | — | Where the row stands in its container (`justify-end`; in the middle by default) and the container's width. |
| `…` | `UI SDK Pagination` | — | `boundaries`, `controller`, and the props of a `nav`. |

## Accessibility

- A `nav` named Pagination (`aria-label` renames it) with a list of pages; the current one is marked `aria-current="page"`, and the gaps are not read.
- Each page is a stop of the Tab key. The focus stays on the page it was on while the row moves, and on an arrow that has come to its end.
- With reduced motion the pill jumps to the new page and nothing slides. Without WebGL2 only the pill jumps.

Source: https://liquidglass.onemorethink.dev/docs/pagination

# GlassStepper

> The steps of a longer task, and where in it you are. Go on, and a check draws itself in the step you leave while a tube fills up to the next one.

```tsx
import { useState } from 'react'

import { GlassStepper, GlassStepperNext, GlassStepperPrevious } from '@/components/liquid-glass/glass-stepper'

const names = ['Address', 'Delivery', 'Payment', 'Review']

// Press Next: the check draws itself, the tube fills, and the next step lights as the fill gets there.
// Press a step that is done to go back to it. On the last one Next places the order, which finishes
// it too (`done`). On a phone only the current step has its name.
export default function Demo() {
  const [step, setStep] = useState('Delivery')
  const [placed, setPlaced] = useState(false)
  const last = step === 'Review'
  return (
    <GlassStepper
      aria-label="Checkout"
      steps={names.map((name) => ({ value: name, label: name, done: placed || undefined }))}
      value={step}
      onValueChange={(next) => {
        setStep(next)
        setPlaced(false)
      }}
      className="max-w-xl"
    >
      <div className="mt-10 flex justify-center gap-3">
        <GlassStepperPrevious />
        <GlassStepperNext onClick={last ? () => setPlaced(true) : undefined}>{placed ? 'Order placed' : last ? 'Place order' : 'Next'}</GlassStepperNext>
      </div>
    </GlassStepper>
  )
}
```

**Use it for**

- A task in three to six parts, done in order: a checkout, a setup, a long form.
- Something that moves on by itself through known stages: an order on its way.

**Not for**

- Work that is measured, not counted in parts: use Progress.
- Views that can be looked at in any order: use Tabs.

```bash
npx shadcn@4.24.1 add https://liquidglass.onemorethink.dev/r/stepper.json
```

## Usage

```tsx
import { GlassStepper, GlassStepperNext, GlassStepperPanel, GlassStepperPrevious } from '@/components/liquid-glass/glass-stepper'

const steps = [
  { value: 'address', label: 'Address' },
  { value: 'payment', label: 'Payment', description: 'Card or cash' },
  { value: 'review', label: 'Review' },
]

<GlassStepper steps={steps} value={step} onValueChange={setStep} aria-label="Checkout">
  <GlassStepperPanel value="address">…</GlassStepperPanel>
  <GlassStepperPanel value="payment">…</GlassStepperPanel>
  <GlassStepperPanel value="review">…</GlassStepperPanel>
  <GlassStepperPrevious />
  <GlassStepperNext onClick={() => form.validate(step)} />
</GlassStepper>
```

Every step before the current one is done, and a done step can be pressed to go back to it; those ahead are reached with Next, unless `linear={false}`. Where it is not so simple, a step says so itself with `done`, `error` or `disabled`. The `onClick` of `GlassStepperNext` runs first: return `false`, or a Promise of it, and the step stays. On the last step it runs alone, so that is the place to finish. Next and Back are GlassButtons, which need UI SDK (`@ui-sdk/core` and `@ui-sdk/react`); the install command adds it at the exact version this was built on.

## Examples

### Vertical, with content under each step

```tsx
import { useState } from 'react'

import { GlassInput } from '@/components/liquid-glass/glass-input'
import { GlassStepper, GlassStepperNext, GlassStepperPanel, GlassStepperPrevious } from '@/components/liquid-glass/glass-stepper'

const steps = [
  { value: 'name', label: 'Name the team', description: 'It can be changed later' },
  { value: 'people', label: 'Invite people', description: 'They get an email' },
  { value: 'start', label: 'First project' },
]

// Each panel opens under its own step, and the tube beside it grows with it. Next waits for a name:
// its `onClick` returns `false` while there is none.
export default function Demo() {
  const [name, setName] = useState('')
  const [missing, setMissing] = useState(false)
  return (
    <div className="flex min-h-[23rem] w-full max-w-sm flex-col">
      <GlassStepper aria-label="New team" orientation="vertical" steps={steps.map((step) => ({ ...step, error: step.value === 'name' && missing }))}>
        <GlassStepperPanel value="name" className="flex flex-col items-start gap-4">
          <GlassInput
            aria-label="Team name"
            placeholder="Studio Amara"
            className="w-full"
            value={name}
            onValueChange={(next) => {
              setName(next)
              setMissing(false)
            }}
          />
          <GlassStepperNext
            size="sm"
            onClick={() => {
              setMissing(!name.trim())
              return !!name.trim()
            }}
          />
        </GlassStepperPanel>
        <GlassStepperPanel value="people" className="flex flex-col items-start gap-4">
          <GlassInput aria-label="Email" type="email" placeholder="yuki@example.com" className="w-full" />
          <div className="flex gap-2">
            <GlassStepperPrevious size="sm" />
            <GlassStepperNext size="sm">Invite</GlassStepperNext>
          </div>
        </GlassStepperPanel>
        <GlassStepperPanel value="start" className="flex flex-col items-start gap-4">
          <p className="text-sm leading-5 text-neutral-600 dark:text-neutral-400">{name.trim() || 'The team'} is ready. Start with an empty project, or bring one along.</p>
          <GlassStepperPrevious size="sm" />
        </GlassStepperPanel>
      </GlassStepper>
    </div>
  )
}
```

With `orientation="vertical"` each `GlassStepperPanel`, a direct child of the stepper, opens under its own step, and the tube beside it grows with it. The panels stay in the page while they are shut, so what was written in them is still there; `keepMounted={false}` takes them out.

### Only to read

```tsx
import { GlassStepper } from '@/components/liquid-glass/glass-stepper'

// Nothing to press: with a `value` and no `onValueChange` it only shows how far a thing has come. A
// step with an `error` asks to be looked at again.
export default function Demo() {
  return (
    <div className="flex w-full max-w-lg flex-col gap-12">
      <GlassStepper
        aria-label="Order 4118"
        value="way"
        color="#34a853"
        steps={[
          { value: 'packed', label: 'Packed', description: 'Mon 9:12' },
          { value: 'way', label: 'On its way', description: 'With Kwame' },
          { value: 'home', label: 'At the door', description: 'Today by 6' },
        ]}
      />
      <GlassStepper
        aria-label="Order 4121"
        size="sm"
        value="customs"
        steps={[
          { value: 'packed', label: 'Packed' },
          { value: 'customs', label: 'Customs', description: 'A form is missing', error: true },
          { value: 'way', label: 'On its way' },
          { value: 'home', label: 'At the door' },
        ]}
      />
    </div>
  )
}
```

With a `value` and no `onValueChange` nothing can be pressed: it shows how far an order has come. An `error` turns the step's well red.

## API reference

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `steps` | `{ value, label, description?, done?, error?, disabled? }[]` | — | The steps, in order. `done` overrules "every step before the current one", `error` asks to look at it again, and a `disabled` step is passed over. |
| `value / defaultValue` | `string` | — | The current step, or the one it starts on (the first by default). |
| `onValueChange` | `(value) => void` | — | Called with the step that was pressed, or gone to with Next and Back. With a `value` and without it, nothing can be pressed. |
| `orientation` | `'horizontal' \| 'vertical'` | `'horizontal'` | Side by side, or under each other with each step's panel under it. |
| `linear` | `boolean` | `true` | The steps ahead cannot be pressed: they are reached with Next. |
| `size` | `'sm' \| 'md' \| 'lg'` | `'md'` | Wells of 24, 28 or 36 px. |
| `color` | `string` | `'#3291FF'` | The wells and the fill: a hex, `rgb()` or named colour, not a CSS variable. |
| `doneLabel` | `string` | `'Completed'` | Read out after the name of a done step. |
| `errorLabel` | `string` | `'Needs attention'` | Read out after the name of a step with an `error`. |
| `GlassStepperPanel value` | `string` | — | The step it belongs to: it shows while that one is current. |
| `GlassStepperPanel keepMounted` | `boolean` | `true` | Keeps it in the page while another step is current, with what was written in it. |
| `GlassStepperNext` | `GlassButton props` | — | On to the next step. Its `onClick` can keep the step (`false`), or take its time (a Promise). On the last step `type="submit"` sends the form. Says Next unless you write something else in it. |
| `GlassStepperPrevious` | `GlassButton props` | — | Back to the step before. Says Back unless you write something else in it. |

## Accessibility

- An ordered list, named with `aria-label`; the current step is marked `aria-current="step"`, and a done one says so after its name.
- A step that can be pressed is a button in the Tab order; the others are not stops. The new step's name is read out when it changes, Next and Back keep the focus at their ends, and inside a panel they hand it to the panel that opens.
- In a container under 480 px a horizontal stepper shows only the current name; a screen reader still reads them all.
- With reduced motion the check, the fill and the panels are there at once. Without WebGL2 the wells and the tube are plain CSS.

Source: https://liquidglass.onemorethink.dev/docs/stepper

# GlassBadge

> A small glass badge with its text flowing through the lens.

```tsx
import { useEffect, useState } from 'react'

import { GlassBadge } from '@/components/liquid-glass'

// A plain card with one orange badge on its corner. Hover the card: the text flows faster.
export default function Demo() {
  // The month we are in, in Turkish. Set after mount: a prerendered page may be months old.
  const [month, setMonth] = useState('Kasım')
  useEffect(() => {
    setMonth(new Intl.DateTimeFormat('tr-TR', { month: 'long' }).format(new Date()))
  }, [])

  return (
    <div className="relative w-full max-w-xs rounded-[28px] border border-neutral-950/15 p-6 dark:border-white/20">
      <p className="font-display text-2xl text-neutral-950 dark:text-white">{month}</p>
      <p className="mt-2 text-sm leading-relaxed text-neutral-600 dark:text-neutral-400">Sliders, switches and checkboxes, now in liquid glass.</p>
      <GlassBadge className="absolute -top-2.5 -right-2.5 bg-orange-600">New</GlassBadge>
    </div>
  )
}
```

**Use it for**

- One short word on a card or a tab: New, Beta, Live.

**Not for**

- Counts or status that must be read at a glance: the text is moving.
- Several on one screen: the motion competes.

```bash
npx shadcn@4.24.1 add https://liquidglass.onemorethink.dev/r/badge.json
```

## Usage

```tsx
import { GlassBadge } from '@/components/liquid-glass'

<div className="relative">
  <Card />
  <GlassBadge className="absolute -top-2 -right-2">New</GlassBadge>
</div>
```

## Behaviour

The text is drawn beneath the glass, so the rim bends the letters as they pass. Whatever sits behind the badge shows through, softly blurred. Hovering the badge's positioned parent speeds the flow up. Colour it with `bg-*` and `text-*`. With `tint` at 0.6 or below the glass counts as clear, and its rim mirrors the colours around it.

## Examples

### Your colours

```tsx
import { GlassBadge } from '@/components/liquid-glass'

const apps = [
  { name: 'Notes', tile: 'bg-[#ffd60a]', badge: 'bg-neutral-900 text-white', dot: '#ffd60a', label: 'Beta' },
  { name: 'Radio', tile: 'bg-[#ff375f]', badge: 'bg-white text-neutral-900', dot: '#ff375f', label: 'Live' },
  { name: 'Studio', tile: 'bg-[#0a84ff]', badge: 'bg-amber-400 text-neutral-900', dot: '#ffffff', label: 'Pro' },
]

// `bg-*` is the glass colour, `text-*` the flowing text, `dotColor` the separator.
// Each badge sits on the corner of its own tile, so each tile speeds up its own badge.
export default function Demo() {
  return (
    <div className="flex flex-wrap items-start justify-center gap-10">
      {apps.map((app) => (
        <div key={app.name} className="flex flex-col items-center gap-3">
          <div className={`relative size-28 rounded-[30px] ${app.tile}`}>
            <GlassBadge className={`absolute -top-2 -right-3 ${app.badge}`} dotColor={app.dot}>
              {app.label}
            </GlassBadge>
          </div>
          <p className="text-sm font-medium text-neutral-900 dark:text-white">{app.name}</p>
        </div>
      ))}
    </div>
  )
}
```

The badge takes its colour from its own classes: `bg-*` is the glass, `text-*` the text that flows through it, and `dotColor` the square between repeats. Hover speeds up only the badge whose positioned parent is under the pointer.

### A palette

```tsx
import { GlassBadge } from '@/components/liquid-glass'

const swatches = [
  { label: 'Open', badge: 'bg-emerald-600 text-white', dot: '#a7f3d0' },
  { label: 'Sale', badge: 'bg-rose-600 text-white', dot: '#fecdd3' },
  { label: 'Soon', badge: 'bg-amber-400 text-neutral-900', dot: '#78350f' },
  { label: 'Beta', badge: 'bg-sky-500 text-white', dot: '#e0f2fe' },
  { label: 'Pro', badge: 'bg-violet-600 text-white', dot: '#ddd6fe' },
  { label: 'New', badge: 'bg-neutral-900 text-white dark:bg-white dark:text-neutral-900', dot: '#f97316' },
]

// One badge, six colours: any `bg-*` with a `text-*` that reads on it, and a `dotColor`
// a shade away. Each cell is `relative`, so hovering a cell speeds up only its badge.
export default function Demo() {
  return (
    <div className="grid w-full max-w-md grid-cols-3 gap-2">
      {swatches.map((swatch) => (
        <div key={swatch.label} className="relative flex flex-col items-center gap-4 rounded-3xl bg-white px-4 py-7 dark:bg-neutral-800">
          <GlassBadge className={swatch.badge} dotColor={swatch.dot}>
            {swatch.label}
          </GlassBadge>
          <code className="text-xs text-neutral-600 dark:text-neutral-400">{swatch.badge.split(' ')[0]}</code>
        </div>
      ))}
    </div>
  )
}
```

Any `bg-*` works as the glass. Pair it with a `text-*` that reads on it (dark text on amber, white on the rest) and a `dotColor` a shade away from the text. They sit side by side here only to compare: in a product, keep to one badge per view.

### On a product, for a sale

```tsx
import { GlassBadge } from '@/components/liquid-glass'

// A rose badge on the corner of a product. Half of it hangs over the yellow cover and
// half over the page, so both show through the glass.
export default function Demo() {
  return (
    <div className="relative w-full max-w-xs">
      <div className="flex aspect-[4/3] items-center justify-center rounded-[28px] bg-[#ffd60a]">
        <span className="flex size-40 items-center justify-center rounded-full bg-neutral-900">
          <span className="flex size-14 items-center justify-center rounded-full bg-[#ff375f]">
            <span className="size-2 rounded-full bg-[#ffd60a]" />
          </span>
        </span>
      </div>
      <div className="mt-4 flex items-baseline justify-between gap-4 px-1">
        <p className="text-[17px] font-semibold tracking-tight text-neutral-900 dark:text-white">Night Drive LP</p>
        <p className="text-[15px] text-neutral-600 tabular-nums dark:text-neutral-400">
          <s>$26</s> <span className="font-semibold text-neutral-900 dark:text-white">$18</span>
        </p>
      </div>
      <GlassBadge className="absolute -top-2.5 -right-2.5 bg-rose-600" dotColor="#ffd60a">
        Sale
      </GlassBadge>
    </div>
  )
}
```

A rose badge hangs off the corner of the cover. Half of it is over the yellow and half over the page, so the glass shows both.

### On a dock item

```tsx
import { HugeiconsIcon } from '@hugeicons/react'
import { Home01Icon, LibraryIcon, Search01Icon, ShoppingBag01Icon } from '@hugeicons/core-free-icons'

import { GlassBadge } from '@/components/liquid-glass'

const items = [
  { label: 'Home', icon: Home01Icon, active: true },
  { label: 'Search', icon: Search01Icon },
  { label: 'Library', icon: LibraryIcon },
  { label: 'Store', icon: ShoppingBag01Icon, badge: 'New' },
]

// An orange badge on one item of a dock. The button is `relative`: the badge hangs off
// its corner and speeds up when that button is hovered.
export default function Demo() {
  return (
    <nav aria-label="Dock" className="flex items-center gap-1.5 rounded-full bg-white p-2 dark:bg-neutral-800">
      {items.map((item) => (
        <button
          key={item.label}
          type="button"
          aria-label={item.label}
          className={`relative flex size-14 items-center justify-center rounded-full ${
            item.active ? 'bg-neutral-900 text-white dark:bg-white dark:text-neutral-900' : 'text-neutral-500 dark:text-neutral-400'
          }`}
        >
          <HugeiconsIcon icon={item.icon} className="size-6" />
          {item.badge && (
            <GlassBadge className="absolute -top-3 left-8 bg-orange-500" dotColor="#fff7ed">
              {item.badge}
            </GlassBadge>
          )}
        </button>
      ))}
    </nav>
  )
}
```

Put the badge inside the button and give the button `relative`: the orange badge then speeds up when that item is hovered, not the whole dock.

### Clearer glass over colour

```tsx
import { GlassBadge } from '@/components/liquid-glass'

const bands = ['bg-[#0a84ff]', 'bg-[#ff375f]', 'bg-[#ffd60a]', 'bg-[#30d158]']

// A lower `tint` lets more of the backdrop through: here the bands of the cover show in the
// glass. `speed` sets the pace at rest, and a wider badge (`w-24`) fits a longer word.
export default function Demo() {
  return (
    <div className="relative isolate w-full max-w-sm overflow-hidden rounded-[32px] p-7 pt-36">
      <div aria-hidden className="absolute inset-0 -z-10 flex">
        {bands.map((band) => (
          <span key={band} className={`flex-1 ${band}`} />
        ))}
      </div>
      <p className="text-2xl font-semibold tracking-tight text-white">Colour Fields</p>
      <p className="mt-1 text-[15px] text-white/80">Tonight, 21:00 · Hall B</p>
      <GlassBadge className="absolute top-5 left-5 w-24 bg-black text-white" tint={0.35} speed={0.25} dotColor="#ffd60a">
        Sold out
      </GlassBadge>
    </div>
  )
}
```

`tint` is how much of the badge colour covers what is behind it. At the default `0.82` the badge reads as a solid colour; lower it over a colourful backdrop and the backdrop shows in the glass, softly blurred. `speed` is the pace at rest, in loops per second. The badge is 64 px wide by default: widen it with a `w-*` class for a longer word.

### Inline, next to a label

```tsx
import { GlassBadge } from '@/components/liquid-glass'

const plans = [
  { name: 'Starter', price: '$0', note: 'One project, community support' },
  { name: 'Team', price: '$24', note: 'Unlimited projects, shared library', badge: 'Popular' },
  { name: 'Scale', price: '$96', note: 'Audit log, SSO and priority support' },
]

// Without a position class the badge flows inline, next to a label. One per list:
// it marks the single row worth a second look. Hover that row and the text speeds up.
export default function Demo() {
  return (
    <ul className="flex w-full max-w-md flex-col gap-2">
      {plans.map((plan) => (
        <li key={plan.name} className="relative flex items-center gap-4 rounded-2xl bg-white px-5 py-4 dark:bg-neutral-800">
          <span className="min-w-0 flex-1">
            <span className="flex items-center gap-2.5">
              <span className="text-[17px] font-semibold tracking-tight text-neutral-900 dark:text-white">{plan.name}</span>
              {plan.badge && (
                <GlassBadge className="w-[72px] bg-violet-600" dotColor="#c4b5fd">
                  {plan.badge}
                </GlassBadge>
              )}
            </span>
            <span className="mt-0.5 block text-sm text-neutral-500 dark:text-neutral-400">{plan.note}</span>
          </span>
          <span className="text-xl font-semibold tracking-tight text-neutral-900 tabular-nums dark:text-white">{plan.price}</span>
        </li>
      ))}
    </ul>
  )
}
```

Without a position class the badge sits in the line like any inline element. Give the row `relative` so the hover that speeds the text up belongs to that row.

## API reference

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `children` | `string` | — | The text: one short word. |
| `dotColor` | `string` | `currentColor` | Separator colour between repeats. |
| `speed` | `number` | `0.4` | Loops per second at rest. |
| `tint` | `number` | `0.82` | Opacity of the badge colour over the backdrop. |
| `className` | `string` | — | Position and colour (`bg-*`, `text-*`). |

## Accessibility

- The text is announced once, not as a loop.
- With reduced motion the text stands still, centred.

Source: https://liquidglass.onemorethink.dev/docs/badge

# GlassChip

> A short word in a capsule that marks a thing or narrows a list. Press one that filters and it fills with blue as a check draws in; take one away and the ones after it slide into its place.

```tsx
import { useState } from 'react'

import { GlassChip, GlassChipGroup } from '@/components/liquid-glass/glass-chip'

const stays = [
  { name: 'Harbour House', has: ['By the water', 'Breakfast', 'Parking'] },
  { name: 'Pine Lodge', has: ['Dogs welcome', 'Parking', 'Fireplace'] },
  { name: 'The Old Mill', has: ['By the water', 'Dogs welcome', 'Breakfast', 'Fireplace'] },
  { name: 'Studio Nine', has: ['Breakfast', 'Late check-in'] },
  { name: 'Cliff Cabin', has: ['By the water', 'Dogs welcome', 'Late check-in', 'Parking'] },
]
const filters = ['By the water', 'Dogs welcome', 'Breakfast', 'Parking', 'Fireplace', 'Late check-in']

// Press a few: each fills with blue as its check draws in, and the stays below are the ones that
// have them all. The word steps aside for the check, so the chip keeps its width and the row never
// breaks anew. From the keyboard the row is one stop: Tab, then the arrow keys and Space.
export default function Demo() {
  const [chosen, setChosen] = useState(['By the water'])
  const found = stays.filter((stay) => chosen.every((filter) => stay.has.includes(filter)))
  return (
    <div className="flex w-full max-w-sm flex-col gap-5">
      <GlassChipGroup aria-label="Filter the stays" size="lg">
        {filters.map((filter) => (
          <GlassChip key={filter} pressed={chosen.includes(filter)} onPressedChange={(on) => setChosen((was) => (on ? [...was, filter] : was.filter((other) => other !== filter)))}>
            {filter}
          </GlassChip>
        ))}
      </GlassChipGroup>
      <div className="min-h-16 text-sm leading-5" aria-live="polite">
        <p className="font-medium text-neutral-900 dark:text-white">
          {found.length} of {stays.length} stays
        </p>
        <p className="mt-0.5 text-neutral-600 dark:text-neutral-400">{found.map((stay) => stay.name).join(', ') || 'None has all of these.'}</p>
      </div>
    </div>
  )
}
```

**Use it for**

- The state of a thing in a list: Paid, Waiting, Draft.
- Filters that can be on together, shown side by side.
- What has been chosen or typed, each with a way to take it off.

**Not for**

- Something that happens when it is pressed: use Button.
- News that should catch the eye: use Badge, whose text flows.
- One of a few views, where one is always chosen: use Tabs.

```bash
npx shadcn@4.24.1 add https://liquidglass.onemorethink.dev/r/chip.json
```

## Usage

```tsx
import { GlassChip, GlassChipGroup } from '@/components/liquid-glass/glass-chip'

<GlassChip tone="green" dot>Paid</GlassChip>

<GlassChipGroup aria-label="Filter the stays">
  <GlassChip defaultPressed>By the water</GlassChip>
  <GlassChip pressed={dogs} onPressedChange={setDogs}>Dogs welcome</GlassChip>
</GlassChipGroup>

<GlassChipGroup aria-label="Invited">
  {people.map((name) => (
    <GlassChip key={name} onRemove={() => take(name)}>{name}</GlassChip>
  ))}
</GlassChipGroup>
```

A chip is what you give it: `pressed`, `defaultPressed` or `onPressedChange` make it a button that stays down, `onRemove` gives it a button that takes it away, and with none of them it only marks. The check draws in over 250 ms, as Checkbox's does, in the room the word leaves it, or in the place of the dot or the icon.

## Examples

### Taken away

```tsx
import { useState } from 'react'

import { GlassAvatar } from '@/components/liquid-glass/glass-avatar'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassChip, GlassChipGroup } from '@/components/liquid-glass/glass-chip'

const people = ['Ana Beridze', 'Kofi Mensah', 'Yuki Tanaka', 'Mateo Silva', 'Priya Nair', 'Omar Haddad']

// Take someone off the list: the chip shrinks away and the ones after it slide into its place,
// from the next line too. Press several fast, or use Delete from the keyboard. Reset puts them back.
export default function Demo() {
  const [invited, setInvited] = useState(people)
  return (
    <div className="flex w-full max-w-sm flex-col gap-4">
      <div className="flex items-center justify-between">
        <p className="text-sm font-medium text-neutral-900 dark:text-white">Invited, {invited.length}</p>
        <GlassButton size="sm" onClick={() => setInvited(people)} disabled={invited.length === people.length}>
          Reset
        </GlassButton>
      </div>
      <GlassChipGroup aria-label="Invited" className="min-h-[100px] content-start">
        {invited.map((name) => (
          <GlassChip key={name} icon={<GlassAvatar size="xs" name={name} aria-hidden />} onRemove={() => setInvited((was) => was.filter((other) => other !== name))}>
            {name}
          </GlassChip>
        ))}
      </GlassChipGroup>
    </div>
  )
}
```

Take the chip out of your list at once; the group does the rest. The chip shrinks away in 150 ms and the ones after it slide into its place, from the next line too, whoever took it away: its own button, Delete on the keyboard or a "Clear all" of yours. Outside a GlassChipGroup it is simply gone.

### Chips that only mark

```tsx
import { HugeiconsIcon } from '@hugeicons/react'
import { Clock01Icon, Tag01Icon } from '@hugeicons/core-free-icons'

import { GlassChip } from '@/components/liquid-glass/glass-chip'

const orders = [
  { id: '#2041', chip: <GlassChip tone="green" dot>Paid</GlassChip> },
  { id: '#2042', chip: <GlassChip tone="orange" icon={<HugeiconsIcon icon={Clock01Icon} strokeWidth={2} />}>Waiting</GlassChip> },
  { id: '#2043', chip: <GlassChip tone="red" dot>Refused</GlassChip> },
  { id: '#2044', chip: <GlassChip tone="blue" dot>Sent</GlassChip> },
  { id: '#2045', chip: <GlassChip icon={<HugeiconsIcon icon={Tag01Icon} strokeWidth={2} />}>Draft</GlassChip> },
]

// Chips that only mark: a tone, with a dot or an icon so the colour is not all that tells them
// apart. Under them, the three sizes.
export default function Demo() {
  return (
    <div className="flex w-full max-w-xs flex-col gap-6">
      <ul className="flex flex-col gap-2.5">
        {orders.map(({ id, chip }) => (
          <li key={id} className="flex items-center justify-between text-sm text-neutral-900 tabular-nums dark:text-white">
            Order {id}
            {chip}
          </li>
        ))}
      </ul>
      <div className="flex items-center justify-center gap-2">
        {(['sm', 'md', 'lg'] as const).map((size) => (
          <GlassChip key={size} size={size} tone="blue">
            {{ sm: '24 px', md: '28 px', lg: '32 px' }[size]}
          </GlassChip>
        ))}
      </div>
    </div>
  )
}
```

The tones are Apple's system colours as a quiet ground, with words dark enough to read. Give a tone a dot or an icon too, or a word that says it: colour alone is not seen by everyone.

## API reference

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `tone` | `'neutral' \| 'blue' \| 'green' \| 'orange' \| 'red'` | `'neutral'` | The colour of a chip that marks. |
| `size` | `'sm' \| 'md' \| 'lg'` | `'md'` | 24, 28 or 32 px tall. In a group, the group's, unless it has its own. |
| `dot` | `boolean` | `false` | A dot in the tone's colour before the word. |
| `icon` | `ReactNode` | — | An icon before the word, or an Avatar (`xs`; `sm` in an `lg` chip). |
| `pressed / defaultPressed` | `boolean` | — | Whether a chip that filters is on: yours to keep, or only what it starts with. |
| `onPressedChange` | `(pressed: boolean) => void` | — | Runs with the new state when it is pressed. |
| `onRemove` | `() => void` | — | Gives it a button that takes it away, and runs when that, Delete or Backspace is pressed. |
| `removeLabel` | `string` | `'Remove'` | What a screen reader says for that button, before the chip's own words. Write it in the page's language. |
| `tabStop` | `boolean` | `true` | Whether Tab reaches the remove button. `false` in a field with keys of its own for its chips. |
| `disabled` | `boolean` | `false` | It cannot be pressed or taken away. |
| `className` | `string` | — | Corners or a colour of your own (`rounded-lg`, `bg-*`). A chip that is on is always blue. |
| `GlassChipGroup size` | `'sm' \| 'md' \| 'lg'` | `'md'` | The size of the chips in it. `gap-*` in its `className` sets the space between them, 8 px by default. |

## Accessibility

- A chip that filters is a native button with `aria-pressed`: Space and Enter turn it. The one that takes it away says what it takes: "Remove Lisbon". It is 16 px to see and 24 to press.
- A group is one tab stop, and a toolbar to a screen reader where its chips can be pressed: the arrow keys, Home and End move along it. Give it an `aria-label`.
- When the chip with the focus is taken away, the one in its place has the focus.
- With reduced motion chips change, come and go where they stand.

Source: https://liquidglass.onemorethink.dev/docs/chip

# GlassAvatar

> A person or a team as a small round picture. Without a picture, their initials on a colour that is always theirs; without a name, a figure.

```tsx
import { GlassAvatar } from '@/components/liquid-glass/glass-avatar'

/** A flat portrait: hair, skin and shirt on one colour. Yours is a photo. */
const portrait = (ground: string, hair: string, skin: string, shirt: string, cut: string) =>
  `data:image/svg+xml,${encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 80 80"><path fill="${ground}" d="M0 0h80v80H0z"/><path fill="${hair}" d="${cut}"/><path fill="${skin}" d="M33 46h14v14H33z"/><ellipse cx="40" cy="36" rx="13" ry="15.5" fill="${skin}"/><path fill="${hair}" d="M26 34c0-12 6-18 14-18s14 6 14 18c-4-2-6-6-7-9-5 4-14 5-21 9z"/><path fill="${shirt}" d="M12 80c1-14 11-22 21-23 3 4 11 4 14 0 10 1 20 9 21 23z"/></svg>`,
  )}`

const crew = [
  { name: 'Ana Beridze', role: 'Guide', status: 'online', src: portrait('#f2c14e', '#3b2417', '#f1c9a5', '#2f6f8f', 'M22 36c0-16 8-23 18-23s18 7 18 23v24H22z') },
  { name: 'Kofi Mensah', role: 'Driver', status: 'away', src: portrait('#8ecae6', '#1d1613', '#8d5a3b', '#f4f1ea', 'M25 34c0-13 6-19 15-19s15 6 15 19z') },
  { name: 'Mateo Silva', role: 'Cook', status: 'busy' },
  { name: 'Yuki Tanaka', role: 'Photographer', status: 'offline', src: portrait('#f28f79', '#17171c', '#f3d3b8', '#31323a', 'M23 36c0-15 7-22 17-22s17 7 17 22v14H23z') },
] as const

// Four people on a trip. A picture where there is one, else initials on the colour that name always
// gets. The dot is cut out of the edge, so the page shows between the two on any ground, and each
// state has a form of its own: online, away, busy, offline.
export default function Demo() {
  return (
    <ul className="grid w-full max-w-md gap-x-6 gap-y-5 sm:grid-cols-2">
      {crew.map(({ role, ...person }) => (
        <li key={person.name} className="flex items-center gap-3">
          <GlassAvatar size="lg" {...person} />
          <span className="min-w-0 text-sm leading-5">
            <span className="block truncate font-medium text-neutral-900 dark:text-white">{person.name}</span>
            <span className="block text-neutral-600 dark:text-neutral-400">{role}</span>
          </span>
        </li>
      ))}
    </ul>
  )
}
```

**Use it for**

- Who wrote, owns or comes along: beside a name in a list, a message or a table.
- A team, a place or an app, with `shape="rounded"` and a mark of its own.
- One large face at the head of a page, in a rim of glass (`glass`).

**Not for**

- Several people of one thing: use Avatar Group.
- A picture to look at: use an image with corners of its own.
- Something to press: put the avatar inside a link or a button of yours.

```bash
npx shadcn@4.24.1 add https://liquidglass.onemorethink.dev/r/avatar.json
```

> Whether the picture is on its way, there or missing is UI SDK's Avatar, so Avatar needs `@ui-sdk/core` and `@ui-sdk/react`. The install command adds them at the exact version this was built on: UI SDK is in beta and its API may still change.

## Usage

```tsx
import { GlassAvatar } from '@/components/liquid-glass/glass-avatar'

<GlassAvatar name="Ana Beridze" src="/people/ana.jpg" />
<GlassAvatar name="Mateo Silva" status="online" />
<GlassAvatar name="Design" shape="rounded"><PenIcon /></GlassAvatar>

// Beside the name in print, say it once.
<GlassAvatar name={person.name} src={person.photo} aria-hidden /> {person.name}
```

The picture fades in over 200 ms once it is there. The initials wait 300 ms for it, so a picture that comes at once never shows them first, and one that cannot be loaded leaves them. The colour behind them is one of eight, picked by the name: the same person has the same colour on every page. Avatars are plain, with a line inside their edge, so a list of hundreds costs nothing.

## Examples

### Sizes, shapes and what stands in for a picture

```tsx
import { HugeiconsIcon } from '@hugeicons/react'
import { PaintBrush01Icon, Tick02Icon } from '@hugeicons/core-free-icons'

import { GlassAvatar } from '@/components/liquid-glass/glass-avatar'

const sizes = ['xs', 'sm', 'md', 'lg', 'xl', '2xl'] as const

// Every size, for a person and for a team, each with its dot. Then what stands in for a picture:
// initials, an icon of your own, a figure for nobody in particular, and a check in the badge's place.
export default function Demo() {
  return (
    <div className="flex w-full max-w-lg flex-col items-center gap-8">
      {(['circle', 'rounded'] as const).map((shape) => (
        <div key={shape} className="flex items-end gap-3 sm:gap-5">
          {sizes.map((size) => (
            <GlassAvatar key={size} size={size} shape={shape} name={shape === 'circle' ? 'Amara Okafor' : 'North Coast'} status="online" />
          ))}
        </div>
      ))}
      <div className="flex items-center gap-5">
        <GlassAvatar size="xl" name="Zofia Nowak" />
        <GlassAvatar size="xl" shape="rounded" name="Design">
          <HugeiconsIcon icon={PaintBrush01Icon} />
        </GlassAvatar>
        <GlassAvatar size="xl" aria-label="A guest" role="img" />
        <GlassAvatar
          size="xl"
          name="Omar Haddad"
          badgeLabel="Verified"
          badge={
            <span className="grid place-items-center bg-[#1e6ef4] text-white">
              <HugeiconsIcon icon={Tick02Icon} className="size-4" strokeWidth={2.6} />
            </span>
          }
        />
      </div>
    </div>
  )
}
```

What stands on the edge, the dot of `status` or a `badge`, stands in a hole cut out of the picture, not on a white ring: the page shows between the two, whatever its colour.

### In a rim of glass

```tsx
import { GlassAvatar } from '@/components/liquid-glass/glass-avatar'

/** A flat portrait: hair, skin and shirt on one colour. Yours is a photo. */
const portrait = `data:image/svg+xml,${encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 80 80"><path fill="#f2c14e" d="M0 0h80v80H0z"/><path fill="#3b2417" d="M22 36c0-16 8-23 18-23s18 7 18 23v24H22z"/><path fill="#f1c9a5" d="M33 46h14v14H33z"/><ellipse cx="40" cy="36" rx="13" ry="15.5" fill="#f1c9a5"/><path fill="#3b2417" d="M26 34c0-12 6-18 14-18s14 6 14 18c-4-2-6-6-7-9-5 4-14 5-21 9z"/><path fill="#2f6f8f" d="M12 80c1-14 11-22 21-23 3 4 11 4 14 0 10 1 20 9 21 23z"/></svg>',
)}`

// One large avatar over a cover: `glass` sets it in a rim of clear glass that bends the picture
// behind it, and the dot is cut out of the rim too. The cover is flat colour in plain DOM.
export default function Demo() {
  return (
    <div className="w-full max-w-sm overflow-hidden rounded-3xl border border-black/10 bg-white text-center dark:border-white/15 dark:bg-white/5">
      <div className="relative isolate h-32">
        <div aria-hidden className="absolute inset-0 -z-10 overflow-hidden bg-[#7cc6fe]">
          <span className="absolute top-4 right-12 size-16 rounded-full bg-[#ffd60a]" />
          <span className="absolute -bottom-52 -left-24 size-80 rounded-full bg-[#0a7d55]" />
          <span className="absolute -right-20 -bottom-60 size-80 rounded-full bg-[#ff6b3d]" />
        </div>
        <GlassAvatar size="2xl" glass name="Ana Beridze" src={portrait} status="online" className="absolute -bottom-8 left-1/2 -translate-x-1/2" />
      </div>
      <p className="mt-11 text-[17px] leading-6 font-semibold text-neutral-900 dark:text-white">Ana Beridze</p>
      <p className="mb-6 text-sm leading-5 text-neutral-600 dark:text-neutral-400">Guide, north coast</p>
    </div>
  )
}
```

With `glass` the picture is set in a rim of the engine's clear glass, which bends the page behind it. The avatar keeps its size. It is for one large avatar over a picture or a colour; on a flat page there is nothing to bend.

## API reference

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `name` | `string` | — | Who or what it is: the initials, the colour behind them and what a screen reader says. Without it, a figure. |
| `src` | `string` | — | The picture. Until it is there, and where it cannot be loaded, the initials stand in for it. |
| `size` | `'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl' \| '2xl'` | `'md'` | 20, 24, 32, 40, 56 or 80 px. Under 32 px there is one initial. |
| `shape` | `'circle' \| 'rounded'` | `'circle'` | A circle for a person; a square with round corners for a team, a place or an app. |
| `status` | `'online' \| 'away' \| 'busy' \| 'offline'` | — | A dot on the edge. Each has a form of its own besides its colour: a disc, a crescent, a bar across it, a ring. |
| `statusLabel` | `string` | `'Online'…` | What a screen reader says for the status. Write it in the page's language. |
| `badge` | `ReactNode` | — | A small round thing on the edge: a check, the mark of an app, another picture. It takes the dot's corner, or the one above where there is a dot. |
| `badgeLabel` | `string` | — | What a screen reader says for the badge. |
| `color` | `string` | — | The colour behind the initials, any CSS colour that carries white. By default one of eight, picked by the name. |
| `glass` | `boolean` | `false` | A rim of clear glass round the picture: for one large avatar, not for a list. |
| `imageProps` | `img props` | — | On the `<img>`: `srcSet`, `loading`, `crossOrigin`, `referrerPolicy`… |
| `children` | `ReactNode` | — | In place of the initials: an icon, an emoji, letters of your own. |
| `className` | `string` | — | Its place, or a size and corners of your own (`size-9`, `rounded-xl`): the dot and its notch keep their place. |

## Accessibility

- It is one image with one name: the person, the status and the badge (`Ana Beridze, Online`). Without a name it is left out.
- Beside the name in print, give it `aria-hidden`, or the name is read twice.
- The initials are white at 4.7:1 on every one of the eight colours, and the four states differ in form, not only in colour.
- Without WebGL2 the rim of `glass` is a plain frosted one.

Source: https://liquidglass.onemorethink.dev/docs/avatar

# GlassAvatarGroup

> The people of one thing in a row, each a little under the one before. Point at one and the row spreads apart around it, with its name over it.

```tsx
import { GlassAvatar } from '@/components/liquid-glass/glass-avatar'
import { GlassAvatarGroup } from '@/components/liquid-glass/glass-avatar-group'

/** A flat portrait: hair, skin and shirt on one colour. Yours is a photo. */
const portrait = (ground: string, hair: string, skin: string, shirt: string, cut: string) =>
  `data:image/svg+xml,${encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 80 80"><path fill="${ground}" d="M0 0h80v80H0z"/><path fill="${hair}" d="${cut}"/><path fill="${skin}" d="M33 46h14v14H33z"/><ellipse cx="40" cy="36" rx="13" ry="15.5" fill="${skin}"/><path fill="${hair}" d="M26 34c0-12 6-18 14-18s14 6 14 18c-4-2-6-6-7-9-5 4-14 5-21 9z"/><path fill="${shirt}" d="M12 80c1-14 11-22 21-23 3 4 11 4 14 0 10 1 20 9 21 23z"/></svg>`,
  )}`

const people = [
  { name: 'Ana Beridze', src: portrait('#f2c14e', '#3b2417', '#f1c9a5', '#2f6f8f', 'M22 36c0-16 8-23 18-23s18 7 18 23v24H22z') },
  { name: 'Kofi Mensah', src: portrait('#8ecae6', '#1d1613', '#8d5a3b', '#f4f1ea', 'M25 34c0-13 6-19 15-19s15 6 15 19z') },
  { name: 'Mateo Silva' },
  { name: 'Yuki Tanaka', src: portrait('#f28f79', '#17171c', '#f3d3b8', '#31323a', 'M23 36c0-15 7-22 17-22s17 7 17 22v14H23z') },
  { name: 'Priya Nair', src: portrait('#a8c686', '#221511', '#b97a50', '#e4572e', 'M22 36c0-16 8-23 18-23s18 7 18 23v24H22z') },
]

// Point at a face: the row spreads apart around it, it rises a little and says its name. Move
// along, or reach the row with Tab and use the arrow keys. Each stands in a notch cut out of the
// next, so the page shows between them. On a touch screen, tap one.
export default function Demo() {
  return (
    <div className="flex flex-col items-center gap-3">
      <GlassAvatarGroup size="lg" total={12} aria-label="On this trip">
        {people.map((person) => (
          <GlassAvatar key={person.name} {...person} />
        ))}
      </GlassAvatarGroup>
      <p className="text-sm text-neutral-600 dark:text-neutral-400">12 people on this trip</p>
    </div>
  )
}
```

**Use it for**

- Who is on a trip, in a project or in a document, where the count matters as much as the names.
- A cell of a table or the head of a card, with no room for a list.

**Not for**

- One person: use Avatar.
- People to choose from or to take off a list: use Chip with an avatar in it.
- Names that must be read: write them in a list. Here they come one at a time.

```bash
npx shadcn@4.24.1 add https://liquidglass.onemorethink.dev/r/avatar-group.json
```

> The names are shown by Tooltip, on UI SDK's Tooltip, so Avatar Group needs `@ui-sdk/core` and `@ui-sdk/react`. The install command adds them at the exact version this was built on: UI SDK is in beta and its API may still change.

## Usage

```tsx
import { GlassAvatar } from '@/components/liquid-glass/glass-avatar'
import { GlassAvatarGroup } from '@/components/liquid-glass/glass-avatar-group'

<GlassAvatarGroup aria-label="On this trip" max={4}>
  {people.map((person) => (
    <GlassAvatar key={person.id} name={person.name} src={person.photo} />
  ))}
</GlassAvatarGroup>

// Only the first few at hand, and a number that can be pressed.
<GlassAvatarGroup aria-label="Members" total={128} onMoreClick={openMembers}>…</GlassAvatarGroup>
```

The one you point at stays where it is and rises by 2 px, and the others make room on the kit's spring; the notches move with them and are never a frame behind. The row takes no room on the page for that: it goes over what stands beside it for as long as it is open. The names share one tooltip, made when the row is first reached, so a table full of groups has no glass in it.

## Examples

### A number to press, another shape, on a colour

```tsx
import { useState } from 'react'

import { GlassAvatar } from '@/components/liquid-glass/glass-avatar'
import { GlassAvatarGroup } from '@/components/liquid-glass/glass-avatar-group'

const team = ['João Costa', 'Ivan Petrov', 'Amara Okafor', 'Zofia Nowak', 'Mei Chen', 'Kofi Mensah', 'Omar Haddad', 'Lena Fischer']
const places = ['North Coast', 'Old Town', 'River Camp']

// The number is a button: press it and everybody is shown. Under it, three places in the shape for
// what is not a person, on a colour: the notch is a hole, so nothing has to match the ground. The
// last row stays together (`spread={false}`); the names still come.
export default function Demo() {
  const [all, setAll] = useState(false)
  return (
    <div className="flex flex-col items-center gap-6">
      <GlassAvatarGroup max={all ? undefined : 3} onMoreClick={() => setAll(true)} aria-label="Editors">
        {team.map((name, i) => (
          <GlassAvatar key={name} name={name} status={i < 2 ? 'online' : undefined} />
        ))}
      </GlassAvatarGroup>
      <div className="flex items-center gap-10 rounded-3xl bg-[#ffd60a] px-8 py-6">
        <GlassAvatarGroup size="lg" shape="rounded" aria-label="Places">
          {places.map((name) => (
            <GlassAvatar key={name} name={name} />
          ))}
        </GlassAvatarGroup>
        <GlassAvatarGroup size="sm" spread={false} aria-label="Drivers">
          {team.slice(3).map((name) => (
            <GlassAvatar key={name} name={name} />
          ))}
        </GlassAvatarGroup>
      </div>
    </div>
  )
}
```

`onMoreClick` makes the number a button. `size` and `shape` are those of every avatar in the row. `spread={false}` keeps the row together where there is no room beside it; the names still come.

## API reference

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `children` | `GlassAvatar[]` | — | The avatars, or links of yours around one, each with an `aria-label`. The name shown is the avatar's `name`, or that label. |
| `max` | `number` | — | How many are shown; the rest are a number after them. By default all. |
| `total` | `number` | — | How many there are in all, where you hand over only the first few. |
| `size` | `'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl' \| '2xl'` | `'md'` | The size of them all, as Avatar's. |
| `shape` | `'circle' \| 'rounded'` | `'circle'` | The shape of them all. |
| `spread` | `boolean` | `true` | The row spreads apart under the pointer and the keyboard. |
| `onMoreClick` | `(event) => void` | — | Makes the number a button. |
| `moreLabel` | `(count: number) => string` | ``5 more`` | What a screen reader says for the number. Write it in the page's language. |
| `className` | `string` | — | On the row: its place on the page. |

## Accessibility

- A list with a name: give it an `aria-label`. Each avatar is read with its name and status, and the number as "5 more".
- The row is one tab stop. The arrow keys, Home and End move along it, and turn round in a right-to-left page.
- On a touch screen a tap shows the name, and the row stays as it is.
- With reduced motion nothing moves; the names still come.

Source: https://liquidglass.onemorethink.dev/docs/avatar-group

# GlassSlideToConfirm

> A slide-to-confirm track. Drag its glass thumb to the end to run one deliberate action; let go early and it springs back.

```tsx
import { HugeiconsIcon } from '@hugeicons/react'
import { AlarmClockIcon } from '@hugeicons/core-free-icons'
import { useEffect, useState } from 'react'

import { GlassSlideToConfirm } from '@/components/liquid-glass'

const clock = () => new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', hourCycle: 'h23' })

// An alarm laid on its side: your own clock on the left, Snooze and the slide stacked on the
// right. Snooze is a plain button, no glass: flat orange. The track is bare (`fill={false}`):
// the thumb pulls no fill behind it and bends the label alone. With `mirror`, the held thumb's
// rim picks up the orange button above it.
// Where the two would not fit side by side (a phone), the clock moves on top.
export default function Demo() {
  // Read after mounting, so the server's time is never shown.
  const [time, setTime] = useState('')
  useEffect(() => {
    setTime(clock())
    const id = setInterval(() => setTime(clock()), 1000)
    return () => clearInterval(id)
  }, [])

  return (
    <div className="@container w-full max-w-2xl">
      <div className="flex flex-col items-center gap-8 @lg:flex-row @lg:justify-between">
        <div className="flex flex-col items-center @lg:items-start">
          <p className="flex items-center gap-2 text-lg text-neutral-600 dark:text-neutral-400">
            <HugeiconsIcon icon={AlarmClockIcon} className="size-5" />
            <span>
              <span className="font-light">Time to</span> <span className="font-display">wake up</span>
            </span>
          </p>
          <p className={`mt-1 text-7xl font-semibold tracking-tight text-neutral-900 tabular-nums dark:text-white ${time ? '' : 'invisible'}`}>{time || '00:00'}</p>
        </div>
        <div className="flex w-full max-w-72 flex-col gap-3">
          <button
            type="button"
            className="h-24 w-full cursor-pointer rounded-full bg-orange-500 text-xl font-semibold text-white transition-transform duration-150 outline-none focus-visible:ring-2 focus-visible:ring-orange-500 focus-visible:ring-offset-2 motion-safe:active:scale-[0.97]"
          >
            Snooze
          </button>
          <GlassSlideToConfirm
            size="xl"
            fill={false}
            mirror
            icon={<span className="size-7 rounded-md bg-current" />}
            fillClassName="bg-neutral-900 text-white dark:bg-white dark:text-neutral-900"
            successLabel="Stopped"
            resetAfter={2600}
            onConfirm={() => {}}
          >
            Slide to stop
          </GlassSlideToConfirm>
        </div>
      </div>
    </div>
  )
}
```

**Use it for**

- A routine action a stray tap must not trigger: send money, pay, unlock, start a shift.
- Phone-first surfaces, where a deliberate horizontal gesture replaces a confirm dialog.

**Not for**

- Easily undone actions: use GlassButton.
- An async action a single press may start: use GlassActionButton.
- Consequences people must read first: use a dialog.

```bash
npx shadcn@4.24.1 add https://liquidglass.onemorethink.dev/r/slide-to-confirm.json
```

The behaviour (the native range input that takes the focus, the arrow keys, a screen reader's own gestures, ARIA) comes from UI SDK's Slider, so Slide to Confirm needs `@ui-sdk/core` and `@ui-sdk/react`. The install command adds them at the exact version this was built on: UI SDK is in beta and its API may still change.

## Usage

```tsx
import { GlassSlideToConfirm } from '@/components/liquid-glass'

<GlassSlideToConfirm
  pendingLabel="Sending"
  successLabel="Sent"
  errorLabel="Not sent, slide to retry"
  onConfirm={send} // return the promise
>
  Slide to send $240
</GlassSlideToConfirm>
```

## The flow

- **Idle.** The thumb rests at the start as clear glass; the instruction is written in the track, dim, and a band of light keeps crossing it (`shimmer`).
- **Drag.** The thumb turns to clear glass and bends the fill and the label it passes; its chevron stays in place, in the fill's text colour. It stays round while held, and speed stretches it along its travel. The fill trails a moment behind, joined to the thumb by a bridge that thins as they pull apart, and the track and the fill swell around the thumb like a membrane. Pushed against the start the wall gives a little, and the thumb stays round there.
- **Let go early.** Below `threshold` the thumb springs back; the fill's tail follows and is absorbed after it.
- **The end.** A thumb carried to the end confirms there, without waiting for the finger to lift.
- **Pending.** Past the threshold the thumb lands at the end, the track draws in to a ring around it and `pendingLabel` appears beside it while a spinner takes the chevron's place, until the promise from `onConfirm` settles.
- **Success.** The white glass takes the fill's colour and the chevron's stroke bends into a check, beside `successLabel`; the thumb swells and settles as the check appears. It stays confirmed, unless you set `resetAfter`: then the track opens first, `successLabel` leaving with its edge, and the thumb flies home after it, squashing a little as it lands against the start.
- **Error.** If `onConfirm` throws, the track opens again, the thumb returns and `errorLabel` replaces the instruction until the next slide.

## Examples

### A fill, and an action that takes a moment

```tsx
import { GlassSlideToConfirm } from '@/components/liquid-glass'

const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms))

// Short and chunky: the `xl` track in a narrow width, with a one-word label.
export default function Demo() {
  return (
    <GlassSlideToConfirm className="max-w-64" size="xl" pendingLabel="Sending" successLabel="Sent" resetAfter={2600} onConfirm={() => wait(1400)}>
      Send
    </GlassSlideToConfirm>
  )
}
```

`fill={false}` leaves the track bare: the thumb pulls no fill behind it and bends the label alone, its icon dark on a light page and white on a dark one; `fillClassName` then colours only the success. `mirror` lets the held thumb's rim mirror the page around the track, so a colourful neighbour (the orange button in the preview at the top of this page) lights the rim that faces it, and the icon inside glows. Both are off unless you ask: the thumb mirrors only while it is clear, never at rest.

Colour the fill with `fillClassName`: its `bg-*` is the fill, its `text-*` is the label written on it, and the thumb's icon while the glass is clear. At rest the thumb is clear glass, its icon dark on a light page and white on a dark one; while the action runs it is white (a flat white disc without WebGL2). The control fills its container, so set the width on a parent or with `className`.

## API reference

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `children` | `string` | — | The instruction in the track, and the slider's accessible name. |
| `onConfirm` | `() => unknown` | — | Required. Runs once the thumb reaches the end; return a promise to stay pending until it settles. |
| `onConfirmError` | `(error) => void` | — | Called when `onConfirm` throws; the thumb springs back. |
| `pendingLabel` | `string` | — | Written beside the spinner while `onConfirm` runs. |
| `successLabel` | `string` | — | Written beside the check after it succeeds. |
| `errorLabel` | `string` | — | Replaces the instruction after a failure, until the next slide. |
| `threshold` | `number` | `0.9` | Share of the track the thumb must pass before letting go confirms. The end itself confirms without letting go. |
| `resetAfter` | `number` | `0` | Milliseconds after a success before the track opens again. `0` stays confirmed. |
| `hint` | `boolean` | `true` | Nudges the thumb every few seconds until it has been touched. Off with reduced motion. |
| `shimmer` | `boolean` | `true` | The label is dim and a band of light crosses it, at rest and while the thumb is dragged. `false` leaves the label plain. Off with reduced motion. |
| `icon` | `ReactNode` | `chevron` | The thumb's idle icon. |
| `size` | `'sm' \| 'md' \| 'lg' \| 'xl'` | `'md'` | Track height 40, 48, 56 or 96 px. |
| `fillClassName` | `string` | `'bg-[#3291FF] text-white'` | Classes of the fill: its colour and the colour of the text on it. |
| `fill` | `boolean` | `true` | `false` leaves the track bare: no fill behind the thumb; `fillClassName` colours the success alone. |
| `mirror` | `boolean` | `false` | The held thumb's rim mirrors the page around the track: a colourful neighbour lights the rim that faces it, and the icon glows. |
| `disabled` | `boolean` | `false` | Dims the control and ignores pointer and keyboard. |
| `className` | `string` | — | Width and position of the track. |

## Accessibility

- A native range input named by the instruction, over the whole track: a phone's screen reader finds it anywhere on it and moves it with its own gestures. Its value is where the slide was sent: a step, the end, or back at the start.
- Arrow keys move the thumb in tenths, Page Up and Page Down in fifths, Home returns it and End confirms. Holding Space or Enter glides it to the end; letting go early springs it back.
- A `role="status"` region announces the pending, success and error labels. While pending or confirmed the slider keeps the focus and is `aria-readonly`.
- Success is never colour alone: the chevron becomes a check and the label is written beside it.
- Vertical page scroll still works over the control on touch. With reduced motion each state shows at once.

Source: https://liquidglass.onemorethink.dev/docs/slide-to-confirm

# GlassCard

> A card made of glass, frosted or clear. Your content sits on it, and the glass answers what lies behind so the text stays readable.

```tsx
import { HugeiconsIcon } from '@hugeicons/react'
import { CloudIcon, NavigationIcon } from '@hugeicons/core-free-icons'
import { useEffect, useState, type CSSProperties } from 'react'

import { GlassCard } from '@/components/liquid-glass'

// Two rows of colour slide behind two cards, and the rims bend them as they pass. The rows
// move, so the cards are `live`: they repaint what is behind them every frame.
const colours = ['#0a84ff', '#ff6b3d', '#30d158', '#ff375f', '#ffd60a', '#bf5af2']

function Row({ shift, seconds, reverse = false }: { shift: number; seconds: number; reverse?: boolean }) {
  const pills = [...colours, ...colours].map((_, i) => colours[(i + shift) % colours.length])
  return (
    // Two identical halves slide by exactly one half, on the kit's own marquee (it stops under reduced motion).
    <div
      data-glass-marquee
      className="flex w-max"
      style={{ '--glass-marquee-duration': `${seconds}s`, animationDirection: reverse ? 'reverse' : undefined } as CSSProperties}
    >
      {[0, 1].map((half) => (
        <div key={half} className="flex gap-3 pr-3">
          {pills.map((colour, i) => (
            <span key={i} className="h-12 w-24 shrink-0 rounded-full" style={{ background: colour }} />
          ))}
        </div>
      ))}
    </div>
  )
}

// The rows fade in at both sides through a mask: an SVG ramp, clear at the edges and solid
// from 10% in, stretched over the whole width (narrow enough to stay clear of the cards).
const FADE = `url("data:image/svg+xml,${encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 1" preserveAspectRatio="none"><linearGradient id="f"><stop offset="0" stop-opacity="0"/><stop offset=".1"/><stop offset=".9"/><stop offset="1" stop-opacity="0"/></linearGradient><rect width="100" height="1" fill="url(#f)"/></svg>',
)}")`
const fade: CSSProperties = {
  maskImage: FADE,
  WebkitMaskImage: FADE,
  maskSize: '100% 100%',
  WebkitMaskSize: '100% 100%',
  maskRepeat: 'no-repeat',
  WebkitMaskRepeat: 'no-repeat',
}

/** Today, read after mount so a prerendered page doesn't freeze the day it was built. */
function useToday() {
  const [today, setToday] = useState<Date | null>(null)
  useEffect(() => setToday(new Date()), [])
  return today
}

export default function Demo() {
  const today = useToday()
  const events = [
    { title: 'Design review', note: '10:00 · Studio', colour: '#0a84ff' },
    { title: 'Team standup', note: '14:30 · Room 4', colour: '#ff6b3d' },
  ]
  return (
    // Where the two cards do not fit side by side (a phone), only the first one shows, centred on the two rows.
    // The rows run from one side of the stage to the other (`data-bleed`: the site's stages drop their side padding for it).
    <div data-bleed className="@container relative flex w-full items-center justify-center gap-5 py-14">
      <div aria-hidden className="absolute inset-0 flex flex-col justify-center gap-3 overflow-hidden" style={fade}>
        <Row shift={0} seconds={40} />
        <Row shift={3} seconds={48} reverse />
      </div>

      <GlassCard live className="flex size-44 flex-col justify-between p-4">
        <div>
          <p className="flex items-center gap-1 text-[13px] font-semibold">
            Istanbul
            <HugeiconsIcon icon={NavigationIcon} className="size-2.5 fill-current" />
          </p>
          <p className="mt-0.5 text-[44px] leading-none font-light tracking-[-0.04em]">16°</p>
        </div>
        <div className="text-[12px] leading-snug font-semibold">
          <HugeiconsIcon icon={CloudIcon} className="mb-1 size-4 fill-current" />
          <p>Cloudy</p>
          <p className="opacity-80">H:19° L:15°</p>
        </div>
      </GlassCard>

      <GlassCard live className="hidden h-44 w-64 flex-col justify-between p-5 @min-[452px]:flex">
        <div className="flex items-baseline justify-between">
          <p className="text-[14px] font-semibold">{today ? today.toLocaleDateString(undefined, { weekday: 'long' }) : 'Today'}</p>
          <p className="text-[34px] leading-none font-semibold tracking-[-0.05em] tabular-nums">{today?.getDate()}</p>
        </div>
        <ul className="flex flex-col gap-2">
          {events.map((e) => (
            <li key={e.title} className="flex items-stretch gap-2.5">
              <span className="w-1 shrink-0 rounded-full" style={{ background: e.colour }} />
              <span>
                <span className="block text-[13px] leading-tight font-semibold">{e.title}</span>
                <span className="block text-[11px] font-medium opacity-80">{e.note}</span>
              </span>
            </li>
          ))}
        </ul>
      </GlassCard>
    </div>
  )
}
```

## Playground

Try it live: https://liquidglass.onemorethink.dev/docs/card#playground

**Use it for**

- A small surface of content over colour, imagery or motion: a widget, a now-playing card, a summary.
- One or two cards, where what is behind them is part of the design.

**Not for**

- Long text and forms: the backdrop shows through. Use a plain card.
- A card on a flat background: there is nothing to bend.
- One clickable action: use GlassButton.

```bash
npx shadcn@4.24.1 add https://liquidglass.onemorethink.dev/r/card.json
```

## Usage

```tsx
import { GlassCard } from '@/components/liquid-glass'

<GlassCard className="w-64 p-5">
  <p className="font-semibold">Wednesday</p>
  <p className="text-sm opacity-60">Design review · 10:00</p>
</GlassCard>

// Something moves behind it: repaint what it bends every frame.
<GlassCard live className="size-44 p-4">…</GlassCard>

// Clear glass: sharp, bent at the rim.
<GlassCard surface="clear" className="w-64 p-5">…</GlassCard>

// Frostier, and coloured. The colour's opacity is its strength.
<GlassCard tintAmount="tinted" tintColor="#0088ff40" className="w-64 p-5">…</GlassCard>
```

## Examples

### Widgets over a wallpaper

```tsx
import { HugeiconsIcon } from '@hugeicons/react'
import { FlameIcon, HeadphonesIcon, SmartWatch01Icon, SmartphoneIcon } from '@hugeicons/core-free-icons'

import { GlassCard } from '@/components/liquid-glass'

// A home screen of widgets over a still wallpaper: bands of colour and three hard-edged discs,
// all plain CSS, and the rims bend them. Nothing moves behind the cards, so they need no
// `live`: like every glass in the kit, they repaint only when something changes, and stop
// drawing at rest.
const wallpaper = 'linear-gradient(155deg, #0a84ff 0 24%, #5e5ce6 24% 46%, #bf5af2 46% 66%, #ff375f 66% 84%, #ff9f0a 84%)'

/** A progress ring in plain CSS: a conic gradient with its middle masked out. */
function Ring({ value, colour }: { value: number; colour: string }) {
  const hole = 'radial-gradient(farthest-side, transparent calc(100% - 9px), #000 calc(100% - 8px))'
  return (
    <span
      role="img"
      aria-label={`${Math.round(value * 100)}%`}
      className="block aspect-square rounded-full"
      style={{
        background: `conic-gradient(${colour} ${value * 100}%, color-mix(in srgb, ${colour} 22%, transparent) 0)`,
        maskImage: hole,
        WebkitMaskImage: hole,
      }}
    />
  )
}

const move = { done: 420, goal: 600 }
const devices = [
  { name: 'Phone', level: 82, icon: SmartphoneIcon },
  { name: 'Earbuds', level: 64, icon: HeadphonesIcon },
  { name: 'Watch', level: 18, icon: SmartWatch01Icon },
]
const track = { title: 'Slow Liquid', artist: 'Glasswork', played: 0.38, elapsed: '1:12', left: '-2:04' }

export default function Demo() {
  return (
    <div className="relative flex w-full max-w-2xl justify-center overflow-hidden rounded-3xl px-3 py-10 sm:px-5 sm:py-16" style={{ background: wallpaper }}>
      <div aria-hidden className="absolute inset-0">
        <span className="absolute -top-10 left-[8%] size-40 rounded-full bg-[#ffd60a]" />
        <span className="absolute top-[38%] right-[6%] size-56 rounded-full bg-[#30d158]" />
        <span className="absolute -bottom-16 left-[22%] size-48 rounded-full bg-white" />
      </div>

      <div className="relative grid w-full max-w-[316px] grid-cols-2 gap-3 sm:max-w-[372px] sm:gap-5">
        {/* Activity: one ring, one number. */}
        <GlassCard className="flex aspect-square flex-col justify-between p-3 sm:p-4">
          <span className="relative w-12 sm:w-[72px]">
            <Ring value={move.done / move.goal} colour="#ff375f" />
            <HugeiconsIcon icon={FlameIcon} className="absolute inset-0 m-auto size-4 fill-current text-[#ff375f] sm:size-5" />
          </span>
          <div>
            <p className="text-[20px] leading-none font-semibold tracking-[-0.03em] tabular-nums sm:text-[26px]">
              {move.done}
              <span className="opacity-50">/{move.goal}</span>
            </p>
            <p className="mt-1 text-[10px] font-semibold tracking-wide whitespace-nowrap text-[#ff375f] uppercase sm:text-[11px]">Move · kcal</p>
          </div>
        </GlassCard>

        {/* Batteries: a level for each device. */}
        <GlassCard className="flex aspect-square flex-col justify-between p-3 sm:p-4">
          {devices.map(({ name, level, icon }) => (
            <div key={name}>
              <p className="flex items-center gap-1 text-[11px] leading-none font-semibold sm:gap-1.5 sm:text-[12px]">
                <HugeiconsIcon icon={icon} className="size-3.5 shrink-0" />
                <span className="flex-1">{name}</span>
                <span className="tabular-nums opacity-60">{level}%</span>
              </p>
              <span className="mt-1.5 block h-1 overflow-hidden rounded-full bg-current/15">
                <span className="block h-full rounded-full" style={{ width: `${level}%`, background: level > 20 ? '#30d158' : '#ff375f' }} />
              </span>
            </div>
          ))}
        </GlassCard>

        {/* Now playing: the cover, the track, and how far in. */}
        <GlassCard className="col-span-2 flex items-center gap-3.5 p-3.5 sm:gap-5 sm:p-5">
          <span
            aria-hidden
            className="size-[72px] shrink-0 rounded-2xl sm:size-[104px]"
            style={{ background: 'radial-gradient(circle at 30% 30%, #ffd60a 0 22%, transparent 23%), linear-gradient(135deg, #ff375f, #5e5ce6)' }}
          />
          <div className="min-w-0 flex-1">
            <p className="text-[11px] font-semibold tracking-wide uppercase opacity-60">Now playing</p>
            <p className="mt-1 truncate text-[17px] leading-tight font-semibold tracking-[-0.01em]">{track.title}</p>
            <p className="truncate text-[13px] font-medium opacity-60">{track.artist}</p>
            <span className="mt-3 block h-1 overflow-hidden rounded-full bg-current/15">
              <span className="block h-full rounded-full bg-current" style={{ width: `${track.played * 100}%` }} />
            </span>
            <p className="mt-1.5 flex justify-between text-[11px] font-medium tabular-nums opacity-60">
              <span>{track.elapsed}</span>
              <span>{track.left}</span>
            </p>
          </div>
        </GlassCard>
      </div>
    </div>
  )
}
```

Over a still backdrop, like the wallpaper here, the card needs no `live`. Like every glass in the kit it repaints only when something changes, and draws nothing at rest. Turn `live` on only when content moves behind the card, as with the rows of colour above: the card then draws every frame while it is on screen.

By default the card is `frosted`: what lies behind it is blurred and drawn towards white, or towards black on a dark page. `tintAmount` gives more or less of that. `surface="clear"` has no frost at all: the page shows sharp, bends at the rim and parts into its colours there. Both answer what is behind them. Over text, frosted glass evens out and casts a deeper shadow; clear glass darkens and blurs a little over bright or busy content, and the card's text turns light or dark to match (`data-glass-tone`). `adaptive={false}` turns that off. `tintColor` colours either glass, as strongly as the colour is opaque. The two materials, their numbers and the way they adapt are ported from the open-source `unzoid/liquid-glass` (MIT). `surface="liquid"` is the kit's own card, with `tint`, `blur` and `optics` to tune it. The card stays still under the pointer: it holds content, it does not swell. Size and padding come from your classes, and the glass takes the card's corners: `rounded-[28px]` by default, any `rounded-*` class to change them. For an opaque card, use `material="tinted"` with a `bg-*` class.

## API reference

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `children` | `ReactNode` | — | The card's content. |
| `material` | `'clear' \| 'tinted'` | `'clear'` | Clear bends what is behind; tinted uses the background colour. |
| `surface` | `'frosted' \| 'clear' \| 'liquid' \| 'hybrid'` | `'frosted'` | Which glass: milky `frosted`; `clear`, sharp and bent at the rim; the kit's own `liquid`; or `hybrid`, frosted with a clear rim. Without it, the nearest `GlassSurfaceProvider` decides, else `frosted`, or `liquid` where you give `tint`, `blur` or `optics`. |
| `tintAmount` | `'clear' \| 'default' \| 'tinted' \| number` | `'default'` | `frosted` only: how much of the material there is, from 0 (`clear`) to 1 (`tinted`). |
| `tintColor` | `string` | — | `frosted` and `clear`: colours the glass. Any CSS colour; its opacity is the strength (`#0088ff40` a little, `#0088ffb3` a lot). |
| `adaptive` | `boolean` | `true` | `frosted` and `clear`: the glass answers what is behind it, so your text stays readable. |
| `tint` | `number` | `0.85 / 0.62` | `liquid` only: how much tint covers the backdrop (0–1): white on a light page (0.85), a dark grey on a dark one (0.62). Yours applies to both. |
| `blur` | `number` | `3` | `liquid` only: how much the backdrop is frosted, in px like CSS `blur()`. `0` shows it sharp. |
| `live` | `boolean` | `false` | Repaint the backdrop every frame, for content that moves behind the card. |
| `slack` | `number \| { x?, y?, fixedWidth? }` | `0` | For a card that moves over a page that stands still: how much wider than itself, in px, it pictures the page, so it reads from one picture as it goes. |
| `className` | `string` | — | Size, padding, corners (`rounded-*`) and, for tinted glass, colour (`bg-*`). |
| `…rest` | `div attributes` | — | Passed to the `<div>` (`role`, `aria-label`, `onClick`…). |

## Accessibility

- A plain `<div>`: when the card stands for one thing, name it (`role="group"` with an `aria-label`).
- The glass canvas is `aria-hidden`; only your content is read.
- Content that moves behind it should respect reduced motion: the rows above stop.

Source: https://liquidglass.onemorethink.dev/docs/card

# GlassTable

> Figures in rows and columns, plain and quiet. Only what the rows go under is glass: a header that stays at the top while they scroll.

```tsx
import { GlassChip } from '@/components/liquid-glass/glass-chip'
import { GlassTable, GlassTableBody, GlassTableCell, GlassTableFooter, GlassTableHead, GlassTableHeader, GlassTableRow } from '@/components/liquid-glass/glass-table'

const bookings = [
  { guest: 'Ana Beridze', trip: 'Kazbek on foot', nights: 3, total: 640, tone: 'green', status: 'Paid' },
  { guest: 'Mateo Silva', trip: 'Tbilisi to Batumi', nights: 7, total: 1480, tone: 'green', status: 'Paid' },
  { guest: 'Yuki Tanaka', trip: 'Wine in Kakheti', nights: 2, total: 390, tone: 'orange', status: 'Due' },
  { guest: 'Kwame Mensah', trip: 'Svaneti towers', nights: 5, total: 1120, tone: 'green', status: 'Paid' },
  { guest: 'Ingrid Dahl', trip: 'Ski in Gudauri', nights: 6, total: 1965, tone: 'red', status: 'Late' },
  { guest: 'Farah Aziz', trip: 'Tbilisi weekend', nights: 2, total: 310, tone: 'green', status: 'Paid' },
  { guest: 'Leilani Kahale', trip: 'Black Sea coast', nights: 4, total: 725, tone: 'orange', status: 'Due' },
  { guest: 'Tomasz Nowak', trip: 'Kazbek on foot', nights: 3, total: 640, tone: 'green', status: 'Paid' },
  { guest: 'Chidi Okafor', trip: 'Wine in Kakheti', nights: 2, total: 390, tone: 'green', status: 'Paid' },
  { guest: 'Lucía Ortega', trip: 'Svaneti towers', nights: 5, total: 1120, tone: 'orange', status: 'Due' },
] as const

// Scroll the rows: they go by under the header, which is frosted glass from the moment something is
// under it. Figures stand at the end of their column, digit under digit. The box has a height
// (`max-h-88`); without one the table is as long as its rows.
export default function Demo() {
  return (
    <GlassTable stickyHeader className="max-h-88 max-w-2xl" aria-label="Bookings">
      <GlassTableHeader>
        <GlassTableRow>
          <GlassTableHead>Guest</GlassTableHead>
          <GlassTableHead>Trip</GlassTableHead>
          <GlassTableHead>Status</GlassTableHead>
          <GlassTableHead numeric>Nights</GlassTableHead>
          <GlassTableHead numeric>Total</GlassTableHead>
        </GlassTableRow>
      </GlassTableHeader>
      <GlassTableBody>
        {bookings.map(({ guest, trip, nights, total, tone, status }) => (
          <GlassTableRow key={guest}>
            <GlassTableCell className="font-medium">{guest}</GlassTableCell>
            <GlassTableCell>{trip}</GlassTableCell>
            <GlassTableCell>
              <GlassChip size="sm" tone={tone} dot>
                {status}
              </GlassChip>
            </GlassTableCell>
            <GlassTableCell numeric>{nights}</GlassTableCell>
            <GlassTableCell numeric>${total.toLocaleString('en')}</GlassTableCell>
          </GlassTableRow>
        ))}
      </GlassTableBody>
      <GlassTableFooter>
        <GlassTableRow>
          <GlassTableCell colSpan={3}>10 bookings</GlassTableCell>
          <GlassTableCell numeric>{bookings.reduce((sum, { nights }) => sum + nights, 0)}</GlassTableCell>
          <GlassTableCell numeric>${bookings.reduce((sum, { total }) => sum + total, 0).toLocaleString('en')}</GlassTableCell>
        </GlassTableRow>
      </GlassTableFooter>
    </GlassTable>
  )
}
```

**Use it for**

- Things of one kind with the same facts about each: bookings, prices, results.
- Figures that are compared down a column.

**Not for**

- Rows to sort, filter, choose or page through: use Data Table, which is made of these parts.
- The facts about one thing: use Description List.
- Laying out a page: a table says to a screen reader that it is one.

```bash
npx shadcn@4.24.1 add https://liquidglass.onemorethink.dev/r/table.json
```

## Usage

```tsx
import { GlassTable, GlassTableBody, GlassTableCaption, GlassTableCell, GlassTableHead, GlassTableHeader, GlassTableRow } from '@/components/liquid-glass/glass-table'

<GlassTable stickyHeader className="max-h-96">
  <GlassTableCaption>Paid in December</GlassTableCaption>
  <GlassTableHeader>
    <GlassTableRow>
      <GlassTableHead>Guest</GlassTableHead>
      <GlassTableHead numeric>Total</GlassTableHead>
    </GlassTableRow>
  </GlassTableHeader>
  <GlassTableBody>
    {bookings.map((b) => (
      <GlassTableRow key={b.id} selected={b.id === current}>
        <GlassTableCell>{b.guest}</GlassTableCell>
        <GlassTableCell numeric>{b.total}</GlassTableCell>
      </GlassTableRow>
    ))}
  </GlassTableBody>
</GlassTable>
```

The parts are the table's own elements (`table`, `thead`, `tr`, `td`), and every native prop goes to them. `numeric` puts figures at the end of their column in digits of one width, so they line up. A row is 44 px, or as tall as what is in it; a control of 32 px fits. Text stays on one line; let it wrap with `whitespace-normal` on the cell.

The header stays inside the table's own box, so `stickyHeader` needs a height there (`max-h-96`). At rest it is plain; once rows are under it, it is frosted. The frost is CSS, one pane for the whole row, and nothing in the table is drawn by the engine: long tables cost no more than their rows.

## Examples

### More columns than room

```tsx
import { GlassTable, GlassTableBody, GlassTableCaption, GlassTableCell, GlassTableHead, GlassTableHeader, GlassTableRow } from '@/components/liquid-glass/glass-table'

const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']
const cities = [
  { city: 'Tbilisi', highs: [7, 9, 14, 19, 24, 29, 32, 32, 27, 21, 13, 9] },
  { city: 'Lisbon', highs: [15, 16, 18, 20, 22, 26, 28, 28, 27, 23, 18, 15] },
  { city: 'Reykjavík', highs: [3, 3, 4, 7, 10, 13, 15, 14, 11, 7, 4, 3] },
  { city: 'Kyoto', highs: [9, 10, 14, 20, 25, 28, 32, 34, 29, 23, 17, 12] },
  { city: 'Nairobi', highs: [26, 27, 27, 25, 24, 23, 22, 23, 26, 26, 24, 25] },
  { city: 'Oaxaca', highs: [27, 29, 31, 33, 32, 29, 28, 28, 27, 27, 27, 26] },
]

// More columns than there is room for: scroll sideways. The table fades out where there is more, and
// the first column (`stickyColumn`) stays, with a shadow at its edge once the others are under it.
// The keyboard reaches the box too: Tab to it, then the arrow keys.
export default function Demo() {
  return (
    <GlassTable stickyColumn density="compact" className="max-w-xl">
      <GlassTableCaption>The usual high of the day, in °C</GlassTableCaption>
      <GlassTableHeader>
        <GlassTableRow>
          <GlassTableHead>City</GlassTableHead>
          {months.map((month) => (
            <GlassTableHead key={month} numeric>
              {month}
            </GlassTableHead>
          ))}
        </GlassTableRow>
      </GlassTableHeader>
      <GlassTableBody>
        {cities.map(({ city, highs }) => (
          <GlassTableRow key={city}>
            <GlassTableHead scope="row">{city}</GlassTableHead>
            {highs.map((high, i) => (
              <GlassTableCell key={months[i]} numeric>
                {high}
              </GlassTableCell>
            ))}
          </GlassTableRow>
        ))}
      </GlassTableBody>
    </GlassTable>
  )
}
```

A table wider than its place scrolls sideways and fades out where there is more. `stickyColumn` keeps the first column there; its shadow comes only once something is under it.

### Rows as cards

```tsx
import { useState } from 'react'

import { GlassTable, GlassTableBody, GlassTableCell, GlassTableHead, GlassTableHeader, GlassTableRow } from '@/components/liquid-glass/glass-table'
import { GlassTabs } from '@/components/liquid-glass/glass-tabs'

const legs = [
  { leg: 'Tbilisi to Kutaisi', by: 'Train, 5 h 20', leaves: '09:00', price: '$9' },
  { leg: 'Kutaisi to Mestia', by: 'Minibus, 4 h 30', leaves: '15:15', price: '$18' },
  { leg: 'Mestia to Ushguli', by: 'Jeep, 2 h', leaves: '08:30', price: '$74' },
]

// In a place narrower than 520 px every row is a card, and each cell stands on a line beside the name
// of its column (`label`). Choose Page and it is a table again. It is the place that counts, not the
// window: a narrow panel on a wide screen does the same.
export default function Demo() {
  const [place, setPlace] = useState('phone')
  return (
    <div className="flex min-h-[35rem] w-full flex-col items-center gap-6">
      <GlassTabs
        aria-label="The place it stands in"
        value={place}
        onValueChange={setPlace}
        options={[
          { value: 'page', label: 'Page' },
          { value: 'phone', label: 'Phone' },
        ]}
      />
      <div className={place === 'page' ? 'w-full max-w-xl' : 'w-full max-w-80'}>
        <GlassTable stack aria-label="The way to Ushguli">
          <GlassTableHeader>
            <GlassTableRow>
              <GlassTableHead>Leg</GlassTableHead>
              <GlassTableHead>By</GlassTableHead>
              <GlassTableHead numeric>Leaves</GlassTableHead>
              <GlassTableHead numeric>Price</GlassTableHead>
            </GlassTableRow>
          </GlassTableHeader>
          <GlassTableBody>
            {legs.map(({ leg, by, leaves, price }) => (
              <GlassTableRow key={leg}>
                <GlassTableCell className="font-medium">{leg}</GlassTableCell>
                <GlassTableCell label="By">{by}</GlassTableCell>
                <GlassTableCell label="Leaves" numeric>
                  {leaves}
                </GlassTableCell>
                <GlassTableCell label="Price" numeric>
                  {price}
                </GlassTableCell>
              </GlassTableRow>
            ))}
          </GlassTableBody>
        </GlassTable>
      </div>
    </div>
  )
}
```

With `stack` every row is a card in a place narrower than 520 px: the first cell is its title, and the others stand on a line each beside their `label`. It goes by the width of the place, not of the window, and works before the script does.

## API reference

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `density` | `'compact' \| 'default' \| 'relaxed'` | `'default'` | Rows of 36, 44 or 52 px. |
| `variant` | `'panel' \| 'bare'` | `'panel'` | On a plain panel of its own, or with nothing under it and in the colour of the text around it, for a card or a panel of yours. Tell a `bare` table that scrolls the colour it lies on: `[--glass-table-ground:#f7f7f8]`. |
| `stickyHeader` | `boolean` | `false` | The header stays at the top of the table's box, frosted while rows are under it. Give the box a height. |
| `stickyColumn` | `boolean` | `false` | The first column stays at its side while the others go by under it. |
| `stack` | `boolean` | `false` | In a place narrower than 520 px every row is a card, and the header is only read out. |
| `className` | `string` | — | On the table's box: its width (that of its place by default), its height, its corners (`rounded-*`). |
| `GlassTableRow selected` | `boolean` | — | It is chosen: a wash of blue, and a screen reader says so. |
| `GlassTableHead numeric` | `boolean` | `false` | Over a column of figures: at its end, as they are. |
| `GlassTableHead scope` | `'col' \| 'row'` | `'col'` | `row` for the first cell of a row of the body, where it names the row. |
| `GlassTableCell numeric` | `boolean` | `false` | A figure: at the end of the column, its digits as wide as each other. |
| `GlassTableCell label` | `string` | — | The name of its column, shown beside it where `stack` has made the row a card. |
| `GlassTableCaption, Header, Body, Footer` | `native props` | — | `<caption>` (the table's name, over it; under it with `caption-bottom`), `<thead>`, `<tbody>` and `<tfoot>` (totals, a little heavier). |
| `…` | `table props` | — | Every other native prop goes to the `<table>`: `aria-label`, `id`, `ref`… |

## Accessibility

- It is a real table: a screen reader reads each cell with its column. As cards too: the roles are written out there.
- A table that scrolls is a stop for Tab and moves with the arrow keys. Give it a `GlassTableCaption` or an `aria-label`: it is the name of that place too.
- The wash of a chosen row is never the only sign: say it in a cell too, or with a checkbox, as Data Table does.
- With reduced motion only the frost and the shadow fade in. It needs no WebGL2.

Source: https://liquidglass.onemorethink.dev/docs/table

# GlassTreeView

> Things inside things: the folders of a project, the parts of an outline. Folders open by height under a chevron that turns, and a flat highlight slides to the row you choose.

```tsx
import { HugeiconsIcon } from '@hugeicons/react'
import { File01Icon, Folder01Icon, FolderOpenIcon, Image01Icon, Pdf01Icon } from '@hugeicons/core-free-icons'

import { GlassTreeView } from '@/components/liquid-glass/glass-tree-view'

const folder = { icon: <HugeiconsIcon icon={Folder01Icon} />, openIcon: <HugeiconsIcon icon={FolderOpenIcon} /> }
const pdf = <HugeiconsIcon icon={Pdf01Icon} />
const image = <HugeiconsIcon icon={Image01Icon} />
const text = <HugeiconsIcon icon={File01Icon} />

const files = [
  {
    value: 'lisbon',
    label: 'Lisbon',
    ...folder,
    children: [
      {
        value: 'tickets',
        label: 'Tickets',
        ...folder,
        children: [
          { value: 'outbound', label: 'Outbound.pdf', icon: pdf },
          { value: 'return', label: 'Return.pdf', icon: pdf },
        ],
      },
      {
        value: 'photos',
        label: 'Photos',
        ...folder,
        trailing: 3,
        children: [
          { value: 'tram', label: 'Tram 28.jpg', icon: image },
          { value: 'pier', label: 'Pier at dusk.jpg', icon: image },
          { value: 'tiles', label: 'Blue tiles.jpg', icon: image },
        ],
      },
      { value: 'packing', label: 'Packing list.md', icon: text },
    ],
  },
  {
    value: 'porto',
    label: 'Porto',
    ...folder,
    children: [
      { value: 'cellars', label: 'Cellars to visit.md', icon: text },
      { value: 'bridge', label: 'Bridge.jpg', icon: image },
    ],
  },
  { value: 'budget', label: 'Budget.md', icon: text },
]

// Press a folder: its chevron turns, what is in it comes out from under it, and the highlight slides
// over. From the keyboard, ↑ and ↓ go from row to row, → opens a folder and ← shuts it, and typing
// "bu" goes to Budget.
export default function Demo() {
  return <GlassTreeView aria-label="Trips" items={files} defaultExpanded={['lisbon', 'tickets']} defaultValue="outbound" className="h-88 w-64" />
}
```

**Use it for**

- Files in folders, the chapters of a book, the teams of a company: things that hold others.
- Ticking whole groups at once and taking a few out again.

**Not for**

- One level only: use Listbox.
- Rows with several values each: use Table.
- Text that folds away under its heading: use Accordion.

```bash
npx shadcn@4.24.1 add https://liquidglass.onemorethink.dev/r/tree-view.json
```

> The behaviour (the keys, typing to an item, what is open, chosen and half on, the loading, focus, ARIA) comes from UI SDK's Tree, so Tree View needs `@ui-sdk/core` and `@ui-sdk/react`. The install command adds them at the exact version this was built on: UI SDK is in beta and its API may still change.

## Usage

```tsx
import { GlassTreeView } from '@/components/liquid-glass/glass-tree-view'

const [file, setFile] = useState<string | null>('budget')

<GlassTreeView
  aria-label="Files"
  items={[
    {
      value: 'trip',
      label: 'Trip to Lisbon',
      icon: <FolderIcon />,
      openIcon: <FolderOpenIcon />,
      children: [
        { value: 'packing', label: 'Packing list', icon: <FileIcon /> },
        { value: 'budget', label: 'Budget', icon: <FileIcon />, trailing: 3 },
      ],
    },
  ]}
  defaultExpanded={['trip']}
  value={file}
  onValueChange={setFile}
  className="h-80 w-64"
/>
```

An item with `children` is a folder; an empty list is an empty folder. A press on a folder chooses it and opens it, and its chevron only opens it. With `multiple` it is a file list, as Listbox is: a press takes one alone, ⌘ or Ctrl adds and takes away, Shift takes all up to it.

## Examples

### Move and rename

```tsx
import { useState } from 'react'

import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassTreeView, moveTreeItem, renameTreeItem } from '@/components/liquid-glass/glass-tree-view'

const outline = [
  {
    value: 'opening',
    label: 'Opening',
    children: [
      { value: 'harbour', label: 'The harbour at five' },
      { value: 'letter', label: 'A letter nobody signed' },
    ],
  },
  {
    value: 'crossing',
    label: 'The crossing',
    children: [
      { value: 'storm', label: 'Storm' },
      { value: 'radio', label: 'What the radio said' },
    ],
  },
  { value: 'ending', label: 'Ending', children: [] },
  { value: 'cut', label: 'Scenes cut for now' },
]

// Drag a row (on a phone, hold it first): the line says where it would land, and further left it goes a
// level out; over the middle of a folder it goes into it. From the keyboard, Alt and Shift with the arrow
// keys move it, and F2 writes a new name. The button does it too, for those who have no F2.
export default function Demo() {
  const [items, setItems] = useState(outline)
  const [scene, setScene] = useState<string | null>('letter')
  const [renaming, setRenaming] = useState<string | null>(null)
  return (
    <div className="flex w-full max-w-72 flex-col items-center gap-4">
      <GlassTreeView
        aria-label="Outline"
        items={items}
        value={scene}
        onValueChange={setScene}
        defaultExpanded={['opening', 'crossing']}
        onMove={(value, to) => setItems(moveTreeItem(items, value, to))}
        onRename={(value, label) => setItems(renameTreeItem(items, value, label))}
        renaming={renaming}
        onRenamingChange={setRenaming}
        className="h-80"
      />
      <GlassButton size="sm" disabled={!scene} onClick={() => setRenaming(scene)}>
        Rename
      </GlassButton>
    </div>
  )
}
```

With `onMove` a row can be dragged; on a touch screen it is held first. A line says where it would land, a ring that it goes into a folder, and a shut folder opens if you wait over it. The items stay yours: `moveTreeItem` and `renameTreeItem` hand them back changed. One row moves at a time, with all that is in it.

### Boxes to tick

```tsx
import { useState } from 'react'

import { GlassTreeView } from '@/components/liquid-glass/glass-tree-view'

const rooms = [
  {
    value: 'kitchen',
    label: 'Kitchen',
    children: [
      { value: 'walls', label: 'Paint the walls', trailing: '6 h' },
      { value: 'tiles', label: 'New tiles', trailing: '2 days' },
      { value: 'sink', label: 'Change the sink', trailing: '3 h' },
    ],
  },
  {
    value: 'bathroom',
    label: 'Bathroom',
    children: [
      { value: 'mirror', label: 'Hang the mirror', trailing: '1 h' },
      { value: 'shower', label: 'Seal the shower', trailing: '2 h' },
    ],
  },
  { value: 'balcony', label: 'Oil the balcony floor', trailing: '4 h' },
]

// `checkboxes` puts a box before each row. A press on a folder's box ticks all that is in it, and it is
// half on while only some of it is. The value lists what is ticked and holds nothing else: here, the jobs.
export default function Demo() {
  const [jobs, setJobs] = useState(['walls', 'sink', 'balcony'])
  return (
    <div className="flex w-full max-w-72 flex-col gap-3">
      <GlassTreeView aria-label="Jobs" multiple checkboxes items={rooms} value={jobs} onValueChange={setJobs} defaultExpanded={['kitchen', 'bathroom']} />
      <p aria-live="polite" className="px-5 text-[13px] text-neutral-600 dark:text-neutral-400">
        {jobs.length ? `${jobs.length} ${jobs.length === 1 ? 'job' : 'jobs'} for this month` : 'Nothing for this month'}
      </p>
    </div>
  )
}
```

`multiple` with `checkboxes`: a folder's box ticks all that is in it, and is half on while only some of it is. The value lists the items that are ticked and hold no others.

### Fetched as it opens

```tsx
import { useRef } from 'react'

import { GlassTreeView } from '@/components/liquid-glass/glass-tree-view'

const offices = [
  { value: 'lagos', label: 'Lagos', trailing: 'Two teams', children: [] },
  { value: 'osaka', label: 'Osaka', trailing: 'One team', children: [] },
  { value: 'tbilisi', label: 'Tbilisi', trailing: 'New', children: [] },
]
const people: Record<string, string[]> = { lagos: ['Design', 'Support'], osaka: ['Hardware'], tbilisi: [], Design: ['Amara Okafor', 'Tunde Bello'], Support: ['Ngozi Eze'], Hardware: ['Haruto Sato', 'Yui Mori'] }

// What is in a folder is fetched the first time it opens (here it takes a second): press Lagos, then
// Design. Osaka fails once: it says so, and the next press tries again. In Tbilisi there is nobody yet.
export default function Demo() {
  const failed = useRef(false)
  const load = async (value: string) => {
    await new Promise((resolve) => setTimeout(resolve, 1000))
    if (value === 'osaka' && !failed.current) {
      failed.current = true
      throw new Error('Offline')
    }
    return people[value].map((label) => ({ value: label, label, ...(people[label] && { children: [] }) }))
  }
  return <GlassTreeView aria-label="Offices" items={offices} loadChildren={load} empty="Nobody yet" size="md" className="h-88 w-72" />
}
```

`loadChildren` runs the first time an empty folder opens. Give its items back and the tree keeps them, or put them in `items` yourself (do that where they can also be moved or renamed). If it fails, the row says so and the next press tries again.

## API reference

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `items` | `{ value; label; icon?; openIcon?; trailing?; children?; disabled? }[]` | — | The items, in order, each with what is in it. `openIcon` takes the icon's place while the folder is open; `trailing` is quiet text at the row's end. |
| `multiple` | `boolean` | `false` | Several can be chosen: the value is then an array. |
| `checkboxes` | `boolean` | `false` | With `multiple`: a box to tick before each item. |
| `value` | `string \| null, or string[]` | — | What is chosen (controlled). `null`: nothing. |
| `defaultValue` | `string \| null, or string[]` | — | What is chosen at first, when the tree keeps it itself. |
| `onValueChange` | `(value) => void` | — | Called with the new value. |
| `activation` | `'automatic' \| 'manual'` | `'automatic'` | `automatic`: the arrow keys choose as they go, and with `multiple` a press takes one alone. `manual`: they only move; Space, Enter or a press chooses, and with `multiple` adds or takes away. |
| `expanded / defaultExpanded / onExpandedChange` | `string[] / string[] / (expanded) => void` | — | The folders that are open: yours to control, or only at first. |
| `loadChildren` | `(value, { signal }) => Promise<items \| void>` | — | Fetches what is in an empty folder, the first time it opens. `signal` aborts if it is shut again meanwhile. |
| `onMove` | `(value, { parent, index }) => void` | — | Lets the rows be moved, and is called with where one is to go: into which folder (`null`: none), and its place there. |
| `onRename` | `(value, label) => void` | — | Lets the items be renamed with F2, and is called with the new name. |
| `renaming / onRenamingChange` | `string \| null / (value) => void` | — | The item whose name is being written, to begin it from a menu or a button of yours. |
| `size` | `'sm' \| 'md' \| 'lg'` | `'sm'` | Rows of 32, 40 or 48 px. |
| `variant` | `'plain' \| 'glass'` | `'plain'` | A panel on the page, or a pane of glass over what lies behind it. |
| `empty` | `ReactNode` | `'Empty'` | Shown in an open folder with nothing in it, and in a tree with no items. |
| `disabled` | `boolean` | `false` | Dimmed and not interactive. |
| `controller` | `TreeController` | — | `createTreeController()`: `expandAll`, `collapseAll`, `reveal(value)`… from elsewhere. |
| `renameLabel / errorLabel` | `string` | `'Name' / 'Not loaded'` | The accessible name of the field a name is written in, and the words beside a folder that could not be fetched. |
| `moveLabel` | `(label, { parent, position, total }) => string` | `'Storm, 2 of 5 in The crossing'` | What a screen reader hears once an item has moved. |
| `announcement` | `({ type, value, label }) => string \| null` | — | What a screen reader hears when a folder opens, shuts, loads or fails to: a few English words by default. |
| `className` | `string` | — | On the panel: its width (that of what it stands in by default), its height, its corners. |
| `…` | `div props` | — | Every other native prop goes to the tree: `aria-label`, `onDoubleClick`… |

## Accessibility

- The WAI-ARIA tree pattern: each item says its level, its place, and whether it is open and chosen or ticked. Name the tree with an `aria-label`.
- One tab stop. Up and down go from row to row, right opens a folder and then goes into it, left shuts it or goes out; Home, End, typing the first letters, and `*` to open all beside it. Space ticks a box.
- What can be dragged can be moved with Alt and Shift and the arrow keys: up and down among its own and past them, left out of the folder, right into the one above. F2 renames; Enter keeps the name and Escape does not.
- A touch screen has no F2, and not everyone can drag: offer both in a menu too, with `renaming` and `moveTreeItem`.
- With reduced motion folders open at once and no row or highlight travels. Without WebGL2 the glass is a plain frosted panel.

Source: https://liquidglass.onemorethink.dev/docs/tree-view

# GlassDataTable

> A table that works: sort it, look for something in it, turn its pages, choose rows and do something with them. Say what the columns are and give it the rows.

```tsx
import { HugeiconsIcon } from '@hugeicons/react'
import { Delete02Icon, MailSend02Icon } from '@hugeicons/core-free-icons'
import { useState } from 'react'

import { GlassButtonGroupItem } from '@/components/liquid-glass/glass-button-group'
import { GlassChip } from '@/components/liquid-glass/glass-chip'
import { GlassDataTable, type GlassDataTableColumn } from '@/components/liquid-glass/glass-data-table'

type Order = { id: string; customer: string; placed: string; status: 'Paid' | 'Due' | 'Late'; total: number }

const customers = ['Ana Beridze', 'Mateo Silva', 'Yuki Tanaka', 'Kwame Mensah', 'Ingrid Dahl', 'Farah Aziz', 'Leilani Kahale', 'Tomasz Nowak', 'Chidi Okafor', 'Lucía Ortega', 'Giorgi Lomidze', 'Mei Chen']
const start: Order[] = Array.from({ length: 34 }, (_, i) => ({
  id: String(4134 - i),
  customer: customers[(i * 7) % customers.length],
  placed: new Date(Date.UTC(2026, 11, 22 - Math.floor(i / 2))).toISOString().slice(0, 10),
  status: (['Paid', 'Paid', 'Due', 'Paid', 'Late'] as const)[(i * 3) % 5],
  total: 24 + ((i * 137) % 860),
}))

const TONE = { Paid: 'green', Due: 'orange', Late: 'red' } as const
const day = new Intl.DateTimeFormat('en', { day: 'numeric', month: 'short', timeZone: 'UTC' })

const columns: GlassDataTableColumn<Order>[] = [
  { accessor: 'customer', header: 'Customer', sortable: true, cell: ({ customer }) => <span className="font-medium">{customer}</span> },
  { accessor: 'id', header: 'Order', sortable: true, hideable: true },
  { accessor: 'placed', header: 'Placed', sortable: true, hideable: true, cell: ({ placed }) => day.format(new Date(placed)) },
  {
    accessor: 'status',
    header: 'Status',
    sortable: true,
    hideable: true,
    cell: ({ status }) => (
      <GlassChip size="sm" tone={TONE[status]} dot>
        {status}
      </GlassChip>
    ),
  },
  { accessor: 'total', header: 'Total', sortable: true, align: 'end', cell: ({ total }) => `$${total}.00` },
]

// Press a column's name: the rows slide to their new places, and a second press turns the order round.
// With Shift a second column is added. Choose a few rows (Shift takes all between) and what can be done
// with them comes up under the table. The filter finds words in any column that shows: try “mei paid”.
export default function Demo() {
  const [orders, setOrders] = useState(start)
  return (
    <div className="flex min-h-[29rem] w-full max-w-2xl items-start">
      <GlassDataTable
        aria-label="Orders"
        columns={columns}
        data={orders}
        filterable
        selectable
        pageSize={7}
        defaultSort={[{ id: 'placed', desc: true }]}
        selectionActions={(selected, clear) => (
          <>
            <GlassButtonGroupItem reveal="Remind" className="sm:[--glass-open:1]" onClick={clear}>
              <HugeiconsIcon icon={MailSend02Icon} />
            </GlassButtonGroupItem>
            <GlassButtonGroupItem
              reveal="Delete"
              className="sm:[--glass-open:1]"
              onClick={() => {
                setOrders(orders.filter(({ id }) => !selected.includes(id)))
                clear()
              }}
            >
              <HugeiconsIcon icon={Delete02Icon} />
            </GlassButtonGroupItem>
          </>
        )}
      />
    </div>
  )
}
```

**Use it for**

- A list people work with: orders, guests, files, members of a team.
- More rows than fit, on this page or on your server.

**Not for**

- A few rows that are only read: use Table.
- Choosing one thing from a list: use Listbox or Combobox.
- Conditions built up piece by piece: put Filters over it.

```bash
npx shadcn@4.24.1 add https://liquidglass.onemorethink.dev/r/data-table.json
```

> The filter field, the column menu and the pages are Input, Menu and Pagination, built on UI SDK, so Data Table needs `@ui-sdk/core` and `@ui-sdk/react`. The install command adds them at the exact version this was built on: UI SDK is in beta and its API may still change. No table library is used.

## Usage

```tsx
import { GlassDataTable, type GlassDataTableColumn } from '@/components/liquid-glass/glass-data-table'

const columns: GlassDataTableColumn<Order>[] = [
  { accessor: 'customer', header: 'Customer', sortable: true },
  { accessor: 'placed', header: 'Placed', sortable: true, hideable: true, cell: (order) => day(order.placed) },
  { accessor: 'total', header: 'Total', sortable: true, align: 'end', cell: (order) => money(order.total) },
]

<GlassDataTable
  aria-label="Orders"
  columns={columns}
  data={orders}
  filterable
  selectable
  selectionActions={(ids, clear) => (
    <GlassButtonGroupItem onClick={() => archive(ids).then(clear)}>Archive</GlassButtonGroupItem>
  )}
  pageSize={10}
/>
```

It is as plain as Table until you ask for more, one prop each. A press on a column's name sorts by it, a second turns the order round, a third lets go; with Shift the column is added to those the rows are sorted by already. Numbers and dates go by size, text by the alphabet of `locale`, and what is empty stands last either way. Rows that change places slide there in 250 ms.

With the first chosen row a bar of glass comes up where the count of the rows was, so nothing moves for it; while the end of a long table is out of sight it floats at the foot of the window, over the rows. The checkbox in the header takes the rows that show. What is chosen stays chosen on other pages and under a filter.

## Examples

### Rows that open, columns to pull

```tsx
import { GlassDataTable, type GlassDataTableColumn } from '@/components/liquid-glass/glass-data-table'

type Trip = { id: string; trip: string; guide: string; days: number; price: number; about: string; meet: string }

const trips: Trip[] = [
  { id: 'kazbek', trip: 'Kazbek on foot', guide: 'Nino Beridze', days: 3, price: 340, about: 'By jeep to Stepantsminda, then on foot to the glacier and back over the Arsha pass, with two nights in a hut.', meet: '07:30, Didube station' },
  { id: 'kakheti', trip: 'Wine in Kakheti', guide: 'Sandro Kiknadze', days: 2, price: 190, about: 'Three family cellars, a lunch at one of them, and a night in Sighnaghi over the Alazani valley.', meet: '09:00, Isani metro' },
  { id: 'svaneti', trip: 'Svaneti towers', guide: 'Mariam Pirveli', days: 5, price: 620, about: 'Mestia, the Chalaadi glacier and the towers of Ushguli, by minibus and on foot.', meet: '06:45, Tbilisi central station' },
  { id: 'coast', trip: 'Black Sea coast', guide: 'Levan Abashidze', days: 4, price: 410, about: 'Batumi, the botanical garden and the beaches to the south of it, with a day to do nothing.', meet: '08:00, Tbilisi central station' },
  { id: 'vardzia', trip: 'Caves of Vardzia', guide: 'Nino Beridze', days: 1, price: 85, about: 'The cave city and the fortress of Rabati, there and back in a long day.', meet: '07:00, Rustaveli 12' },
]

const columns: GlassDataTableColumn<Trip>[] = [
  { accessor: 'trip', header: 'Trip', sortable: true, cell: ({ trip }) => <span className="font-medium">{trip}</span> },
  { accessor: 'guide', header: 'Guide', sortable: true },
  { accessor: 'days', header: 'Days', sortable: true, align: 'end' },
  { accessor: 'price', header: 'Price', sortable: true, align: 'end', cell: ({ price }) => `$${price}` },
]

// Every row has more to say (`detail`): its arrow opens it, and what is under it makes room. Pull the
// line at the end of a column's name to make the column wider (`resizable`); from the keyboard, reach
// the line with Tab and use the arrow keys. A double click gives it its first width back.
export default function Demo() {
  return (
    <div className="flex min-h-[25rem] w-full max-w-2xl items-start">
      <GlassDataTable
        aria-label="Trips"
        columns={columns}
        data={trips}
        resizable
        detail={({ about, meet }) => (
          <div className="flex max-w-md flex-col gap-1 ps-7 text-neutral-600 dark:text-neutral-400">
            <p className="text-pretty">{about}</p>
            <p>Meet at {meet}</p>
          </div>
        )}
      />
    </div>
  )
}
```

`detail` is what a row opens on. With `resizable` the line at the end of a column's name pulls it wider or narrower; from the first touch every column keeps its width and the last one gives way. A double click gives a column its first width back.

### Rows from your server

```tsx
import { useEffect, useState } from 'react'

import { GlassDataTable, type GlassDataTableColumn, type GlassDataTableSort } from '@/components/liquid-glass/glass-data-table'

type Station = { id: string; station: string; country: string; height: number; high: number }

const places = [
  ['Mestia', 'Georgia', 1500], ['Gudauri', 'Georgia', 2196], ['Zermatt', 'Switzerland', 1608], ['Cusco', 'Peru', 3399], ['Leh', 'India', 3500], ['Bergen', 'Norway', 12],
  ['Oaxaca', 'Mexico', 1555], ['Nairobi', 'Kenya', 1795], ['Kyoto', 'Japan', 50], ['Lisbon', 'Portugal', 45], ['Batumi', 'Georgia', 10], ['Reykjavík', 'Iceland', 25],
  ['Quito', 'Ecuador', 2850], ['Zakopane', 'Poland', 838], ['Lagos', 'Nigeria', 41], ['Tromsø', 'Norway', 10],
] as const
const stations: Station[] = places.map(([station, country, height], i) => ({ id: station, station, country, height, high: 31 - Math.round(height / 180) - (i % 4) * 2 }))

type Ask = { sort: GlassDataTableSort[]; filter: string; page: number }
const SIZE = 5

/** What a server does: it looks, sorts and cuts, and takes a while. */
const ask = ({ sort: [by], filter, page }: Ask) =>
  new Promise<{ rows: Station[]; total: number }>((answer) => {
    const found = stations.filter(({ station, country }) => `${station} ${country}`.toLowerCase().includes(filter.trim().toLowerCase()))
    if (by) found.sort((a, b) => (a[by.id as keyof Station] < b[by.id as keyof Station] ? -1 : 1) * (by.desc ? -1 : 1))
    setTimeout(() => answer({ rows: found.slice((page - 1) * SIZE, page * SIZE), total: found.length }), 900)
  })

const columns: GlassDataTableColumn<Station>[] = [
  { accessor: 'station', header: 'Station', sortable: true, cell: ({ station }) => <span className="font-medium">{station}</span> },
  { accessor: 'country', header: 'Country', sortable: true },
  { accessor: 'height', header: 'Height', sortable: true, align: 'end', cell: ({ height }) => `${height} m` },
  { accessor: 'high', header: 'High', sortable: true, align: 'end', cell: ({ high }) => `${high} °C` },
]

// With `manual` the table asks and your server answers: here after nearly a second. Skeletons stand in
// for the first rows; later the rows that are there step back until the new ones have come. On a
// phone every row is a card (`stack`), and the line over them sorts.
export default function Demo() {
  const [query, setQuery] = useState<Ask>({ sort: [], filter: '', page: 1 })
  const [answer, setAnswer] = useState<{ to: Ask; rows: Station[]; total: number } | null>(null)
  useEffect(() => {
    let late = false
    ask(query).then((result) => late || setAnswer({ to: query, ...result }))
    return () => {
      late = true
    }
  }, [query])
  return (
    <div className="flex min-h-[23rem] w-full max-w-2xl items-start">
      <GlassDataTable
        aria-label="Weather stations"
        columns={columns}
        data={answer?.rows ?? []}
        total={answer?.total}
        loading={answer?.to !== query}
        manual
        filterable
        stack
        pageSize={SIZE}
        sort={query.sort}
        onSortChange={(sort) => setQuery((before) => ({ ...before, sort }))}
        filter={query.filter}
        onFilterChange={(filter) => setQuery((before) => ({ ...before, filter }))}
        page={query.page}
        onPageChange={(page) => setQuery((before) => ({ ...before, page }))}
      />
    </div>
  )
}
```

With `manual` nothing is sorted, filtered or cut here. Ask your server from `onSortChange`, `onFilterChange` and `onPageChange`, and give the table one page of rows, the `total` and `loading`. A new order or a new filter asks for page 1 by itself.

### A hundred rows

```tsx
import { GlassButtonGroupItem } from '@/components/liquid-glass/glass-button-group'
import { GlassDataTable, type GlassDataTableColumn } from '@/components/liquid-glass/glass-data-table'

type Bean = { id: string; lot: string; farm: string; country: string; height: number; picked: string; bags: number; score: number; price: number }

const farms = ['La Palma', 'Gedeb', 'Finca Luna', 'Kiambu Hill', 'Santa Rosa', 'Aricha', 'Monte Verde']
const countries = ['Colombia', 'Ethiopia', 'Guatemala', 'Kenya', 'Peru', 'Rwanda']
const months = ['Jan', 'Feb', 'Mar', 'Oct', 'Nov', 'Dec']
const beans: Bean[] = Array.from({ length: 100 }, (_, i) => ({
  id: String(i),
  lot: `Lot ${200 + ((i * 37) % 100)}`,
  farm: farms[(i * 3) % farms.length],
  country: countries[(i * 5) % countries.length],
  height: 1100 + ((i * 71) % 1000),
  picked: months[(i * 7) % months.length],
  bags: 4 + ((i * 13) % 60),
  score: 80 + ((i * 11) % 100) / 10,
  price: 4 + ((i * 17) % 90) / 10,
}))

const columns: GlassDataTableColumn<Bean>[] = [
  { accessor: 'lot', header: 'Lot', sortable: true, cell: ({ lot }) => <span className="font-medium">{lot}</span> },
  { accessor: 'farm', header: 'Farm', sortable: true, hideable: true },
  { accessor: 'country', header: 'Country', sortable: true, hideable: true },
  { accessor: 'height', header: 'Height', sortable: true, hideable: true, align: 'end', cell: ({ height }) => `${height} m` },
  { accessor: 'picked', header: 'Picked', sortable: (a, b) => months.indexOf(a.picked) - months.indexOf(b.picked), hideable: true },
  { accessor: 'bags', header: 'Bags', sortable: true, hideable: true, align: 'end' },
  { accessor: 'score', header: 'Score', sortable: true, hideable: true, align: 'end', cell: ({ score }) => score.toFixed(1) },
  { accessor: 'price', header: 'Price', sortable: true, align: 'end', cell: ({ price }) => `$${price.toFixed(2)}` },
]

// A hundred rows in a box of its own height (`max-h-*`): the header and the first column stay while the
// rest goes by under them. The months sort by the harvest, not by the alphabet: `sortable` takes an
// order of your own.
export default function Demo() {
  return (
    <GlassDataTable
      aria-label="Coffee lots"
      columns={columns}
      data={beans}
      stickyHeader
      stickyColumn
      density="compact"
      filterable
      selectable
      selectionActions={(_, clear) => <GlassButtonGroupItem onClick={clear}>Order samples</GlassButtonGroupItem>}
      className="max-h-[28rem] max-w-2xl"
    />
  )
}
```

The whole has a height here, and the rows scroll in it under the header and beside the first column. No row holds any glass: the checkboxes are plain copies of Checkbox, and only the rows in sight are moved when the order changes. For thousands of rows give a `pageSize`: every row of a page is in the document.

## API reference

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `columns` | `GlassDataTableColumn<Row>[]` | — | The columns, in order (below). Keep the array the same between renders, outside the component or in `useMemo`. |
| `data` | `Row[]` | — | The rows. |
| `rowId` | `(row, index) => string` | `row.id` | What tells a row from the others for good. Without an `id`, its place in `data`. |
| `sort / defaultSort / onSortChange` | `{ id: string; desc: boolean }[]` | — | What the rows are sorted by, the first thing first. |
| `filterable` | `boolean` | `false` | A field over the table: only rows that have every word in it, in a column that shows, stay. It looks at the values, not at what `cell` makes of them. |
| `filter / defaultFilter / onFilterChange` | `string` | — | What is written in it. |
| `selectable` | `boolean` | `false` | A checkbox before each row and one in the header. Shift takes every row from the last one pressed. |
| `selected / defaultSelected / onSelectedChange` | `string[]` | — | The ids of the chosen rows. |
| `selectionActions` | `(ids, clear) => ReactNode` | — | What can be done with them: `GlassButtonGroupItem`s, in the bar. On a phone give them an icon with `reveal`. |
| `pageSize` | `number` | — | How many rows a page holds. Without it they are all on one. |
| `page / defaultPage / onPageChange` | `number` | `1` | The page that shows. A new order or filter goes back to 1. |
| `hiddenColumns / defaultHiddenColumns / onHiddenColumnsChange` | `string[]` | — | The ids of the columns that are hidden. |
| `detail` | `(row) => ReactNode` | — | What a row opens on, under it. It gives every row a button. |
| `resizable` | `boolean` | `false` | The columns can be made wider and narrower by their edge. |
| `onColumnResize` | `(id, width) => void` | — | Runs when one has been, with its new width in px. |
| `loading` | `boolean` | `false` | The rows are on their way: skeletons where there are none yet; those that are there step back. |
| `empty` | `ReactNode` | — | Shown when there are no rows at all: a `GlassEmptyState` of `size="sm"`. |
| `manual` | `boolean` | `false` | The rows come sorted, filtered and cut to one page already, by your server. |
| `total` | `number` | — | With `manual`: how many rows there are on all pages. |
| `toolbar` | `ReactNode` | — | Controls of your own, between the filter and the column menu. |
| `labels` | `Partial<GlassDataTableLabels>` | — | The table's own words in your language: `filter`, `clearFilter`, `columns`, `selectAll`, `select`, `selected`, `clearSelection`, `detail`, `resize`, `loading`, `empty`, `noMatch`, `summary`, `pages`, `page`, `pageOf`, `previous`, `next`. |
| `locale` | `string` | `'en'` | The language whose alphabet sorts text. |
| `className` | `string` | — | On the whole: its width and its height (`max-h-120`), in which the rows scroll. |
| `…` | `GlassTable` | — | `density`, `stickyHeader`, `stickyColumn`, `stack` (the header then stays as a line that sorts), `variant`, and the native props of the `<table>`, such as `aria-label`. |
| `column accessor` | `keyof Row \| (row) => unknown` | — | What its cells hold. Sorting and the filter go by it. |
| `column header` | `string` | — | Its name, over the column, in the menu and beside the value in a card. |
| `column cell` | `(row) => ReactNode` | — | How a cell shows it. By default the value as text, a `Date` as its day in UTC. |
| `column sortable` | `boolean \| (a, b) => number` | `false` | The rows can be sorted by it, by the value or in an order of your own. |
| `column align` | `'start' \| 'center' \| 'end'` | `'start'` | `end` is for figures: they stand digit under digit. |
| `column width` | `number` | — | How wide it is at first, in px. |
| `column hideable` | `boolean` | `false` | It can be hidden in the column menu, which is there as soon as one column can. |
| `column id` | `string` | — | What `sort` and `hiddenColumns` call it. By default the accessor's name, or the header. |

## Accessibility

- A real table. A column's name is a button, and `aria-sort` says which one the rows are sorted by; with Shift, Enter and Space add a column too.
- Every checkbox and every button that opens a row is named after its row, by what the first cell says.
- A screen reader hears how many rows are chosen and how many the filter leaves. When the bar goes, the focus that was in it goes to the checkbox in the header.
- A column's edge is a separator: the arrow keys move it by 10 px, with Shift by 50, and Escape puts back one that is being pulled.
- With reduced motion rows change places at once and the bar only fades; without WebGL2 the glass parts are plain frosted ones.

Source: https://liquidglass.onemorethink.dev/docs/data-table

# GlassFilters

> Conditions that narrow a list, built one after another into a row that reads as a sentence: “Status is Open and Total is over $50”. Press a part of it to change it.

```tsx
import { HugeiconsIcon } from '@hugeicons/react'
import { Calendar03Icon, Coins01Icon, Flag01Icon, UserIcon } from '@hugeicons/core-free-icons'
import { useMemo, useState } from 'react'

import { GlassChip } from '@/components/liquid-glass/glass-chip'
import { GlassDataTable, type GlassDataTableColumn } from '@/components/liquid-glass/glass-data-table'
import { GlassEmptyState } from '@/components/liquid-glass/glass-empty-state'
import { applyFilters, GlassFilters, type GlassFilter, type GlassFilterField, type GlassFilterMatch } from '@/components/liquid-glass/glass-filters'

type Order = { id: string; customer: string; placed: string; status: 'Paid' | 'Due' | 'Late'; total: number }

const customers = ['Ana Beridze', 'Mateo Silva', 'Yuki Tanaka', 'Kwame Mensah', 'Ingrid Dahl', 'Farah Aziz', 'Leilani Kahale', 'Tomasz Nowak', 'Chidi Okafor', 'Lucía Ortega', 'Giorgi Lomidze', 'Mei Chen']
const orders: Order[] = Array.from({ length: 34 }, (_, i) => ({
  id: String(4134 - i),
  customer: customers[(i * 7) % customers.length],
  placed: new Date(Date.UTC(2026, 11, 22 - Math.floor(i / 2))).toISOString().slice(0, 10),
  status: (['Paid', 'Paid', 'Due', 'Paid', 'Late'] as const)[(i * 3) % 5],
  total: 24 + ((i * 137) % 860),
}))

const TONE = { Paid: 'green', Due: 'orange', Late: 'red' } as const
const day = new Intl.DateTimeFormat('en', { day: 'numeric', month: 'short', timeZone: 'UTC' })

const columns: GlassDataTableColumn<Order>[] = [
  { accessor: 'customer', header: 'Customer', sortable: true, cell: ({ customer }) => <span className="font-medium">{customer}</span> },
  { accessor: 'placed', header: 'Placed', sortable: true, cell: ({ placed }) => day.format(new Date(placed)) },
  {
    accessor: 'status',
    header: 'Status',
    sortable: true,
    cell: ({ status }) => (
      <GlassChip size="sm" tone={TONE[status]} dot>
        {status}
      </GlassChip>
    ),
  },
  { accessor: 'total', header: 'Total', sortable: true, align: 'end', cell: ({ total }) => `$${total}.00` },
]

const fields: GlassFilterField<Order>[] = [
  { id: 'customer', label: 'Customer', icon: <HugeiconsIcon icon={UserIcon} /> },
  {
    id: 'status',
    label: 'Status',
    icon: <HugeiconsIcon icon={Flag01Icon} />,
    type: 'options',
    options: [
      { value: 'Paid', label: 'Paid' },
      { value: 'Due', label: 'Due' },
      { value: 'Late', label: 'Late' },
    ],
  },
  { id: 'placed', label: 'Placed', icon: <HugeiconsIcon icon={Calendar03Icon} />, type: 'date' },
  { id: 'total', label: 'Total', icon: <HugeiconsIcon icon={Coins01Icon} />, type: 'number', format: { style: 'currency', currency: 'USD', maximumFractionDigits: 0 } },
]

// Press “is” or “Due, Late” in the chip to change it, or add another condition with + Filter: the rows
// follow as you write. The “and” between two of them turns to “or”. The rows are filtered here, with
// `applyFilters`, and handed to a Data Table.
export default function Demo() {
  const [filters, setFilters] = useState<GlassFilter[]>([{ field: 'status', operator: 'is', value: ['Due', 'Late'] }])
  const [match, setMatch] = useState<GlassFilterMatch>('all')
  const shown = useMemo(() => applyFilters(orders, filters, fields, match), [filters, match])
  return (
    <div className="flex min-h-[29rem] w-full max-w-2xl flex-col gap-4">
      <GlassFilters fields={fields} value={filters} onValueChange={setFilters} match={match} onMatchChange={setMatch} results={shown.length} total={orders.length} />
      <GlassDataTable aria-label="Orders" columns={columns} data={shown} pageSize={7} defaultSort={[{ id: 'placed', desc: true }]} empty={<GlassEmptyState size="sm" title="No order is like that" />} />
    </div>
  )
}
```

**Use it for**

- A list with many fields, where nobody knows beforehand which of them will be asked for.
- Conditions that belong together and can be kept: a view, a link to a list as it is now.

**Not for**

- Two or three fixed choices: use Chip, pressed or not.
- A word to look for in every column: the filter field of Data Table is enough.
- A whole form of settings that are always there: use Field in a Sheet.

```bash
npx shadcn@4.24.1 add https://liquidglass.onemorethink.dev/r/filters.json
```

> What opens (its place, its focus, Escape and the ARIA) and the number field come from UI SDK's Popover, Menu and Number Input, so Filters needs `@ui-sdk/core` and `@ui-sdk/react`. The install command adds them at the exact version this was built on: UI SDK is in beta and its API may still change.

## Usage

```tsx
import { applyFilters, GlassFilters, type GlassFilter, type GlassFilterField } from '@/components/liquid-glass/glass-filters'

const fields: GlassFilterField<Order>[] = [
  { id: 'customer', label: 'Customer' },
  { id: 'status', label: 'Status', type: 'options', options: [{ value: 'paid', label: 'Paid' }, { value: 'due', label: 'Due' }] },
  { id: 'total', label: 'Total', type: 'number', format: { style: 'currency', currency: 'USD' } },
  { id: 'placed', label: 'Placed', type: 'date' },
]

const [filters, setFilters] = useState<GlassFilter[]>([])
const shown = useMemo(() => applyFilters(orders, filters, fields), [orders, filters])

<GlassFilters fields={fields} value={filters} onValueChange={setFilters} results={shown.length} total={orders.length} />
<GlassDataTable columns={columns} data={shown} aria-label="Orders" />
```

Choose a field and its chip comes at once, with the pane open on it. What you write counts from the first letter, so the rows follow while the pane is still there. A condition that has no value yet is not told to you, and one that is left without a value goes again. Enter, Escape or a press outside shuts the pane.

In a chip the operator opens a menu and the value opens the pane. A value stays when the operator changes, wherever it still fits. The word between two chips turns “and” into “or” for all of them: hand `match` to `applyFilters` as its last argument.

## Examples

### Views

```tsx
import { useState } from 'react'

import { applyFilters, GlassFilters, type GlassFilter, type GlassFilterField } from '@/components/liquid-glass/glass-filters'
import { GlassTabs } from '@/components/liquid-glass/glass-tabs'

type Task = { name: string; owner: string; hours: number; done: boolean }

const tasks: Task[] = [
  { name: 'Book the ferry to Naxos', owner: 'Mateo', hours: 1, done: true },
  { name: 'Compare the four hostels', owner: 'Amara', hours: 3, done: false },
  { name: 'Renew two passports', owner: 'Yuki', hours: 6, done: false },
  { name: 'Ask Lena about the boat', owner: 'Amara', hours: 1, done: false },
  { name: 'Pack the first aid kit', owner: 'Mateo', hours: 2, done: false },
]

const fields: GlassFilterField<Task>[] = [
  { id: 'name', label: 'Task' },
  { id: 'owner', label: 'Owner', type: 'options', options: ['Amara', 'Mateo', 'Yuki'].map((name) => ({ value: name, label: name })) },
  { id: 'hours', label: 'Hours', type: 'number', format: { style: 'unit', unit: 'hour' } },
  { id: 'done', label: 'Done', type: 'boolean' },
]

const views = {
  all: [],
  open: [{ field: 'done', operator: 'is', value: false }],
  amara: [
    { field: 'owner', operator: 'is', value: ['Amara'] },
    { field: 'hours', operator: 'under', value: 3 },
  ],
} satisfies Record<string, GlassFilter[]>
const names = Object.keys(views) as (keyof typeof views)[]

// A view is a list of conditions, kept as plain data: press one and its chips come. Change a chip, and
// no view is chosen any more, until the conditions are those of one again.
export default function Demo() {
  const [filters, setFilters] = useState<GlassFilter[]>(views.open)
  const shown = applyFilters(tasks, filters, fields)
  const view = names.find((name) => JSON.stringify(views[name]) === JSON.stringify(filters)) ?? null
  return (
    <div className="flex min-h-[26rem] w-full max-w-lg flex-col items-start gap-4">
      <GlassTabs
        aria-label="View"
        value={view}
        onValueChange={(name) => setFilters(views[name])}
        options={[
          { value: 'all', label: 'All' },
          { value: 'open', label: 'Open' },
          { value: 'amara', label: 'Amara, short' },
        ]}
      />
      <GlassFilters fields={fields} value={filters} onValueChange={setFilters} results={shown.length} />
      <ul className="w-full divide-y divide-black/10 text-[15px] text-neutral-900 dark:divide-white/15 dark:text-white">
        {shown.map(({ name, owner, hours, done }) => (
          <li key={name} className="flex min-h-11 items-center justify-between gap-4 py-2">
            <span className={done ? 'line-through opacity-70' : ''}>{name}</span>
            <span className="shrink-0 text-sm text-neutral-600 tabular-nums dark:text-neutral-400">
              {owner}, {hours} h
            </span>
          </li>
        ))}
      </ul>
    </div>
  )
}
```

The value is plain data, so a view is only a list of conditions, and one can be kept as JSON or in the address of the page. New objects on every render are fine: a chip is known again by what it says.

### What a field can say

```tsx
import { useState } from 'react'

import { GlassAvatar } from '@/components/liquid-glass/glass-avatar'
import { applyFilters, GlassFilters, type GlassFilter, type GlassFilterField } from '@/components/liquid-glass/glass-filters'

type Guest = { name: string; from: string; arrives: string; nights: number }

const guests: Guest[] = [
  { name: 'Ana Beridze', from: 'Tbilisi', arrives: '2026-12-27', nights: 3 },
  { name: 'Kofi Mensah', from: 'Accra', arrives: '2026-12-28', nights: 7 },
  { name: 'Priya Nair', from: 'Kochi', arrives: '2026-12-30', nights: 2 },
  { name: 'Omar Haddad', from: 'Amman', arrives: '2027-01-02', nights: 5 },
]
const cities = ['Accra', 'Amman', 'Bogotá', 'Kochi', 'Lagos', 'Lisbon', 'Osaka', 'Porto', 'Tbilisi', 'Zürich']

const fields: GlassFilterField<Guest>[] = [
  // Options with pictures.
  { id: 'name', label: 'Guest', type: 'options', options: guests.map(({ name }) => ({ value: name, label: name, icon: <GlassAvatar size="xs" name={name} aria-hidden /> })) },
  // More than eight: there is a search field over them.
  { id: 'from', label: 'From', type: 'options', operators: ['is', 'is-not'], options: cities.map((city) => ({ value: city, label: city })) },
  // A value that no field of the row has.
  { id: 'leaves', label: 'Leaves', type: 'date', operators: ['before', 'after', 'between'], accessor: ({ arrives, nights }) => new Date(Date.parse(arrives) + nights * 864e5) },
  // One way to compare: it is a word in the chip, and there is no menu for it.
  { id: 'nights', label: 'Stays', type: 'number', operators: ['over'], format: { style: 'unit', unit: 'day', unitDisplay: 'long' } },
]

// Each field says how it is compared. Press + Filter and take “From”: past eight options there is a
// search field. “Leaves” is counted from two fields of the row. Under it is what you are given: keep
// it, put it in the address of the page, or send it to your server.
export default function Demo() {
  const [filters, setFilters] = useState<GlassFilter[]>([{ field: 'leaves', operator: 'after', value: '2026-12-31' }])
  const shown = applyFilters(guests, filters, fields)
  return (
    <div className="flex min-h-[28rem] w-full max-w-lg flex-col gap-4 text-neutral-900 dark:text-white">
      <GlassFilters fields={fields} value={filters} onValueChange={setFilters} results={shown.length} total={guests.length} />
      <p className="text-[15px] leading-6">{shown.map(({ name }) => name).join(', ') || 'Nobody'}</p>
      <pre className="overflow-x-auto text-xs leading-5 text-neutral-600 dark:text-neutral-400">{filters.map((filter) => JSON.stringify(filter)).join('\n')}</pre>
    </div>
  )
}
```

`operators` says how a field is compared, the first one first; with only one it is a word in the chip and has no menu. `accessor` compares something the row has no field for. Options take icons and avatars, and past eight a search field stands over them.

On your server, leave `applyFilters` out and send the value. In it a text is a string, a number a number, a day `"2026-12-24"`, options a list of their values, `between` its two ends, and `empty` and `not-empty` have `null`.

## API reference

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `fields` | `GlassFilterField<Row>[]` | — | What can be looked at (below). |
| `value / defaultValue / onValueChange` | `{ field, operator, value }[]` | `[]` | The conditions. You are told of those that are whole, on every change. |
| `match / defaultMatch / onMatchChange` | `'all' \| 'any'` | `'all'` | Whether a row must pass every condition or one of them. |
| `results` | `number` | — | How many rows are left. It stands at the end of the row and is read out as it changes. |
| `total` | `number` | — | Out of how many. |
| `size` | `'sm' \| 'md' \| 'lg'` | `'md'` | 28, 32 or 40 px tall: the button, the chips and the words. |
| `disabled` | `boolean` | `false` | Nothing in it can be pressed. |
| `labels` | `Partial<GlassFiltersLabels>` | — | Its own words in your language: `add`, `filters`, `clear`, `remove`, `and`, `or`, `all`, `any`, `yes`, `no`, `value`, `from`, `to`, `search`, `none`, `results`, and `operators`, one for each. |
| `locale` | `string` | — | The language numbers and dates are written in. By default the page's. |
| `className` | `string` | — | On the whole: its width, that of its place by default. |
| `field id` | `string` | — | What a condition calls it, and the name of the row's own field it looks at. |
| `field label` | `string` | — | Its name, in the menu and in the chip. |
| `field type` | `'text' \| 'number' \| 'options' \| 'date' \| 'boolean'` | `'text'` | What the pane holds, and the ways to compare. |
| `field icon` | `ReactNode` | — | Before the name. |
| `field accessor` | `(row) => unknown` | — | What `applyFilters` compares, where it is not the row's field of that name. A list passes when one of its values does. |
| `field operators` | `GlassFilterOperator[]` | — | The ways to compare: `contains`, `not-contains`, `starts-with`, `is`, `is-not`, `over`, `under`, `before`, `after`, `between`, `empty`, `not-empty`. By default all that fit the type. |
| `field options` | `GlassListboxOption[]` | — | With `options`: what can be chosen, one or several. |
| `field format / step` | `Intl.NumberFormatOptions / number` | `— / 1` | With `number`: how it is written, and what an arrow key adds. What is typed is rounded to the step: give `0.01` for prices. |
| `field min / max` | `string` | — | With `date`: the first and the last day that can be chosen. |
| `applyFilters` | `(rows, value, fields, match?) => rows` | — | The rows that pass, in their order. Capitals and accents make no difference; with no condition you get the same array back. |

## Accessibility

- The row is a toolbar: one stop with Tab, and the arrow keys, Home and End go along the button, the parts of the chips and the words between them.
- Delete and Backspace on a part take its condition away, and the focus goes to what stands in its place.
- The pane is a dialog named after its field. It opens on what is there, marked, and gives the focus back to the part it came from; one that is given up gives it to + Filter.
- A screen reader hears how many rows are left, and after “and” or “or” what the word means for all conditions.
- With reduced motion nothing travels: panes are there and gone at once. Without WebGL2 they are plain and frosted.

Source: https://liquidglass.onemorethink.dev/docs/filters

# GlassChart

> Numbers as a picture: lines, areas, bars, a ring, and a line the size of a word. Point at one, and a clear lens rides along it to the nearest point and shows what it says.

```tsx
import { GlassLineChart } from '@/components/liquid-glass/glass-chart'

const months = [
  { month: '2026-01-01', nights: 212 },
  { month: '2026-02-01', nights: 268 },
  { month: '2026-03-01', nights: 241 },
  { month: '2026-04-01', nights: 356 },
  { month: '2026-05-01', nights: 402 },
  { month: '2026-06-01', nights: 538 },
  { month: '2026-07-01', nights: 694 },
  { month: '2026-08-01', nights: 721 },
  { month: '2026-09-01', nights: 563 },
  { month: '2026-10-01', nights: 418 },
  { month: '2026-11-01', nights: 297 },
  { month: '2026-12-01', nights: 455 },
]

// The line is drawn from January on, once. Then move the pointer over it, or press and slide a finger:
// a clear lens rides along the line to the nearest month, bending what is under its rim, and the pane
// beside it rolls to that month's number. With the keyboard, Tab reaches it and the arrow keys move it.
export default function Demo() {
  return (
    <figure className="w-full max-w-xl">
      <figcaption className="mb-4 text-[15px] font-semibold">Nights booked in 2026</figcaption>
      <GlassLineChart aria-label="Nights booked in 2026" data={months} x="month" xLabel="Month" series={[{ key: 'nights', label: 'Nights' }]} />
    </figure>
  )
}
```

**Use it for**

- How something went over time (a line), how much of it there was (an area), or which is the largest (bars).
- How a whole splits into up to six parts, at a glance (a ring).
- The way to a number, beside that number: a sparkline in a table or a tile.

**Not for**

- One number: use Stat.
- Exact figures to look up or compare one by one: use Table.
- How far a task has come: use Progress.

```bash
npx shadcn@4.24.1 add https://liquidglass.onemorethink.dev/r/chart.json
```

## Usage

```tsx
import { GlassBarChart, GlassDonutChart, GlassLineChart, GlassSparkline } from '@/components/liquid-glass/glass-chart'

const months = [
  { month: '2026-01-01', lisbon: 212, porto: 148 },
  { month: '2026-02-01', lisbon: 268, porto: null },
  { month: '2026-03-01', lisbon: 241, porto: 190 },
]

<GlassLineChart
  aria-label="Nights booked"
  data={months}
  x="month"
  series={[{ key: 'lisbon', label: 'Lisbon' }, { key: 'porto', label: 'Porto' }]}
/>

<GlassBarChart aria-label="Income" data={trips} x="trip" series={[{ key: 'total' }]} format={{ style: 'currency', currency: 'EUR' }} horizontal />

<GlassDonutChart aria-label="Where guests come from" data={[{ label: 'Direct', value: 412 }, { label: 'Search', value: 174 }]} />

<GlassSparkline data={[3, 5, 4, 8]} />
```

`x` says what a row is of. A name takes the next place; a number stands where it belongs; and a day, written as `2026-10-16` (with a time or without) or as a Date, stands as far from the next as it is in time, and is named by the page's language: days, months or years, as many as fit. The scale stands on round numbers. Bars and areas begin at zero, and a line does too unless all of it is far from there. `null` leaves a gap, not a zero.

The marks are plain SVG: what is read is not glass. The lens is there only while someone reads. On a single line it is round and bends the line at its rim; over several lines or a group of bars it is a tall pane that leaves them as they are. It moves with the pointer, a finger or the arrow keys, always along the line, never across.

## Examples

### Several lines, and a range

```tsx
import { useState } from 'react'

import { GlassLineChart, type GlassChartSeries } from '@/components/liquid-glass/glass-chart'
import { GlassTabs } from '@/components/liquid-glass/glass-tabs'

type Stay = { day: string; tbilisi: number; batumi: number | null; mestia: number }

const series: GlassChartSeries<Stay>[] = [
  { key: 'tbilisi', label: 'Tbilisi' },
  { key: 'batumi', label: 'Batumi' },
  { key: 'mestia', label: 'Mestia' },
]

/** How full three houses were, in per cent. Batumi was shut for a week in October: nothing, not zero. */
const year: Stay[] = Array.from({ length: 365 }, (_, i) => {
  const season = Math.sin(((i - 100) / 365) * 2 * Math.PI)
  const week = Math.sin((i / 7) * 2 * Math.PI)
  const full = (middle: number, swing: number, weekend: number) => Math.round(Math.min(100, middle + swing * season + weekend * week + 3 * Math.sin(i * 1.7)))
  return {
    day: new Date(Date.UTC(2026, 0, 1 + i)).toISOString().slice(0, 10),
    tbilisi: full(66, 12, 8),
    batumi: i >= 343 && i < 350 ? null : full(48, 38, 6),
    mestia: full(38, -20, 5),
  }
})

/** Every day of the last month or three, and a day a week of the whole year. */
const RANGES = { month: year.slice(-31), quarter: year.slice(-92), year: year.filter((_, i) => i % 7 === 0) }

// Change the range: the lines go from the shape they had to the new one, and the names under them from
// days to months. Each line has a dash of its own, so nobody needs the colours. Over three of them the
// lens is a tall one, and the pane has every value; in the gap Batumi has none. The line at 80 % is
// drawn by the demo, with `children`.
export default function Demo() {
  const [range, setRange] = useState<keyof typeof RANGES>('month')
  return (
    <div className="flex w-full max-w-2xl flex-col gap-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h3 className="text-[15px] font-semibold">Beds taken</h3>
        <GlassTabs
          aria-label="Range"
          size="sm"
          value={range}
          onValueChange={setRange}
          options={[
            { value: 'month', label: 'Month' },
            { value: 'quarter', label: 'Quarter' },
            { value: 'year', label: 'Year' },
          ]}
        />
      </div>
      <GlassLineChart
        aria-label="Beds taken, by house"
        data={RANGES[range]}
        x="day"
        xLabel="Day"
        series={series}
        min={0}
        max={100}
        format={(value) => `${value}%`}
        height={260}
      >
        {({ left, right, y }) => (
          <>
            <line x1={left} x2={right} y1={y(80)} y2={y(80)} stroke="currentColor" strokeOpacity={0.55} />
            <text x={right} y={y(80) - 6} textAnchor="end" fill="currentColor" fillOpacity={0.7}>
              Target
            </text>
          </>
        )}
      </GlassLineChart>
    </div>
  )
}
```

New values go to their places on a spring, from the shape the line had, also when there are more or fewer of them. Every line has its own dash and its own colour, and the legend shows both. What you return from `children` is drawn over the marks in SVG: it is given `x(index)`, `y(value)` and the edges of the drawing.

### Bars: beside, stacked, lying

```tsx
import { useState } from 'react'

import { GlassBarChart, type GlassChartSeries } from '@/components/liquid-glass/glass-chart'
import { GlassTabs } from '@/components/liquid-glass/glass-tabs'

type Trip = { trip: string; guide: number; stay: number; food: number }

const trips: Trip[] = [
  { trip: 'Kazbek on foot', guide: 5400, stay: 7200, food: 3100 },
  { trip: 'Svaneti towers', guide: 4300, stay: 9800, food: 3900 },
  { trip: 'Wine in Kakheti', guide: 2600, stay: 4100, food: 6700 },
  { trip: 'Batumi coast', guide: 1500, stay: 8600, food: 4400 },
  { trip: 'Tbilisi weekend', guide: 1900, stay: 5200, food: 3600 },
]

const series: GlassChartSeries<Trip>[] = [
  { key: 'stay', label: 'Stay' },
  { key: 'food', label: 'Food' },
  { key: 'guide', label: 'Guide' },
]

// Side by side to compare the parts, on top of each other to compare the wholes, and lying down where
// the names are long: the bars go from one to the other on a spring. On a bar chart the lens is a pane
// around the whole group. Tab to it and use the arrow keys, or tap a group on a phone.
export default function Demo() {
  const [way, setWay] = useState<'beside' | 'stacked' | 'lying'>('beside')
  return (
    <div className="flex w-full max-w-xl flex-col gap-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h3 className="text-[15px] font-semibold">What a trip brought in</h3>
        <GlassTabs
          aria-label="Bars"
          size="sm"
          value={way}
          onValueChange={setWay}
          options={[
            { value: 'beside', label: 'Beside' },
            { value: 'stacked', label: 'Stacked' },
            { value: 'lying', label: 'Lying' },
          ]}
        />
      </div>
      <GlassBarChart
        aria-label="What a trip brought in"
        data={trips}
        x="trip"
        xLabel="Trip"
        series={series}
        stacked={way !== 'beside'}
        totalLabel={way !== 'beside' ? 'Total' : undefined}
        horizontal={way === 'lying'}
        format={{ style: 'currency', currency: 'EUR', maximumFractionDigits: 0 }}
        height={260}
      />
    </div>
  )
}
```

Beside each other to compare the parts, `stacked` to compare the wholes, `horizontal` for long names. `totalLabel` adds the sum of a row to its values.

### A ring and sparklines

```tsx
import { GlassDonutChart, GlassSparkline } from '@/components/liquid-glass/glass-chart'
import { GlassTable, GlassTableBody, GlassTableCell, GlassTableHead, GlassTableHeader, GlassTableRow } from '@/components/liquid-glass/glass-table'

const channels = [
  { label: 'Direct', value: 412 },
  { label: 'Partners', value: 286 },
  { label: 'Search', value: 174 },
  { label: 'Friends', value: 98 },
  { label: 'Other', value: 41, tone: 'neutral' as const },
]

const guides = [
  { guide: 'Nino Beridze', trips: 31, weeks: [2, 3, 2, 4, 3, 5, 4, 8] },
  { guide: 'Kwame Mensah', trips: 26, weeks: [4, 5, 3, 3, 4, 2, 3, 2] },
  { guide: 'Lucía Ortega', trips: 19, weeks: [1, 1, null, null, 3, 4, 5, 5] },
]

// The ring opens once, clockwise. Point at a part, or at its line in the list: the lens goes along the
// ring to it and the middle rolls from the sum to that part. In the table every row has a sparkline,
// a drawing with no script; a week that is missing is a gap in it.
export default function Demo() {
  return (
    <div className="flex w-full max-w-lg flex-col gap-8">
      <GlassDonutChart aria-label="Where guests come from" data={channels} totalLabel="Guests" />
      <GlassTable density="compact" aria-label="Trips by guide">
        <GlassTableHeader>
          <GlassTableRow>
            <GlassTableHead>Guide</GlassTableHead>
            <GlassTableHead>Last 8 weeks</GlassTableHead>
            <GlassTableHead numeric>Trips</GlassTableHead>
          </GlassTableRow>
        </GlassTableHeader>
        <GlassTableBody>
          {guides.map(({ guide, trips, weeks }) => (
            <GlassTableRow key={guide}>
              <GlassTableCell className="font-medium">{guide}</GlassTableCell>
              <GlassTableCell>
                <GlassSparkline data={weeks} min={0} max={8} className="block h-7 w-20" aria-label={`Trips a week, lately ${weeks.at(-1)}`} />
              </GlassTableCell>
              <GlassTableCell numeric>{trips}</GlassTableCell>
            </GlassTableRow>
          ))}
        </GlassTableBody>
      </GlassTable>
    </div>
  )
}
```

The ring has its sum in the middle, and the part you point at takes its place. A sparkline is one small SVG with no script and no glass, so a long table may have one in every row. It stretches with its box; give several the same `min` and `max` to compare them.

## API reference

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `data` | `Row[]` | — | The rows, in the order they stand along the axis. |
| `series` | `{ key, label?, tone?, color? }[]` | — | The numbers of a row to draw: the field, its name, and its colour (`tone` is one of `blue`, `orange`, `teal`, `purple`, `pink`, `gold`, or `green`, `red` and `neutral` where the colour means something; `color` is any CSS colour). By default the six in that order, then grey. Say the tone where series come and go, so that each keeps its own. |
| `x` | `keyof Row \| (row) => string \| number \| Date` | — | What a row is of: a field, or a function of the row. |
| `stacked` | `boolean` | `false` | Areas and bars: one series on top of the other. |
| `horizontal` | `boolean` | `false` | Bars lie down, with room for long names. |
| `curve` | `'smooth' \| 'straight'` | `'smooth'` | Lines and areas. A smooth one never goes past a point, so it shows no peak that is not in the data. |
| `format` | `Intl.NumberFormatOptions \| (value) => string` | — | How numbers are written. With options, the scale shortens its own (`€12K`). |
| `xFormat` | `(x) => string` | — | How a row's name is written. Dates are written by the language on their own. |
| `locale` | `string` | `<html lang>` | The language of numbers and dates. |
| `min, max` | `number` | — | The scale takes in at least these values (0 and 100 for shares). They never cut the data. |
| `height` | `number` | `240` | How tall the drawing is with its axis, in px; for the ring, how large it is (200). The width is that of its place. |
| `legend` | `boolean` | — | The names over the drawing. By default where there is more than one series, and beside a ring. |
| `totalLabel` | `string` | — | What the sum of a row is called; it then stands under the values and in the table. In the ring, the word in the middle (`Total`). |
| `xLabel` | `string` | — | What the rows are of (`Month`), for the table a screen reader has. |
| `empty` | `ReactNode` | `'Nothing here yet'` | What is said when there is nothing to draw. |
| `active` | `number \| null` | — | The row that is read, by its place in `data`; `defaultActive` for the first one, `onActiveChange` to know. Give two charts the same one and they are read together. |
| `GlassChart mark` | `'line' \| 'area' \| 'bar'` | — | What the frame itself draws: `GlassLineChart`, `GlassAreaChart` and `GlassBarChart` are it with one of these. Without it, only your `children`. |
| `children` | `(plot) => ReactNode` | — | SVG of your own over the marks, from `x(index)`, `y(value)`, `left`, `right`, `top` and `bottom`, in px. |
| `GlassDonutChart data` | `{ label, value, tone?, color? }[]` | — | The parts, the largest first. It also takes `totalLabel`, `height`, `legend`, `format`, `locale`, `empty` and `active`. |
| `GlassSparkline data` | `(number \| null)[]` | — | The values, one after the other. |
| `GlassSparkline tone, color` | `string` | `'blue'` | Its colour, as a series has it. |
| `GlassSparkline area, dot` | `boolean` | `false, true` | Filled down to its foot; a dot on the last value. |
| `GlassSparkline min, max` | `number` | — | What its foot and its top stand for. By default its own lowest and highest value. |
| `className` | `string` | — | On the whole: its width. On a sparkline its size (`h-8 w-24`). |

## Accessibility

- Every chart brings its numbers as a table for screen readers. Give it an `aria-label`: it names the table and the chart.
- It is one stop for Tab and is read as a slider: the arrow keys go from row to row and say its values, Page Up and Page Down go by a tenth, Home and End to the ends, Escape puts the lens away.
- On a touch screen a tap reads and stays, and a finger that goes sideways reads along; one that goes up or down scrolls the page.
- The six colours are told apart with the common kinds of colour blindness, in light and dark, and never stand alone. What you draw in `children` is only for the eye: say it in words too.
- A sparkline without an `aria-label` is not read out: the number beside it says it.
- With reduced motion the marks fade in and the lens is at each point at once. Without WebGL2 the lens is a plain ring, and the pane beside it a frosted one.

Source: https://liquidglass.onemorethink.dev/docs/chart

# GlassSeparator

> A hairline between two things, across or upright, with a word or an icon in its middle if you give it one. Over a picture it can be a thin rod of clear glass.

```tsx
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassSeparator } from '@/components/liquid-glass/glass-separator'

// The three ways it is used: upright between facts in a row, across between two parts, and with a
// word in its middle between two choices. The line takes the colour of the text around it, faint.
export default function Demo() {
  return (
    <div className="flex w-full max-w-72 flex-col gap-5 text-sm text-neutral-900 dark:text-white">
      <div>
        <p className="text-[17px] leading-6 font-semibold">Harbour House</p>
        <div className="mt-1.5 flex gap-3 leading-5 text-neutral-600 dark:text-neutral-400">
          3 nights
          <GlassSeparator orientation="vertical" />
          2 guests
          <GlassSeparator orientation="vertical" />
          1 room
        </div>
      </div>
      <GlassSeparator />
      <div className="flex justify-between leading-5 font-medium tabular-nums">
        Total <span>€420</span>
      </div>
      <div className="flex flex-col gap-3">
        <GlassButton material="tinted" className="bg-[#007AFF] text-white dark:bg-[#0A84FF]">
          Reserve
        </GlassButton>
        <GlassSeparator>or</GlassSeparator>
        <GlassButton>Ask the host</GlassButton>
      </div>
    </div>
  )
}
```

**Use it for**

- Two parts of one surface that space alone does not keep apart.
- Facts side by side in a row, with an upright one.
- Two ways to do one thing, with "or" between them.

**Not for**

- Between every two things: more space, or a heading, parts most of them.
- Inside a menu or a button group: they have separators of their own.

```bash
npx shadcn@4.24.1 add https://liquidglass.onemorethink.dev/r/separator.json
```

> What it says to a screen reader comes from UI SDK's Separator, so Separator needs `@ui-sdk/core` and `@ui-sdk/react`. The install command adds them at the exact version this was built on: UI SDK is in beta and its API may still change.

## Usage

```tsx
import { GlassSeparator } from '@/components/liquid-glass/glass-separator'

<GlassSeparator />
<GlassSeparator>or</GlassSeparator>

<div className="flex gap-3">
  3 nights
  <GlassSeparator orientation="vertical" />
  2 guests
</div>
```

The line is the text's own colour at 15%, so it is right on the page, on a panel and on glass. It takes the length of what holds it: across, the width; upright, in a flex row, its height. The space around it is yours: a margin, or the gap of the row.

## Examples

### In a list

```tsx
import { HugeiconsIcon } from '@hugeicons/react'
import { Moon02Icon } from '@hugeicons/core-free-icons'

import { GlassAvatar } from '@/components/liquid-glass/glass-avatar'
import { GlassSeparator } from '@/components/liquid-glass/glass-separator'

const people = [
  { name: 'Lena Fischer', note: 'Arrives at 14:20' },
  { name: 'Tariq Aziz', note: 'Arrives at 16:05' },
  { name: 'Mei Chen', note: 'Arrives at 23:40' },
]

// In a list the line starts where the text does: a margin of your own (`ms-11`) does that. Only for
// the eye here (`decorative`), since a screen reader already knows it is a list. An icon can stand
// in the middle as a word can.
export default function Demo() {
  return (
    <ul className="flex w-full max-w-72 flex-col gap-3 text-sm text-neutral-900 dark:text-white">
      {people.map(({ name, note }, i) => (
        <li key={name} className="flex flex-col gap-3">
          {i === 1 && <GlassSeparator decorative className="ms-11" />}
          {i === 2 && (
            <GlassSeparator decorative>
              <HugeiconsIcon icon={Moon02Icon} />
            </GlassSeparator>
          )}
          <span className="flex items-center gap-3 leading-5">
            <GlassAvatar name={name} aria-hidden />
            <span>
              <span className="block font-medium">{name}</span>
              <span className="block text-neutral-600 dark:text-neutral-400">{note}</span>
            </span>
          </span>
        </li>
      ))}
    </ul>
  )
}
```

A margin of your own (`ms-11`) starts the line where the text does; `inset` stops it short of both ends. Where the page already says that things are apart, as a list does, `decorative` keeps it from a screen reader.

### A rod of glass over a picture

```tsx
import { GlassSeparator } from '@/components/liquid-glass/glass-separator'

// Over a picture a hairline is lost. The rod is clear glass, 3 px thick: it carries its own two
// edges of light, so it is seen on every colour, and bends what passes under it.
// The picture is flat colour in plain DOM.
export default function Demo() {
  return (
    <div className="relative isolate flex h-72 w-full max-w-md flex-col justify-end overflow-hidden rounded-3xl bg-[#1b4965] p-6 text-white">
      <div aria-hidden className="absolute inset-0 -z-10">
        <span className="absolute top-8 right-14 size-24 rounded-full bg-[#ffb703]" />
        <span className="absolute -bottom-40 -left-16 size-96 rounded-full bg-[#2c7a7b]" />
        <span className="absolute -right-24 -bottom-52 size-96 rounded-full bg-[#14532d]" />
      </div>
      <p className="text-[22px] leading-7 font-semibold">Along the north coast</p>
      <GlassSeparator variant="glass" className="my-4" />
      <div className="flex h-10 items-center gap-5 text-sm leading-5 font-medium">
        <span>
          Friday
          <br />
          08:30
        </span>
        <GlassSeparator variant="glass" orientation="vertical" />
        <span>
          Ferry
          <br />
          Pier 4
        </span>
        <GlassSeparator variant="glass" orientation="vertical" />
        <span>
          Seat
          <br />
          12A
        </span>
      </div>
    </div>
  )
}
```

Over a picture a hairline is lost. `variant="glass"` is 3 px of the engine's clear glass, lit along both its edges, that bends what is behind it. Each is a glass of its own, so it is for a line or two over a picture, not for the lines of a list.

## API reference

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `children` | `ReactNode` | — | A word or an icon in the middle of the line. |
| `orientation` | `'horizontal' \| 'vertical'` | `'horizontal'` | Across, between things that stand under one another; or upright, between things in a row. |
| `variant` | `'plain' \| 'glass'` | `'plain'` | A hairline, or a 3 px rod of clear glass for over a picture. |
| `inset` | `boolean` | `false` | Stops short of both ends: 16 px across, 8 px upright. |
| `decorative` | `boolean` | `false` | Only for the eye: a screen reader is not told of it. |
| `className` | `string` | — | Its margins, or a colour of your own (`text-*`). |

## Accessibility

- A `separator` with its orientation, or nothing at all with `decorative`. It takes no focus.
- The word in the middle stands beside the separator, not in it, so it is read as the text it is.
- Without WebGL2 the rod of glass is a plain frosted one.

Source: https://liquidglass.onemorethink.dev/docs/separator

# GlassKbd

> The keys to press, drawn as the caps they are on, with the signs of the visitor's own keyboard. A cap can go down while the real key is held.

```tsx
import { GlassKbd } from '@/components/liquid-glass/glass-kbd'

const shortcuts = [
  { does: 'Search the trip', keys: 'mod+k' },
  { does: 'Add a stop', keys: 'shift+a' },
  { does: 'Undo', keys: 'mod+z' },
  { does: 'Mark as visited', keys: 'enter' },
  { does: 'The day before', keys: 'left' },
]

// Hold one of the keys on your own keyboard: its cap goes down with it. On a Mac these are ⌘ and ⇧,
// elsewhere Ctrl and Shift, right from the first paint. (`listen` only shows the keys; the
// shortcuts themselves are yours to bind.)
export default function Demo() {
  return (
    <ul className="flex w-full max-w-64 flex-col gap-3">
      {shortcuts.map(({ does, keys }) => (
        <li key={keys} className="flex items-center justify-between text-sm leading-6 text-neutral-900 dark:text-white">
          {does}
          <GlassKbd keys={keys} listen />
        </li>
      ))}
    </ul>
  )
}
```

**Use it for**

- A shortcut beside what it does: in a list of shortcuts, a menu, a hint.
- A key named in a line of text, with `size="sm"`.

**Not for**

- The shortcut of an icon button: use Tooltip, whose `shortcut` shows it.
- Code, commands and what is typed: use a `<code>`.
- Something to press on the screen: use Button.

```bash
npx shadcn@4.24.1 add https://liquidglass.onemorethink.dev/r/kbd.json
```

> The names and signs of the keys come from UI SDK's shortcuts, so Kbd needs `@ui-sdk/core` and `@ui-sdk/react`. The install command adds them at the exact version this was built on: UI SDK is in beta and its API may still change.

## Usage

```tsx
import { useShortcut } from '@ui-sdk/react/shortcuts'
import { GlassKbd } from '@/components/liquid-glass/glass-kbd'

// One string binds the keys and shows them.
useShortcut('mod+shift+k', openCommands)
<GlassKbd keys="mod+shift+k" />

<GlassKbd keys="esc" size="sm" />
<GlassKbd>fn</GlassKbd>
```

Kbd only shows the keys; `useShortcut` binds them, and both read the same string. A server cannot know whose keyboard it writes for, so it writes both ways, and one line of script beside them shows the right one before the page is first drawn: nothing changes under the reader's eyes. If your policy forbids inline scripts, a Mac shows Ctrl until React has started.

## Examples

### In a line of text

```tsx
import { GlassKbd } from '@/components/liquid-glass/glass-kbd'

// In a line of text, at 20 px, where it does not push the lines apart. A key that has no name in
// `keys` is written by hand, as `fn` is here.
export default function Demo() {
  return (
    <p className="max-w-sm text-[15px] leading-7 text-pretty text-neutral-900 dark:text-white">
      Press <GlassKbd size="sm" keys="mod+shift+k" /> to open the command list from anywhere, then <GlassKbd size="sm" keys="up" /> and <GlassKbd size="sm" keys="down" /> to choose, and <GlassKbd size="sm" keys="esc" /> to leave it. To dictate, hold <GlassKbd size="sm">fn</GlassKbd>.
    </p>
  )
}
```

With `listen`, as in the list above, each cap goes down by 1 px while its key is held, and its lower lip with it. It works while you type in a field too, and takes nothing from it.

## API reference

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `keys` | `string` | — | The keys, joined with `+`: `mod+shift+k`, `esc`, `up`. `mod` is ⌘ on a Mac and Ctrl elsewhere. |
| `children` | `ReactNode` | — | What stands on one cap, for a key that `keys` has no name for. |
| `size` | `'sm' \| 'md'` | `'md'` | 20 or 24 px. `sm` stands in a line of text. |
| `listen` | `boolean` | `false` | Each cap goes down while the real key is held. |
| `label` | `string` | — | What a screen reader says in place of the names of the keys. Write it in the page's language. |
| `className` | `string` | — | On the row of caps: its place on the page. |

## Accessibility

- A `<kbd>` that is read as words, "Command Shift K", since many screen readers skip the signs.
- It shows a shortcut, it does not announce it: put `aria-keyshortcuts` on the control itself.
- With reduced motion a cap that is held darkens and does not move.

Source: https://liquidglass.onemorethink.dev/docs/kbd

# RangeSlider

> A range slider with a glass thumb: a small pill at rest that opens into a wide lens while you hold it.

```tsx
import { useState } from 'react'

import { RangeSlider } from '@/components/liquid-glass/controls/RangeSlider'

export default function Demo() {
  const [brightness, setBrightness] = useState(40)
  return (
    <div className="w-full max-w-sm">
      <RangeSlider label="Brightness" value={brightness} onChange={setBrightness} startIcon="moon" endIcon="sun" />
    </div>
  )
}
```

**Use it for**

- Picking a value on a continuous range: volume, brightness, opacity.

**Not for**

- Exact numbers the user must type: use a number input.
- Confirming one action: that is Slide to Confirm.

```bash
npx shadcn@4.24.1 add https://liquidglass.onemorethink.dev/r/slider.json
```

> Slider, Switch and Checkbox are drawn by their own renderer, in plain WebGL2 with no graphics library, and take their behaviour (keyboard, the label, the input a form reads) from UI SDK: `@ui-sdk/core` and `@ui-sdk/react`. The install command adds both; UI SDK is in beta, so it is added at the exact version this was built on.

## Usage

```tsx
import { RangeSlider } from '@/components/liquid-glass/controls/RangeSlider'

const [volume, setVolume] = useState(60)

<RangeSlider label="Volume" value={volume} onChange={setVolume} />
```

Drag the glass, or press the track to bring it there. While held, the pill swells into a clear lens that bends the track and the fill beneath it, and squashes and stretches with its speed; released, it springs back to the small pill.

## Examples

### Colours

```tsx
import { RangeSlider } from '@/components/liquid-glass/controls/RangeSlider'

// `color` is the filled part of the track. Without it the slider is the kit's blue.
export default function Demo() {
  return (
    <div className="flex w-full max-w-sm flex-col gap-8">
      <RangeSlider label="Blue" value={30} />
      <RangeSlider label="Green" color="#34c759" value={45} />
      <RangeSlider label="Orange" color="#ff9500" value={60} />
      <RangeSlider label="Pink" color="#ff2d55" value={75} />
    </div>
  )
}
```

`color` is the filled part of the track; without it the slider is the kit's blue. The thumb stays white at rest and clear glass while held.

## API reference

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value` | `number` | `50` | Current value. |
| `onChange` | `(value: number) => void` | — | Called with the new value. |
| `min / max / step` | `number` | `0 / 100 / 1` | The range and its step. |
| `label` | `string` | `'Volume'` | Label above the track; an empty string hides it. |
| `ariaLabel` | `string` | — | Its name for a screen reader where none is shown (`label=""`). |
| `disabled` | `boolean` | `false` | It cannot be moved, and is dimmed. A disabled Field or fieldset does it too. |
| `name` | `string` | — | Submits the value under this name with the form around it. |
| `showValue` | `boolean` | `true` | Shows the value next to the label. Its digits roll to the new value on drums (GlassCounter, in `glass-counter.tsx`), the way the value went. |
| `size` | `'sm' \| 'md' \| 'lg' \| 'xl'` | `'md'` | Track height 8, 12, 18 or 26 px; the glass scales with it. |
| `startIcon / endIcon` | `IconName \| 'none'` | `'none'` | Icons at either end of the track. |
| `color` | `string` | `'#3291FF'` | The filled part of the track: a hex, `rgb()` or named colour, not a CSS variable. |
| `theme` | `'light' \| 'dark'` | — | Overrides the page theme for this slider. |
| `restFrost` | `number` | `1` | The thumb at rest: 1 = a white pill, 0 = clear glass. Held, it is always clear glass. |
| `lensScale` | `number` | `1` | Size of the lens while held: 1 is the full lens, down to 0.57, where it is no taller than the thumb at rest. Its optics shrink with it. |
| `refraction` | `number` | `37` | How far the lens bends what lies beneath. |
| `dispersion / rimIntensity / magnification` | `number` | `0.12 / 0.55 / 0` | Colour fringing, rim light and zoom of the lens. |
| `motionStretch / motionSmoothing` | `number` | `3 / 30` | Squash and stretch with speed; how tightly the glass follows. |
| `pressSpeed / pressBounce` | `number` | `16 / 0.4` | The spring that opens and closes the lens. |

## Accessibility

- A native range input does the work: arrow keys, Home, End and Page Up / Down, and screen readers announce the value.
- The `label` names the input.
- With reduced motion the glass follows without springs.
- Without WebGL2 it is a plain track with a white thumb.

Source: https://liquidglass.onemorethink.dev/docs/slider

# GlassKnob

> A value that is turned rather than slid: a disc of clear glass in a ring that fills as it goes round. Held, the disc swells over the ring; at its ends it gives a little and comes back.

```tsx
import { useState } from 'react'

import { GlassKnob } from '@/components/liquid-glass/glass-knob'

const COLS = 13
const ROWS = 7

/** 1 around the middle of the grid, falling to 0 at its edge. */
const fade = (col: number, row: number) => {
  const distance = Math.hypot((col - (COLS - 1) / 2) / (COLS / 2), (row - (ROWS - 1) / 2) / (ROWS / 2))
  return Math.min(1, Math.max(0, (1 - distance) / 0.45))
}

// Hold the disc and drag up or down: it swells over its ring, whose colour runs along inside its rim, and
// turns. Go past an end and it gives a little, then comes back. Shift makes it ten times finer, and a
// double press puts back 40.
// Behind it, only the Press demo's fine grid on the page's own colour, centred on the knob: plain DOM,
// every cell draws its own top and left line, fainter towards the edge.
export default function Demo() {
  const [volume, setVolume] = useState(40)
  return (
    <div className="relative isolate flex h-[18rem] w-full max-w-xl items-center justify-center">
      <div aria-hidden className="absolute top-1/2 left-1/2 -z-10 grid -translate-x-1/2 -translate-y-1/2 grid-cols-[repeat(13,40px)]">
        {Array.from({ length: COLS * ROWS }, (_, i) => (
          <span key={i} className="relative size-10" style={{ opacity: fade(i % COLS, Math.floor(i / COLS)) }}>
            <span className="absolute inset-x-0 top-0 h-px bg-black/10 dark:bg-white/10" />
            <span className="absolute inset-y-0 left-0 w-px bg-black/10 dark:bg-white/10" />
          </span>
        ))}
      </div>
      <GlassKnob size="lg" aria-label="Volume" value={volume} defaultValue={40} onValueChange={setVolume} />
    </div>
  )
}
```

**Use it for**

- Many values side by side, where sliders would fill the screen: a mixer, the settings of an effect.
- Something that is turned in life too: a volume, an oven, a thermostat.
- A few fixed places round a dial (`marks`).

**Not for**

- A single value with room for a track: use Slider, which shows where it can go and is easier to aim.
- An exact number that people know: use Number Input.
- How far something has come: use Progress.

```bash
npx shadcn@4.24.1 add https://liquidglass.onemorethink.dev/r/knob.json
```

> Knob is drawn by the renderer of Slider, Switch and Checkbox, in plain WebGL2. The behaviour (the keys, the label, screen-reader gestures, the input a form reads and its reset) comes from UI SDK's Slider, so Knob needs `@ui-sdk/core` and `@ui-sdk/react`. The install command adds them at the exact version this was built on: UI SDK is in beta and its API may still change.

## Usage

```tsx
import { GlassKnob } from '@/components/liquid-glass/glass-knob'

const [gain, setGain] = useState(40)

<GlassKnob label="Gain" value={gain} defaultValue={40} onValueChange={setGain} />
```

Drag up for more and down for less: 200 px are all of the way, and with Shift ten times as many. A double press goes back to `defaultValue`, a mouse press on the ring goes there, and the wheel turns it while it has the focus. With `gesture="around"` the hand goes round the middle, as on a dial.

## Examples

### Marks, turned round

```tsx
import { useState } from 'react'

import { GlassKnob } from '@/components/liquid-glass/glass-knob'

const speeds = ['Off', 'Low', 'Mid', 'High']

// Turn these round, as in life (`gesture="around"`). The oven clicks into the three heats it is used at,
// with a small nudge, and stops at any other in between; the fan has four places and no more, and
// `format` writes their names.
export default function Demo() {
  const [heat, setHeat] = useState(180)
  const [fan, setFan] = useState(1)
  return (
    <div className="flex flex-wrap items-start justify-center gap-x-12 gap-y-8">
      <GlassKnob size="lg" label="Oven" gesture="around" min={50} max={250} step={5} marks={[100, 180, 220]} format={(value) => `${value}°`} color="#ff8d28" value={heat} onValueChange={setHeat} />
      <GlassKnob size="lg" label="Fan" gesture="around" min={0} max={3} marks={[0, 1, 2, 3]} format={(value) => speeds[value]} value={fan} onValueChange={setFan} />
    </div>
  )
}
```

Near one of its `marks` the disc goes there and gives a small nudge, and it takes a little more to leave. `format` writes the value, in the middle and for a screen reader: `Intl.NumberFormat` options, or a function. The small disc has room for about four letters.

### Side by side

```tsx
import { useState } from 'react'

import { GlassKnob } from '@/components/liquid-glass/glass-knob'

const start = { gain: 62, bass: 45, mid: 50, treble: 55, echo: 20 }
const knobs = [
  { key: 'gain', label: 'Gain' },
  { key: 'bass', label: 'Bass' },
  { key: 'mid', label: 'Mid' },
  { key: 'treble', label: 'Treble' },
  { key: 'echo', label: 'Echo' },
] as const

// Many values side by side, where sliders would fill the screen. Press one and turn the wheel, or use the
// arrow keys and Tab. `onValueCommit` runs once a knob is let go: here it writes the last change down.
export default function Demo() {
  const [last, setLast] = useState('Nothing changed yet')
  return (
    <div className="flex w-full max-w-lg flex-col gap-5 rounded-[20px] border border-black/10 bg-white p-6 dark:border-white/12 dark:bg-[#1c1d20]">
      <div className="flex flex-wrap justify-center gap-x-6 gap-y-5">
        {knobs.map(({ key, label }) => (
          <GlassKnob key={key} size="sm" label={label} defaultValue={start[key]} onValueCommit={(value) => setLast(`${label} at ${value}`)} />
        ))}
      </div>
      <p aria-live="polite" className="text-center text-[13px] leading-5 text-neutral-600 dark:text-neutral-400">
        {last}
      </p>
    </div>
  )
}
```

`onValueChange` runs all the while it turns, `onValueCommit` once it is let go, a key comes up or the wheel rests: save there.

## API reference

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value` | `number` | — | The value (controlled). |
| `defaultValue` | `number` | `min` | The value at first, when the knob keeps it itself; what a double press and a form's reset go back to. Beside a `value` of yours it is for the double press. |
| `onValueChange` | `(value: number) => void` | — | Called with the new value, all the while it turns. |
| `onValueCommit` | `(value: number) => void` | — | Called once with the value it is left at. |
| `min / max / step` | `number` | `0 / 100 / 1` | The range and its step. |
| `marks` | `number[]` | — | Values it clicks into, each a dot on the ring. |
| `gesture` | `'vertical' \| 'around'` | `'vertical'` | Drag up and down, or round the middle. |
| `size` | `'sm' \| 'md' \| 'lg'` | `'md'` | A disc of 56, 80 or 112 px; with its ring 68, 96 or 132. |
| `format` | `NumberFormatOptions \| (value) => string` | — | How the value is written. |
| `locale` | `string` | — | The language of the figure. By default the page's. |
| `showValue` | `boolean` | `true` | The value in the middle, on drums that roll to it (GlassCounter). |
| `label` | `ReactNode` | — | Its name, under it. Without one, name it with an `aria-label` or a GlassField. |
| `color` | `string` | `'#3291FF'` | The filled part of the ring: a hex, `rgb()` or named colour, not a CSS variable. |
| `disabled / readOnly` | `boolean` | `false` | It cannot be turned; `disabled` dims it too. A disabled Field or fieldset does the same. |
| `name / form` | `string` | — | Sends the value with the form under this name; a GlassField's `name` does it too. |
| `className` | `string` | — | On the whole of it: its place. |

## Accessibility

- A native range input does the work, so nothing needs a drag: the arrow keys go a step, Page Up and Down and Shift with an arrow a tenth of the way, Home and End to the ends. Screen readers say the value as `format` writes it.
- The wheel turns it only while it has the focus and the pointer is on it; otherwise the page scrolls.
- On a touch screen the page does not scroll under a finger that turns it: leave room beside the knobs.
- With reduced motion it follows at once, and neither gives at its ends nor nudges. Without WebGL2 it is a plain white disc in the same ring.

Source: https://liquidglass.onemorethink.dev/docs/knob

# GlassColorPicker

> A colour chosen by hand: a button that shows it, and a pane with the area, the hue and the opacity, whose thumbs are drops of clear glass that show the colour under them larger.

```tsx
import { GlassColorPicker } from '@/components/liquid-glass/glass-color-picker'
import { GlassField, GlassFieldLabel } from '@/components/liquid-glass/glass-field'

const swatches = [
  { value: '#ff383c', label: 'Red' },
  { value: '#ff8d28', label: 'Orange' },
  { value: '#ffcc00', label: 'Yellow' },
  { value: '#34c759', label: 'Green' },
  { value: '#00c3d0', label: 'Teal' },
  { value: '#0088ff', label: 'Blue' },
  { value: '#6155f5', label: 'Indigo' },
  { value: '#ff2d55', label: 'Pink' },
]

const COLS = 13
const ROWS = 7

/** 1 around the middle of the grid, falling to 0 at its edge. */
const fade = (col: number, row: number) => {
  const distance = Math.hypot((col - (COLS - 1) / 2) / (COLS / 2), (row - (ROWS - 1) / 2) / (ROWS / 2))
  return Math.min(1, Math.max(0, (1 - distance) / 0.45))
}

// Press the button: the pane swells out of it. Drag the drop over the colours: it is clear glass, and
// shows the one under it larger. The button at the end of the field writes the same colour as hex, rgb or
// hsl. Behind it, only the Press demo's fine grid on the page's own colour, centred on the button: plain
// DOM, every cell draws its own top and left line, fainter towards the edge.
export default function Demo() {
  return (
    <div className="flex h-[31rem] w-full max-w-xl justify-center pt-20">
      <div className="relative isolate h-fit w-68 max-w-full">
        <div aria-hidden className="absolute top-[calc(50%+14px)] left-1/2 -z-10 grid -translate-x-1/2 -translate-y-1/2 grid-cols-[repeat(13,40px)]">
          {Array.from({ length: COLS * ROWS }, (_, i) => (
            <span key={i} className="relative size-10" style={{ opacity: fade(i % COLS, Math.floor(i / COLS)) }}>
              <span className="absolute inset-x-0 top-0 h-px bg-black/10 dark:bg-white/10" />
              <span className="absolute inset-y-0 left-0 w-px bg-black/10 dark:bg-white/10" />
            </span>
          ))}
        </div>
        <GlassField name="color">
          <GlassFieldLabel>Colour of the label</GlassFieldLabel>
          <GlassColorPicker size="lg" defaultValue="#6155f5" swatches={swatches} className="w-full" />
        </GlassField>
      </div>
    </div>
  )
}
```

**Use it for**

- Any colour will do: a label, a brand, a drawing, a chart.
- Somebody has the code of a colour and wants to paste it.

**Not for**

- Only a few colours are allowed: use Radio Group, or Select with their names.
- One value on a scale, like the brightness of a lamp: use Slider.

```bash
npx shadcn@4.24.1 add https://liquidglass.onemorethink.dev/r/color-picker.json
```

> The behaviour (the drag, the keys on each axis, the pipette, the swatches, the pane, the form, ARIA) comes from UI SDK's Color Picker and Popover, so Color Picker needs `@ui-sdk/core` and `@ui-sdk/react`. The install command adds them at the exact version this was built on: UI SDK is in beta and its API may still change.

## Usage

```tsx
import { GlassColorPicker } from '@/components/liquid-glass/glass-color-picker'

const [color, setColor] = useState('#1e6ef4')

<GlassColorPicker
  aria-label="Label colour"
  value={color}
  onValueChange={setColor}
  swatches={['#ff383c', '#ffcc00', { value: '#34c759', label: 'Grass' }]}
/>
```

Give it any CSS colour; it answers in hex, `#1e6ef4`, or `#1e6ef4cc` when the colour is not opaque. The field in the pane writes the same colour as hex, rgb or hsl, and takes whatever is pasted into it: a name, `oklch(…)`, or bare numbers. To keep it in another form, use `formatColor(parseColor(color)!, 'oklch')` of `@ui-sdk/react/color`.

## Examples

### The pane alone

```tsx
import { contrastRatio, parseColor } from '@ui-sdk/react/color'
import { useState } from 'react'

import { GlassColorPanel } from '@/components/liquid-glass/glass-color-picker'

/** Black or white, whichever is easier to read on the colour. */
const inkOn = (color: string) => (contrastRatio(parseColor(color)!, parseColor('#fff')!) >= 4.5 ? '#fff' : '#000')

// GlassColorPanel is the pane alone, always open. `onValueChange` runs while the drop moves, so the tag
// takes each colour on the way. With `alpha={false}` the value is always six digits.
export default function Demo() {
  const [color, setColor] = useState('#0a7a5a')
  return (
    <div className="flex w-full max-w-xl flex-col items-center justify-center gap-8 sm:flex-row sm:gap-12">
      <div className="flex h-60 w-40 flex-col items-center justify-between rounded-3xl px-5 pt-5 pb-6" style={{ backgroundColor: color, color: inkOn(color) }}>
        <span aria-hidden className="size-6 rounded-full bg-stage" />
        <span className="flex flex-col items-center gap-1">
          <span className="text-3xl font-semibold tracking-tight">TBS</span>
          <span className="text-sm font-medium">Tbilisi</span>
        </span>
        <span className="text-[13px] font-medium">Ines Carvalho</span>
      </div>
      <GlassColorPanel aria-label="Colour of the tag" alpha={false} value={color} onValueChange={setColor} />
    </div>
  )
}
```

GlassColorPanel is the same pane, always open in the page, for an editor or a sidebar. `onValueChange` runs all the while a drop moves, so what it colours changes with it. `alpha={false}` takes the opacity away.

### In a row of settings

```tsx
import { useState } from 'react'

import { GlassColorPicker } from '@/components/liquid-glass/glass-color-picker'
import { GlassField, GlassFieldLabel } from '@/components/liquid-glass/glass-field'

const parts = [
  { name: 'paper', label: 'Paper', at: '#fdf3e1' },
  { name: 'ribbon', label: 'Ribbon', at: '#ff8d28' },
  { name: 'ink', label: 'Ink', at: '#40231a' },
]

// `showValue={false}` leaves only the disc, for a row of settings. `onValueCommit` runs once a drop is let
// go: here it writes when the card was last saved. Each colour goes with the form under its field's name.
export default function Demo() {
  const [colors, setColors] = useState<Record<string, string>>(Object.fromEntries(parts.map(({ name, at }) => [name, at])))
  const [saved, setSaved] = useState(0)
  return (
    <form className="flex w-full max-w-lg flex-col items-center gap-8 sm:flex-row sm:gap-12">
      <div className="relative flex h-48 w-64 shrink-0 flex-col items-center justify-center gap-1 overflow-hidden rounded-3xl" style={{ backgroundColor: colors.paper, color: colors.ink }}>
        <span aria-hidden className="absolute inset-y-0 start-8 w-4" style={{ backgroundColor: colors.ribbon }} />
        <span className="ps-8 text-xl font-semibold">Mei turns forty</span>
        <span className="ps-8 text-sm font-medium">Saturday, 7 pm</span>
      </div>
      <div className="flex w-full max-w-56 flex-col gap-3">
        {parts.map(({ name, label }) => (
          <GlassField key={name} name={name} orientation="horizontal">
            <GlassFieldLabel>{label}</GlassFieldLabel>
            <GlassColorPicker showValue={false} chooseLabel={label} value={colors[name]} onValueChange={(next) => setColors((all) => ({ ...all, [name]: next }))} onValueCommit={() => setSaved((n) => n + 1)} />
          </GlassField>
        ))}
        <p aria-live="polite" className="text-[13px] text-neutral-600 dark:text-neutral-400">
          {saved ? `Saved, ${saved === 1 ? 'once' : `${saved} times`}` : 'Nothing changed yet'}
        </p>
      </div>
    </form>
  )
}
```

With `showValue={false}` the button is only the disc. `onValueCommit` runs once, when a drop is let go or a colour is taken: save there, not on every step of a drag.

## API reference

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value` | `string` | — | The colour, in any CSS form (controlled). |
| `defaultValue` | `string` | `'#0088ff'` | The colour at first, when the picker keeps it itself; a form's reset goes back to it. |
| `onValueChange` | `(value: string) => void` | — | Called with the new colour, in hex, all the while it changes. |
| `onValueCommit` | `(value: string) => void` | — | Called once a drop is let go, a key pressed, a swatch or a written colour taken. |
| `alpha` | `boolean` | `true` | Whether the colour can be less than opaque. `false`: no second track, and always six digits. |
| `swatches` | `(string \| { value; label })[]` | — | Colours of your own, under the field. Without a `label` a screen reader hears a few English words that describe the colour. |
| `format` | `'hex' \| 'rgb' \| 'hsl'` | `'hex'` | How the field writes the colour at first; its button changes it. The value stays hex. |
| `disabled` | `boolean` | `false` | Dimmed and not interactive. |
| `readOnly` | `boolean` | `false` | It can be read and copied, and not changed. |
| `name` | `string` | — | Submits the colour with the form under this name; a GlassField's `name` does it too. |
| `form` | `string` | — | The id of a form elsewhere on the page. |
| `areaLabel / hueLabel / alphaLabel` | `string` | `'Saturation and brightness' / 'Hue' / 'Opacity'` | The accessible names of the three drops. |
| `valueLabel / formatLabel` | `string` | `'Color' / 'Format'` | The accessible names of the field and of the button at its end. |
| `pickLabel / swatchesLabel` | `string` | `'Pick from the screen' / 'Swatches'` | The accessible names of the pipette and of your own colours. |
| `GlassColorPicker size` | `'sm' \| 'md' \| 'lg'` | `'md'` | 32, 40 or 48 px tall, as Input. |
| `GlassColorPicker showValue` | `boolean` | `true` | Writes the colour beside its disc; without it the button is a disc itself. |
| `GlassColorPicker chooseLabel` | `string` | `'Choose a color'` | The accessible name of the button, with the colour after it, and of the pane, where no `aria-label` says it. |
| `GlassColorPicker open / defaultOpen / onOpenChange` | `boolean / boolean / (open) => void` | — | Whether the pane is open: yours to control, or only at first. |
| `GlassColorPicker surface` | `'hybrid' \| 'liquid' \| 'frosted'` | `'hybrid'` | Which glass the button is made of. |
| `GlassColorPicker tempo` | `'default' \| 'quick'` | — | `quick`: it opens in 250 ms and shuts in 200. |
| `className` | `string` | — | On the button, or on the pane of GlassColorPanel: its width, its corners, its place. |

## Accessibility

- Each drop is a slider with a name and a value. Arrow keys move it by one, with Shift by ten; Page Up and Page Down go a tenth of the way, Home and End to the ends. On the area, left and right change the saturation, up and down the brightness.
- In the field Enter takes what is written and Escape puts the old colour back. What is no colour shakes the field and is put back too.
- Escape shuts the pane and the focus returns to the button, whose name says the colour.
- The pipette is there only where the browser has one (Chrome and Edge on a computer). A colour is never the only sign of something: write its name beside what it marks.
- With reduced motion the drops are where they belong at once. Without WebGL2 they are plain rings and the pane is frosted.

Source: https://liquidglass.onemorethink.dev/docs/color-picker

# GlassRating

> A row of stars, given by hand or shown. They fill up to the pointer; the one you press swells on a spring while a soft light runs over the ones before it.

```tsx
import { useState } from 'react'

import { GlassRating } from '@/components/liquid-glass/glass-rating'

const words = ['Tap a star', 'Would not go again', 'Not for me', 'It was fine', 'Very good', 'One of the best']

// Move along the stars and they fill up to the pointer. Press one: it swells and settles, and a light
// runs over the ones before it. Press the same one again to take the score away. With the keyboard, Tab
// goes to the row and the arrow keys give a star more or less.
export default function Demo() {
  const [stars, setStars] = useState<number | null>(4)
  return (
    <div className="flex flex-col items-center gap-3">
      <span className="text-[17px] font-semibold text-neutral-900 dark:text-white">How was the night train?</span>
      <GlassRating size="lg" aria-label="The night train" value={stars} onValueChange={setStars} />
      <span aria-live="polite" className="text-sm text-neutral-600 dark:text-neutral-400">
        {words[stars ?? 0]}
      </span>
    </div>
  )
}
```

**Use it for**

- Asking how good something was: a meal, a ride, an answer.
- Showing what many people gave it, beside its name.

**Not for**

- A value on a scale that is no judgement, like a volume: use Slider.
- Yes or no, liked or not: use a Button that stays down, or Switch.
- How far something has come: use Progress.

```bash
npx shadcn@4.24.1 add https://liquidglass.onemorethink.dev/r/rating.json
```

> The behaviour (a radio for each star or half star, the arrow keys, the form, ARIA) comes from UI SDK's Rating, so Rating needs `@ui-sdk/core` and `@ui-sdk/react`. The install command adds them at the exact version this was built on: UI SDK is in beta and its API may still change.

## Usage

```tsx
import { GlassRating } from '@/components/liquid-glass/glass-rating'

const [stars, setStars] = useState<number | null>(null)

<GlassRating aria-label="Your rating" value={stars} onValueChange={setStars} />
<GlassRating readOnly value={4.3} count={128} />
```

The value is a number, or `null` while there is none. The same star pressed again takes the score away; `clearable={false}` keeps it. It is plain and not glass, since it is mostly read.

## Examples

### Shown in a list

```tsx
import { GlassRating } from '@/components/liquid-glass/glass-rating'

const hotels = [
  { name: 'Hotel Aurora', place: 'By the old harbour', stars: 4.3, count: 128 },
  { name: 'The Linden', place: 'Two streets from the station', stars: 3.8, count: 2041 },
  { name: 'Casa Mirto', place: 'Up on the hill', stars: 4.9, count: 36 },
]

// `readOnly` shows any score to its last fraction, and is one image to a screen reader. `count` writes
// the figure and how many have rated after the stars, in the language of the page.
export default function Demo() {
  return (
    <ul className="w-full max-w-md divide-y divide-black/10 rounded-[20px] border border-black/10 bg-white px-5 dark:divide-white/12 dark:border-white/12 dark:bg-[#1c1d20]">
      {hotels.map(({ name, place, stars, count }) => (
        <li key={name} className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1.5 py-4">
          <span className="flex flex-col">
            <span className="text-[15px] font-medium text-neutral-900 dark:text-white">{name}</span>
            <span className="text-[13px] text-neutral-600 dark:text-neutral-400">{place}</span>
          </span>
          <GlassRating readOnly size="sm" value={stars} count={count} />
        </li>
      ))}
    </ul>
  )
}
```

With `readOnly` it shows any score to its last fraction. `count` writes the figure and how many have rated after it, as the language of the page writes numbers.

### Halves, hearts and a form

```tsx
import { FavouriteIcon } from '@hugeicons/core-free-icons'
import { HugeiconsIcon } from '@hugeicons/react'
import { useState } from 'react'

import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassField, GlassFieldError, GlassFieldHint, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { GlassRating } from '@/components/liquid-glass/glass-rating'

// In a GlassField each row is named by its label. `allowHalf` splits a star in two, `icon` and `tone` make
// it something else, and one that is `required` keeps the form until it has a score: press Send at once.
export default function Demo() {
  const [sent, setSent] = useState('')
  return (
    <form
      className="flex w-72 max-w-full flex-col gap-6"
      onSubmit={(event) => {
        event.preventDefault()
        const data = new FormData(event.currentTarget)
        setSent(`Food ${data.get('food')}, service ${data.get('service') ?? 'none'}, again ${data.get('again') ?? 'none'}`)
      }}
    >
      <GlassField name="food">
        <GlassFieldLabel>The food</GlassFieldLabel>
        <GlassRating required />
        <GlassFieldError match="valueMissing">Give it a star or more.</GlassFieldError>
      </GlassField>
      <GlassField name="service">
        <GlassFieldLabel>The service</GlassFieldLabel>
        <GlassRating allowHalf defaultValue={3.5} />
        <GlassFieldHint>Half a star counts too.</GlassFieldHint>
      </GlassField>
      <GlassField name="again">
        <GlassFieldLabel>Would you come again?</GlassFieldLabel>
        <GlassRating max={3} tone="red" icon={<HugeiconsIcon icon={FavouriteIcon} />} valueLabel={(value, max) => `${value} of ${max} hearts`} />
      </GlassField>
      <div className="flex min-h-10 items-center justify-between gap-4">
        <span aria-live="polite" className="text-[13px] text-neutral-600 dark:text-neutral-400">
          {sent}
        </span>
        <GlassButton type="submit" material="tinted" className="bg-[#007AFF] text-white dark:bg-[#0A84FF]">
          Send
        </GlassButton>
      </div>
    </form>
  )
}
```

In a GlassField the label names the row and a missing score is said under it. `icon` takes any svg that is drawn in the text's colour: an outline where the row is empty, filled with the `tone` where it is full.

## API reference

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value` | `number \| null` | — | The score (controlled). `null`: none yet. |
| `defaultValue` | `number \| null` | `null` | The score at first, when the row keeps it itself. |
| `onValueChange` | `(value: number \| null) => void` | — | Called with the new score, or `null` when it is taken away. |
| `max` | `number` | `5` | How many stars there are. |
| `allowHalf` | `boolean` | `false` | A press on the first half of a star gives half of it. |
| `clearable` | `boolean` | `true, false when required` | The same star pressed again takes the score away. |
| `readOnly` | `boolean` | `false` | Only shows the score. |
| `count` | `number` | — | How many have rated: writes `4.3 (128)` after the stars. |
| `size` | `'sm' \| 'md' \| 'lg'` | `'md'` | Stars of 16, 24 or 32 px. |
| `icon` | `ReactNode` | — | An svg in place of the star. |
| `tone` | `'yellow' \| 'neutral' \| 'blue' \| 'green' \| 'orange' \| 'red'` | `'yellow'` | The colour of what is full. On a light page a darker line round it keeps it in sight. |
| `disabled` | `boolean` | `false` | Dimmed and not interactive. |
| `required` | `boolean` | `false` | The form is not sent without a score. |
| `name` | `string` | — | Submits the score with the form under this name; a GlassField's `name` does it too. |
| `form` | `string` | — | The id of a form elsewhere on the page. |
| `valueLabel` | `(value, max) => string` | `'4 of 5 stars'` | What a score is called, for each star and for a row that is only shown. |
| `countLabel` | `(count) => string` | `'128 ratings'` | What a screen reader says for `count`. |
| `className` | `string` | — | On the whole of it: its place, and the size of the figures. |
| `…` | `div props` | — | Every other native prop goes to the row: `aria-label`, `id`… |

## Accessibility

- To give a score it is a radio group: one tab stop, the arrow keys give a star (or half of one) more or less, and Space on the score you have takes it away. Name it with an `aria-label` or a GlassField's label.
- Shown, it is one image with the score as its name; an `aria-label` of yours is read before it.
- There is no gap between two stars to press into, and each reaches 10 px above and below itself. On a phone, take `md` or `lg`.
- With reduced motion no star swells and no light runs.

Source: https://liquidglass.onemorethink.dev/docs/rating

# Switch

> An on/off toggle whose knob swells into a clear lens while it crosses the track.

```tsx
import { useState } from 'react'

import { Switch } from '@/components/liquid-glass/controls/Switch'

export default function Demo() {
  const [on, setOn] = useState(true)
  return <Switch label="Notifications" description="Banners and sounds" checked={on} onChange={setOn} />
}
```

**Use it for**

- A setting that takes effect at once: Wi-Fi, notifications, dark mode.

**Not for**

- A choice that is saved later with a form: use Checkbox.
- More than two states: use Tabs.

```bash
npx shadcn@4.24.1 add https://liquidglass.onemorethink.dev/r/switch.json
```

## Usage

```tsx
import { Switch } from '@/components/liquid-glass/controls/Switch'

const [on, setOn] = useState(false)

<Switch label="Notifications" description="Banners and sounds" checked={on} onChange={setOn} />
```

Tap to flip, or hold the knob and drag it across. Needs UI SDK, like Slider.

## Examples

### Colours

```tsx
import { Switch } from '@/components/liquid-glass/controls/Switch'

// `color` is the track while on. Without it the switch is the kit's blue.
export default function Demo() {
  return (
    <div className="flex flex-col gap-5">
      <Switch label="Blue" checked />
      <Switch label="Green" color="#34c759" checked />
      <Switch label="Orange" color="#ff9500" checked />
      <Switch label="Pink" color="#ff2d55" checked />
    </div>
  )
}
```

`color` is the track while on; without it the switch is the kit's blue. The knob stays white. Without `onChange` a switch keeps its own state, starting from `checked`.

## API reference

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `checked` | `boolean` | `false` | On or off. |
| `onChange` | `(checked: boolean) => void` | — | Called with the new state. |
| `label` | `string` | `'Notifications'` | Text beside the switch; an empty string leaves the switch alone. |
| `description` | `string` | — | A second, quieter line under the label. |
| `name` | `string` | — | Submits with the form around it under this name. |
| `labelSide` | `'left' \| 'right'` | `'right'` | Which side the label sits on. |
| `size` | `'sm' \| 'md' \| 'lg'` | `'md'` | Track height 22, 28 or 36 px. |
| `color` | `string` | `'#3291FF'` | The track while on: a hex, `rgb()` or named colour, not a CSS variable. |
| `theme` | `'light' \| 'dark'` | — | Overrides the page theme for this switch. |
| `disabled` | `boolean` | `false` | Dimmed and not interactive. |
| `lensScale` | `number` | `1.55` | Size of the travelling lens relative to the resting knob. |
| `refraction / knobBounce` | `number` | `26 / 0.3` | How far the lens bends the track; how much the knob overshoots. |

## Accessibility

- A `<button role="switch">` with `aria-checked`: Space and Enter flip it.
- The `label` is a real `<label>` tied to the button.
- With reduced motion the knob simply jumps.
- Without WebGL2 it is a plain track with a white knob.

Source: https://liquidglass.onemorethink.dev/docs/switch

# Checkbox

> A checkbox under a cap of clear glass: the box and its mark are always seen through the lens.

```tsx
import { useState } from 'react'

import { Checkbox } from '@/components/liquid-glass/controls/Checkbox'

export default function Demo() {
  const [remember, setRemember] = useState(true)
  return (
    <div className="flex flex-col gap-4">
      <Checkbox label="Remember this device" checked={remember} onChange={setRemember} />
      <Checkbox label="Circle" shape="circle" checked={false} />
    </div>
  )
}
```

**Use it for**

- Choosing any number of items in a list or a form.
- Agreeing to something that is submitted later.

**Not for**

- A setting that takes effect at once: use Switch.
- One choice out of several: use Radio Group.

```bash
npx shadcn@4.24.1 add https://liquidglass.onemorethink.dev/r/checkbox.json
```

## Usage

```tsx
import { Checkbox } from '@/components/liquid-glass/controls/Checkbox'

const [remember, setRemember] = useState(true)

<Checkbox label="Remember this device" checked={remember} onChange={setRemember} />
```

The glass cap is there at rest, not only while pressed. Needs UI SDK, like Slider.

## Examples

### Colours

```tsx
import { Checkbox } from '@/components/liquid-glass/controls/Checkbox'

// `color` is the box while checked. Without it the checkbox is the kit's blue.
export default function Demo() {
  return (
    <div className="flex flex-col gap-5">
      <Checkbox label="Blue" />
      <Checkbox label="Green" color="#34c759" />
      <Checkbox label="Orange" color="#ff9500" />
      <Checkbox label="Pink" color="#ff2d55" />
    </div>
  )
}
```

`color` is the box while checked; without it the checkbox is the kit's blue. The mark stays white.

## API reference

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `checked` | `boolean` | `true` | Checked or not. |
| `onChange` | `(checked: boolean) => void` | — | Called with the new state. |
| `label` | `string` | `'Remember this device'` | Text beside the box; an empty string leaves the box alone. |
| `description` | `string` | — | A second, quieter line under the label. |
| `name` | `string` | — | Submits with the form around it under this name. |
| `shape` | `'rounded' \| 'circle'` | `'rounded'` | A rounded square or a circle. |
| `size` | `'sm' \| 'md' \| 'lg'` | `'md'` | Box size 18, 22 or 28 px. |
| `color` | `string` | `'#3291FF'` | The box while checked: a hex, `rgb()` or named colour, not a CSS variable. |
| `theme` | `'light' \| 'dark'` | — | Overrides the page theme for this checkbox. |
| `disabled` | `boolean` | `false` | Dimmed and not interactive. |
| `swell` | `number` | `1.18` | How much the cap grows while pressed. |

## Accessibility

- A `<button role="checkbox">` with `aria-checked`: Space toggles it.
- The `label` is a real `<label>` tied to the button.
- With reduced motion the mark and the cap change without springs.
- Without WebGL2 it is a plain box with its mark.

Source: https://liquidglass.onemorethink.dev/docs/checkbox

# RadioGroup

> One answer out of a few, all of them in view. Each option is a round well under a cap of clear glass; choose one and its dot grows in as the last one's goes.

```tsx
import { useState } from 'react'

import { RadioGroup } from '@/components/liquid-glass/controls/RadioGroup'

export default function Demo() {
  const [plan, setPlan] = useState('pro')
  return (
    <RadioGroup
      label="Plan"
      value={plan}
      onChange={setPlan}
      options={[
        { value: 'free', label: 'Free', description: 'For personal projects' },
        { value: 'pro', label: 'Pro', description: 'For a small team' },
        { value: 'studio', label: 'Studio', description: 'For everyone you work with' },
      ]}
    />
  )
}
```

**Use it for**

- One answer out of two to six, each worth reading before choosing.
- A choice that is submitted with a form: a plan, a delivery, a way to pay.

**Not for**

- Any number of answers: use Checkbox.
- Switching the view beside it at once: use Tabs.
- A long list, or no room for one: use Select.

```bash
npx shadcn@4.24.1 add https://liquidglass.onemorethink.dev/r/radio-group.json
```

## Usage

```tsx
import { RadioGroup } from '@/components/liquid-glass/controls/RadioGroup'

const [plan, setPlan] = useState('pro')

<RadioGroup
  label="Plan"
  value={plan}
  onChange={setPlan}
  options={[
    { value: 'free', label: 'Free', description: 'For personal projects' },
    { value: 'pro', label: 'Pro', description: 'For a small team' },
  ]}
/>
```

Needs UI SDK (`@ui-sdk/core` and `@ui-sdk/react`), like Checkbox; the install command adds it at the exact version this was built on.

## Examples

### In a row, in a colour

```tsx
import { RadioGroup } from '@/components/liquid-glass/controls/RadioGroup'

// Short answers stand in a row; `color` is the chosen one's well. Without it the group is the kit's blue.
export default function Demo() {
  return (
    <div className="flex flex-col gap-7">
      <RadioGroup
        label="Repeat"
        direction="horizontal"
        color="#34c759"
        value="weekly"
        options={[
          { value: 'daily', label: 'Daily' },
          { value: 'weekly', label: 'Weekly' },
          { value: 'monthly', label: 'Monthly' },
        ]}
      />
      <RadioGroup
        label="Delivery"
        direction="horizontal"
        color="#ff9500"
        value="standard"
        options={[
          { value: 'standard', label: 'Standard' },
          { value: 'express', label: 'Express' },
          { value: 'pickup', label: 'Pickup', disabled: true },
        ]}
      />
    </div>
  )
}
```

Short answers stand side by side with `direction="horizontal"`. `color` is the chosen one's well; the dot stays white.

## API reference

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `options` | `{ value, label, description?, disabled? }[]` | — | The answers, in reading order. |
| `value` | `string` | `the first option` | The value of the chosen answer. |
| `onChange` | `(value: string) => void` | — | Called with the new value. |
| `label` | `string` | `'Appearance'` | Names the group, over its answers. An empty string leaves it out; name the group with `ariaLabel` then. |
| `ariaLabel` | `string` | — | The group's name for a screen reader where there is no `label`. |
| `direction` | `'vertical' \| 'horizontal'` | `'vertical'` | One under the other, or side by side. |
| `size` | `'sm' \| 'md' \| 'lg'` | `'md'` | Well size 18, 22 or 28 px, as Checkbox's. |
| `color` | `string` | `'#3291FF'` | The well of the chosen answer: a hex, `rgb()` or named colour, not a CSS variable. |
| `name` | `string` | — | Submits the value with the form around it under this name. |
| `disabled` | `boolean` | `false` | Blocks every answer; an option's own `disabled` blocks that one. |
| `swell` | `number` | `1.18` | How far the cap swells while pressed. |
| `theme` | `'light' \| 'dark'` | — | Overrides the page's theme for this one. |

## Accessibility

- A `radiogroup` named by its label, with one tab stop; the arrow keys move between the answers and choose.
- Each answer is a radio named by its text and described by its second line; pressing the text chooses it too.
- With reduced motion the dot is simply there, and without WebGL2 the wells are plain CSS.

Source: https://liquidglass.onemorethink.dev/docs/radio-group

# GlassChoiceCard

> A choice that needs explaining, as a card with a name, a few words, a price or a picture. All of it can be pressed, and the blue edge of the chosen one goes over from the card before it.

```tsx
import { GlassChoiceCard, GlassChoiceCardGroup } from '@/components/liquid-glass/glass-choice-card'

// Press anywhere on a card: its well swells, and the blue edge goes over to it from the card that was
// chosen before. The arrow keys do the same, one after the other.
export default function Demo() {
  return (
    <GlassChoiceCardGroup aria-label="Delivery" defaultValue="standard" className="max-w-2xl">
      <GlassChoiceCard value="standard" title="Standard" trailing="Free" description="With you on Thursday or Friday." />
      <GlassChoiceCard value="express" title="Express" trailing="$12" description="Tomorrow before noon, with a text on the way." />
      <GlassChoiceCard value="pickup" title="Pick up" trailing="Free" description="Today from five, at the shop on Kiacheli Street." />
    </GlassChoiceCardGroup>
  )
}
```

**Use it for**

- Two to six choices that people weigh against each other: a plan, a delivery, a room.
- A choice best made by its picture (`media`).
- Extras of which any number can be taken (`multiple`).

**Not for**

- Choices that a word or two explain: use Radio Group, or Checkbox.
- More than fit on a screen: use Select or Listbox.
- A card that opens something: use Card with a link in it.

```bash
npx shadcn@4.24.1 add https://liquidglass.onemorethink.dev/r/choice-card.json
```

> The behaviour (one tab stop and the arrow keys, or a checkbox for each card, the form, the ARIA) comes from UI SDK's Radio Group and Checkbox Group, so Choice Card needs `@ui-sdk/core` and `@ui-sdk/react`. The install command adds them at the exact version this was built on: UI SDK is in beta and its API may still change.

## Usage

```tsx
import { GlassChoiceCard, GlassChoiceCardGroup } from '@/components/liquid-glass/glass-choice-card'

<GlassChoiceCardGroup aria-label="Delivery" name="delivery" defaultValue="standard">
  <GlassChoiceCard value="standard" title="Standard" trailing="Free" description="5 to 7 days" />
  <GlassChoiceCard value="express" title="Express" trailing="$12" description="Tomorrow before noon" />
</GlassChoiceCardGroup>
```

The cards stand side by side, as many of 200 px as fit, and those of one row are as tall as each other. The well in the corner is Radio Group's and swells wherever the card is pressed. The cards are plain panels, since they are mostly read.

## Examples

### With a picture

```tsx
import { GlassChoiceCard, GlassChoiceCardGroup } from '@/components/liquid-glass/glass-choice-card'
import { GlassField, GlassFieldLabel } from '@/components/liquid-glass/glass-field'

const line = 'rounded-full bg-neutral-300 dark:bg-neutral-600'
const block = 'rounded-md bg-[#8ec5ff] dark:bg-[#1d4f86]'

const layouts = [
  {
    value: 'cover',
    title: 'Cover',
    description: 'One large picture first',
    picture: (
      <>
        <span className={`h-14 ${block}`} />
        <span className={`h-1.5 w-3/5 ${line}`} />
        <span className={`h-1.5 w-2/5 ${line}`} />
      </>
    ),
  },
  {
    value: 'columns',
    title: 'Columns',
    description: 'Text beside pictures',
    picture: (
      <span className="grid flex-1 grid-cols-2 gap-2">
        <span className="flex flex-col gap-2 pt-1">
          <span className={`h-1.5 ${line}`} />
          <span className={`h-1.5 w-4/5 ${line}`} />
          <span className={`h-1.5 ${line}`} />
          <span className={`h-1.5 w-3/5 ${line}`} />
        </span>
        <span className={block} />
      </span>
    ),
  },
  {
    value: 'grid',
    title: 'Grid',
    description: 'Many pictures, few words',
    picture: (
      <span className="grid flex-1 grid-cols-3 gap-2">
        {Array.from({ length: 6 }, (_, i) => (
          <span key={i} className={block} />
        ))}
      </span>
    ),
  },
]

// `media` is a picture over the words, from edge to edge: a photo, a drawing or, as here, a few plain
// shapes. The label of the field names the group.
export default function Demo() {
  return (
    <GlassField name="layout" className="max-w-2xl">
      <GlassFieldLabel>Start your journal with</GlassFieldLabel>
      <GlassChoiceCardGroup defaultValue="cover">
        {layouts.map(({ picture, ...layout }) => (
          <GlassChoiceCard key={layout.value} {...layout} media={<div className="flex h-28 flex-col gap-2 border-b border-black/10 bg-neutral-100 p-4 dark:border-white/12 dark:bg-neutral-800">{picture}</div>} />
        ))}
      </GlassChoiceCardGroup>
    </GlassField>
  )
}
```

`media` stands over the words, as wide as the card and cut to its corners: an `<img>`, or anything you draw. Give the pictures of a group one height. In a GlassField the label names the group.

### Any number of them

```tsx
import { useState } from 'react'

import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassChoiceCard, GlassChoiceCardGroup } from '@/components/liquid-glass/glass-choice-card'

const extras = [
  { value: 'guide', title: 'A guide', price: 90, description: 'All day, in English or Georgian.', parts: ['Up to six people', 'Knows the snow'] },
  { value: 'horse', title: 'A horse', price: 60, description: 'For the bags, or for tired legs.', parts: ['Carries 60 kg', 'With its owner'] },
  { value: 'lunch', title: 'Lunch at the hut', price: 18, description: 'Khachapuri, soup and tea at noon.', parts: ['Without meat too'] },
  { value: 'drone', title: 'A drone', price: 40, description: 'Not flying until the wind drops.', parts: ['Back on Saturday'], disabled: true },
]

// With `multiple` the wells are Checkbox's and every chosen card keeps an edge of its own: Tab goes from
// card to card, Space adds and takes away. What is in each is a list under the words (`children`).
export default function Demo() {
  const [chosen, setChosen] = useState<string[]>(['guide'])
  const total = extras.reduce((sum, { value, price }) => sum + (chosen.includes(value) ? price : 0), 0)
  return (
    <div className="flex w-full max-w-xl flex-col gap-4">
      <GlassChoiceCardGroup multiple aria-label="Extras for the walk" name="extras" value={chosen} onValueChange={setChosen}>
        {extras.map(({ value, title, price, description, parts, disabled }) => (
          <GlassChoiceCard key={value} value={value} title={title} trailing={`$${price}`} description={description} disabled={disabled}>
            <ul className="mt-3 list-disc space-y-1 ps-4 text-[13px] leading-5">
              {parts.map((part) => (
                <li key={part}>{part}</li>
              ))}
            </ul>
          </GlassChoiceCard>
        ))}
      </GlassChoiceCardGroup>
      <div className="flex items-center justify-between gap-4 ps-4">
        <span aria-live="polite" className="text-sm font-medium text-neutral-900 tabular-nums dark:text-white">
          ${total} more
        </span>
        <GlassButton material="tinted" className="bg-[#007AFF] text-white dark:bg-[#0A84FF]">
          Add to the trip
        </GlassButton>
      </div>
    </div>
  )
}
```

With `multiple` the wells are Checkbox's, each chosen card has an edge of its own, and the value is an array. `children` stand under the words. Something to press among them needs `className="relative z-1"`, which puts it above the label that covers the card.

### Over a picture

```tsx
import { useState } from 'react'

import { GlassChoiceCard, GlassChoiceCardGroup } from '@/components/liquid-glass/glass-choice-card'

const walks = [
  { value: 'dawn', title: 'At dawn', trailing: '05:40', description: 'Cold, and nobody else on the path.' },
  { value: 'dusk', title: 'At dusk', trailing: '19:20', description: 'Warm stones, and a lamp for the way back.' },
]

// `variant="glass"` for cards that lie over a picture, here a valley in plain shapes: the sun stands
// where it will at the hour that is chosen.
export default function Demo() {
  const [walk, setWalk] = useState<string | null>('dawn')
  const at = (value: string) => `absolute size-24 rounded-full transition-opacity duration-300 ${walk === value ? '' : 'opacity-0'}`
  return (
    <div className="relative isolate flex h-[26rem] w-full max-w-xl items-end overflow-hidden rounded-3xl bg-orange-200 p-5 dark:bg-indigo-950">
      <div aria-hidden className="absolute inset-0 -z-10">
        <span className={`top-16 left-12 bg-white dark:bg-orange-100 ${at('dawn')}`} />
        <span className={`top-20 right-14 bg-orange-500 dark:bg-orange-600 ${at('dusk')}`} />
        <span className="absolute -right-16 -bottom-40 size-[28rem] rounded-full bg-lime-600 dark:bg-lime-950" />
        <span className="absolute -bottom-56 -left-28 size-[30rem] rounded-full bg-emerald-700 dark:bg-emerald-950" />
        <span className="absolute right-24 bottom-52 h-12 w-3 rounded-full bg-emerald-900 dark:bg-emerald-800" />
        <span className="absolute right-16 bottom-48 h-16 w-4 rounded-full bg-emerald-900 dark:bg-emerald-800" />
      </div>
      <GlassChoiceCardGroup aria-label="When to walk" variant="glass" value={walk} onValueChange={setWalk}>
        {walks.map((one) => (
          <GlassChoiceCard key={one.value} {...one} />
        ))}
      </GlassChoiceCardGroup>
    </div>
  )
}
```

`variant="glass"` makes each card a pane of the glass that opens over the page. Keep it for a few cards that lie over something.

## API reference

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `GlassChoiceCardGroup value` | `string \| null, string[] with multiple` | — | What is chosen (controlled). `null`: nothing. |
| `GlassChoiceCardGroup defaultValue` | `as value` | — | What is chosen at first, and again when the form resets. By default nothing. |
| `GlassChoiceCardGroup onValueChange` | `(value) => void` | — | Called with the new value. |
| `GlassChoiceCardGroup multiple` | `boolean` | `false` | Any number can be chosen: the value is an array. |
| `GlassChoiceCardGroup variant` | `'plain' \| 'glass'` | `'plain'` | Panels on the page, or panes over what lies behind them. |
| `GlassChoiceCardGroup name / form` | `string` | — | Sends the value with the form under this name, one entry for each chosen card; a GlassField's `name` does it too. |
| `GlassChoiceCardGroup disabled / readOnly / required` | `boolean` | `false` | For the whole group, as on a native control. |
| `GlassChoiceCardGroup className` | `string` | — | On the grid: its columns (`grid-cols-1`), its `gap-*`, its width. |
| `GlassChoiceCard value` | `string` | — | What the value becomes. |
| `GlassChoiceCard title` | `ReactNode` | — | What it is called, and what a screen reader calls it. An icon can stand before the words. |
| `GlassChoiceCard description` | `ReactNode` | — | What the name cannot say. |
| `GlassChoiceCard trailing` | `ReactNode` | — | At the end of the title's line: a price, a time. |
| `GlassChoiceCard media` | `ReactNode` | — | A picture over the words, as wide as the card. |
| `GlassChoiceCard children` | `ReactNode` | — | Anything more, under the words. |
| `GlassChoiceCard disabled` | `boolean` | `false` | This one cannot be chosen. Say why in its `description`. |
| `GlassChoiceCard className` | `string` | — | On the card: its corners (`rounded-*`; the edge takes them too), its place in the grid. |

## Accessibility

- One choice is a radio group: one tab stop, and the arrow keys choose the next or the previous card, around the ends. With `multiple` every card is a checkbox: Tab goes from one to the next and Space ticks it.
- A card is named by its title and described by `trailing` and `description`. What stands in `children` is read as the page is.
- Name the group with an `aria-label` or a GlassField's label.
- With reduced motion the edge is on the other card at once. Without script the chosen card draws its own, and without WebGL2 the wells are plain.

Source: https://liquidglass.onemorethink.dev/docs/choice-card

# GlassField

> The words around one control: its name, a hint, and the message when its check fails, tied to it for a press and for a screen reader.

```tsx
import { useState } from 'react'

import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassField, GlassFieldError, GlassFieldHint, GlassFieldLabel, GlassFieldRow } from '@/components/liquid-glass/glass-field'
import { GlassInput } from '@/components/liquid-glass/glass-input'

const COLS = 13
const ROWS = 7

/** 1 around the middle of the grid, falling to 0 at its edge. */
const fade = (col: number, row: number) => {
  const distance = Math.hypot((col - (COLS - 1) / 2) / (COLS / 2), (row - (ROWS - 1) / 2) / (ROWS / 2))
  return Math.min(1, Math.max(0, (1 - distance) / 0.45))
}

// Press Continue with the fields empty: each one that is wrong shakes and says so under itself, and
// what is below makes room. Put it right and the message goes. The label, the hint and the message
// are tied to the input: a press on the label puts the caret in it.
// Behind them, only the Press demo's fine grid on the page's own colour: plain DOM, every cell
// draws its own top and left line, fainter towards the edge.
export default function Demo() {
  const [saved, setSaved] = useState(false)
  return (
    <div className="relative isolate flex min-h-[26rem] w-full max-w-xl items-center justify-center">
      <div aria-hidden className="absolute top-1/2 left-1/2 -z-10 grid -translate-x-1/2 -translate-y-1/2 grid-cols-[repeat(13,40px)]">
        {Array.from({ length: COLS * ROWS }, (_, i) => (
          <span key={i} className="relative size-10" style={{ opacity: fade(i % COLS, Math.floor(i / COLS)) }}>
            <span className="absolute inset-x-0 top-0 h-px bg-black/10 dark:bg-white/10" />
            <span className="absolute inset-y-0 left-0 w-px bg-black/10 dark:bg-white/10" />
          </span>
        ))}
      </div>
      <form
        className="flex w-full max-w-lg flex-col gap-5"
        onInput={() => setSaved(false)}
        onSubmit={(event) => {
          event.preventDefault()
          setSaved(true)
        }}
      >
        <GlassFieldRow>
          <GlassField name="first">
            <GlassFieldLabel>First name</GlassFieldLabel>
            <GlassInput required autoComplete="given-name" clearable={false} className="w-full" />
            <GlassFieldError match="valueMissing">Enter your first name.</GlassFieldError>
          </GlassField>
          <GlassField name="middle">
            <GlassFieldLabel optional="Optional">Middle name</GlassFieldLabel>
            <GlassInput autoComplete="additional-name" clearable={false} className="w-full" />
          </GlassField>
        </GlassFieldRow>
        <GlassField name="email">
          <GlassFieldLabel>Email</GlassFieldLabel>
          <GlassInput type="email" required autoComplete="email" placeholder="you@example.com" className="w-full" clearLabel="Clear email" />
          <GlassFieldHint>The boarding pass goes here.</GlassFieldHint>
          <GlassFieldError match="valueMissing">Enter your email address.</GlassFieldError>
          <GlassFieldError match="typeMismatch">Enter a whole email address.</GlassFieldError>
        </GlassField>
        <GlassButton type="submit" material="tinted" className="self-end bg-[#0088ff] text-white dark:bg-[#0091ff]">
          {saved ? 'Saved' : 'Continue'}
        </GlassButton>
      </form>
    </div>
  )
}
```

**Use it for**

- A label, a hint or an error for any control of the kit, or for an input of your own.
- A row of settings: the words at the start, a Switch or a Select at the end.
- Several fields under one name (`GlassFieldset`), or two side by side (`GlassFieldRow`).

**Not for**

- Sending the values, waiting for the answer and showing what the server said: put the fields in a Form.
- A few words about a button: use Tooltip.

```bash
npx shadcn@4.24.1 add https://liquidglass.onemorethink.dev/r/field.json
```

> The behaviour (which control the field is for, the ids, the ARIA, the browser's own checks and when a message shows) comes from UI SDK's Field, so Field needs `@ui-sdk/core` and `@ui-sdk/react`. The install command adds them at the exact version this was built on: UI SDK is in beta and its API may still change.

## Usage

```tsx
import { GlassField, GlassFieldError, GlassFieldHint, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { GlassInput } from '@/components/liquid-glass/glass-input'

<GlassField name="email">
  <GlassFieldLabel>Email</GlassFieldLabel>
  <GlassInput type="email" required className="w-full" />
  <GlassFieldHint>The boarding pass goes here.</GlassFieldHint>
  <GlassFieldError match="valueMissing">Enter your email address.</GlassFieldError>
  <GlassFieldError match="typeMismatch">Enter a whole email address.</GlassFieldError>
</GlassField>
```

The field finds the control in it by itself: Input, Textarea, Input Group, Number Input, Select, Date Reel, Switch, Checkbox, Radio Group, Slider or a plain `<input>`. Over a field of glass the words line up with the text in it; over a control with no body they begin where it does. The message is `GlassInputError`'s pill, with its motion, but here it stays until the value is right, and what is below moves down for it, so in a long form every message can be read.

## Examples

### Rows of settings

```tsx
import { GlassField, GlassFieldHint, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { GlassSelect } from '@/components/liquid-glass/glass-select'
import { Switch } from '@/components/liquid-glass/controls/Switch'

const people = [
  { value: 'everyone', label: 'Everyone' },
  { value: 'admins', label: 'Admins' },
  { value: 'nobody', label: 'Nobody' },
]

// Rows of settings: the words at the start, the control at the end. A press on a label flips its
// switch or goes to its list. The panel is plain: what is read is not glass, what is touched is.
export default function Demo() {
  return (
    <div className="w-full max-w-md divide-y divide-black/10 rounded-[20px] border border-black/10 bg-white px-5 dark:divide-white/15 dark:border-white/15 dark:bg-neutral-900">
      <GlassField orientation="horizontal" name="summary" className="py-4">
        <GlassFieldLabel>Weekly summary</GlassFieldLabel>
        <GlassFieldHint>Every Monday, at nine</GlassFieldHint>
        <Switch label="" checked />
      </GlassField>
      <GlassField orientation="horizontal" name="mentions" className="py-4">
        <GlassFieldLabel>Mentions</GlassFieldLabel>
        <GlassFieldHint>When someone writes your name</GlassFieldHint>
        <Switch label="" checked={false} />
      </GlassField>
      <GlassField orientation="horizontal" name="invite" className="py-4">
        <GlassFieldLabel>Who can invite</GlassFieldLabel>
        <GlassSelect label="Who can invite" options={people} defaultValue="admins" className="w-36!" />
      </GlassField>
      <GlassField orientation="horizontal" name="digest" disabled className="py-4">
        <GlassFieldLabel>Digest by post</GlassFieldLabel>
        <GlassFieldHint>Not where you live yet</GlassFieldHint>
        <Switch label="" checked={false} disabled />
      </GlassField>
    </div>
  )
}
```

`orientation="horizontal"` puts the label and the hint at the start and the control at the end, level with each other.

### A group under one name

```tsx
import { GlassField, GlassFieldHint, GlassFieldLabel, GlassFieldset, GlassFieldsetLegend } from '@/components/liquid-glass/glass-field'
import { Checkbox } from '@/components/liquid-glass/controls/Checkbox'
import { RadioGroup } from '@/components/liquid-glass/controls/RadioGroup'
import { RangeSlider } from '@/components/liquid-glass/controls/RangeSlider'

const speeds = [
  { value: 'day', label: 'Tomorrow, before noon' },
  { value: 'week', label: 'This week' },
]

// One group under one name, with a hint of its own. The kit's controls bring their labels
// themselves; in a field they leave the name to it (`label={null}`, `label=""`).
export default function Demo() {
  return (
    <GlassFieldset className="max-w-sm">
      <GlassFieldsetLegend>Delivery</GlassFieldsetLegend>
      <GlassFieldHint>To 14 Rua da Prata, Lisbon</GlassFieldHint>
      <GlassField name="speed">
        <GlassFieldLabel>Speed</GlassFieldLabel>
        <RadioGroup label={null} direction="horizontal" options={speeds} />
      </GlassField>
      <GlassField name="tip">
        <GlassFieldLabel optional="Optional">Tip for the driver, in euros</GlassFieldLabel>
        <RangeSlider label={null} value={2} max={10} />
      </GlassField>
      <GlassField name="neighbour">
        <Checkbox label="Leave it with a neighbour" checked={false} />
        <GlassFieldHint>Or we come back the next day.</GlassFieldHint>
      </GlassField>
    </GlassFieldset>
  )
}
```

A control that brings a label of its own leaves the name to the field: `label=""` on a Switch or a Checkbox, `label={null}` on a Radio Group or a Slider. A Select keeps its `label`, which only a screen reader meets here. A Checkbox may as well keep its own words beside it, and take only a hint and an error from the field.

## API reference

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `GlassField name` | `string` | — | The name the control submits under, and the one a Form's messages find the field by. |
| `GlassField orientation` | `'vertical' \| 'horizontal'` | `'vertical'` | The label over the control, or the words at the start and the control at the end. |
| `GlassField invalid` | `boolean` | — | Your own verdict: `true` shows the errors now, `false` shows none. Without it the browser's checks show once a submit has failed. |
| `GlassField disabled` | `boolean` | `false` | Turns the control off and dims the words. |
| `GlassFieldLabel optional` | `ReactNode` | — | A quiet word after the label, for a field that may be left empty. Write it in the page's language. |
| `GlassFieldError match` | `ValidityKey \| boolean` | — | When this message shows: a validity flag (`'valueMissing'`, `'typeMismatch'`…), `true` for an error of your own, or left out for any problem. |
| `GlassFieldError hideAfter` | `number` | `0` | How long the message stays (ms); `0` keeps it while the value is wrong. |
| `GlassFieldError onShownChange` | `(shown: boolean) => void` | — | Called as the message comes in and as it starts to go. |
| `GlassFieldset disabled` | `boolean` | `false` | Turns off every control in the group. |
| `GlassFieldHint` | `p props` | — | Describes its field; right in a `GlassFieldset`, the group. |
| `GlassFieldsetLegend` | `legend props` | — | The group's name. |
| `GlassFieldRow` | `div props` | — | Fields side by side; two of them stand one under the other where the row is under 480 px. |
| `className` | `string` | — | On any of the parts. A `w-*` of yours replaces the full width of the field, the fieldset and the row. |

## Accessibility

- The label names the control and a press on it goes there; the hint and the message describe it.
- A failed check marks the control `aria-invalid` and moves the focus to the first one that is wrong. The pill is a picture of the message, hidden from screen readers; the message itself stays while the value is wrong.
- A group is a native `<fieldset>` named by its legend.
- With reduced motion the message fades in where it stands, its room is there at once and nothing shakes.

Source: https://liquidglass.onemorethink.dev/docs/field

# GlassForm

> A form that knows what is wrong with it and says so once. It takes you to the first field that fails, waits while it is sent, and puts what the server answers under the field it is about.

```tsx
import { GlassField, GlassFieldError, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { GlassForm, GlassFormMessage, GlassFormSubmit } from '@/components/liquid-glass/glass-form'
import { GlassInput } from '@/components/liquid-glass/glass-input'

const COLS = 13
const ROWS = 7

/** 1 around the middle of the grid, falling to 0 at its edge. */
const fade = (col: number, row: number) => {
  const distance = Math.hypot((col - (COLS - 1) / 2) / (COLS / 2), (row - (ROWS - 1) / 2) / (ROWS / 2))
  return Math.min(1, Math.max(0, (1 - distance) / 0.45))
}

/** The server: it takes a second, and knows one address already. */
const join = async (email: string) => {
  await new Promise((done) => setTimeout(done, 1200))
  return email !== 'mina@example.com'
}

// Press Join with the fields empty: the caret goes to the first one that is wrong. Fill them in and
// press it again: the fields wait while the button says so. With mina@example.com the answer comes
// back under the field it is about.
// Behind the form, only the Press demo's fine grid on the page's own colour: plain DOM, every cell
// draws its own top and left line, fainter towards the edge.
export default function Demo() {
  return (
    <div className="relative isolate flex min-h-[26rem] w-full max-w-xl items-center justify-center">
      <div aria-hidden className="absolute top-1/2 left-1/2 -z-10 grid -translate-x-1/2 -translate-y-1/2 grid-cols-[repeat(13,40px)]">
        {Array.from({ length: COLS * ROWS }, (_, i) => (
          <span key={i} className="relative size-10" style={{ opacity: fade(i % COLS, Math.floor(i / COLS)) }}>
            <span className="absolute inset-x-0 top-0 h-px bg-black/10 dark:bg-white/10" />
            <span className="absolute inset-y-0 left-0 w-px bg-black/10 dark:bg-white/10" />
          </span>
        ))}
      </div>
      <GlassForm
        className="max-w-80"
        onSubmit={async ({ email }: { email: string }) => {
          if (!(await join(email))) return { email: 'That address has an account.' }
        }}
      >
        <GlassField name="name">
          <GlassFieldLabel>Name</GlassFieldLabel>
          <GlassInput required autoComplete="name" clearable={false} className="w-full" />
          <GlassFieldError match="valueMissing">Enter your name.</GlassFieldError>
        </GlassField>
        <GlassField name="email">
          <GlassFieldLabel>Email</GlassFieldLabel>
          <GlassInput type="email" required autoComplete="email" placeholder="mina@example.com" clearable={false} className="w-full" />
          <GlassFieldError match="valueMissing">Enter your email address.</GlassFieldError>
          <GlassFieldError match="typeMismatch">Enter a whole email address.</GlassFieldError>
        </GlassField>
        {/* The line beside its button: it comes and goes without moving anything. */}
        <div className="flex items-center gap-4">
          <GlassFormMessage sent="You are in. Look for our letter." className="ps-4" />
          <GlassFormSubmit pendingLabel="Joining" sentLabel="Joined" className="ms-auto">
            Join
          </GlassFormSubmit>
        </div>
      </GlassForm>
    </div>
  )
}
```

**Use it for**

- Several values sent together: signing up, booking, an address.
- A server that can refuse a value (an address that is taken) after the browser has passed it.

**Not for**

- One action with nothing to fill in: use Action Button.
- Settings that apply as they are changed: use Field in rows.

```bash
npx shadcn@4.24.1 add https://liquidglass.onemorethink.dev/r/form.json
```

> The browser checks and collects the values; when a message shows and where the focus goes come from UI SDK's Field, so Form needs `@ui-sdk/core` and `@ui-sdk/react`. The install command adds them at the exact version this was built on: UI SDK is in beta and its API may still change.

## Usage

```tsx
import { GlassField, GlassFieldError, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { GlassForm, GlassFormMessage, GlassFormSubmit } from '@/components/liquid-glass/glass-form'
import { GlassInput } from '@/components/liquid-glass/glass-input'

<GlassForm
  onSubmit={async ({ email }: { email: string }) => {
    const answer = await join(email)
    if (answer.taken) return { email: 'That address has an account.' }
  }}
>
  <GlassField name="email">
    <GlassFieldLabel>Email</GlassFieldLabel>
    <GlassInput type="email" required className="w-full" />
    <GlassFieldError match="valueMissing">Enter your email address.</GlassFieldError>
  </GlassField>
  <GlassFormMessage sent="You are in." />
  <GlassFormSubmit pendingLabel="Joining" sentLabel="Joined">Join</GlassFormSubmit>
</GlassForm>
```

`onSubmit` runs only when every check has passed. It gets the values as a plain object: a string or a `File` for each name, an array where a name comes more than once, and the button that was pressed if it has a `name`. Return a Promise and the form is pending until it settles: the fields are inert and a second submit does nothing. Return `{ name: message }`, or reject with it, and each message stands under the `GlassField` of that name, the first one with the focus, unless the user has gone on to another part of the page; a new value takes its message away. A message for any other name stands in `GlassFormMessage`. Anything else that is thrown goes to `onSubmitError`, and `GlassFormMessage` says that it did not work.

## Examples

### With a summary

```tsx
import { GlassField, GlassFieldError, GlassFieldHint, GlassFieldLabel, GlassFieldRow } from '@/components/liquid-glass/glass-field'
import { GlassForm, GlassFormMessage, GlassFormReset, GlassFormSubmit } from '@/components/liquid-glass/glass-form'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import { GlassNumberInput } from '@/components/liquid-glass/glass-number-input'
import { GlassTextarea } from '@/components/liquid-glass/glass-textarea'

const book = () => new Promise<void>((done) => setTimeout(done, 1200))

// Press Book at once: with `summary` everything that is missing also stands over the fields, and
// each line goes to its own. A line leaves as its field is put right. Reset puts the first values back.
export default function Demo() {
  return (
    <GlassForm summary="Before we can book" className="max-w-lg" onSubmit={book}>
      <GlassFieldRow>
        <GlassField name="name">
          <GlassFieldLabel>Name</GlassFieldLabel>
          <GlassInput required autoComplete="name" clearable={false} className="w-full" />
          <GlassFieldError match="valueMissing">Who is it for?</GlassFieldError>
        </GlassField>
        <GlassField name="phone">
          <GlassFieldLabel>Phone</GlassFieldLabel>
          <GlassInput required type="tel" autoComplete="tel" clearable={false} className="w-full" />
          <GlassFieldError match="valueMissing">Which number can we call?</GlassFieldError>
        </GlassField>
      </GlassFieldRow>
      <GlassField name="guests">
        <GlassFieldLabel>Guests</GlassFieldLabel>
        <GlassNumberInput defaultValue={2} min={1} max={8} />
        <GlassFieldHint>More than eight? Call us.</GlassFieldHint>
      </GlassField>
      <GlassField name="note">
        <GlassFieldLabel optional="Optional">Note</GlassFieldLabel>
        <GlassTextarea rows={2} placeholder="A high chair, a birthday" className="w-full" />
      </GlassField>
      <div className="flex items-center gap-3">
        <GlassFormMessage sent="Booked for Friday, at eight." className="ps-4" />
        <GlassFormReset className="ms-auto" />
        <GlassFormSubmit pendingLabel="Booking" sentLabel="Booked">
          Book
        </GlassFormSubmit>
      </div>
    </GlassForm>
  )
}
```

A long form can list everything that is wrong over its fields: give `summary` a heading. Each line goes to its field, and leaves as the field is put right.

Reset puts the first values back in every native field, in Select and in Number Input. Switch, Checkbox, Radio Group and Slider hold their value themselves and keep it: give them a new `key` in `onReset`.

## API reference

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `GlassForm onSubmit` | `(values, event) => void \| { name: message } \| Promise` | — | Runs with the values once every check has passed. Left out, the form is the browser's own (`action`, `method`). |
| `GlassForm onSubmitError` | `(error: unknown) => void` | — | Called with what `onSubmit` threw or rejected with, when that was not `{ name: message }`. |
| `GlassForm summary` | `ReactNode` | — | A heading: with it, what is wrong is also listed over the fields. |
| `GlassForm …` | `form props` | — | Every native form prop: `onReset`, `noValidate`, `autoComplete`, `className`… |
| `GlassFormSubmit children` | `string` | `'Submit'` | What the button says at rest. |
| `GlassFormSubmit pendingLabel` | `string` | `'Sending'` | What it says while the form is being sent. Write it in the page's language. |
| `GlassFormSubmit sentLabel` | `string` | `'Sent'` | What it says once the form was sent, until a value changes. The button is as wide as the longest of the three from the start. |
| `GlassFormSubmit …` | `GlassButton props` | — | Tinted in Apple's blue by default; a `bg-*` of yours or `material="clear"` replaces it. |
| `GlassFormReset` | `GlassButton props` | — | Puts the first values back. Off while the form is being sent. |
| `GlassFormMessage sent` | `ReactNode` | — | The line once the form was sent. |
| `GlassFormMessage failed` | `ReactNode` | `'Something went wrong. Try again.'` | The line when it could not be sent and nothing else says why. Write it in the page's language. |
| `GlassFormMessage children` | `ReactNode` | — | A line of your own, in place of the form's. |
| `GlassFormMessage tone` | `'red' \| 'green'` | `'red'` | The colour of your own line: red is read out at once, green when there is a pause. |

## Accessibility

- A failed submit moves the focus to the first field that is wrong, whose message describes it. The summary is not announced as well: it is a group of buttons named by its heading.
- While it is sent the form and its button are `aria-busy`, the fields are `inert` and the focus waits on the button; `pendingLabel` and `sentLabel` are read out.
- `GlassFormMessage` is an `alert` when something went wrong and a `status` when it was sent.
- With reduced motion nothing shakes and the labels fade; without WebGL2 the buttons are plain ones.

Source: https://liquidglass.onemorethink.dev/docs/form

# Progress

> A progress bar inside a clear glass tube. Its fill springs to each new value, and while there is none yet a stretch of colour runs through the tube.

```tsx
import { useEffect, useState } from 'react'

import { GlassButton } from '@/components/liquid-glass'
import { Progress } from '@/components/liquid-glass/controls/Progress'

// Press Upload: how long it will take is not known at first, so a stretch of colour runs through
// the tube; then the parts arrive, each one as late as it likes, and the fill springs after them.
export default function Demo() {
  const [sent, setSent] = useState<number | null>(64)
  useEffect(() => {
    if (sent === 100 || sent === 64) return
    const id = setTimeout(() => setSent(sent === null ? 12 : Math.min(100, sent + 11 + Math.round(Math.random() * 22))), sent === null ? 2200 : 520)
    return () => clearTimeout(id)
  }, [sent])
  return (
    <div className="flex w-full max-w-sm flex-col items-center gap-7">
      <Progress label={sent === null ? 'Preparing' : sent === 100 ? 'Uploaded' : 'Uploading'} value={sent ?? 0} indeterminate={sent === null} size="lg" />
      <GlassButton onClick={() => setSent(null)}>{sent === 100 ? 'Upload again' : 'Upload'}</GlassButton>
    </div>
  )
}
```

**Use it for**

- Work that takes a few seconds or more, and says how far it has come: an upload, an export.
- The same work before it knows: `indeterminate`.

**Not for**

- A value someone sets: use Slider.
- A button that is busy for a moment: use Action Button.

```bash
npx shadcn@4.24.1 add https://liquidglass.onemorethink.dev/r/progress.json
```

## Usage

```tsx
import { Progress } from '@/components/liquid-glass/controls/Progress'

<Progress label="Uploading" value={sent} max={total} />
<Progress label="Preparing" indeterminate />
```

Needs UI SDK (`@ui-sdk/core` and `@ui-sdk/react`), like Slider; the install command adds it at the exact version this was built on.

## Examples

### Sizes and colours

```tsx
import { Progress } from '@/components/liquid-glass/controls/Progress'

// Three sizes, each in a colour of its own. Without `color` the fill is the kit's blue.
export default function Demo() {
  return (
    <div className="flex w-full max-w-sm flex-col gap-6">
      <Progress label="Photos" size="sm" value={82} />
      <Progress label="Music" size="md" value={46} color="#ff2d55" />
      <Progress label="Backup" size="lg" value={24} color="#34c759" />
    </div>
  )
}
```

## API reference

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value` | `number` | `64` | How far the work has come, from 0 to `max`. |
| `max` | `number` | `100` | The value when it is done. |
| `indeterminate` | `boolean` | `false` | Under way, but how far is unknown: a stretch of colour runs through the tube. |
| `label` | `string` | `'Uploading'` | Names the bar, over its start. An empty string leaves it out; name the bar with `ariaLabel` then. |
| `ariaLabel` | `string` | — | The bar's name for a screen reader where there is no `label`. |
| `showValue` | `boolean` | `true` | The percentage over its end, on drums that roll to it. |
| `size` | `'sm' \| 'md' \| 'lg'` | `'md'` | Track height 6, 10 or 16 px. |
| `color` | `string` | `'#3291FF'` | The filled part: a hex, `rgb()` or named colour, not a CSS variable. |
| `tube` | `boolean` | `true` | The glass tube around the track; `false` leaves the track alone. |
| `fillBounce` | `number` | `0.15` | How far the fill runs past its value before it settles (0 = not at all). |
| `theme` | `'light' \| 'dark'` | — | Overrides the page's theme for this one. |

## Accessibility

- A `progressbar` named by its label, that reads its percentage; indeterminate, it says it has none.
- With reduced motion the fill takes its value at once and the running stretch stands still in the middle.
- Without WebGL2 it is the same track and fill in plain CSS.

Source: https://liquidglass.onemorethink.dev/docs/progress

# GlassSpinner

> Work of unknown length, small: eight strokes that fade round in the colour of the text beside them. For the one large wait of a page, a droplet of glass that runs round a ring.

```tsx
import { HugeiconsIcon } from '@hugeicons/react'
import { Tick02Icon } from '@hugeicons/core-free-icons'
import { useEffect, useState } from 'react'

import { GlassButton } from '@/components/liquid-glass'
import { GlassSpinner } from '@/components/liquid-glass/glass-spinner'

const files = ['Contract, signed.pdf', 'Kazbegi, day 3.jpg', 'Budget 2027.numbers']

// Eight strokes that fade round beside each file on its way, in the colour of the text; a check takes
// its place. Press the button to send them again.
export default function Demo() {
  const [sent, setSent] = useState(0)
  useEffect(() => {
    if (sent === files.length) return
    const id = setTimeout(() => setSent(sent + 1), sent ? 1400 : 2600)
    return () => clearTimeout(id)
  }, [sent])
  return (
    <div className="flex w-full max-w-xs flex-col items-center gap-7">
      <ul className="w-full text-sm font-medium text-neutral-900 dark:text-white">
        {files.map((name, i) => (
          <li key={name} className="flex h-11 items-center justify-between gap-4 border-b border-black/10 px-1 last:border-0 dark:border-white/15">
            <span className="truncate">{name}</span>
            {i < sent ? <HugeiconsIcon icon={Tick02Icon} aria-label="Sent" className="size-5 text-green-700 dark:text-green-400" /> : <GlassSpinner label={`Sending ${name}`} className="text-neutral-600 dark:text-neutral-400" />}
          </li>
        ))}
      </ul>
      <GlassButton onClick={() => setSent(0)}>Send again</GlassButton>
    </div>
  )
}
```

**Use it for**

- A second or more of work that cannot say how far it has come: a search, a save, a row on its way.
- A whole page or board that is opening: `variant="drop"`, once on the page.

**Not for**

- Work that knows how far it has come, or a long wait across a form: use Progress.
- A button that is busy: use Action Button.
- Work that is over in a moment: show nothing, or give it a `delay`.

```bash
npx shadcn@4.24.1 add https://liquidglass.onemorethink.dev/r/spinner.json
```

## Usage

```tsx
import { GlassSpinner } from '@/components/liquid-glass/glass-spinner'

<GlassSpinner />
<GlassSpinner size="sm" label="Looking for flights" showLabel />
<GlassSpinner delay={400} />
<GlassSpinner variant="drop" label="Opening the board" showLabel />
```

The strokes are CSS alone and take the colour of the text around them, so a text colour class colours them. They turn on a layer of their own and keep turning while the page is busy. With a `delay` nothing shows, and nothing is said, for work that is quicker than that; the room is kept, so nothing moves when it does.

## Examples

### Sizes, colours and words

```tsx
import { GlassSpinner } from '@/components/liquid-glass/glass-spinner'

const sizes = ['xs', 'sm', 'md', 'lg', 'xl'] as const

// 12 to 32 px, in the colour of the text around it, and beside its words (`showLabel`).
export default function Demo() {
  return (
    <div className="flex flex-col items-center gap-10 text-neutral-900 dark:text-white">
      <div className="flex items-center gap-8">
        {sizes.map((size) => (
          <GlassSpinner key={size} size={size} />
        ))}
      </div>
      <GlassSpinner size="sm" label="Looking for flights to Tbilisi" showLabel className="text-sm text-neutral-600 dark:text-neutral-400" />
      <GlassSpinner size="sm" label="Taking the payment" showLabel className="text-sm font-medium text-blue-700 dark:text-blue-400" />
    </div>
  )
}
```

### A droplet

```tsx
import { GlassSpinner } from '@/components/liquid-glass/glass-spinner'

// For the one large wait of a page: a droplet of glass runs round the ring, gathers at the top and is
// drawn out as it falls. It bends the ring as it goes.
export default function Demo() {
  return <GlassSpinner variant="drop" size="xl" label="Opening the board" showLabel className="text-sm font-medium text-neutral-900 dark:text-white" />
}
```

The droplet is the kit's glass: it bends the ring and the page under it, slows down and gathers at the top, and stretches with its own speed on the way round. It is drawn on every frame while it is on screen, so a page has one.

## API reference

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `variant` | `'strokes' \| 'drop'` | `'strokes'` | Eight strokes, for a line of text, a field or a row; or a droplet of glass on a ring, for one large wait. |
| `size` | `'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl'` | `'md'` | Strokes of 12, 16, 20, 24 or 32 px; the droplet's ring is 32, 48, 64, 80 or 96 px. |
| `label` | `string` | `'Loading'` | What a screen reader says. An empty string leaves it out, where the words are on the page already. |
| `showLabel` | `boolean` | `false` | Shows the label: beside the strokes, under the ring. |
| `delay` | `number` | `0` | How long it waits before it shows, in ms. |
| `className` | `string` | — | On the whole of it: a text colour, a text size for the label. |

## Accessibility

- A `status` that says its label once it shows. Say what is being waited for: "Looking for flights" tells more than "Loading".
- With reduced motion nothing turns or runs: the strokes and the droplet stand still and breathe in opacity.
- Without WebGL2 the droplet is a plain frosted one on the same ring.

Source: https://liquidglass.onemorethink.dev/docs/spinner

# GlassSkeleton

> The shape of what is on its way: lines as tall as the text they stand for, a circle for a face, a block for a picture. One soft light crosses all of them together, and what comes takes their place without moving the page.

```tsx
import { useEffect, useState } from 'react'

import { GlassAvatar } from '@/components/liquid-glass/glass-avatar'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassSkeleton } from '@/components/liquid-glass/glass-skeleton'

type Trip = { title: string; about: string; guide: string; note: string }
const trip: Trip = {
  title: 'Three days under Kazbek',
  about: 'By jeep to Stepantsminda, then on foot to the glacier and back over the Arsha pass, with two nights in a hut.',
  guide: 'Nino Beridze',
  note: 'Guide, speaks English',
}

/** The valley, in flat shapes. */
const Picture = () => (
  <svg aria-hidden viewBox="0 0 320 144" preserveAspectRatio="xMidYMid slice" className="size-full">
    <path fill="#bfe0f5" d="M0 0h320v144H0z" />
    <circle cx="250" cy="34" r="14" fill="#fff" />
    <path fill="#7f9bb3" d="m0 104 58-52 40 34 62-70 70 78 30-26 60 50v26H0z" />
    <path fill="#fff" d="m160 16 24 27-13 6-11-7-12 9-11-10z" />
    <path fill="#4e8a5b" d="M0 112c60-20 110-8 160 2s110 6 160-10v40H0z" />
  </svg>
)

// It loads for three seconds: the shape of the card stands in for it, and one light crosses all of
// its parts. Then the card fades in where the shape was, and nothing moves. Press the button to load
// it again. `fallback` is that shape: other GlassSkeletons, laid out as the card is.
export default function Demo() {
  const [shown, setShown] = useState<Trip | null>(null)
  useEffect(() => {
    if (shown) return
    const id = setTimeout(() => setShown(trip), 3000)
    return () => clearTimeout(id)
  }, [shown])
  return (
    <div className="flex w-full max-w-xs flex-col items-center gap-6">
      <div className="w-full rounded-[20px] border border-black/10 bg-white p-4 text-neutral-900 dark:border-white/12 dark:bg-[#1c1d20] dark:text-white">
        <GlassSkeleton
          loading={!shown}
          label="Loading the trip"
          fallback={
            <>
              <GlassSkeleton shape="block" className="h-36 rounded-xl" />
              <GlassSkeleton className="mt-4 w-4/5 text-[17px] leading-6" />
              <GlassSkeleton lines={3} className="mt-1 text-sm" />
              <span className="mt-4 flex items-center gap-3">
                <GlassSkeleton shape="circle" className="size-10" />
                <span className="flex-1">
                  <GlassSkeleton className="w-1/2 text-sm" />
                  <GlassSkeleton className="w-3/4 text-[13px] leading-5" />
                </span>
              </span>
            </>
          }
        >
          {shown && (
            <>
              <div className="h-36 overflow-hidden rounded-xl">
                <Picture />
              </div>
              <h3 className="mt-4 text-[17px] leading-6 font-semibold">{shown.title}</h3>
              <p className="mt-1 text-sm text-neutral-600 dark:text-neutral-400">{shown.about}</p>
              <div className="mt-4 flex items-center gap-3">
                <GlassAvatar aria-hidden name={shown.guide} size="lg" />
                <div>
                  <p className="text-sm font-medium">{shown.guide}</p>
                  <p className="text-[13px] leading-5 text-neutral-600 dark:text-neutral-400">{shown.note}</p>
                </div>
              </div>
            </>
          )}
        </GlassSkeleton>
      </div>
      <GlassButton onClick={() => setShown(null)}>Load again</GlassButton>
    </div>
  )
}
```

**Use it for**

- Content whose shape is known before it is there: a card, a profile, the rows of a table.
- A `fallback` for React's Suspense.
- One value that comes later than the rest of its card.

**Not for**

- Work whose result has no shape yet, like a search or a save: use Spinner.
- Work that knows how far it has come: use Progress.
- A place where nothing is coming: use Empty State.

```bash
npx shadcn@4.24.1 add https://liquidglass.onemorethink.dev/r/skeleton.json
```

## Usage

```tsx
import { GlassSkeleton } from '@/components/liquid-glass/glass-skeleton'

<GlassSkeleton lines={3} />
<GlassSkeleton shape="circle" className="size-8" />
<GlassSkeleton shape="block" className="h-40" />

// What is coming takes its place:
<GlassSkeleton loading={!trip} lines={3}>{trip?.about}</GlassSkeleton>

// A shape of your own, for a whole card:
<GlassSkeleton loading={!trip} label="Loading the trip" fallback={<TripShape />}>
  {trip && <Trip {...trip} />}
</GlassSkeleton>
```

A line is one line of the text around it, so a skeleton with a `text-sm` is as tall as the small text that will stand there. With `loading` and children it is the place itself: what comes fades in over 200 ms as the skeleton fades out from under it. The children are not rendered before that, so they may count on what has come. `className` belongs to the place and stays; to give one bar a width of its own, put a skeleton in `fallback`.

## Examples

### Lines, circles and blocks

```tsx
import { GlassSkeleton } from '@/components/liquid-glass/glass-skeleton'

const rows = ['w-1/2', 'w-2/3', 'w-2/5']

// A title, a paragraph, three rows and a chart, each a skeleton of its own. A line is as tall as a
// line of the text it stands for, so a larger text has a larger bar; and one light goes over them
// all, from one side of the window to the other.
export default function Demo() {
  return (
    <div className="grid w-full max-w-xl gap-8 text-neutral-900 sm:grid-cols-2 dark:text-white">
      <div>
        <GlassSkeleton className="w-3/4 text-[22px] leading-7" />
        <GlassSkeleton lines={4} className="mt-2 text-sm" />
      </div>
      <ul className="flex flex-col gap-4">
        {rows.map((width) => (
          <li key={width} className="flex items-center gap-3">
            <GlassSkeleton shape="circle" />
            <div className="flex-1">
              <GlassSkeleton className={`text-sm ${width}`} />
              <GlassSkeleton className="text-xs" />
            </div>
          </li>
        ))}
      </ul>
      <GlassSkeleton shape="block" className="h-32 sm:col-span-2" />
    </div>
  )
}
```

The light belongs to the window, not to a bar: every bar shows the piece of it that is over the bar, and one that is added later joins in step. It moves by `transform` alone, so it goes on while the page is busy.

### On glass, one value at a time

```tsx
import { useEffect, useState } from 'react'

import { GlassCard } from '@/components/liquid-glass'
import { GlassSkeleton } from '@/components/liquid-glass/glass-skeleton'

const facts = [
  { name: 'Distance', value: '12.4 km', after: 1600 },
  { name: 'Climb', value: '840 m', after: 2600 },
  { name: 'Time', value: '5 h 20 min', after: 4000 },
]

// On glass, each number a skeleton of its own: it takes the colour of the text on the card, light or
// dark, and is as tall as the number that will stand there, so the card keeps its size as they
// come one after another. The map over them waits for good.
export default function Demo() {
  const [passed, setPassed] = useState(0)
  useEffect(() => {
    const timers = facts.map(({ after }) => setTimeout(() => setPassed(after), after))
    return () => timers.forEach(clearTimeout)
  }, [])
  return (
    <div className="relative grid w-full max-w-md place-items-center overflow-hidden rounded-3xl bg-[#2f7d5b] px-4 py-12">
      <div aria-hidden className="absolute inset-0">
        <span className="absolute -top-8 -left-8 size-44 rounded-full bg-[#ffd60a]" />
        <span className="absolute -right-6 bottom-6 size-52 rounded-full bg-[#0a84ff]" />
        <span className="absolute bottom-0 left-16 h-14 w-40 rounded-t-full bg-white" />
      </div>
      <GlassCard className="w-full max-w-72 p-4">
        <GlassSkeleton shape="block" label="Loading the map" className="h-28 rounded-xl" />
        <dl className="mt-4 flex flex-col gap-1.5 text-sm">
          {facts.map(({ name, value, after }) => (
            <div key={name} className="flex justify-between gap-4">
              <dt className="opacity-70">{name}</dt>
              <dd className="w-20 text-end font-semibold tabular-nums">
                <GlassSkeleton loading={passed < after}>{value}</GlassSkeleton>
              </dd>
            </div>
          ))}
        </dl>
      </GlassCard>
    </div>
  )
}
```

## API reference

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `shape` | `'text' \| 'circle' \| 'block'` | `'text'` | Lines of text; a circle of 40 px, or your `size-*`; or a block as wide as its place and 96 px tall, or your `h-*`. |
| `lines` | `number` | `1` | How many lines of text. The last of several is 60% long. |
| `loading` | `boolean` | `true` | Whether it is still on its way. |
| `children` | `ReactNode` | — | What is coming. It is rendered once `loading` is false. |
| `fallback` | `ReactNode` | — | A skeleton of your own in place of the shape: other GlassSkeletons, laid out as what is coming. |
| `label` | `string` | `'Loading'` | What a screen reader says while it loads. The same words are said once, however many skeletons have them; an empty string leaves them out. |
| `className` | `string` | — | On the place: its size, its margins, a text size, the corners of a block (`rounded-*`). |

## Accessibility

- The bars are hidden from a screen reader; one `status` says the label for all of them. Say what is coming where you can: "Loading the trip".
- Its place is `aria-busy` while it loads. In a table or a list of yours, put `aria-busy` on that and give the skeletons `label=""` if it has words of its own.
- With reduced motion there is no light: the bars are steady, and what comes still fades in.

Source: https://liquidglass.onemorethink.dev/docs/skeleton

# GlassSelect

> A select whose list swells out of its button as one body of glass, holds on by a neck that stretches and snaps, and closes by the same motion played backwards.

```tsx
import { useState } from 'react'

import { GlassSelect } from '@/components/liquid-glass/glass-select'

const options = [
  { value: 'standard', label: 'Standard' },
  { value: 'express', label: 'Express' },
  { value: 'same-day', label: 'Same day' },
  { value: 'pickup', label: 'Pickup (closed today)', disabled: true },
]

const COLS = 13
const ROWS = 7

/** 1 around the middle of the grid, falling to 0 at its edge. */
const fade = (col: number, row: number) => {
  const distance = Math.hypot((col - (COLS - 1) / 2) / (COLS / 2), (row - (ROWS - 1) / 2) / (ROWS / 2))
  return Math.min(1, Math.max(0, (1 - distance) / 0.45))
}

// Open it: the list swells out of the whole button, a neck stretches between them and snaps,
// and the options arrive one by one. Close it and the same motion plays backwards.
// Behind it, only a fine grid on the page's own colour, centred on the button (which sits
// 14px below the middle, under its label).
// The grid is plain DOM: every cell draws its own top and left line, fainter towards the edge.
export default function Demo() {
  const [value, setValue] = useState<string | null>(null)
  return (
    <div className="relative isolate flex h-96 w-full max-w-xl items-center justify-center">
      <div aria-hidden className="absolute top-[calc(50%+14px)] left-1/2 -z-10 grid -translate-x-1/2 -translate-y-1/2 grid-cols-[repeat(13,40px)]">
        {Array.from({ length: COLS * ROWS }, (_, i) => (
          <span key={i} className="relative size-10" style={{ opacity: fade(i % COLS, Math.floor(i / COLS)) }}>
            <span className="absolute inset-x-0 top-0 h-px bg-black/10 dark:bg-white/10" />
            <span className="absolute inset-y-0 left-0 w-px bg-black/10 dark:bg-white/10" />
          </span>
        ))}
      </div>
      <GlassSelect label="Delivery" placeholder="Choose a speed" options={options} value={value} onValueChange={setValue} />
    </div>
  )
}
```

**Use it for**

- Picking one option from a short list that should stay out of the way until asked for.
- A long list, with `search` and `group`: it is found by typing and scanned by its headings.
- A form field: the value is submitted under `name`.

**Not for**

- Two to five options that fit on one line: use Tabs.
- An on/off setting: use Switch.
- Several of these on one screen: one stretching list is a moment, a form full of them is noise.

```bash
npx shadcn@4.24.1 add https://liquidglass.onemorethink.dev/r/select.json
```

> The behaviour (keyboard, typeahead, focus, positioning, ARIA) comes from UI SDK, so Select needs `@ui-sdk/core` and `@ui-sdk/react`. The install command adds them at the exact version this was built on: UI SDK is in beta and its API may still change.

## Usage

```tsx
import { GlassSelect } from '@/components/liquid-glass/glass-select'

const [speed, setSpeed] = useState<string | null>(null)

<GlassSelect
  label="Delivery"
  placeholder="Choose a speed"
  value={speed}
  onValueChange={setSpeed}
  options={[
    { value: 'standard', label: 'Standard' },
    { value: 'express', label: 'Express' },
    { value: 'pickup', label: 'Pickup', disabled: true },
  ]}
/>
```

Opening, the list swells out of the whole button, the neck between them stretches and snaps, both halves take the jolt and the options arrive one after another. Closing is the opening played backwards, frame for frame; reopen it on the way and it carries on from there. The button wears Button's glass, with its light and shadow. Once the neck lets go, the list settles into a frosted glass of its own in Card's frame: light along its rim, a thin dark line outside it, and a soft shadow that lifts it off the page. The glass is clear, so it needs something behind it to bend.

## A long list

Give the options a `group` and they stand under its name; keep the options of one group next to each other. `search` puts a field over the list, and its text is the field's placeholder and its name. Typing narrows the list by an option's label or its group's name; case and accents are compared by the rules of the browser's language. The letters that match stand out, a group with nothing left goes, and `empty` is what shows when nothing matches. The two work apart as well.

### Search and groups

```tsx
import { useState } from 'react'

import { GlassSelect } from '@/components/liquid-glass/glass-select'

const cities = {
  Türkiye: ['Ankara', 'Antalya', 'İstanbul', 'İzmir'],
  Germany: ['Berlin', 'Hamburg', 'Munich'],
  Spain: ['Barcelona', 'Madrid', 'Seville'],
  Japan: ['Kyoto', 'Osaka', 'Tokyo'],
}
const options = Object.entries(cities).flatMap(([group, names]) => names.map((name) => ({ value: name, label: name, group })))

const COLS = 13
const ROWS = 13

/** 1 around the middle of the grid, falling to 0 at its edge. */
const fade = (col: number, row: number) => {
  const distance = Math.hypot((col - (COLS - 1) / 2) / (COLS / 2), (row - (ROWS - 1) / 2) / (ROWS / 2))
  return Math.min(1, Math.max(0, (1 - distance) / 0.45))
}

// A long list: its options stand under the name of their group, and the field over them narrows
// them as you type. Try "an", or a country's name.
export default function Demo() {
  const [value, setValue] = useState<string | null>('İzmir')
  return (
    <div className="relative isolate flex h-[34rem] w-full max-w-xl items-start justify-center pt-10">
      <div aria-hidden className="absolute top-1/2 left-1/2 -z-10 grid -translate-x-1/2 -translate-y-1/2 grid-cols-[repeat(13,40px)]">
        {Array.from({ length: COLS * ROWS }, (_, i) => (
          <span key={i} className="relative size-10" style={{ opacity: fade(i % COLS, Math.floor(i / COLS)) }}>
            <span className="absolute inset-x-0 top-0 h-px bg-black/10 dark:bg-white/10" />
            <span className="absolute inset-y-0 left-0 w-px bg-black/10 dark:bg-white/10" />
          </span>
        ))}
      </div>
      <GlassSelect label="City" placeholder="Choose a city" search="Search cities" empty="No city found" options={options} value={value} onValueChange={setValue} />
    </div>
  )
}
```

## Your own popup

The stretch is not tied to a select. `GlassPopup`, which ships with it, puts the same motion on any control and the surface it opens (a menu, a popover):

```tsx
import { GlassPopupAnchor, GlassPopupSurface, useGlassPopup } from '@/components/liquid-glass'

const popup = useGlassPopup()

<MenuTrigger data-glass-host className="rounded-full px-5 h-12 bg-white/60 dark:bg-white/10">
  <GlassPopupAnchor popup={popup} />
  Options
</MenuTrigger>
<MenuContent data-glass-popup data-glass-skip sideOffset={12} className="rounded-3xl p-1.5">
  <GlassPopupSurface popup={popup} />
  <div role="menu">
    <MenuItem style={{ '--glass-i': 0 }}>Rename</MenuItem>
    <MenuItem style={{ '--glass-i': 1 }}>Duplicate</MenuItem>
  </div>
</MenuContent>
```

- `GlassPopupAnchor` is the first child of the control (marked `data-glass-host`); `GlassPopupSurface` is the first child of the content (marked `data-glass-popup`).
- The content carries `data-open` while open and `data-ending-style` while it closes, and stays mounted until its animations finish: UI SDK's popups do this.
- Items are `role="option"`, `role="menuitem"` or `data-glass-item`; `--glass-i` is each one's place in the queue.
- The surface takes its corners from the content's own `rounded-*` class; leave about 12 px between it and the control for the neck.

> Speed: the preview above has a Default / Quick switch. Quick plays Emil Kowalski's timings; the default is the speed the glass was made with. Set it on one component with `tempo`, or for the whole page once with `setGlassTempo('quick')`; the prop wins over the page. Nothing extra to install.

## API reference

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `tempo` | `'default' \| 'quick'` | `'default'` | On `GlassSelect`: `quick`: it opens in 250 ms and closes in 200 (Emil Kowalski's timings), the same motion played faster. Left out: the page's tempo (`setGlassTempo`), else `default`, the speed it was made with. |
| `surface` | `'hybrid' \| 'liquid' \| 'frosted'` | `'hybrid'` | On `GlassSelect`: which glass: `hybrid`, frosted with a clear rim, the clear `liquid` or the milky `frosted` for the control; what opens is always frosted. Without it, the nearest `GlassSurfaceProvider` decides, else `hybrid`. |
| `label` | `ReactNode` | — | The field's label, tied to the button. |
| `options` | `{ value: string; label: ReactNode; disabled?: boolean; group?: string }[]` | — | The choices, in order. Those with the same `group`, next to each other, stand under its name. |
| `search` | `string` | — | Puts a search field over the list; the text is its placeholder and its name. |
| `empty` | `ReactNode` | `'No results'` | Shown when nothing matches the search. |
| `value` | `string \| null` | — | The selected value (controlled). `null` = nothing selected. |
| `defaultValue` | `string \| null` | — | The starting value when the select keeps its own state. |
| `onValueChange` | `(value: string \| null) => void` | — | Called with the new value. |
| `placeholder` | `string` | — | Shown on the button while nothing is selected. |
| `name` | `string` | — | Submits the value with a form under this name. |
| `disabled` | `boolean` | `false` | Dimmed and not interactive. |
| `className` | `string` | — | Classes for the field (label and button); it is 16rem wide by default. |
| `useGlassPopup({ matchWidth })` | `boolean` | `false` | Your own popup: keep the surface exactly as wide as its control. |

## Accessibility

- A `combobox` button that opens a `listbox` (the WAI-ARIA select pattern), labelled by `label`.
- Arrow keys, Home and End move through the options, typing a letter jumps to a match, Enter selects, Escape closes and returns focus to the button. Disabled options are skipped.
- With reduced motion the list opens and closes at once, with no stretch or jolt.
- Without WebGL2 it is a plain frosted list.

Source: https://liquidglass.onemorethink.dev/docs/select

# GlassNativeSelect

> The browser's own select in the kit's glass. Shut it looks as Select does; pressed, a phone brings up its wheel and a desktop its own list.

```tsx
import { useState } from 'react'

import { GlassField, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { GlassNativeSelect } from '@/components/liquid-glass/glass-native-select'

const cities = [
  { value: 'Europe/Lisbon', label: 'Lisbon', group: 'Europe' },
  { value: 'Europe/Oslo', label: 'Oslo', group: 'Europe' },
  { value: 'Europe/Istanbul', label: 'Istanbul', group: 'Europe' },
  { value: 'Africa/Accra', label: 'Accra', group: 'Africa' },
  { value: 'Africa/Nairobi', label: 'Nairobi', group: 'Africa' },
  { value: 'Asia/Tbilisi', label: 'Tbilisi', group: 'Asia' },
  { value: 'Asia/Dubai', label: 'Dubai', group: 'Asia' },
  { value: 'Asia/Kolkata', label: 'Mumbai', group: 'Asia' },
  { value: 'Asia/Tokyo', label: 'Tokyo', group: 'Asia' },
  { value: 'America/Mexico_City', label: 'Mexico City', group: 'Americas' },
  { value: 'America/New_York', label: 'New York', group: 'Americas' },
  { value: 'America/Sao_Paulo', label: 'São Paulo', group: 'Americas' },
]

const COLS = 13
const ROWS = 7

/** 1 around the middle of the grid, falling to 0 at its edge. */
const fade = (col: number, row: number) => {
  const distance = Math.hypot((col - (COLS - 1) / 2) / (COLS / 2), (row - (ROWS - 1) / 2) / (ROWS / 2))
  return Math.min(1, Math.max(0, (1 - distance) / 0.45))
}

// Press it on a phone and the wheel comes up; on a desktop it is the system's own list, with the cities
// under their continents. Reach it with Tab and type "to": it goes to Tokyo without opening.
// Behind it, only the Press demo's fine grid on the page's own colour, centred on the field: plain DOM,
// every cell draws its own top and left line, fainter towards the edge.
export default function Demo() {
  const [city, setCity] = useState<string | null>(null)
  return (
    <div className="relative isolate flex h-[18rem] w-full max-w-xl items-center justify-center">
      <div aria-hidden className="absolute top-[calc(50%+14px)] left-1/2 -z-10 grid -translate-x-1/2 -translate-y-1/2 grid-cols-[repeat(13,40px)]">
        {Array.from({ length: COLS * ROWS }, (_, i) => (
          <span key={i} className="relative size-10" style={{ opacity: fade(i % COLS, Math.floor(i / COLS)) }}>
            <span className="absolute inset-x-0 top-0 h-px bg-black/10 dark:bg-white/10" />
            <span className="absolute inset-y-0 left-0 w-px bg-black/10 dark:bg-white/10" />
          </span>
        ))}
      </div>
      <GlassField name="city" className="w-64">
        <GlassFieldLabel>Where you work</GlassFieldLabel>
        <GlassNativeSelect size="lg" placeholder="Choose a city" options={cities} value={city} onValueChange={setCity} className="w-full" />
      </GlassField>
    </div>
  )
}
```

**Use it for**

- A long list that is mostly opened on a phone: countries, time zones, years.
- A form that must work without script, or before the page has loaded it.
- Many selects on one page, one in every row of a table (`variant="soft"`).

**Not for**

- A list worth looking at, with icons, second lines or a search: use Select or Combobox.
- Two to five short choices: use Tabs or Radio Group, which show them all.
- Several at once: use Multi Select.

```bash
npx shadcn@4.24.1 add https://liquidglass.onemorethink.dev/r/native-select.json
```

> The browser does all the work here. UI SDK's Field only ties the select to the label, the hint and the message around it, so Native Select needs `@ui-sdk/core` and `@ui-sdk/react`. The install command adds them at the exact version this was built on: UI SDK is in beta and its API may still change.

## Usage

```tsx
import { GlassField, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { GlassNativeSelect } from '@/components/liquid-glass/glass-native-select'

<GlassField name="country">
  <GlassFieldLabel>Country</GlassFieldLabel>
  <GlassNativeSelect placeholder="Choose a country" required>
    <option value="ge">Georgia</option>
    <option value="tr">Türkiye</option>
  </GlassNativeSelect>
</GlassField>
```

Write the choices as `<option>` and `<optgroup>` elements, or give `options` as to Select. The system draws the list, so an option is words only. The control is Input's glass at Input's sizes, so the two stand in one form as one material, and like a field it holds still under the pointer.

## Examples

### In a form

```tsx
import { useState } from 'react'

import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassField, GlassFieldError, GlassFieldHint, GlassFieldLabel, GlassFieldRow } from '@/components/liquid-glass/glass-field'
import { GlassNativeSelect } from '@/components/liquid-glass/glass-native-select'

// Options written as elements, and a form that is sent the same way with no script at all. Press Continue
// at once: the seat is `required`, so its field shakes and says what is missing. Once a seat is chosen
// there is no way back to "Choose a seat"; the meal, which may stay empty, keeps its first line.
export default function Demo() {
  const [sent, setSent] = useState('')
  return (
    <form
      className="flex w-full max-w-lg flex-col gap-5"
      onChange={() => setSent('')}
      onSubmit={(event) => {
        event.preventDefault()
        const data = new FormData(event.currentTarget)
        setSent(`Seat ${data.get('seat')}, meal ${data.get('meal') || 'none'}`)
      }}
    >
      <GlassFieldRow>
        <GlassField name="seat">
          <GlassFieldLabel>Seat</GlassFieldLabel>
          <GlassNativeSelect required placeholder="Choose a seat" className="w-full">
            <optgroup label="Window">
              <option value="12A">12A</option>
              <option value="14A">14A</option>
              <option value="14F">14F, extra room</option>
            </optgroup>
            <optgroup label="Aisle">
              <option value="12C">12C</option>
              <option value="15D" disabled>
                15D, taken
              </option>
            </optgroup>
          </GlassNativeSelect>
          <GlassFieldError match="valueMissing">Choose a seat.</GlassFieldError>
        </GlassField>
        <GlassField name="meal">
          <GlassFieldLabel>Meal</GlassFieldLabel>
          <GlassNativeSelect placeholder="No meal" className="w-full">
            <option value="vegetarian">Vegetarian</option>
            <option value="halal">Halal</option>
            <option value="gluten-free">Gluten-free</option>
          </GlassNativeSelect>
          <GlassFieldHint>Ordered a day before.</GlassFieldHint>
        </GlassField>
      </GlassFieldRow>
      <div className="flex min-h-10 items-center justify-between gap-4 ps-4">
        <span aria-live="polite" className="text-[13px] text-neutral-600 dark:text-neutral-400">
          {sent}
        </span>
        <GlassButton type="submit" material="tinted" className="bg-[#007AFF] text-white dark:bg-[#0A84FF]">
          Continue
        </GlassButton>
      </div>
    </form>
  )
}
```

`placeholder` is an option of its own, with an empty value. On a `required` select it is hidden from the list, and leaving it there fails the check (`valueMissing`); otherwise it is the way back to nothing. A choice made before the page has hydrated is kept, and `onValueChange` hears of it as soon as it can.

### One in every row

```tsx
import { useState } from 'react'

import { GlassAvatar } from '@/components/liquid-glass/glass-avatar'
import { GlassNativeSelect } from '@/components/liquid-glass/glass-native-select'
import { GlassTable, GlassTableBody, GlassTableCell, GlassTableHead, GlassTableHeader, GlassTableRow } from '@/components/liquid-glass/glass-table'

const roles = [
  { value: 'owner', label: 'Owner' },
  { value: 'editor', label: 'Can edit' },
  { value: 'viewer', label: 'Can view' },
  { value: 'guest', label: 'Guest' },
]

const team = [
  { name: 'Nino Kapanadze', role: 'owner' },
  { name: 'Kwame Mensah', role: 'editor' },
  { name: 'Yuki Tanaka', role: 'editor' },
  { name: 'Lucía Ortega', role: 'viewer' },
  { name: 'Tomasz Nowak', role: 'guest' },
]

// `variant="soft"` in every row: no glass of its own, so a long table costs nothing. Change a role with
// the keyboard: Tab goes from row to row, and ↑ and ↓ (or a letter) choose. The owner's cannot be changed.
export default function Demo() {
  const [chosen, setChosen] = useState<Record<string, string | null>>({})
  return (
    <GlassTable className="max-w-lg" aria-label="People on this board">
      <GlassTableHeader>
        <GlassTableRow>
          <GlassTableHead>Name</GlassTableHead>
          <GlassTableHead numeric>Role</GlassTableHead>
        </GlassTableRow>
      </GlassTableHeader>
      <GlassTableBody>
        {team.map(({ name, role }) => (
          <GlassTableRow key={name}>
            <GlassTableCell>
              <span className="flex items-center gap-2.5 font-medium">
                <GlassAvatar name={name} size="sm" />
                {name}
              </span>
            </GlassTableCell>
            <GlassTableCell numeric>
              <GlassNativeSelect
                variant="soft"
                size="sm"
                aria-label={`Role of ${name}`}
                options={role === 'owner' ? roles : roles.slice(1)}
                value={chosen[name] ?? role}
                onValueChange={(next) => setChosen({ ...chosen, [name]: next })}
                disabled={role === 'owner'}
              />
            </GlassTableCell>
          </GlassTableRow>
        ))}
      </GlassTableBody>
    </GlassTable>
  )
}
```

`variant="soft"` is a quiet fill for inside a table, a card or a dialog. It has no glass, so a hundred of them cost what a hundred plain selects do, and it is as wide as its longest option.

## API reference

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `options` | `{ value, label?, disabled?, group? }[]` | — | The choices, in order. Those with the same `group`, next to each other, stand under its name. `label` is text; without it the value is shown. |
| `children` | `ReactNode` | — | `<option>` and `<optgroup>` elements, in place of `options`. |
| `value` | `string \| null` | — | What is chosen (controlled). `null`: nothing yet, the placeholder. |
| `defaultValue` | `string \| null` | — | What is chosen at first, and again when the form resets. By default the placeholder, else the first option. |
| `onValueChange` | `(value: string \| null) => void` | — | Called with the new value, or `null` for the placeholder. |
| `placeholder` | `string` | — | Shown while nothing is chosen. |
| `size` | `'sm' \| 'md' \| 'lg'` | `'md'` | Input's sizes: 32, 40 or 48 px tall. The text is 16 px on a phone, or iOS would zoom in. |
| `variant` | `'glass' \| 'soft'` | `'glass'` | A field on the page, or a quiet fill inside another surface. |
| `shake` | `boolean` | `true` | Shakes when its check fails, as Input does. |
| `surface` | `'hybrid' \| 'liquid' \| 'frosted'` | `'hybrid'` | Which glass, as on Input. Without it, the nearest `GlassSurfaceProvider` decides. |
| `className` | `string` | — | On the whole of it: its width (18rem by default) and its corners. |
| `…` | `select props` | — | Every other native prop goes to the select: `name`, `required`, `disabled`, `autoComplete`, `form`… |

## Accessibility

- It is a native `<select>`: the keys, typing to an option, the wheel and what a screen reader says are those the visitor knows from the rest of the system.
- Name it with a GlassField's label or an `aria-label`: a placeholder is not a name.
- Without WebGL2, and until the glass draws, it is a plain frosted field.

Source: https://liquidglass.onemorethink.dev/docs/native-select

# GlassCombobox

> A field you type in to find one value in a long list. The list swells out of the field's glass, narrows as you write, and the letters that match stand out.

```tsx
import { GlassCombobox } from '@/components/liquid-glass/glass-combobox'
import { GlassField, GlassFieldLabel } from '@/components/liquid-glass/glass-field'

const airports = [
  { value: 'AMS', label: 'Amsterdam', description: 'AMS, Schiphol' },
  { value: 'ATH', label: 'Athens', description: 'ATH, Eleftherios Venizelos' },
  { value: 'BCN', label: 'Barcelona', description: 'BCN, El Prat' },
  { value: 'CPH', label: 'Copenhagen', description: 'CPH, Kastrup' },
  { value: 'DUB', label: 'Dublin', description: 'DUB, Collinstown' },
  { value: 'IST', label: 'İstanbul', description: 'IST, Arnavutköy' },
  { value: 'LIS', label: 'Lisbon', description: 'LIS, Humberto Delgado' },
  { value: 'OSL', label: 'Oslo', description: 'OSL, Gardermoen' },
  { value: 'TBS', label: 'Tbilisi', description: 'TBS, Shota Rustaveli' },
  { value: 'VIE', label: 'Vienna', description: 'VIE, Schwechat' },
]

const COLS = 13
const ROWS = 13

/** 1 around the middle of the grid, falling to 0 at its edge. */
const fade = (col: number, row: number) => {
  const distance = Math.hypot((col - (COLS - 1) / 2) / (COLS / 2), (row - (ROWS - 1) / 2) / (ROWS / 2))
  return Math.min(1, Math.max(0, (1 - distance) / 0.45))
}

// Press the field and the whole list swells out of it. Type "lis": the letters that match stand
// out, in a name or in the line under it, and Enter takes the first. The cross that has pinched off
// the field's end empties it.
export default function Demo() {
  return (
    <div className="relative isolate flex h-[30rem] w-full max-w-xl items-start justify-center pt-8">
      <div aria-hidden className="absolute top-1/2 left-1/2 -z-10 grid -translate-x-1/2 -translate-y-1/2 grid-cols-[repeat(13,40px)]">
        {Array.from({ length: COLS * ROWS }, (_, i) => (
          <span key={i} className="relative size-10" style={{ opacity: fade(i % COLS, Math.floor(i / COLS)) }}>
            <span className="absolute inset-x-0 top-0 h-px bg-black/10 dark:bg-white/10" />
            <span className="absolute inset-y-0 left-0 w-px bg-black/10 dark:bg-white/10" />
          </span>
        ))}
      </div>
      <GlassField name="to" className="w-72">
        <GlassFieldLabel>Flying to</GlassFieldLabel>
        <GlassCombobox size="lg" options={airports} placeholder="City or airport" empty="No airport found" clearLabel="Clear airport" className="w-full" />
      </GlassField>
    </div>
  )
}
```

**Use it for**

- One value out of many that people know by name: a city, a person, a product.
- Options that live on a server and are fetched as you type: `loadOptions`.
- A list that is nearly complete, where a word of one's own must be possible: `allowCustom`.

**Not for**

- A dozen options or fewer: use Select, which needs no keyboard.
- Several values at once: use Multi Select.
- Finding a thing to open rather than a value to keep: use Search.

```bash
npx shadcn@4.24.1 add https://liquidglass.onemorethink.dev/r/combobox.json
```

> The behaviour (the arrow keys, the filter, the form, positioning, ARIA) comes from UI SDK's Combobox, so Combobox needs `@ui-sdk/core` and `@ui-sdk/react`. The install command adds them at the exact version this was built on: UI SDK is in beta and its API may still change.

## Usage

```tsx
import { GlassCombobox } from '@/components/liquid-glass/glass-combobox'
import { GlassField, GlassFieldLabel } from '@/components/liquid-glass/glass-field'

const [airport, setAirport] = useState<string | null>(null)

<GlassField name="to">
  <GlassFieldLabel>Flying to</GlassFieldLabel>
  <GlassCombobox
    options={[
      { value: 'LIS', label: 'Lisbon', description: 'LIS, Humberto Delgado' },
      { value: 'OSL', label: 'Oslo', description: 'OSL, Gardermoen' },
    ]}
    value={airport}
    onValueChange={setAirport}
    placeholder="City or airport"
    className="w-full"
  />
</GlassField>
```

The glass, the text and the sizes are Input's, and so is the clear button, a droplet that pinches off the field's end while there is text. The list is Select's: it swells out of the whole field on a neck that stretches and snaps. Opened by typing it is simply there, since a key is pressed many times a day. An option is found by its name, its second line, its group and its `keywords`; case and accents are compared by the rules of the browser's language. Text that nobody chose goes back to the last choice when the field is left.

## Examples

### Fetched as you type

```tsx
import { useState } from 'react'

import { Switch } from '@/components/liquid-glass/controls/Switch'
import { GlassAvatar } from '@/components/liquid-glass/glass-avatar'
import { GlassCombobox } from '@/components/liquid-glass/glass-combobox'
import { GlassField, GlassFieldLabel } from '@/components/liquid-glass/glass-field'

const people = [
  { id: 'ana', name: 'Ana Beridze', role: 'Guide, Kakheti' },
  { id: 'diego', name: 'Diego Morales', role: 'Driver' },
  { id: 'lena', name: 'Lena Fischer', role: 'Bookings' },
  { id: 'mei', name: 'Mei Chen', role: 'Guide, Svaneti' },
  { id: 'omar', name: 'Omar Haddad', role: 'Accounts' },
  { id: 'priya', name: 'Priya Nair', role: 'Bookings' },
  { id: 'tariq', name: 'Tariq Aziz', role: 'Driver' },
]

/** Stands in for your server: it takes a moment, and can be out of reach. */
function findPeople(query: string, signal: AbortSignal, online: boolean) {
  return new Promise<typeof people>((resolve, reject) => {
    const timer = setTimeout(() => (online ? resolve(people.filter((p) => `${p.name} ${p.role}`.toLowerCase().includes(query.toLowerCase()))) : reject(new Error('offline'))), 700)
    signal.addEventListener('abort', () => clearTimeout(timer))
  })
}

// The people are asked for as you type. Turn the connection off and type again: the list says that
// it failed and offers to try again, with a press on Retry or with Enter.
export default function Demo() {
  const [online, setOnline] = useState(true)
  return (
    <div className="flex h-[30rem] w-72 max-w-full flex-col gap-6">
      <Switch label="Connection" checked={online} onChange={setOnline} />
      <GlassField name="contact">
        <GlassFieldLabel>Who to ask</GlassFieldLabel>
        <GlassCombobox
          placeholder="Search the team"
          loadOptions={async (query, signal) => {
            const found = await findPeople(query, signal, online)
            return found.map((p) => ({ value: p.id, label: p.name, description: p.role, icon: <GlassAvatar size="sm" name={p.name} aria-hidden /> }))
          }}
          empty="Nobody by that name"
          errorLabel="No connection"
          className="w-full"
        />
      </GlassField>
    </div>
  )
}
```

`loadOptions(query, signal)` is asked once typing pauses, and `signal` is aborted when the text changes: hand it to `fetch`. Until the answer is here, the last one goes on showing what still matches, so Enter never takes an option that does not. A failure says so in the list; Retry or Enter asks again. Give `options` as well and they are what the list begins with.

### A word of your own

```tsx
import { HugeiconsIcon } from '@hugeicons/react'
import { Airplane01Icon, BedIcon, Bus01Icon, Coffee01Icon, FuelStationIcon, PencilEdit02Icon, Restaurant01Icon, Ticket01Icon } from '@hugeicons/core-free-icons'
import { useState } from 'react'

import { GlassCombobox } from '@/components/liquid-glass/glass-combobox'

const known = [
  { value: 'flights', label: 'Flights', icon: <HugeiconsIcon icon={Airplane01Icon} />, group: 'On the way' },
  { value: 'fuel', label: 'Fuel', icon: <HugeiconsIcon icon={FuelStationIcon} />, group: 'On the way' },
  { value: 'transfer', label: 'Transfer', icon: <HugeiconsIcon icon={Bus01Icon} />, group: 'On the way' },
  { value: 'coffee', label: 'Coffee', icon: <HugeiconsIcon icon={Coffee01Icon} />, group: 'There' },
  { value: 'dinner', label: 'Dinner', icon: <HugeiconsIcon icon={Restaurant01Icon} />, group: 'There' },
  { value: 'hotel', label: 'Hotel', icon: <HugeiconsIcon icon={BedIcon} />, group: 'There' },
  { value: 'tickets', label: 'Tickets', icon: <HugeiconsIcon icon={Ticket01Icon} />, group: 'There', disabled: true },
]

// Type a word that is not in the list, "Parking": the row at its end takes it as it is. Put it
// among the options, and it is there the next time.
export default function Demo() {
  const [value, setValue] = useState<string | null>('hotel')
  const [own, setOwn] = useState<string[]>([])
  const options = [...known, ...own.map((word) => ({ value: word, label: word, icon: <HugeiconsIcon icon={PencilEdit02Icon} />, group: 'Yours' }))]
  return (
    <div className="flex h-[28rem] w-full items-start justify-center">
      <GlassCombobox
        aria-label="Kind of expense"
        options={options}
        value={value}
        onValueChange={(next) => {
          setValue(next)
          if (next && !options.some((o) => o.value === next)) setOwn([...own, next])
        }}
        allowCustom
        placeholder="Kind of expense"
      />
    </div>
  )
}
```

With `allowCustom`, a row at the end of the list takes the text as it is written when no option has that name. The value is then the text: add it to your options to find it there the next time. The icon of what is chosen stands in the field.

## Your own field with a list

What opens the list out of a field ships with it: `GlassFieldList` goes around a `GlassInputGroup`, inside UI SDK's Combobox, and `useFieldOptions` turns options, or a function that fetches them, into what the two take.

```tsx
import { Combobox, ComboboxInput } from '@ui-sdk/react/combobox'
import { GlassFieldList, useFieldOptions } from '@/components/liquid-glass/glass-field-list'
import { GlassInputGroup, GlassInputGroupText, INPUT_TEXT } from '@/components/liquid-glass/glass-input-group'

const list = useFieldOptions(options, loadOptions)

<Combobox {...list.root} name="ticker">
  <GlassFieldList query={list.query} onRetry={list.reload}>
    <GlassInputGroup {...list.field}>
      <GlassInputGroupText>NYSE</GlassInputGroupText>
      <ComboboxInput {...list.input} aria-label="Ticker" className={`h-full flex-1 ${INPUT_TEXT}`} />
    </GlassInputGroup>
  </GlassFieldList>
</Combobox>
```

- `first` and `last` are rows of your own among the options (UI SDK's select-all and create parts, with the class `LIST_ROW`); `header` and `footer` stand still over and under them.
- `parts` puts it on another list of UI SDK's: Select, for a button in the field that opens it, or TriggerMenu, for @ and / in a text.
- `side="top"` opens it over the field, for a box at the bottom of the screen.

## API reference

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `options` | `{ value; label; description?; icon?; group?; keywords?; disabled? }[]` | — | The choices, in order. Those with the same `group`, next to each other, stand under its name. |
| `loadOptions` | `(query: string, signal: AbortSignal) => Promise<Option[]>` | — | Fetches the choices for what is typed. Without `options` it is also asked, with an empty text, when the list opens. A value whose option has not been fetched shows as it is: give that option in `options`. Where the choices depend on another field, give the Combobox a `key`. |
| `value` | `string \| null` | — | The chosen value (controlled). `null`: none. |
| `defaultValue` | `string \| null` | — | The value chosen at first, when the field keeps it itself. |
| `onValueChange` | `(value: string \| null) => void` | — | Called with the new value, `null` when it is cleared. |
| `allowCustom` | `boolean` | `false` | A row at the end takes the text as it is, when no option has that name. |
| `customLabel` | `(text: string) => string` | `'Add “…”'` | The words of that row. |
| `start` | `ReactNode` | — | An icon before the text. The chosen option's own takes its place. |
| `clearable` | `boolean` | `true` | A clear button that pinches off the field's end while there is text. |
| `clearLabel` | `string` | `'Clear'` | The clear button's accessible name. |
| `empty` | `ReactNode` | `'No results'` | Shown when nothing matches. |
| `loadingLabel` | `string` | `'Loading'` | Beside the spinner while options are fetched. |
| `errorLabel` | `string` | `'Could not load'` | What the list says when fetching them failed. |
| `retryLabel` | `string` | `'Retry'` | The button that asks again. |
| `announcement` | `(change) => string \| null` | — | What a screen reader hears as the list changes, in your language; UI SDK's own option. Default its English words (`3 results`). |
| `size` | `'sm' \| 'md' \| 'lg'` | `'md'` | 32, 40 or 48 px tall, as Input. |
| `disabled` | `boolean` | `false` | Dimmed and not interactive. |
| `readOnly` | `boolean` | `false` | It keeps its value and does not open. |
| `required` | `boolean` | `false` | The form is not sent without a value. |
| `name` | `string` | — | Submits the value under this name; a GlassField's `name` does it too. |
| `form` | `string` | — | The id of a form elsewhere on the page. |
| `shake` | `boolean` | `true` | Shake from side to side when the value fails its check, as Input does. |
| `tempo` | `'default' \| 'quick'` | `'default'` | `quick`: the list opens in 250 ms and shuts in 200, the same motion played faster. Left out: the page's tempo. |
| `surface` | `'hybrid' \| 'liquid' \| 'frosted'` | `'hybrid'` | Which glass the field is made of, as on Input; the list is always frosted. Without it, the nearest `GlassSurfaceProvider` decides. |
| `className` | `string` | — | On the glass: its width (18rem by default) and its corners. |
| `inputClassName` | `string` | — | On the native input inside. |
| `…` | `input props` | — | Every other native prop goes to the input: `placeholder`, `aria-label`, `autoFocus`, `onBlur`… |

## Accessibility

- The WAI-ARIA combobox pattern: an input with `role="combobox"` that opens a `listbox` named as the field is. Name it with a GlassField's label or an `aria-label`.
- ↓ and ↑ open the list and move through it while the caret stays in the field; Enter takes the highlighted option, Escape shuts the list and puts the last choice back, Tab moves on. Disabled options are skipped.
- How many options are left, that nothing matches, and that fetching failed are announced; after a failure, Enter asks again.
- With reduced motion the list is there and gone at once and the droplet does not travel; without WebGL2 it is a plain frosted field and list.

Source: https://liquidglass.onemorethink.dev/docs/combobox

# GlassMultiSelect

> A field that collects several values out of a list. Each one becomes a chip before the caret, and when a line is full the glass grows down by another.

```tsx
import { GlassField, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { GlassMultiSelect } from '@/components/liquid-glass/glass-multi-select'

const teams = ['Bookings', 'Design', 'Drivers', 'Finance', 'Guides', 'Kitchen', 'Legal', 'Support'].map((label) => ({ value: label.toLowerCase(), label }))

const COLS = 13
const ROWS = 13

/** 1 around the middle of the grid, falling to 0 at its edge. */
const fade = (col: number, row: number) => {
  const distance = Math.hypot((col - (COLS - 1) / 2) / (COLS / 2), (row - (ROWS - 1) / 2) / (ROWS / 2))
  return Math.min(1, Math.max(0, (1 - distance) / 0.45))
}

// Press the field and choose a few: each one becomes a chip, and when a line is full the glass grows
// by another. Then press Backspace: the last chip turns blue, and a second press takes it away.
export default function Demo() {
  return (
    <div className="relative isolate flex h-[34rem] w-full max-w-xl items-start justify-center pt-8">
      <div aria-hidden className="absolute top-1/2 left-1/2 -z-10 grid -translate-x-1/2 -translate-y-1/2 grid-cols-[repeat(13,40px)]">
        {Array.from({ length: COLS * ROWS }, (_, i) => (
          <span key={i} className="relative size-10" style={{ opacity: fade(i % COLS, Math.floor(i / COLS)) }}>
            <span className="absolute inset-x-0 top-0 h-px bg-black/10 dark:bg-white/10" />
            <span className="absolute inset-y-0 left-0 w-px bg-black/10 dark:bg-white/10" />
          </span>
        ))}
      </div>
      <GlassField name="share" className="w-80">
        <GlassFieldLabel>Share with</GlassFieldLabel>
        <GlassMultiSelect options={teams} defaultValue={['bookings', 'guides']} placeholder="Add teams" selectAll className="w-full" />
      </GlassField>
    </div>
  )
}
```

**Use it for**

- Several values out of a known list: teams, languages, stops of a trip.
- A filter in a narrow row, with `summary`: a count in place of the chips.

**Not for**

- One value: use Combobox, or Select for a short list.
- Words that are in no list: use Tags Input.
- A few choices that fit on the page: use Checkbox or a row of Chips.

```bash
npx shadcn@4.24.1 add https://liquidglass.onemorethink.dev/r/multi-select.json
```

> The behaviour (the values, the keys of the list and of the chips, the form, positioning, ARIA) comes from UI SDK's Combobox, so Multi Select needs `@ui-sdk/core` and `@ui-sdk/react`. The install command adds them at the exact version this was built on: UI SDK is in beta and its API may still change.

## Usage

```tsx
import { GlassField, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { GlassMultiSelect } from '@/components/liquid-glass/glass-multi-select'

const [teams, setTeams] = useState<string[]>(['guides'])

<GlassField name="teams">
  <GlassFieldLabel>Share with</GlassFieldLabel>
  <GlassMultiSelect
    options={[
      { value: 'bookings', label: 'Bookings' },
      { value: 'guides', label: 'Guides' },
      { value: 'support', label: 'Support' },
    ]}
    value={teams}
    onValueChange={setTeams}
    placeholder="Add teams"
    selectAll
    className="w-full"
  />
</GlassField>
```

It is Combobox for many: the same field, the same list, and the same `options` and `loadOptions`. A press takes a row or gives it back, and a check says which are taken. In the empty field Backspace takes back the last one in two presses: the first turns its chip blue, the second removes it, so nothing goes by a slip. `selectAll` puts a row over the options that takes them all, or those that match what is typed. In a form each value is sent under `name`.

## Examples

### A limit, and a count

```tsx
import { GlassField, GlassFieldHint, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { GlassMultiSelect } from '@/components/liquid-glass/glass-multi-select'

const stops = [
  { value: 'kazbegi', label: 'Kazbegi', description: 'Mountains, 3 h' },
  { value: 'kutaisi', label: 'Kutaisi', description: 'Old town, 3 h' },
  { value: 'mestia', label: 'Mestia', description: 'Towers, 8 h' },
  { value: 'sighnaghi', label: 'Sighnaghi', description: 'Vineyards, 2 h' },
  { value: 'batumi', label: 'Batumi', description: 'Sea, 6 h' },
]
const languages = ['Arabic', 'English', 'French', 'Georgian', 'German', 'Hindi', 'Japanese', 'Spanish', 'Turkish'].map((label) => ({ value: label, label }))

// Three stops are the most: choose a third, and the others dim while the list says why. The second
// field never grows: in place of the chips it says how many are chosen.
export default function Demo() {
  return (
    <div className="flex h-[32rem] w-80 max-w-full flex-col gap-6">
      <GlassField name="stops">
        <GlassFieldLabel>Stops</GlassFieldLabel>
        <GlassMultiSelect options={stops} defaultValue={['kazbegi', 'sighnaghi']} max={3} maxLabel={(max) => `A week has room for ${max}`} placeholder="Add a stop" className="w-full" />
      </GlassField>
      <GlassField name="languages">
        <GlassFieldLabel>Languages of the guide</GlassFieldLabel>
        <GlassMultiSelect options={languages} defaultValue={['English', 'Georgian', 'Turkish']} summary={(count) => `${count} ${count === 1 ? 'language' : 'languages'}`} placeholder="Any" className="w-full" />
        <GlassFieldHint>One of them is enough.</GlassFieldHint>
      </GlassField>
    </div>
  )
}
```

`max` stops at a number: the other rows dim and the list says why, in the words of `maxLabel`. `summary` keeps the field one line tall for good, with a count in place of the chips: use it where a field that grows would push the page about.

## API reference

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `options` | `{ value; label; description?; icon?; group?; keywords?; disabled? }[]` | — | The choices, in order, as on Combobox. An option's icon stands in its chip too. |
| `loadOptions` | `(query: string, signal: AbortSignal) => Promise<Option[]>` | — | Fetches the choices for what is typed, as on Combobox. |
| `value` | `string[]` | — | The chosen values (controlled), in the order they were chosen. |
| `defaultValue` | `string[]` | — | The values chosen at first, when the field keeps them itself. |
| `onValueChange` | `(value: string[]) => void` | — | Called with the new values. |
| `selectAll` | `boolean` | `false` | A row over the options that takes them all, or those that match, and gives them back. |
| `selectAllLabel` | `string` | `'Select all'` | The words of that row. |
| `max` | `number` | — | How many can be chosen at most. |
| `maxLabel` | `(max: number) => string` | `'No more than …'` | What the list says once they are. |
| `summary` | `boolean \| ((count: number) => string)` | `false` | One line of text in place of the chips. `true` says `3 selected`; a function says it in your words. |
| `removeLabel` | `string` | `'Remove'` | What a screen reader says for a chip's button, before the chip's own words. |
| `empty` | `ReactNode` | `'No results'` | Shown when nothing matches. |
| `loadingLabel` | `string` | `'Loading'` | Beside the spinner while options are fetched. |
| `errorLabel` | `string` | `'Could not load'` | What the list says when fetching them failed. |
| `retryLabel` | `string` | `'Retry'` | The button that asks again. |
| `announcement` | `(change) => string \| null` | — | What a screen reader hears as the list changes and a chip goes, in your language; UI SDK's own option. Default its English words. |
| `placeholder` | `string` | — | Shown while nothing is chosen. |
| `size` | `'sm' \| 'md' \| 'lg'` | `'md'` | One line is 32, 40 or 48 px tall, as Input; the chips follow. |
| `disabled` | `boolean` | `false` | Dimmed and not interactive. |
| `readOnly` | `boolean` | `false` | It keeps its values and does not open. |
| `required` | `boolean` | `false` | The form is not sent without a value. |
| `name` | `string` | — | Submits each value under this name; a GlassField's `name` does it too. |
| `form` | `string` | — | The id of a form elsewhere on the page. |
| `shake` | `boolean` | `true` | Shake from side to side when the value fails its check, as Input does. |
| `tempo` | `'default' \| 'quick'` | `'default'` | `quick`: the list opens in 250 ms and shuts in 200, the same motion played faster. Left out: the page's tempo. |
| `surface` | `'hybrid' \| 'liquid' \| 'frosted'` | `'hybrid'` | Which glass the field is made of, as on Input. Without it, the nearest `GlassSurfaceProvider` decides. |
| `className` | `string` | — | On the glass: its width (18rem by default) and its corners. |
| `inputClassName` | `string` | — | On the native input inside. |
| `…` | `input props` | — | Every other native prop goes to the input: `aria-label`, `autoFocus`, `onBlur`… |

## Accessibility

- A combobox whose `listbox` takes several, named by a GlassField's label or an `aria-label`; each row says whether it is taken.
- ↓ and ↑ move through the list, Enter takes the highlighted row or gives it back, Escape shuts the list. ← from the start of the field goes to the chips, where Delete removes the one it is on; in right-to-left text it is →.
- The field is one tab stop however many chips it holds. The chip that Backspace marks is announced before it goes.
- With reduced motion the glass has its new line at once and chips come and go where they stand; without WebGL2 it is a plain frosted field and list.

Source: https://liquidglass.onemorethink.dev/docs/multi-select

# GlassListbox

> A list of choices that is always in view: the folders of a sidebar, the two panes of a picker. A flat highlight lies on the chosen row and slides to the next one.

```tsx
import { HugeiconsIcon } from '@hugeicons/react'
import { ArchiveIcon, Delete02Icon, InboxIcon, PencilEdit02Icon, SentIcon } from '@hugeicons/core-free-icons'

import { GlassListbox } from '@/components/liquid-glass/glass-listbox'

const folders = [
  { value: 'inbox', label: 'Inbox', icon: <HugeiconsIcon icon={InboxIcon} />, trailing: 12, group: 'Mail' },
  { value: 'drafts', label: 'Drafts', icon: <HugeiconsIcon icon={PencilEdit02Icon} />, trailing: 3, group: 'Mail' },
  { value: 'sent', label: 'Sent', icon: <HugeiconsIcon icon={SentIcon} />, group: 'Mail' },
  { value: 'archive', label: 'Archive', icon: <HugeiconsIcon icon={ArchiveIcon} />, group: 'Mail' },
  { value: 'trash', label: 'Trash', icon: <HugeiconsIcon icon={Delete02Icon} />, group: 'Mail' },
  { value: 'family', label: 'Family', group: 'Labels' },
  { value: 'invoices', label: 'Invoices', trailing: 1, group: 'Labels' },
  { value: 'school', label: 'School', group: 'Labels' },
  { value: 'trips', label: 'Trips', trailing: 4, group: 'Labels' },
]

// Press another folder: the highlight slides over to it. From the keyboard, the arrow keys choose as
// they go, and typing "tr" goes to Trash. Scroll, and the name of the group stays in sight.
export default function Demo() {
  return <GlassListbox aria-label="Folders" options={folders} defaultValue="inbox" className="h-72 w-64" />
}
```

**Use it for**

- A choice that decides what the rest of the screen shows: a folder, a chapter, a conversation.
- Picking several rows as in a file list, to do something with them.

**Not for**

- A choice in a form that can stay folded away: use Select.
- Things inside things: use Tree View.
- Actions rather than a choice: use Menu.

```bash
npx shadcn@4.24.1 add https://liquidglass.onemorethink.dev/r/listbox.json
```

> The behaviour (the keys, the ranges, typing to an option, focus, the form, ARIA) comes from UI SDK's Listbox, so Listbox needs `@ui-sdk/core` and `@ui-sdk/react`. The install command adds them at the exact version this was built on: UI SDK is in beta and its API may still change.

## Usage

```tsx
import { GlassListbox } from '@/components/liquid-glass/glass-listbox'

const [folder, setFolder] = useState<string | null>('inbox')

<GlassListbox
  aria-label="Folders"
  options={[
    { value: 'inbox', label: 'Inbox', icon: <InboxIcon />, trailing: 12 },
    { value: 'drafts', label: 'Drafts', icon: <PencilIcon />, trailing: 3 },
    { value: 'sent', label: 'Sent', icon: <SentIcon /> },
  ]}
  value={folder}
  onValueChange={setFolder}
  className="h-80 w-64"
/>
```

It is a plain panel, since it is mostly read. The highlight is one flat element that slides to the row you choose, a few pixels past it, and settles; held down, an arrow key has it hurry after the choice. Options of one `group` stand under its name, which stays in sight while they scroll by: give the list a height, `h-80` or `max-h-80`.

## Examples

### Several at once

```tsx
import { HugeiconsIcon } from '@hugeicons/react'
import { ArrowLeft02Icon, ArrowRight02Icon } from '@hugeicons/core-free-icons'
import { useState } from 'react'

import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassListbox } from '@/components/liquid-glass/glass-listbox'

const columns = ['Arrival', 'Departure', 'Driver', 'Group size', 'Guide', 'Hotel', 'Language', 'Price', 'Status'].map((label) => ({ value: label, label }))

// Choose as in a file list: a press takes one, ⌘ or Ctrl adds, Shift takes all up to it (on a touch
// screen a tap adds). Then send them over to the other side.
export default function Demo() {
  const [shown, setShown] = useState(['Arrival', 'Guide', 'Status'])
  const [picked, setPicked] = useState<string[]>([])
  const inTable = picked.filter((c) => shown.includes(c))
  const outside = picked.filter((c) => !shown.includes(c))
  const pane = (label: string, own: typeof columns, chosen: string[]) => (
    <div className="flex w-full min-w-0 flex-col gap-2 sm:flex-1">
      <span className="px-5 text-sm font-medium text-neutral-900 dark:text-white">{label}</span>
      <GlassListbox aria-label={label} multiple options={own} value={chosen} onValueChange={setPicked} className="h-52 sm:h-72" />
    </div>
  )
  return (
    <div className="flex w-full max-w-lg flex-col items-center gap-3 sm:flex-row">
      {pane('Columns', columns.filter((c) => !shown.includes(c.value)), outside)}
      <div className="flex gap-2 sm:flex-col">
        <GlassButton aria-label="Show in the table" disabled={!outside.length} onClick={() => setShown([...shown, ...outside])} className="w-10 px-0!">
          <HugeiconsIcon icon={ArrowRight02Icon} className="max-sm:rotate-90 rtl:sm:-scale-x-100" />
        </GlassButton>
        <GlassButton aria-label="Take out of the table" disabled={!inTable.length} onClick={() => setShown(shown.filter((c) => !inTable.includes(c)))} className="w-10 px-0!">
          <HugeiconsIcon icon={ArrowLeft02Icon} className="max-sm:rotate-90 rtl:sm:-scale-x-100" />
        </GlassButton>
      </div>
      {pane('In the table', columns.filter((c) => shown.includes(c.value)), inTable)}
    </div>
  )
}
```

With `multiple` it works as a file list does: a press takes one alone, ⌘ or Ctrl adds and takes away, Shift takes all up to it, and rows next to each other are one shape. On a touch screen a tap adds and takes away. For a list to tick, `activation="manual"` does that with every press, and the arrow keys only move.

### Over a map

```tsx
import { useState } from 'react'

import { GlassListbox } from '@/components/liquid-glass/glass-listbox'

const stops = [
  { value: 'pier', label: 'Pier 7', description: 'Every 15 min', trailing: '4 min', at: 'top-[12%] left-[92%]' },
  { value: 'market', label: 'Fish market', description: 'Every 15 min', trailing: '9 min', at: 'top-[calc(42%+6px)] left-[91%]' },
  { value: 'bridge', label: 'Old bridge', description: 'Every 30 min', trailing: '16 min', at: 'top-[78%] left-[calc(58%+6px)]' },
  { value: 'park', label: 'Botanic park', description: 'Weekends', trailing: '25 min', at: 'top-[90%] left-[24%]' },
]

// `variant="glass"` for a list that lies over something: a map, here in plain shapes. Choose a stop,
// and its mark on the map takes the colour.
export default function Demo() {
  const [stop, setStop] = useState<string | null>('market')
  return (
    <div className="relative isolate h-[26rem] w-full max-w-xl overflow-hidden rounded-3xl bg-sky-200 dark:bg-sky-950">
      <div aria-hidden className="absolute inset-0 -z-10">
        <span className="absolute -top-10 -left-10 h-64 w-72 rounded-[64px] bg-lime-100 dark:bg-emerald-950" />
        <span className="absolute top-1/2 left-10 h-72 w-80 rounded-[72px] bg-lime-100 dark:bg-emerald-950" />
        <span className="absolute top-0 left-[58%] h-full w-3 bg-white dark:bg-sky-900" />
        <span className="absolute top-[42%] left-0 h-3 w-full bg-white dark:bg-sky-900" />
        <span className="absolute top-16 left-20 size-24 rounded-full bg-orange-300 dark:bg-orange-800" />
        <span className="absolute top-72 left-32 h-10 w-40 rounded-xl bg-rose-300 dark:bg-rose-900" />
        {stops.map(({ value, at }) => (
          <span key={value} className={`absolute size-5 -translate-1/2 rounded-full border-4 border-white transition-colors duration-150 ${at} ${value === stop ? 'bg-[#1e6ef4]' : 'bg-neutral-500'}`} />
        ))}
      </div>
      <GlassListbox aria-label="Stops" variant="glass" options={stops} value={stop} onValueChange={setStop} className="absolute top-6 left-6 w-64" />
    </div>
  )
}
```

`variant="glass"` is for a list that lies over something: a pane of the glass that everything opening over the page is made of.

## API reference

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `options` | `{ value; label; description?; icon?; trailing?; group?; disabled? }[]` | — | The choices, in order. `trailing` is quiet text at the row's end: a count, a date. |
| `multiple` | `boolean` | `false` | Several can be chosen: the value is then an array. |
| `value` | `string \| null, or string[]` | — | What is chosen (controlled). `null`: nothing. |
| `defaultValue` | `string \| null, or string[]` | — | What is chosen at first, when the list keeps it itself. |
| `onValueChange` | `(value) => void` | — | Called with the new value. |
| `activation` | `'automatic' \| 'manual'` | `'automatic'` | `automatic`: the arrow keys choose as they go, and with `multiple` a press takes one alone. `manual`: they only move; Space, Enter or a press chooses, and with `multiple` adds or takes away. |
| `size` | `'sm' \| 'md' \| 'lg'` | `'md'` | Rows of 32, 40 or 48 px; with a second line 44, 52 or 60. |
| `variant` | `'plain' \| 'glass'` | `'plain'` | A panel on the page, or a pane of glass over what lies behind it. |
| `empty` | `ReactNode` | `'Nothing here'` | Shown while there are no options. |
| `disabled` | `boolean` | `false` | Dimmed and not interactive. |
| `readOnly` | `boolean` | `false` | It can be moved through and not changed. |
| `required` | `boolean` | `false` | The form is not sent without a value. |
| `name` | `string` | — | Submits the value, or each of them, under this name; a GlassField's `name` does it too. |
| `form` | `string` | — | The id of a form elsewhere on the page. |
| `className` | `string` | — | On the panel: its width (that of what it stands in by default), its height, its corners. |
| `…` | `div props` | — | Every other native prop goes to the list: `aria-label`, `onDoubleClick`… |

## Accessibility

- The WAI-ARIA listbox pattern: a `listbox` of `option`s in named groups. Name it with an `aria-label` or a GlassField's label.
- One tab stop. Arrow keys, Home, End, Page Up and Page Down move, typing goes to the option that begins so, and disabled ones are skipped. With `multiple`, Shift with an arrow key reaches on and ⌘A or Ctrl+A takes all.
- What `trailing` holds is only read: put nothing to press in a row.
- With reduced motion the highlight does not travel. Without WebGL2 the glass is a plain frosted panel.

Source: https://liquidglass.onemorethink.dev/docs/listbox

# GlassSortableList

> Rows put in order by hand. Take one by its handle and it rises as a pane of glass while the others make room; let go, and it settles into its place.

```tsx
import { HugeiconsIcon } from '@hugeicons/react'
import { Building03Icon, Coffee01Icon, FerryBoatIcon, Restaurant01Icon, Sun03Icon, Train01Icon } from '@hugeicons/core-free-icons'
import { useState } from 'react'

import { GlassSortableList } from '@/components/liquid-glass/glass-sortable-list'

const day = [
  { value: 'cafe', label: 'Café on the square', icon: <HugeiconsIcon icon={Coffee01Icon} />, trailing: '30 min' },
  { value: 'tram', label: 'Tram 28', icon: <HugeiconsIcon icon={Train01Icon} />, trailing: '25 min' },
  { value: 'tiles', label: 'Tile museum', icon: <HugeiconsIcon icon={Building03Icon} />, trailing: '1 h' },
  { value: 'market', label: 'Fish market', icon: <HugeiconsIcon icon={Restaurant01Icon} />, trailing: '45 min' },
  { value: 'ferry', label: 'Ferry to Cacilhas', icon: <HugeiconsIcon icon={FerryBoatIcon} />, trailing: '20 min' },
  { value: 'sunset', label: 'Sunset at the pier', icon: <HugeiconsIcon icon={Sun03Icon} />, trailing: '1 h' },
]

// Take a stop by its grip: it rises as a pane of glass, the others make room, and it settles where you
// let it go. On a phone, rest a finger on the grip first. From the keyboard: Tab to a grip, Space, the
// arrow keys, Space again; Escape puts it back.
export default function Demo() {
  const [stops, setStops] = useState(day)
  return <GlassSortableList aria-label="Stops of the day" items={stops} onItemsChange={setStops} className="max-w-80" />
}
```

**Use it for**

- An order that is the visitor's to decide: the stops of a day, what to do first, the pictures of an album.
- Things that go from one list to another: to pack, packed.

**Not for**

- An order that follows from the data, by date or by price: use Data Table.
- Work that moves through stages: use Kanban, which is made of these lists.
- Things inside things: use Tree View.

```bash
npx shadcn@4.24.1 add https://liquidglass.onemorethink.dev/r/sortable-list.json
```

## Usage

```tsx
import { GlassSortableList } from '@/components/liquid-glass/glass-sortable-list'

const [stops, setStops] = useState([
  { value: 'cafe', label: 'Café on the square', icon: <CoffeeIcon />, trailing: '30 min' },
  { value: 'tram', label: 'Tram 28', icon: <TramIcon />, trailing: '25 min' },
  { value: 'ferry', label: 'Ferry to Cacilhas', icon: <FerryIcon />, trailing: '20 min' },
])

<GlassSortableList
  aria-label="Stops of the day"
  items={stops}
  onItemsChange={(next, move) => {
    setStops(next)
    save(move.value, move.to.index)
  }}
  className="max-w-80"
/>
```

`onItemsChange` runs once, when the row is let go, with the rows in their new order and the one move that made it. A mouse lifts a row by its handle at once; a finger rests on it for a fifth of a second first, so a swipe over the list still scrolls. Near an edge the list scrolls, and so does the page. Change the order from elsewhere, and the rows slide to their new places too. With `defaultItems` the list keeps the order itself.

## Examples

### A grid, taken anywhere

```tsx
import { useState } from 'react'

import { GlassSortableList } from '@/components/liquid-glass/glass-sortable-list'

const album = [
  { value: 'pier', label: 'Pier at dusk', sky: 'bg-orange-300', shape: 'inset-x-0 bottom-0 h-2/5 bg-indigo-900', mark: 'top-[34%] left-1/2 size-8 -translate-x-1/2 rounded-full bg-rose-500' },
  { value: 'tram', label: 'Tram', sky: 'bg-sky-200', shape: 'inset-x-0 bottom-0 h-1/4 bg-neutral-500', mark: 'bottom-[16%] left-1/2 h-10 w-14 -translate-x-1/2 rounded-lg bg-yellow-400' },
  { value: 'tiles', label: 'Blue tiles', sky: 'bg-blue-100', shape: 'inset-y-0 left-1/2 w-1/2 bg-blue-600', mark: 'inset-0 m-auto size-9 rotate-45 rounded-sm bg-blue-400' },
  { value: 'hill', label: 'Up the hill', sky: 'bg-cyan-200', shape: '-bottom-1/3 -left-1/4 size-32 rounded-full bg-emerald-600', mark: 'top-3 right-3 size-6 rounded-full bg-yellow-300' },
  { value: 'lemon', label: 'Lemons', sky: 'bg-lime-200', shape: 'top-4 left-4 h-9 w-12 rounded-[50%] bg-yellow-400', mark: 'right-4 bottom-4 h-9 w-12 rounded-[50%] bg-yellow-500' },
  { value: 'night', label: 'Last night', sky: 'bg-indigo-950', shape: 'inset-x-0 bottom-0 h-1/3 bg-indigo-800', mark: 'top-4 left-5 size-7 rounded-full bg-amber-100' },
]

// Without a handle the whole picture can be taken: drag one, and the others go round it, from line to
// line. On a phone, rest a finger on it first; a finger that moves at once scrolls. With the keyboard
// each picture is a stop of its own, and all four arrow keys move it.
export default function Demo() {
  const [pictures, setPictures] = useState(album)
  return (
    <GlassSortableList
      aria-label="Album"
      layout="grid"
      items={pictures}
      onItemsChange={setPictures}
      className="max-w-96"
      listClassName="grid-cols-3"
      renderItem={({ label, sky, shape, mark }) => (
        <figure className="p-1.5">
          <div aria-hidden className={`relative aspect-square overflow-hidden rounded-lg ${sky}`}>
            <span className={`absolute ${shape}`} />
            <span className={`absolute ${mark}`} />
          </div>
          <figcaption className="truncate px-1 pt-1.5 text-center text-xs leading-4 font-medium">{label}</figcaption>
        </figure>
      )}
    />
  )
}
```

`layout="grid"` runs from line to line, and `layout="horizontal"` side by side; neither has a handle unless you ask for one, and the whole row can be taken, but for the fields and the buttons in it. A mouse has to go 4 px first, so a click stays a click. `renderItem` draws what is in a row, and `itemClassName` gives a row corners and a ground of its own, which make way for the glass while it is lifted.

### From one list to another

```tsx
import { useState } from 'react'

import { GlassSortableGroup, GlassSortableList } from '@/components/liquid-glass/glass-sortable-list'

const start = {
  left: [
    { value: 'passports', label: 'Passports' },
    { value: 'charger', label: 'Phone charger' },
    { value: 'coat', label: 'Rain coat' },
    { value: 'book', label: 'A long book' },
  ],
  packed: [
    { value: 'socks', label: 'Six pairs of socks' },
    { value: 'soap', label: 'Soap' },
  ],
}

// Take something from one list to the other: the panel it comes into grows for it and the one it leaves
// closes behind it. From the keyboard, once a row is lifted, ← and → take it across (↑ and ↓ where the
// lists stand one over the other).
export default function Demo() {
  const [lists, setLists] = useState(start)
  return (
    <div className="grid min-h-80 w-full max-w-lg content-start gap-6 sm:grid-cols-2 sm:gap-4">
      <GlassSortableGroup lists={lists} onListsChange={setLists}>
        {(['left', 'packed'] as const).map((name) => (
          <section key={name} className="flex flex-col gap-2">
            <h3 id={name} className="px-5 text-[13px] font-medium text-neutral-600 dark:text-neutral-400">
              {name === 'left' ? 'To pack' : 'In the bag'}
            </h3>
            <GlassSortableList name={name} aria-labelledby={name} empty={name === 'left' ? 'All packed' : 'Nothing yet'} />
          </section>
        ))}
      </GlassSortableGroup>
    </div>
  )
}
```

A GlassSortableGroup holds the rows of several lists by name, and each list in it takes its own by its `name`. The group draws nothing: put the lists where you like. A row goes to the list the pointer is over, or nearest to. `onOverChange` says where it would go before it is let go of, for a count that goes along.

## API reference

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `items` | `{ value; label; description?; icon?; trailing?; disabled? }[]` | — | The rows, in order (controlled). Add fields of your own for `renderItem`. |
| `defaultItems` | `item[]` | — | The rows at first, when the list keeps their order itself. |
| `onItemsChange` | `(items, { value, from, to }) => void` | — | Called once a row is let go in a new place. `from` and `to` are `{ list, index }`, counted without the row that moved. Leave `items` as they were and it glides back. |
| `layout` | `'vertical' \| 'horizontal' \| 'grid'` | `'vertical'` | How the rows run. |
| `handle` | `'start' \| 'end' \| 'own' \| false` | `'end', or false` | Where the handle stands: `end` in a vertical list, else `false`, and the whole row can be taken. `own`: a GlassSortableHandle stands in what you draw. |
| `renderItem` | `(item, index) => ReactNode` | — | What is in a row, in place of its icon, name and what is at its end. |
| `size` | `'sm' \| 'md' \| 'lg'` | `'md'` | Rows of 32, 40 or 48 px; with a second line 44, 52 or 60. |
| `variant` | `'panel' \| 'bare'` | `'panel'` | On a plain panel, or with nothing under it, for a card or a panel of yours. |
| `empty` | `ReactNode` | `'Nothing here'` | Shown while there is nothing in it. A row can still be put there. |
| `disabled` | `boolean` | `false` | Nothing can be lifted or put in, and a row that is held goes back. A single row takes `disabled` in its item: it stays put, and the others pass it. |
| `handleLabel` | `string` | `'Move'` | What a screen reader says for a handle, before the row's name. |
| `announce` | `{ help?; lift?; move?; drop?; cancel? }` | — | What a screen reader is told: `help` is a sentence, the others are functions of `{ label, position, total, list }`. English by default. |
| `tilt` | `number` | `0` | How far a lifted row leans with its speed, in degrees. |
| `className` | `string` | — | On the panel: its width, its corners, its height (`max-h-80`: it scrolls then). |
| `listClassName / itemClassName` | `string` | — | On the list in it (`gap-*`, `grid-cols-*`), and on each row (`rounded-*`, `bg-*`, `border`). |
| `name` | `string` | — | In a GlassSortableGroup: which of its lists this is. `items`, `announce` and `tilt` are the group's then. |
| `…` | `ul props` | — | Every other native prop goes to the list: `aria-label`, `onScroll`… |
| `GlassSortableGroup lists / defaultLists` | `Record<string, item[]>` | — | The rows of each list, by its name: yours to keep, or only at first. |
| `GlassSortableGroup onListsChange` | `(lists, { value, from, to }) => void` | — | Called once a row is let go in a new place, with all the lists. |
| `GlassSortableGroup onOverChange` | `({ value, from, to } \| null) => void` | — | Called while a row is in the hand, with where it would go now; with `null` once it is let go. |
| `GlassSortableGroup announce / tilt` | `as above` | — | For all the lists in it. |
| `GlassSortableHandle` | `button props` | — | The grip, for a row you draw yourself with `handle="own"`. Children take the grip's place. |

## Accessibility

- Every row has one button, its handle, named "Move" and the row. Where the whole row is taken by the pointer the button is still there for the keyboard, and shows only its ring.
- Space or Enter lifts a row and lets it go, the arrow keys, Home and End move it, and Escape puts it back. In a group, the arrow keys go on into the list that lies that way. Leaving with Tab lets it go.
- Lifting, every place on the way and letting go are read out (`announce`).
- Not everyone can drag, and a touch screen has no arrow keys: offer "Move up" and "Move down" in a menu too, by changing `items`. The rows slide then as well.
- With reduced motion a lifted row does not grow, and the others change places at once. Without WebGL2 the pane is a plain frosted one.

Source: https://liquidglass.onemorethink.dev/docs/sortable-list

# GlassKanban

> Cards in columns: what is to do, what is on its way, what is done. Take a card and it comes off the board as a pane of glass that leans as it goes; the column it is over makes room for it.

```tsx
import { useState } from 'react'

import { GlassKanban } from '@/components/liquid-glass/glass-kanban'

const columns = [
  { value: 'todo', label: 'To do' },
  { value: 'doing', label: 'Doing', limit: 2 },
  { value: 'done', label: 'Done' },
]
const start = [
  { value: 'ferry', label: 'Book the ferry', description: 'Friday, eight people, two bikes', column: 'todo' },
  { value: 'tents', label: 'Borrow the big tent', description: 'Kofi has one', column: 'todo' },
  { value: 'route', label: 'Draw the route', description: 'Not more than 20 km a day', column: 'todo' },
  { value: 'menu', label: 'Menu for the first night', description: 'Priya does not eat fish', column: 'doing' },
  { value: 'cabin', label: 'Ask about the cabin', column: 'doing' },
  { value: 'days', label: 'Agree on the days', description: '12 to 16 June', column: 'done' },
]

// Take a card and carry it over: it comes off the board as glass, leans as it goes, and the column it
// is over makes room and counts it already. A third card under Doing turns that count orange. From the
// keyboard: Tab to a card, Space, the arrow keys, Space. The arrow in a header folds its column.
export default function Demo() {
  const [cards, setCards] = useState(start)
  return (
    // The board runs from one side of the stage to the other (`data-bleed`: the site's stages drop their side padding for it).
    <div data-bleed className="w-full">
      <GlassKanban aria-label="Trip to the island" columns={columns} cards={cards} onCardsChange={setCards} className="h-[24rem]" listClassName="px-6 sm:px-8" />
    </div>
  )
}
```

**Use it for**

- Work that goes through stages, where it matters how much stands in each: tasks, orders, applications.
- A plan a few people look at together and change by hand.

**Not for**

- One list to put in order, or two to pass things between: use Sortable List.
- Many things with many values each, to sort and to filter: use Data Table.
- The steps of one task: use Stepper.

```bash
npx shadcn@4.24.1 add https://liquidglass.onemorethink.dev/r/kanban.json
```

## Usage

```tsx
import { GlassKanban } from '@/components/liquid-glass/glass-kanban'

const [cards, setCards] = useState([
  { value: 'ferry', label: 'Book the ferry', description: 'Friday, eight people', column: 'todo' },
  { value: 'menu', label: 'Menu for the first night', column: 'doing' },
])

<GlassKanban
  aria-label="Trip to the island"
  columns={[
    { value: 'todo', label: 'To do' },
    { value: 'doing', label: 'Doing', limit: 2 },
    { value: 'done', label: 'Done' },
  ]}
  cards={cards}
  onCardsChange={setCards}
  onMove={(card, to) => save(card, to.column, to.index)}
/>
```

A card says which column it is in, and the order of `cards` is their order in each. `onCardsChange` gives them back after a move, and `onMove` only the one that moved, for your server. The board is 30rem tall unless you give it a height, and every column scrolls in it. Columns are 280 px; what does not fit scrolls sideways, and in a place as narrow as a phone the board goes column by column, also under a card that is held at its side.

## Examples

### Cards of your own

```tsx
import { useState } from 'react'

import { GlassAvatar } from '@/components/liquid-glass/glass-avatar'
import { GlassChip } from '@/components/liquid-glass/glass-chip'
import { GlassKanban } from '@/components/liquid-glass/glass-kanban'

const rooms = [
  { value: 'later', label: 'For tomorrow' },
  { value: 'new', label: 'New' },
  { value: 'kitchen', label: 'In the kitchen', limit: 3 },
  { value: 'ready', label: 'Ready' },
]
const start = [
  { value: '418', label: 'Order 418', column: 'new', what: 'Two margheritas, one salad', who: 'Yuki Tanaka', due: '12:40' },
  { value: '419', label: 'Order 419', column: 'new', what: 'Lasagne for six', who: 'Omar Haddad', due: '13:15', note: 'No nuts' },
  { value: '415', label: 'Order 415', column: 'kitchen', what: 'Four soups of the day', who: 'Ana Beridze', due: '12:25', late: true },
  { value: '416', label: 'Order 416', column: 'kitchen', what: 'One calzone', who: 'Kofi Mensah', due: '12:30' },
  { value: '412', label: 'Order 412', column: 'ready', what: 'Tiramisu, eight pieces', who: 'Mateo Silva', due: '12:10' },
  { value: '421', label: 'Order 421', column: 'later', what: 'Bread and olives', who: 'Priya Nair', due: '9:00' },
]

// Cards of your own (`renderCard`), a button in every header (`onAdd`) and columns that can be moved: take
// one by its header. “For tomorrow” is folded: hold a card over it and it opens, or press its arrow.
export default function Demo() {
  const [orders, setOrders] = useState<((typeof start)[number] & { note?: string; late?: boolean })[]>(start)
  const next = 1 + Math.max(...orders.map(({ value }) => Number(value)))
  return (
    <div data-bleed className="w-full">
      <GlassKanban
        aria-label="Orders at noon"
        defaultColumns={rooms}
        defaultCollapsed={['later']}
        cards={orders}
        onCardsChange={setOrders}
        onAdd={(column) => setOrders([...orders, { value: String(next), label: `Order ${next}`, column, what: 'Soup and bread', who: 'Leilani Kahale', due: '13:30' }])}
        addLabel="Add an order to"
        renderCard={({ label, what, who, due, note, late }) => (
          <div className="flex flex-col gap-2 p-3.5 text-sm leading-5">
            <div className="flex items-center justify-between">
              <span className="font-semibold">{label}</span>
              <span className={`text-[13px] tabular-nums ${late ? 'font-medium text-red-700 dark:text-red-400' : 'text-neutral-600 dark:text-neutral-400'}`}>{due}</span>
            </div>
            <p>{what}</p>
            <div className="flex h-6 items-center gap-2 text-[13px]">
              <GlassAvatar size="xs" name={who} aria-hidden />
              <span className="min-w-0 truncate text-neutral-600 dark:text-neutral-400">{who}</span>
              {note && (
                <GlassChip size="sm" tone="orange" className="ms-auto">
                  {note}
                </GlassChip>
              )}
            </div>
          </div>
        )}
        className="h-[27rem]"
        listClassName="px-6 sm:px-8"
      />
    </div>
  )
}
```

`renderCard` draws what is on a card. With `onAdd` every header has a button that asks for a new one, and with `defaultColumns` (or `onColumnsChange`) a column can be taken by its header and moved. A folded column is a strip with its name and count; hold a card over it for a moment and it opens. A `limit` stops nobody: the count goes along with the card in your hand and turns orange past it.

## API reference

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `columns` | `{ value; label; limit? }[]` | — | The columns, in order. `limit` is how many cards one is meant to hold. |
| `defaultColumns / onColumnsChange` | `column[] / (columns) => void` | — | Either lets the columns be moved: the board keeps their order, or you do. |
| `cards` | `{ value; label; column; description?; icon?; trailing?; disabled? }[]` | — | The cards (controlled). Add fields of your own for `renderCard`. |
| `defaultCards` | `card[]` | — | The cards at first, when the board keeps them itself. |
| `onCardsChange` | `(cards) => void` | — | Called with the cards after a move. Leave them as they were and the card glides back. |
| `onMove` | `(value, to, from) => void` | — | Called with the one card that moved; `to` and `from` are `{ column, index }`, counted without it. |
| `renderCard` | `(card) => ReactNode` | — | What is on a card, in place of its icon, name and second line. |
| `onAdd` | `(column) => void` | — | Gives every column a button for a new card. |
| `collapsed / defaultCollapsed / onCollapsedChange` | `string[] / string[] / (collapsed) => void` | — | The columns that are folded: yours to control, or only at first. |
| `empty` | `ReactNode` | `'No cards'` | Shown in a column with no cards. |
| `disabled` | `boolean` | `false` | Nothing can be moved. |
| `handleLabel / addLabel / foldLabel / unfoldLabel` | `string` | `'Move' / 'Add a card to' / 'Fold' / 'Unfold'` | What a screen reader says for each button, before the name of the card or the column. |
| `countLabel` | `(count, limit?) => string` | `'3 of 2 cards'` | What a screen reader says for a column's count. |
| `announce` | `{ help?; lift?; move?; drop?; cancel? }` | — | What a screen reader is told while something is moved, as Sortable List's. |
| `className` | `string` | — | On the board: its height (`h-[30rem]` by default), its width. |
| `listClassName` | `string` | — | On the row of columns: the room at its two ends (`px-6`), which scrolls along, and its gaps. |
| `…` | `ul props` | — | Every other native prop goes to the row of columns: `aria-label`… |

## Accessibility

- Lists in a list, each with its name; a column's count is read as a sentence, with its limit.
- Tab goes from card to card. Space lifts one, up and down move it in its column, left and right take it to the next, Space lets it go and Escape puts it back; each place is read out. A column that can be moved has the same button on its header.
- Not everyone can drag, and a touch screen has no arrow keys: offer the columns in a menu on the card too, by changing its `column`.
- With reduced motion a card does not grow or lean, and the others make room at once. Without WebGL2 the lifted card is a plain frosted one.

Source: https://liquidglass.onemorethink.dev/docs/kanban

# GlassButtonGroup

> Related actions in one body of glass. The buttons share a single lens: point at any of them and the whole body swells.

```tsx
import { HugeiconsIcon } from '@hugeicons/react'
import { ArchiveIcon, ArrowLeft02Icon, BellOffIcon, Clock01Icon, Delete02Icon, EllipsisIcon, Flag02Icon, MailOpenIcon, Tag01Icon } from '@hugeicons/core-free-icons'

import { GlassButtonGroup, GlassButtonGroupItem } from '@/components/liquid-glass'
import { GlassMenu, GlassMenuContent, GlassMenuItem, GlassMenuSeparator, GlassMenuTrigger } from '@/components/liquid-glass/glass-menu'

const COLS = 13
const ROWS = 7

/** 1 around the middle of the grid, falling to 0 at its edge. */
const fade = (col: number, row: number) => {
  const distance = Math.hypot((col - (COLS - 1) / 2) / (COLS / 2), (row - (ROWS - 1) / 2) / (ROWS / 2))
  return Math.min(1, Math.max(0, (1 - distance) / 0.45))
}

// The actions of a message. Some share a body of glass, some stand apart: nested groups, with
// the outer one only spacing them. The glass is clear: it bends the grid behind it, and its rim
// mirrors what lies beside it. Back and Snooze are icons until the pointer, a finger or the
// keyboard's focus is on them: then their word comes in beside the icon (`reveal`) and the
// bodies beside them make room. Archive and Report have their word where the row fits
// (`--glass-open`) and do the same where it does not (a phone).
// The three dots stand apart and are a Menu: their glass grows down into the menu and the dots
// go, and it runs back the same way.
// Point at a body and it swells; press and it grows. Behind them, the Press demo's fine grid
// on the page's own colour, centred on the glass: plain DOM, every cell draws its own top
// and left line, fainter towards the edge.
export default function Demo() {
  return (
    <div className="@container relative isolate flex h-72 w-full max-w-xl items-center justify-center">
      <div aria-hidden className="absolute top-1/2 left-1/2 -z-10 grid -translate-x-1/2 -translate-y-1/2 grid-cols-[repeat(13,40px)]">
        {Array.from({ length: COLS * ROWS }, (_, i) => (
          <span key={i} className="relative size-10" style={{ opacity: fade(i % COLS, Math.floor(i / COLS)) }}>
            <span className="absolute inset-x-0 top-0 h-px bg-black/10 dark:bg-white/10" />
            <span className="absolute inset-y-0 left-0 w-px bg-black/10 dark:bg-white/10" />
          </span>
        ))}
      </div>
      <GlassButtonGroup aria-label="Message">
        <GlassButtonGroup>
          <GlassButtonGroupItem reveal="Back">
            <HugeiconsIcon icon={ArrowLeft02Icon} />
          </GlassButtonGroupItem>
        </GlassButtonGroup>
        <GlassButtonGroup>
          <GlassButtonGroupItem reveal="Archive" className="@min-[440px]:[--glass-open:1]">
            <HugeiconsIcon icon={ArchiveIcon} />
          </GlassButtonGroupItem>
          <GlassButtonGroupItem reveal="Report" className="@min-[440px]:[--glass-open:1]">
            <HugeiconsIcon icon={Flag02Icon} />
          </GlassButtonGroupItem>
        </GlassButtonGroup>
        <GlassButtonGroup>
          <GlassButtonGroupItem reveal="Snooze">
            <HugeiconsIcon icon={Clock01Icon} />
          </GlassButtonGroupItem>
        </GlassButtonGroup>
        <GlassMenu>
          <GlassButtonGroup>
            <GlassMenuTrigger asChild>
              <GlassButtonGroupItem aria-label="More" className="px-0">
                <HugeiconsIcon icon={EllipsisIcon} />
              </GlassButtonGroupItem>
            </GlassMenuTrigger>
          </GlassButtonGroup>
          <GlassMenuContent align="end">
            <GlassMenuItem>
              <HugeiconsIcon icon={MailOpenIcon} />
              Mark as read
            </GlassMenuItem>
            <GlassMenuItem>
              <HugeiconsIcon icon={Tag01Icon} />
              Add label
            </GlassMenuItem>
            <GlassMenuItem>
              <HugeiconsIcon icon={BellOffIcon} />
              Mute thread
            </GlassMenuItem>
            <GlassMenuSeparator />
            <GlassMenuItem destructive>
              <HugeiconsIcon icon={Delete02Icon} />
              Delete
            </GlassMenuItem>
          </GlassMenuContent>
        </GlassMenu>
      </GlassButtonGroup>
    </div>
  )
}
```

**Use it for**

- Two to five actions on the same thing: a message toolbar, map controls, a split button.
- A main action with its options next to it, divided by a separator.

**Not for**

- Choosing between options, where one stays selected: use Tabs.
- A single action: use Button.
- Unrelated actions: one body says they belong together.

```bash
npx shadcn@4.24.1 add https://liquidglass.onemorethink.dev/r/button-group.json
```

> The group is a toolbar, and its behaviour (one tab stop, the arrow keys between its items, disabled items that stay reachable, ARIA) comes from UI SDK, so Button Group needs `@ui-sdk/core` and `@ui-sdk/react`. The install command adds them at the exact version this was built on: UI SDK is in beta and its API may still change.

## Usage

```tsx
import {
  GlassButtonGroup,
  GlassButtonGroupItem,
  GlassButtonGroupSeparator,
  GlassButtonGroupText,
} from '@/components/liquid-glass'

<GlassButtonGroup aria-label="Message">
  <GlassButtonGroupItem onClick={archive}>Archive</GlassButtonGroupItem>
  <GlassButtonGroupItem onClick={report}>Report</GlassButtonGroupItem>
  <GlassButtonGroupSeparator />
  <GlassButtonGroupItem aria-label="More"><Ellipsis /></GlassButtonGroupItem>
</GlassButtonGroup>
```

The group is the glass, and the glass is Button's, with its light and shadow. It is clear glass, which bends the page behind it, unless you colour it. Its items are plain buttons lying in it, with no glass of their own. Do not put a Button inside: a lens within a lens bends nothing. The items get no background of their own under the pointer: the glass answers for the whole group.

## Together and apart

Nest groups to keep some actions in one body and others on their own. The outer group draws no glass: it only lays the inner ones out with space between them, and a group with a single item is a button standing apart.

```tsx
<GlassButtonGroup aria-label="Message">
  <GlassButtonGroup>
    <GlassButtonGroupItem aria-label="Back" className="px-0"><ArrowLeft /></GlassButtonGroupItem>
  </GlassButtonGroup>
  <GlassButtonGroup>
    <GlassButtonGroupItem>Archive</GlassButtonGroupItem>
    <GlassButtonGroupItem>Report</GlassButtonGroupItem>
  </GlassButtonGroup>
</GlassButtonGroup>
```

## An icon that shows its word

Give an icon item its word with `reveal`: under the pointer, or with the keyboard's focus on it, the word comes in beside the icon and goes again after. Under a finger it comes in too, and stays a moment after the finger has lifted. The icon stays where it is; the body grows to make room for the word, in 320 ms that begin as gently as they end, and the bodies beside it move over, their glass with them. The word is the item's `aria-label` too, so it needs no other. The item is square at rest by itself: leave `px-0` out. `--glass-open: 1` on the item keeps the word shown, so a breakpoint class such as `sm:[--glass-open:1]` gives a label where there is room and an icon that shows its word where there is not. In the example above Back and Snooze are always icons, and Archive and Report are on a phone. The change is `GlassReveal` of `glass-layer.tsx` with `keep`; without it the word takes the icon's place, as in the header of a Toast list. Use it, with `GLASS_REVEAL` for the timing and `followGlass` for the glass beside it, for a button of your own.

```tsx
<GlassButtonGroup aria-label="Message">
  <GlassButtonGroup>
    <GlassButtonGroupItem reveal="Back" onClick={back}><ArrowLeft /></GlassButtonGroupItem>
  </GlassButtonGroup>
  <GlassButtonGroup>
    <GlassButtonGroupItem>Archive</GlassButtonGroupItem>
    <GlassButtonGroupItem>Report</GlassButtonGroupItem>
  </GlassButtonGroup>
</GlassButtonGroup>
```

## With a menu

For the actions that do not fit, wrap one group in a Menu and put its trigger on the three dots with `asChild`: the group's glass grows into the menu and the dots go, and it runs back the same way. The example above does it. A Dropdown Menu works the same way. See Menu and Dropdown Menu.

## Examples

### Split, text and sizes

```tsx
import { HugeiconsIcon } from '@hugeicons/react'
import { ChevronDownIcon, CopyIcon, GitBranchIcon } from '@hugeicons/core-free-icons'

import { GlassButtonGroup, GlassButtonGroupItem, GlassButtonGroupSeparator, GlassButtonGroupText } from '@/components/liquid-glass'

// Clear glass on the page's own colour, with nothing behind it to bend. Top: a split button, the main action
// and its options in one body. Bottom: text that is not a button, and the three sizes.
export default function Demo() {
  return (
    <div className="flex flex-col items-center gap-10">
      <div className="flex flex-wrap items-center justify-center gap-4">
        <GlassButtonGroup size="lg">
          <GlassButtonGroupItem>Follow</GlassButtonGroupItem>
          <GlassButtonGroupSeparator />
          <GlassButtonGroupItem aria-label="Follow options">
            <HugeiconsIcon icon={ChevronDownIcon} />
          </GlassButtonGroupItem>
        </GlassButtonGroup>
        <GlassButtonGroup size="lg">
          <GlassButtonGroupText>
            <HugeiconsIcon icon={GitBranchIcon} />
            main
          </GlassButtonGroupText>
          <GlassButtonGroupSeparator />
          <GlassButtonGroupItem>
            <HugeiconsIcon icon={CopyIcon} />
            Copy
          </GlassButtonGroupItem>
        </GlassButtonGroup>
      </div>
      <div className="flex flex-wrap items-center justify-center gap-4">
        {(['sm', 'md', 'lg'] as const).map((size) => (
          <GlassButtonGroup key={size} size={size}>
            <GlassButtonGroupItem>Cut</GlassButtonGroupItem>
            <GlassButtonGroupItem>Copy</GlassButtonGroupItem>
            <GlassButtonGroupItem>Paste</GlassButtonGroupItem>
          </GlassButtonGroup>
        ))}
      </div>
    </div>
  )
}
```

Colour the glass with a normal class on the group, such as `bg-blue-600 text-white`; without one it is clear glass that bends the page, and `material="tinted"` makes it white. A separator between a main action and a small second item makes a split button. `GlassButtonGroupText` is text that is not a button: a unit, a branch name, a count.

### Vertical

```tsx
import { HugeiconsIcon } from '@hugeicons/react'
import { LocateFixedIcon, MinusIcon, PlusIcon } from '@hugeicons/core-free-icons'
import { useState } from 'react'

import { GlassButtonGroup, GlassButtonGroupItem, GlassButtonGroupSeparator } from '@/components/liquid-glass'

// `orientation="vertical"` stacks the items, and the separators turn with them. Here it is
// the zoom control of a map drawn in flat colour: blocks, a park, water and two roads.
export default function Demo() {
  const [zoom, setZoom] = useState(3)
  return (
    <div className="relative isolate flex h-80 w-full max-w-xl items-center justify-end overflow-hidden rounded-3xl bg-stone-200 pr-8 dark:bg-stone-800">
      <div aria-hidden className="absolute inset-0 -z-10">
        <span className="absolute top-0 right-0 h-28 w-56 bg-sky-400 dark:bg-sky-700" />
        <span className="absolute right-24 bottom-0 h-36 w-40 bg-emerald-400 dark:bg-emerald-700" />
        <span className="absolute top-8 left-8 h-24 w-40 rounded-xl bg-stone-300 dark:bg-stone-700" />
        <span className="absolute bottom-8 left-8 h-28 w-28 rounded-xl bg-stone-300 dark:bg-stone-700" />
        <span className="absolute bottom-8 left-44 h-28 w-24 rounded-xl bg-amber-300 dark:bg-amber-600" />
        <span className="absolute inset-x-0 top-36 h-5 bg-white dark:bg-stone-600" />
        <span className="absolute inset-y-0 right-16 w-5 bg-white dark:bg-stone-600" />
        <span className="absolute top-12 left-12 text-sm font-semibold text-stone-500 dark:text-stone-400">Zoom {zoom}</span>
      </div>
      <GlassButtonGroup aria-label="Map" orientation="vertical" size="lg">
        <GlassButtonGroupItem aria-label="Zoom in" disabled={zoom === 5} onClick={() => setZoom(zoom + 1)} className="px-0">
          <HugeiconsIcon icon={PlusIcon} />
        </GlassButtonGroupItem>
        <GlassButtonGroupItem aria-label="Zoom out" disabled={zoom === 1} onClick={() => setZoom(zoom - 1)} className="px-0">
          <HugeiconsIcon icon={MinusIcon} />
        </GlassButtonGroupItem>
        <GlassButtonGroupSeparator />
        <GlassButtonGroupItem aria-label="My location" className="px-0">
          <HugeiconsIcon icon={LocateFixedIcon} />
        </GlassButtonGroupItem>
      </GlassButtonGroup>
    </div>
  )
}
```

`orientation="vertical"` stacks the items; the separators turn with them and the body takes corners that sit concentric with its items. For icon-only items, add `px-0` to keep them square and give each an `aria-label`.

> Speed: the preview above has a Default / Quick switch. Quick plays Emil Kowalski's timings; the default is the speed the glass was made with. Set it on one component with `tempo`, or for the whole page once with `setGlassTempo('quick')`; the prop wins over the page. Nothing extra to install.

## API reference

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `backdrop` | `string` | — | On `GlassButtonGroup`, clear glass: CSS selector of an ancestor whose content it bends, for a group that lies on something of its own. Default: the page. |
| `tempo` | `'default' \| 'quick'` | `'default'` | On `GlassButtonGroup`: `quick`: the label changes in 250 ms instead of about 400 (Emil Kowalski's timings). Left out: the page's tempo (`setGlassTempo`), else `default`, the speed it was made with. |
| `orientation` | `'horizontal' \| 'vertical'` | `'horizontal'` | Side by side or stacked. |
| `size` | `'sm' \| 'md' \| 'lg'` | `'md'` | Height of a horizontal group: 32, 40 or 48 px. The items follow. |
| `material` | `'clear' \| 'tinted'` | `'clear'` | Clear bends the page. A `bg-*` class of your own makes it `tinted`, in that colour; `tinted` without one is white. |
| `surface` | `'hybrid' \| 'liquid' \| 'frosted'` | `'hybrid'` | Which glass: `hybrid`, frosted with a clear rim, the clear `liquid` or the milky `frosted`; clear glass only. Without it, the nearest `GlassSurfaceProvider` decides, else `hybrid`, or `liquid` where you give a `tint`. |
| `tint` | `number` | `0.6` | Clear glass only: how much tint covers the backdrop (0–1). |
| `disabled` | `boolean` | `false` | Stops every item from being used. They stay reachable with the arrow keys, so the group keeps its tab stop. |
| `loop` | `boolean` | `true` | Whether the arrow keys wrap from the last item to the first. Set it on the outermost group. |
| `…rest` | `div attributes` | — | Passed to the group (`aria-label`, `className`…). |
| `GlassButtonGroupItem asChild` | `boolean` | `false` | Render the item on its single child element (a router `<Link>`, which stays a link) instead of a `<button>`. Otherwise it takes button attributes (`onClick`, `disabled`…); a disabled item stays reachable with the arrow keys and does nothing when pressed. |
| `GlassButtonGroupItem reveal` | `string` | — | The word of an item that is an icon: under the pointer or the keyboard's focus it comes in beside the icon, and goes again after; under a finger it stays a moment. It is the item's `aria-label` too, unless you give one. `--glass-open: 1` on the item keeps the word shown (`sm:[--glass-open:1]`). Not with `asChild`. |
| `GlassButtonGroupSeparator` | `className` | — | A hairline between two items. It turns with the group. |
| `GlassButtonGroupText` | `span attributes` | — | Text that is not a button. |

## Accessibility

- The group has `role="toolbar"`: name it with `aria-label` or `aria-labelledby`. A group nested in it is a `group` of the same toolbar.
- Tab stops in the group once, on the item focused last. The arrow keys move between the items (up and down in a vertical group), Home and End go to the first and the last, and Tab leaves.
- Every item is a real `<button>`: Enter and Space press it. A disabled item keeps its place among the arrow keys with `aria-disabled`, so a screen reader still finds it.
- Icon-only items need an `aria-label`. Separators are `role="separator"`.
- Without WebGL2 it keeps its plain CSS colour.

Source: https://liquidglass.onemorethink.dev/docs/button-group

# GlassToggle

> A button that stays down: Pin, Mute, Favourite. Coloured glass floods it from where the press landed, and runs back out where you press it again.

```tsx
import { HugeiconsIcon } from '@hugeicons/react'
import { MicIcon, MicOff01Icon, PinIcon, StarIcon } from '@hugeicons/core-free-icons'

import { GlassToggle } from '@/components/liquid-glass/glass-toggle'

const COLS = 13
const ROWS = 7

/** 1 around the middle of the grid, falling to 0 at its edge. */
const fade = (col: number, row: number) => {
  const distance = Math.hypot((col - (COLS - 1) / 2) / (COLS / 2), (row - (ROWS - 1) / 2) / (ROWS / 2))
  return Math.min(1, Math.max(0, (1 - distance) / 0.45))
}

// Press one near its edge: the colour runs in from that point, and the outline of the icon fills.
// Press it again somewhere else, and it runs out there.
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
      <GlassToggle size="lg" defaultPressed icon={<HugeiconsIcon icon={PinIcon} />} pressedIcon={<HugeiconsIcon icon={PinIcon} className="fill-current" />}>
        Pin
      </GlassToggle>
      <GlassToggle size="lg" aria-label="Favourite" icon={<HugeiconsIcon icon={StarIcon} />} pressedIcon={<HugeiconsIcon icon={StarIcon} className="fill-current" />} />
      <GlassToggle size="lg" tone="red" icon={<HugeiconsIcon icon={MicIcon} />} pressedIcon={<HugeiconsIcon icon={MicOff01Icon} />}>
        Mute
      </GlassToggle>
    </div>
  )
}
```

**Use it for**

- The state of a tool, or of the thing beside it: muted, pinned, a favourite.
- Something that takes effect at once and is as easily taken back.

**Not for**

- A setting in a list of settings: use Switch.
- Several that belong together, such as bold and italic: use Toggle Group.
- Something that happens and is over: use Button.

```bash
npx shadcn@4.24.1 add https://liquidglass.onemorethink.dev/r/toggle.json
```

> The behaviour (the state, the keys, `aria-pressed`) comes from UI SDK's Toggle, so Toggle needs `@ui-sdk/core` and `@ui-sdk/react`. The install command adds them at the exact version this was built on: UI SDK is in beta and its API may still change.

## Usage

```tsx
import { GlassToggle } from '@/components/liquid-glass/glass-toggle'

const [pinned, setPinned] = useState(false)

<GlassToggle pressed={pinned} onPressedChange={setPinned} icon={<PinIcon />}>Pin</GlassToggle>

<GlassToggle aria-label="Favourite" icon={<StarIcon />} pressedIcon={<StarIcon className="fill-current" />} />

<GlassToggle tone="red" icon={<MicIcon />} pressedIcon={<MicOffIcon />}>Mute</GlassToggle>
```

It is a Button, with its sizes, its swell and its light. Pressed, a second glass in the colour of `tone` spreads over it in a circle from the point of the press, in 320 ms, and goes back into the point of the next press in 200; a key starts it from the middle. `pressedIcon` takes the place of `icon` as anything does that changes inside glass. With no word the button is a square for its icon.

## Examples

### Tones and sizes

```tsx
import { HugeiconsIcon } from '@hugeicons/react'
import { FavouriteIcon, FlashIcon, FlashOffIcon, MicIcon, MicOff01Icon, Moon02Icon, PinIcon, Wifi01Icon } from '@hugeicons/core-free-icons'

import { GlassToggle } from '@/components/liquid-glass/glass-toggle'

// Top row: the five tones, each beside the thing it says. Middle: the four sizes, an icon alone and
// with its word. Bottom: what cannot be pressed, off and on.
export default function Demo() {
  return (
    <div className="flex w-full max-w-xl flex-col items-center gap-8">
      <div className="flex flex-wrap items-center justify-center gap-3">
        <GlassToggle defaultPressed icon={<HugeiconsIcon icon={PinIcon} />} pressedIcon={<HugeiconsIcon icon={PinIcon} className="fill-current" />}>
          Pin
        </GlassToggle>
        <GlassToggle defaultPressed tone="green" icon={<HugeiconsIcon icon={Wifi01Icon} />}>
          Online
        </GlassToggle>
        <GlassToggle defaultPressed tone="orange" icon={<HugeiconsIcon icon={FlashOffIcon} />} pressedIcon={<HugeiconsIcon icon={FlashIcon} className="fill-current" />}>
          Flash
        </GlassToggle>
        <GlassToggle defaultPressed tone="red" icon={<HugeiconsIcon icon={MicIcon} />} pressedIcon={<HugeiconsIcon icon={MicOff01Icon} />}>
          Mute
        </GlassToggle>
        <GlassToggle defaultPressed tone="neutral" icon={<HugeiconsIcon icon={Moon02Icon} />} pressedIcon={<HugeiconsIcon icon={Moon02Icon} className="fill-current" />}>
          Quiet
        </GlassToggle>
      </div>
      <div className="flex flex-wrap items-center justify-center gap-3">
        {(['sm', 'md', 'lg', 'xl'] as const).map((size) => (
          <GlassToggle key={size} size={size} defaultPressed={size === 'lg'} aria-label={`Like, ${size}`} icon={<HugeiconsIcon icon={FavouriteIcon} />} pressedIcon={<HugeiconsIcon icon={FavouriteIcon} className="fill-current" />} />
        ))}
        <GlassToggle size="xl" icon={<HugeiconsIcon icon={FavouriteIcon} />} pressedIcon={<HugeiconsIcon icon={FavouriteIcon} className="fill-current" />}>
          Like
        </GlassToggle>
      </div>
      <div className="flex flex-wrap items-center justify-center gap-3">
        <GlassToggle disabled>Record</GlassToggle>
        <GlassToggle disabled defaultPressed>
          Shared
        </GlassToggle>
      </div>
    </div>
  )
}
```

The words on each tone can be read: white on blue, red and black, near black on green and orange. Keep the tones for what they say, and give the button the same name in both states, Mute and not Unmute: a screen reader adds whether it is pressed.

## API reference

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `pressed` | `boolean` | — | Whether it is pressed, when it is yours to keep. |
| `defaultPressed` | `boolean` | `false` | Whether it is pressed at first, when it keeps that itself. |
| `onPressedChange` | `(pressed, details) => void` | — | Runs with the new state. `details.cancel()` leaves it as it was. |
| `icon` | `ReactNode` | — | An icon element. Alone, the button is square and needs an `aria-label`. |
| `pressedIcon` | `ReactNode` | `icon` | The icon while it is pressed. |
| `iconPosition` | `'start' \| 'end'` | `'start'` | The side of the word the icon stands on. |
| `tone` | `'blue' \| 'green' \| 'orange' \| 'red' \| 'neutral'` | `'blue'` | The glass it takes while it is pressed. `neutral` is black on a light page and white on a dark one. |
| `size` | `'sm' \| 'md' \| 'lg' \| 'xl'` | `'md'` | 32, 40, 48 or 64 px tall, as Button. |
| `disabled` | `boolean` | `false` | Dimmed, and it keeps its state. |
| `surface` | `'hybrid' \| 'liquid' \| 'frosted'` | `'hybrid'` | Which glass it is while it is up. Without it, the nearest `GlassSurfaceProvider` decides. |
| `tint` | `number` | — | While it is up: how much tint covers what lies behind (0–1). |
| `pull` | `boolean` | `true` | Held and dragged, it follows the pointer a little way, as Button does. |
| `tempo` | `'default' \| 'quick'` | `'default'` | `quick`: the icon changes in 250 ms. Left out: the page's tempo. |
| `controller` | `ToggleController` | — | Presses it from anywhere; made with `createToggleController()`. |
| `className` | `string` | — | On the button: a width or corners of your own. |
| `…` | `button props` | — | Every other native prop goes to the button. |

## Accessibility

- A native button with `aria-pressed`: Space and Enter turn it.
- An icon alone needs an `aria-label`, or a Tooltip with `type="label"` around it.
- Pressed is not said by colour alone where `pressedIcon` has another shape: an outline that fills, a line through it.
- With reduced motion the colour fades in where it stands; without WebGL2 it is a plain frosted button that fills with the flat colour.

Source: https://liquidglass.onemorethink.dev/docs/toggle

# GlassToggleGroup

> Toggles that belong together, in one body of glass. Any number of them stay down, or one, or none; two that are pressed side by side become one shape.

```tsx
import { HugeiconsIcon } from '@hugeicons/react'
import { TextAlignCenterIcon, TextAlignLeftIcon, TextAlignRightIcon, TextBoldIcon, TextItalicIcon, TextUnderlineIcon } from '@hugeicons/core-free-icons'
import { useState } from 'react'

import { GlassToggleGroup, GlassToggleGroupItem } from '@/components/liquid-glass/glass-toggle-group'

const ALIGN = { left: 'text-left', center: 'text-center', right: 'text-right' }

// A note and its two bars. In the first any number stay down: press Bold, then Italic beside it, and
// their fills join into one shape. In the second there is one, or none: press it again to let it go.
export default function Demo() {
  const [style, setStyle] = useState(['bold'])
  const [align, setAlign] = useState<keyof typeof ALIGN | null>('left')
  const has = (name: string) => style.includes(name)
  return (
    <div className="flex w-full max-w-md flex-col items-center gap-8">
      <p
        className={`w-full text-lg leading-7 text-pretty text-neutral-900 dark:text-white ${has('bold') ? 'font-semibold' : ''} ${has('italic') ? 'italic' : ''} ${has('underline') ? 'underline underline-offset-4' : ''} ${align ? ALIGN[align] : 'text-justify'}`}
      >
        Meet at the east gate at half past seven. Amara has the tickets, Joaquín brings the rope, and the bus back leaves at five.
      </p>
      <div className="flex flex-wrap items-center justify-center gap-3">
        <GlassToggleGroup multiple size="lg" aria-label="Style" value={style} onValueChange={setStyle}>
          <GlassToggleGroupItem value="bold" aria-label="Bold" icon={<HugeiconsIcon icon={TextBoldIcon} />} />
          <GlassToggleGroupItem value="italic" aria-label="Italic" icon={<HugeiconsIcon icon={TextItalicIcon} />} />
          <GlassToggleGroupItem value="underline" aria-label="Underline" icon={<HugeiconsIcon icon={TextUnderlineIcon} />} />
        </GlassToggleGroup>
        <GlassToggleGroup size="lg" aria-label="Align" value={align} onValueChange={setAlign}>
          <GlassToggleGroupItem value="left" aria-label="Left" icon={<HugeiconsIcon icon={TextAlignLeftIcon} />} />
          <GlassToggleGroupItem value="center" aria-label="Centre" icon={<HugeiconsIcon icon={TextAlignCenterIcon} />} />
          <GlassToggleGroupItem value="right" aria-label="Right" icon={<HugeiconsIcon icon={TextAlignRightIcon} />} />
        </GlassToggleGroup>
      </div>
    </div>
  )
}
```

**Use it for**

- How something is set, where several go together: bold and italic, the layers of a map, the days of a week.
- One of a few, or none of them: how a paragraph is aligned.

**Not for**

- Views of which one is always shown: use Tabs.
- Actions that do not stay down: use Button Group.
- An answer in a form: use Radio Group or Checkbox, which are sent with it.

```bash
npx shadcn@4.24.1 add https://liquidglass.onemorethink.dev/r/toggle-group.json
```

> The behaviour (the value, the arrow keys, the one tab stop, ARIA) comes from UI SDK's Toggle Group, so Toggle Group needs `@ui-sdk/core` and `@ui-sdk/react`. The install command adds them at the exact version this was built on: UI SDK is in beta and its API may still change.

## Usage

```tsx
import { GlassToggleGroup, GlassToggleGroupItem } from '@/components/liquid-glass/glass-toggle-group'

const [style, setStyle] = useState(['bold'])
const [align, setAlign] = useState<string | null>('left')

<GlassToggleGroup multiple aria-label="Style" value={style} onValueChange={setStyle}>
  <GlassToggleGroupItem value="bold" aria-label="Bold" icon={<BoldIcon />} />
  <GlassToggleGroupItem value="italic" aria-label="Italic" icon={<ItalicIcon />} />
</GlassToggleGroup>

<GlassToggleGroup aria-label="Align" value={align} onValueChange={setAlign}>
  <GlassToggleGroupItem value="left" aria-label="Left" icon={<AlignLeftIcon />} />
  <GlassToggleGroupItem value="center" aria-label="Centre" icon={<AlignCenterIcon />} />
</GlassToggleGroup>
```

With `multiple` the value is an array, in the order the items stand in; without it, one item's value, or `null` once it is pressed again (`deselectable={false}` keeps one down). The body is Button Group's: point at any item and all of it swells. A pressed item has a fill in the glass, which floods it from the press as Toggle's does. Two next to each other lose the corners that face each other, in a row and in a stack.

## Examples

### A stack, words, sizes

```tsx
import { HugeiconsIcon } from '@hugeicons/react'
import { BicycleIcon, Building03Icon, Layers01Icon, TrafficLightIcon, Train01Icon, WalkingIcon } from '@hugeicons/core-free-icons'

import { GlassToggleGroup, GlassToggleGroupItem } from '@/components/liquid-glass/glass-toggle-group'

// Left: the layers of a map in a stack, and the map between them flat colour in plain DOM. Two that are
// next to each other and on are one shape, down the stack too. Right: words, in the three sizes; the
// last keeps one pressed (`deselectable={false}`).
export default function Demo() {
  return (
    <div className="flex w-full max-w-xl flex-wrap items-center justify-center gap-10">
      <div className="relative isolate h-64 w-72 overflow-hidden rounded-[28px] bg-[#dfe8d5] dark:bg-[#26301f]">
        <span aria-hidden className="absolute inset-y-0 left-[38%] -z-10 w-9 bg-[#f7d774] dark:bg-[#8a6d1d]" />
        <span aria-hidden className="absolute inset-x-0 top-[58%] -z-10 h-6 bg-white dark:bg-[#454a4d]" />
        <span aria-hidden className="absolute top-0 right-0 -z-10 h-[48%] w-[44%] rounded-bl-[64px] bg-[#8fc7e8] dark:bg-[#1d4a66]" />
        <span aria-hidden className="absolute bottom-6 left-6 -z-10 size-14 rounded-lg bg-[#c9d8b8] dark:bg-[#35452b]" />
        <GlassToggleGroup multiple orientation="vertical" size="lg" aria-label="Layers" defaultValue={['transit', 'traffic']} className="absolute top-4 right-4">
          <GlassToggleGroupItem value="terrain" aria-label="Terrain" icon={<HugeiconsIcon icon={Layers01Icon} />} />
          <GlassToggleGroupItem value="transit" aria-label="Transit" icon={<HugeiconsIcon icon={Train01Icon} />} />
          <GlassToggleGroupItem value="traffic" aria-label="Traffic" icon={<HugeiconsIcon icon={TrafficLightIcon} />} />
          <GlassToggleGroupItem value="buildings" aria-label="Buildings" icon={<HugeiconsIcon icon={Building03Icon} />} />
        </GlassToggleGroup>
      </div>
      <div className="flex flex-col items-start gap-4">
        <GlassToggleGroup multiple size="sm" aria-label="Days" defaultValue={['tue', 'wed']} tone="green">
          <GlassToggleGroupItem value="mon">Mon</GlassToggleGroupItem>
          <GlassToggleGroupItem value="tue">Tue</GlassToggleGroupItem>
          <GlassToggleGroupItem value="wed">Wed</GlassToggleGroupItem>
        </GlassToggleGroup>
        <GlassToggleGroup aria-label="Seat" defaultValue="window">
          <GlassToggleGroupItem value="window">Window</GlassToggleGroupItem>
          <GlassToggleGroupItem value="aisle">Aisle</GlassToggleGroupItem>
        </GlassToggleGroup>
        <GlassToggleGroup size="lg" aria-label="Travel by" defaultValue="walk" deselectable={false} tone="neutral">
          <GlassToggleGroupItem value="walk" icon={<HugeiconsIcon icon={WalkingIcon} />}>
            Walk
          </GlassToggleGroupItem>
          <GlassToggleGroupItem value="cycle" icon={<HugeiconsIcon icon={BicycleIcon} />}>
            Cycle
          </GlassToggleGroupItem>
        </GlassToggleGroup>
      </div>
    </div>
  )
}
```

`orientation="vertical"` stacks them, and ↑ and ↓ move through them then. An item takes an `icon`, a word or both; a Tooltip can go round one that is an icon. In a Button Group of groups it stands as one more body, and the arrow keys go on into it.

## API reference

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `multiple` | `boolean` | `false` | Several can be pressed at once: the value is then an array. |
| `value` | `V \| null, V[]` | — | What is pressed, when it is yours to keep. `null`: none. |
| `defaultValue` | `V \| null, V[]` | — | What is pressed at first, when the group keeps it itself. |
| `onValueChange` | `(value) => void` | — | Runs with the new value. |
| `deselectable` | `boolean` | `true` | Without `multiple`: whether pressing the pressed one lets it go. |
| `tone` | `'blue' \| 'green' \| 'orange' \| 'red' \| 'neutral'` | `'blue'` | The colour of what is pressed, as Toggle's. |
| `size` | `'sm' \| 'md' \| 'lg'` | `'md'` | Button Group's sizes: items of 28, 32 or 40 px. |
| `orientation` | `'horizontal' \| 'vertical'` | `'horizontal'` | Side by side, or stacked. |
| `disabled` | `boolean` | `false` | No item can be pressed. The arrow keys still reach them. |
| `loop` | `boolean` | `true` | Whether the arrow keys go on from the last item to the first. |
| `surface` | `'hybrid' \| 'liquid' \| 'frosted'` | `'hybrid'` | Which glass the body is. Without it, the nearest `GlassSurfaceProvider` decides. |
| `tint` | `number` | — | How much tint covers what lies behind (0–1). |
| `tempo` | `'default' \| 'quick'` | `'default'` | `quick`: an icon changes in 250 ms. Left out: the page's tempo. |
| `controller` | `ToggleGroupController` | — | Presses items from anywhere; made with `createToggleGroupController()`. |
| `className` | `string` | — | On the body: its place, or corners of your own. |
| `GlassToggleGroupItem value` | `string` | — | What it adds to the group's value. |
| `GlassToggleGroupItem icon` | `ReactNode` | — | An icon before the word. Alone, the item is square and needs an `aria-label`. |
| `GlassToggleGroupItem pressedIcon` | `ReactNode` | `icon` | The icon while it is pressed. |
| `GlassToggleGroupItem disabled` | `boolean` | `false` | It cannot be pressed. |

## Accessibility

- A `group` of native buttons, each with `aria-pressed`. Give the group an `aria-label`.
- One tab stop: the arrow keys (turned round in right-to-left text), Home and End move, Space and Enter press.
- On a fill the focus ring lies inside it, in the colour of the words, so it is seen on blue too.
- With reduced motion a fill fades in where it stands; without WebGL2 the body is a plain frosted pill.

Source: https://liquidglass.onemorethink.dev/docs/toggle-group

# GlassSplitButton

> The usual action, and its variations behind a chevron. One body of glass with a hairline in it, and the list swells out of all of it.

```tsx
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
npx shadcn@4.24.1 add https://liquidglass.onemorethink.dev/r/split-button.json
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

The first of `actions` is the usual one and stands on the button; the others are in the list, and a press on one does it at once. Return a promise from `onAction` and the button is busy until it settles: a spinner takes the icon's place, `pendingLabel` the label's, and neither part takes a press.

## Examples

### One that remembers

```tsx
import { useState } from 'react'

import { GlassSplitButton } from '@/components/liquid-glass/glass-split-button'

const ways = [
  { value: 'merge', label: 'Merge', description: 'Keep all six commits, and add one that joins them.' },
  { value: 'squash', label: 'Squash and merge', description: 'Put the six commits into one.' },
  { value: 'rebase', label: 'Rebase and merge', description: 'Put the six commits on top of main, one by one.' },
]

const wait = () => new Promise((done) => setTimeout(done, 1400))

// With `remember` the list only says what the button does: choose Squash and merge, and the button
// takes its name; nothing is merged until you press it. The glass is tinted here, and so is its list.
export default function Demo() {
  const [merged, setMerged] = useState('')
  return (
    <div className="flex h-[21rem] w-full max-w-md flex-col items-center gap-4 pt-10">
      <GlassSplitButton
        remember
        aria-label="Merge"
        material="tinted"
        className="bg-blue-600 text-white"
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
| `tint` | `number` | — | Clear glass: how much tint covers what lies behind (0–1). |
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

Source: https://liquidglass.onemorethink.dev/docs/split-button

# GlassFloatingActionButton

> The one main action of a screen, floating over it at a corner. With several, they bud off the button as droplets, one after another, and open into their words.

```tsx
import { HugeiconsIcon } from '@hugeicons/react'
import { Camera01Icon, Location01Icon, Note01Icon, Wallet01Icon } from '@hugeicons/core-free-icons'
import { useState } from 'react'

import { GlassFloatingActionButton } from '@/components/liquid-glass/glass-floating-action-button'

const plan = [
  { time: '07:40', what: 'Ferry to Naxos', where: 'Pier 7, seats 14 and 15' },
  { time: '11:15', what: 'Keys from Eleni', where: 'Blue door, behind the bakery' },
  { time: '13:00', what: 'Lunch at the harbour', where: 'Table for five, outside' },
  { time: '16:30', what: 'Walk to Portara', where: 'Forty minutes, take water' },
]

// Press the button: the actions bud off it as droplets, one after another, and each opens into its
// word where it comes to rest. The list behind can be used meanwhile; a press on it, or Escape, takes
// them back in. From the keyboard ↑ opens them too, and moves through them.
export default function Demo() {
  const [added, setAdded] = useState('')
  const add = (what: string) => () => setAdded(what)
  return (
    <div className="relative isolate h-[26rem] w-full max-w-sm overflow-hidden rounded-[28px] border border-black/10 bg-white text-neutral-900 dark:border-white/12 dark:bg-[#1c1d20] dark:text-white">
      <div className="px-5 pt-5 pb-3">
        <h3 className="text-lg font-semibold">Saturday</h3>
        <p className="text-sm text-neutral-600 dark:text-neutral-400">{added ? `${added} added` : 'Four things planned'}</p>
      </div>
      <ul>
        {plan.map((item) => (
          <li key={item.time} className="flex gap-4 px-5 py-3">
            <span className="w-11 shrink-0 text-sm leading-6 text-neutral-600 tabular-nums dark:text-neutral-400">{item.time}</span>
            <span>
              <span className="block leading-6 font-medium">{item.what}</span>
              <span className="block text-sm text-neutral-600 dark:text-neutral-400">{item.where}</span>
            </span>
          </li>
        ))}
      </ul>
      <GlassFloatingActionButton
        label="Add"
        className="absolute"
        material="tinted"
        buttonClassName="bg-blue-600 text-white"
        actions={[
          { label: 'Photo', icon: <HugeiconsIcon icon={Camera01Icon} />, onSelect: add('Photo') },
          { label: 'Note', icon: <HugeiconsIcon icon={Note01Icon} />, onSelect: add('Note') },
          { label: 'Place', icon: <HugeiconsIcon icon={Location01Icon} />, onSelect: add('Place') },
          { label: 'Expense', icon: <HugeiconsIcon icon={Wallet01Icon} />, onSelect: add('Expense') },
        ]}
      />
    </div>
  )
}
```

**Use it for**

- What people come to a screen to do, whatever they have scrolled to: write, add, scan.
- Two to five ways of the same: add a photo, a note, a place.

**Not for**

- Going from one part of an app to another: use Tab Bar.
- An action that belongs to one part of the page: put a Button there.
- More than one on a screen.

```bash
npx shadcn@4.24.1 add https://liquidglass.onemorethink.dev/r/floating-action-button.json
```

> The button and the droplets are GlassButtons, so Floating Action Button needs `@ui-sdk/core` and `@ui-sdk/react`. The install command adds them at the exact version this was built on: UI SDK is in beta and its API may still change.

## Usage

```tsx
import { GlassFloatingActionButton } from '@/components/liquid-glass/glass-floating-action-button'

<GlassFloatingActionButton label="New trip" onClick={create} />

<GlassFloatingActionButton
  label="Add"
  material="tinted"
  buttonClassName="bg-blue-600 text-white"
  actions={[
    { label: 'Photo', icon: <CameraIcon />, onSelect: takePhoto },
    { label: 'Note', icon: <NoteIcon />, onSelect: writeNote },
    { label: 'Place', icon: <PinIcon />, onSelect: addPlace },
  ]}
/>
```

It stands 16 px from the end and the bottom of the screen, or further where a phone's home bar asks for it. The droplets are made of the button's glass: they leave it on the engine's spring for a droplet, melted to it and to each other for as long as they touch, and each opens into its word near its place. The furthest goes first, so none passes another. The page is not dimmed and can be used; a press on it takes them back in and does what it does.

## Examples

### With its word

```tsx
import { HugeiconsIcon } from '@hugeicons/react'
import { PencilEdit02Icon } from '@hugeicons/core-free-icons'

import { GlassFloatingActionButton } from '@/components/liquid-glass/glass-floating-action-button'

const mail = [
  ['Ibrahim Sesay', 'The boat is ready', 'New rope, new lamp, and she no longer leaks.'],
  ['Mei Tanaka', 'Photos from Sunday', 'Two hundred of them. Take the ones you like.'],
  ['Library', 'Your book is due', 'Bring it back by Friday, or renew it once more.'],
  ['Oskar Lind', 'Keys', 'They were in the other coat.'],
  ['Farah Haddad', 'Menu for the 14th', 'Lentils first, then the fish. Is anyone allergic?'],
  ['Town hall', 'Water off on Tuesday', 'From nine to noon, the whole street.'],
  ['Joaquín Ruiz', 'Rope', 'Sixty metres will do, the thin one.'],
  ['Amara Obi', 'Tickets', 'I have all five. Meet at the east gate.'],
  ['Lucía Prado', 'Re: Kitchen', 'The green one, then. I will call the painter.'],
]

// Scroll the list down: the word folds away and leaves the button round. Scroll up a little, and it
// is back. It is blue here (`material="tinted"`, and its colour in `buttonClassName`).
export default function Demo() {
  return (
    <div className="relative isolate w-full max-w-sm overflow-hidden rounded-[28px] border border-black/10 bg-white text-neutral-900 dark:border-white/12 dark:bg-[#1c1d20] dark:text-white">
      <ul tabIndex={0} aria-label="Inbox" className="h-[24rem] overflow-y-auto overscroll-contain py-2 outline-none focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-[#3291FF]">
        {mail.map(([from, subject, text]) => (
          <li key={from} className="px-5 py-3 text-sm leading-5">
            <span className="block text-base leading-6 font-semibold">{from}</span>
            <span className="block">{subject}</span>
            <span className="block truncate text-neutral-600 dark:text-neutral-400">{text}</span>
          </li>
        ))}
      </ul>
      <GlassFloatingActionButton extended label="Write" icon={<HugeiconsIcon icon={PencilEdit02Icon} />} className="absolute" material="tinted" buttonClassName="bg-blue-600 text-white" />
    </div>
  )
}
```

`extended` shows the label. Scrolled down, whether it is the page or the box the button floats over, the word folds away and leaves a round button; scrolled up, or at the top, it is back. `className` is the button's place: `absolute` keeps it in a frame of your own, as here, and `bottom-24` lifts it over a tab bar. Its colour goes in `buttonClassName`.

## API reference

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `label` | `string` | — | What it does: its name, and what it shows when `extended`. |
| `icon` | `ReactNode` | — | An icon element. Default: a plus, which turns into a cross. |
| `onClick` | `(event) => unknown` | — | The action, where there is one. Return a promise and the button waits for it. |
| `actions` | `{ label; icon; onSelect?; disabled? }[]` | — | Several actions in place of one, the first nearest to the button. |
| `open` | `boolean` | — | Whether the actions are out, when it is yours to keep. |
| `defaultOpen` | `boolean` | `false` | Whether they are out at first. |
| `onOpenChange` | `(open: boolean) => void` | — | Runs as they come out and go back in. |
| `extended` | `boolean` | `false` | Shows the label beside the icon. |
| `foldOnScroll` | `boolean` | `true` | Whether that label folds away while one scrolls down. |
| `size` | `'sm' \| 'md'` | `'md'` | 44 or 56 px. The actions are 40 or 48 px tall. |
| `position` | `'bottom-end' \| 'bottom-center' \| 'bottom-start'` | `'bottom-end'` | Where it stands along the bottom edge. |
| `material` | `'clear' \| 'tinted'` | `'clear'` | `tinted` takes the colour of the `bg-*` class in `buttonClassName`. |
| `surface` | `'hybrid' \| 'liquid' \| 'frosted'` | `'hybrid'` | Which glass it is. Without it, the nearest `GlassSurfaceProvider` decides. |
| `tint` | `number` | — | Clear glass: how much tint covers what lies behind (0–1). |
| `pull` | `boolean` | `true` | Held and dragged, it follows the pointer a little way, as Button does. |
| `tempo` | `'default' \| 'quick'` | `'default'` | `quick`: an icon of yours changes in 250 ms. Left out: the page's tempo. |
| `disabled` | `boolean` | `false` | It cannot be pressed. |
| `className` | `string` | — | On its place: `bottom-24`, `absolute`, a margin. |
| `buttonClassName` | `string` | — | On the glass, and that of the actions: its colour. |
| `…` | `button props` | — | Every other native prop goes to the button. |

## Accessibility

- With `actions` it is a menu button: Enter, Space and ↑ let them out with the focus on the nearest, ↓ on the furthest. ↑ and ↓ move, Home and End go to the ends, Escape takes them in and gives the focus back.
- Pressed with a pointer, the focus stays on the button. Tab leaves and shuts them.
- The label is its name whether it shows or not.
- With reduced motion, and without WebGL2, the actions fade in where they stand.

Source: https://liquidglass.onemorethink.dev/docs/floating-action-button

# GlassCopyButton

> Copies a text and says so on itself: its two sheets give way to a check that draws itself in, and two seconds later they are back.

```tsx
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
npx shadcn@4.24.1 add https://liquidglass.onemorethink.dev/r/copy-button.json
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
import { GlassCopyButton } from '@/components/liquid-glass/glass-copy-button'

const steps = 'ssh deck@harbour.local\ncd ~/tides && git pull\npnpm start --port 4100'

/** Stands in for a request that is turned down. */
const invite = () => new Promise<string>((_, refuse) => setTimeout(() => refuse(new Error('403')), 900))

// Top: `soft` in the head of a panel. Middle: `text`, where the code itself is what you press.
// Bottom: a value that is fetched when you press, and refused, so the button says that it has not
// copied anything.
export default function Demo() {
  return (
    <div className="flex w-full max-w-md flex-col gap-6 text-neutral-900 dark:text-white">
      <div className="overflow-hidden rounded-[20px] border border-black/10 bg-white dark:border-white/12 dark:bg-[#1c1d20]">
        <div className="flex items-center justify-between py-2 ps-4 pe-2">
          <span className="text-[13px] font-medium text-neutral-600 dark:text-neutral-400">start.sh</span>
          <GlassCopyButton variant="soft" size="sm" value={steps} />
        </div>
        <pre className="overflow-x-auto px-4 pb-4 font-mono text-[13px] leading-6">{steps}</pre>
      </div>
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

Inside something that is glass or a panel already, take `soft`: a quiet fill, never glass on glass. `text` makes the text itself the button; `children` shows it another way than it is copied, as the phone number here. When the value cannot be had or the browser refuses, the button says `errorLabel` and `onCopyError` gets the reason.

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
| `resetAfter` | `number` | `2000` | How long it says so (ms). |
| `onCopied` | `(text: string) => void` | — | Runs with the text once it is copied. |
| `onCopyError` | `(error: unknown) => void` | — | Runs with the reason when it could not be. |
| `material` | `'clear' \| 'tinted'` | `'clear'` | With `glass`: `tinted` takes the colour of your own `bg-*` class. |
| `surface` | `'hybrid' \| 'liquid' \| 'frosted'` | `'hybrid'` | With `glass`: which glass it is. Without it, the nearest `GlassSurfaceProvider` decides. |
| `tint` | `number` | — | With `glass`: how much tint covers what lies behind (0–1). |
| `pull` | `boolean` | `true` | With `glass`: held and dragged, it follows the pointer a little way. |
| `tempo` | `'default' \| 'quick'` | `'default'` | `quick`: the words change in 250 ms. Left out: the page's tempo. |
| `className` | `string` | — | On the button. |
| `…` | `button props` | — | Every other native prop goes to the button. A press you prevent in `onClick` copies nothing. |

## Accessibility

- A native button whose name stays `label`. What has happened is said once, politely, by a status beside it.
- With `text` the name is the label and the text: "Copy NX-4821".
- Give each its own label where several stand on a page: "Copy link", "Copy code".
- With reduced motion the check is there at once; without WebGL2 it is a plain frosted button.

Source: https://liquidglass.onemorethink.dev/docs/copy-button

# GlassDropdownMenu

> A menu of actions that swells out of the control that opens it as one body of glass: a button of its own, or a whole Button Group.

```tsx
import { HugeiconsIcon } from '@hugeicons/react'
import { ChevronDownIcon, CopyIcon, Delete02Icon, PencilIcon, Share08Icon } from '@hugeicons/core-free-icons'

import {
  GlassDropdownMenu,
  GlassDropdownMenuContent,
  GlassDropdownMenuItem,
  GlassDropdownMenuSeparator,
  GlassDropdownMenuTrigger,
} from '@/components/liquid-glass/glass-dropdown-menu'

const COLS = 13
const ROWS = 7

/** 1 around the middle of the grid, falling to 0 at its edge. */
const fade = (col: number, row: number) => {
  const distance = Math.hypot((col - (COLS - 1) / 2) / (COLS / 2), (row - (ROWS - 1) / 2) / (ROWS / 2))
  return Math.min(1, Math.max(0, (1 - distance) / 0.45))
}

// Open it: the button itself unfolds into the menu, which settles around it.
// Close it and the menu folds back into the button.
// Behind it, only the Press demo's fine grid on the page's own colour, centred on the button:
// plain DOM, every cell draws its own top and left line, fainter towards the edge.
export default function Demo() {
  return (
    <div className="relative isolate flex h-96 w-full max-w-xl items-center justify-center">
      <div aria-hidden className="absolute top-1/2 left-1/2 -z-10 grid -translate-x-1/2 -translate-y-1/2 grid-cols-[repeat(13,40px)]">
        {Array.from({ length: COLS * ROWS }, (_, i) => (
          <span key={i} className="relative size-10" style={{ opacity: fade(i % COLS, Math.floor(i / COLS)) }}>
            <span className="absolute inset-x-0 top-0 h-px bg-black/10 dark:bg-white/10" />
            <span className="absolute inset-y-0 left-0 w-px bg-black/10 dark:bg-white/10" />
          </span>
        ))}
      </div>
      <GlassDropdownMenu over="center">
        <GlassDropdownMenuTrigger className="h-12 px-6 text-[15px]">
          Options
          <HugeiconsIcon icon={ChevronDownIcon} className="opacity-60" />
        </GlassDropdownMenuTrigger>
        <GlassDropdownMenuContent>
          <GlassDropdownMenuItem>
            <HugeiconsIcon icon={PencilIcon} />
            Rename
          </GlassDropdownMenuItem>
          <GlassDropdownMenuItem>
            <HugeiconsIcon icon={CopyIcon} />
            Duplicate
          </GlassDropdownMenuItem>
          <GlassDropdownMenuItem>
            <HugeiconsIcon icon={Share08Icon} />
            Share
          </GlassDropdownMenuItem>
          <GlassDropdownMenuSeparator />
          <GlassDropdownMenuItem destructive>
            <HugeiconsIcon icon={Delete02Icon} />
            Delete
          </GlassDropdownMenuItem>
        </GlassDropdownMenuContent>
      </GlassDropdownMenu>
    </div>
  )
}
```

**Use it for**

- A handful of actions on one thing, kept out of the way until asked for: Rename, Duplicate, Delete.
- The overflow of a Button Group: the three dots at its end.

**Not for**

- Picking a value that stays selected: use Select.
- Two or three actions that fit on screen: show them in a Button Group.
- Several of these on one screen: one stretching list is a moment, many are noise.

```bash
npx shadcn@4.24.1 add https://liquidglass.onemorethink.dev/r/dropdown-menu.json
```

> The behaviour (keyboard, typeahead, focus, positioning, ARIA) comes from UI SDK, so Dropdown Menu needs `@ui-sdk/core` and `@ui-sdk/react`. The install command adds them at the exact version this was built on: UI SDK is in beta and its API may still change.

## Usage

```tsx
import {
  GlassDropdownMenu,
  GlassDropdownMenuContent,
  GlassDropdownMenuItem,
  GlassDropdownMenuSeparator,
  GlassDropdownMenuTrigger,
} from '@/components/liquid-glass/glass-dropdown-menu'

<GlassDropdownMenu over="center">
  <GlassDropdownMenuTrigger>Options</GlassDropdownMenuTrigger>
  <GlassDropdownMenuContent>
    <GlassDropdownMenuItem onSelect={rename}>Rename</GlassDropdownMenuItem>
    <GlassDropdownMenuItem onSelect={duplicate}>Duplicate</GlassDropdownMenuItem>
    <GlassDropdownMenuSeparator />
    <GlassDropdownMenuItem destructive onSelect={remove}>Delete</GlassDropdownMenuItem>
  </GlassDropdownMenuContent>
</GlassDropdownMenu>
```

With `over="center"` on `GlassDropdownMenu`, the button itself unfolds into the menu, which settles around it with the button in its middle: Popover's opening. `over="edge"` grows it from the button's own edge instead, and `from="bottom"` brings it up from below where it comes down from above by default. Closing folds it back into the button. The menu stays where it is instead of flipping, so keep the button away from the top and bottom of the screen. The trigger wears Button's clear glass, so it needs something behind it to bend.

## Opening on a neck

Leave `over` out for Select's motion: the list swells out of the whole trigger, the neck between them stretches and snaps, and the items arrive one after another; closing plays it backwards. It flips when there is no room.

### A list that stretches out of its button

```tsx
import { HugeiconsIcon } from '@hugeicons/react'
import { ChevronDownIcon, CopyIcon, Delete02Icon, PencilIcon, Share08Icon } from '@hugeicons/core-free-icons'

import {
  GlassDropdownMenu,
  GlassDropdownMenuContent,
  GlassDropdownMenuItem,
  GlassDropdownMenuSeparator,
  GlassDropdownMenuTrigger,
} from '@/components/liquid-glass/glass-dropdown-menu'

const COLS = 13
const ROWS = 7

/** 1 around the middle of the grid, falling to 0 at its edge. */
const fade = (col: number, row: number) => {
  const distance = Math.hypot((col - (COLS - 1) / 2) / (COLS / 2), (row - (ROWS - 1) / 2) / (ROWS / 2))
  return Math.min(1, Math.max(0, (1 - distance) / 0.45))
}

// Without `over`: the list swells out of the whole button, a neck stretches between them and
// snaps, and the actions arrive one by one. Close it and the same motion plays backwards.
export default function Demo() {
  return (
    <div className="relative isolate flex h-96 w-full max-w-xl items-center justify-center">
      <div aria-hidden className="absolute top-1/2 left-1/2 -z-10 grid -translate-x-1/2 -translate-y-1/2 grid-cols-[repeat(13,40px)]">
        {Array.from({ length: COLS * ROWS }, (_, i) => (
          <span key={i} className="relative size-10" style={{ opacity: fade(i % COLS, Math.floor(i / COLS)) }}>
            <span className="absolute inset-x-0 top-0 h-px bg-black/10 dark:bg-white/10" />
            <span className="absolute inset-y-0 left-0 w-px bg-black/10 dark:bg-white/10" />
          </span>
        ))}
      </div>
      <GlassDropdownMenu>
        <GlassDropdownMenuTrigger className="h-12 px-6 text-[15px]">
          Actions
          <HugeiconsIcon icon={ChevronDownIcon} className="opacity-60" />
        </GlassDropdownMenuTrigger>
        <GlassDropdownMenuContent>
          <GlassDropdownMenuItem>
            <HugeiconsIcon icon={PencilIcon} />
            Rename
          </GlassDropdownMenuItem>
          <GlassDropdownMenuItem>
            <HugeiconsIcon icon={CopyIcon} />
            Duplicate
          </GlassDropdownMenuItem>
          <GlassDropdownMenuItem>
            <HugeiconsIcon icon={Share08Icon} />
            Share
          </GlassDropdownMenuItem>
          <GlassDropdownMenuSeparator />
          <GlassDropdownMenuItem destructive>
            <HugeiconsIcon icon={Delete02Icon} />
            Delete
          </GlassDropdownMenuItem>
        </GlassDropdownMenuContent>
      </GlassDropdownMenu>
    </div>
  )
}
```

## Out of a Button Group

Wrap one group and the content in the menu, and put the trigger on one of the group's items with `asChild`. The whole group is then the anchor: the menu comes out of its body and takes its colour, white included. Wrap only the group that opens the menu.

```tsx
<GlassDropdownMenu over="center">
  <GlassButtonGroup>
    <GlassDropdownMenuTrigger asChild>
      <GlassButtonGroupItem aria-label="More" className="px-0"><Ellipsis /></GlassButtonGroupItem>
    </GlassDropdownMenuTrigger>
  </GlassButtonGroup>
  <GlassDropdownMenuContent>
    <GlassDropdownMenuItem>Mark as read</GlassDropdownMenuItem>
    <GlassDropdownMenuItem destructive>Delete</GlassDropdownMenuItem>
  </GlassDropdownMenuContent>
</GlassDropdownMenu>
```

### The three dots of a toolbar

```tsx
import { HugeiconsIcon } from '@hugeicons/react'
import { ArchiveIcon, ArrowLeft02Icon, BellOffIcon, Clock01Icon, Delete02Icon, EllipsisIcon, Flag02Icon, MailOpenIcon, Tag01Icon } from '@hugeicons/core-free-icons'

import { GlassButtonGroup, GlassButtonGroupItem } from '@/components/liquid-glass'
import {
  GlassDropdownMenu,
  GlassDropdownMenuContent,
  GlassDropdownMenuItem,
  GlassDropdownMenuSeparator,
  GlassDropdownMenuTrigger,
} from '@/components/liquid-glass/glass-dropdown-menu'

const COLS = 13
const ROWS = 7

/** 1 around the middle of the grid, falling to 0 at its edge. */
const fade = (col: number, row: number) => {
  const distance = Math.hypot((col - (COLS - 1) / 2) / (COLS / 2), (row - (ROWS - 1) / 2) / (ROWS / 2))
  return Math.min(1, Math.max(0, (1 - distance) / 0.45))
}

// The actions of a message. Some share a body of glass, some stand apart: nested groups, with
// the outer one only spacing them. The glass is clear: it bends the grid behind it, and its rim
// mirrors what lies beside it. The three dots stand apart and unfold
// into a menu that settles around them.
// Where the row would not fit (a phone), the labels step aside and the icons carry it.
// Point at a body and it swells; press and it grows. Behind them, the Press demo's fine grid
// on the page's own colour, centred on the glass: plain DOM, every cell draws its own top
// and left line, fainter towards the edge.
export default function Demo() {
  return (
    <div className="@container relative isolate flex h-72 w-full max-w-xl items-center justify-center">
      <div aria-hidden className="absolute top-1/2 left-1/2 -z-10 grid -translate-x-1/2 -translate-y-1/2 grid-cols-[repeat(13,40px)]">
        {Array.from({ length: COLS * ROWS }, (_, i) => (
          <span key={i} className="relative size-10" style={{ opacity: fade(i % COLS, Math.floor(i / COLS)) }}>
            <span className="absolute inset-x-0 top-0 h-px bg-black/10 dark:bg-white/10" />
            <span className="absolute inset-y-0 left-0 w-px bg-black/10 dark:bg-white/10" />
          </span>
        ))}
      </div>
      <GlassButtonGroup aria-label="Message">
        <GlassButtonGroup>
          <GlassButtonGroupItem aria-label="Back" className="px-0">
            <HugeiconsIcon icon={ArrowLeft02Icon} />
          </GlassButtonGroupItem>
        </GlassButtonGroup>
        <GlassButtonGroup>
          <GlassButtonGroupItem className="@max-[440px]:px-0">
            <HugeiconsIcon icon={ArchiveIcon} />
            <span className="@max-[440px]:sr-only">Archive</span>
          </GlassButtonGroupItem>
          <GlassButtonGroupItem className="@max-[440px]:px-0">
            <HugeiconsIcon icon={Flag02Icon} />
            <span className="@max-[440px]:sr-only">Report</span>
          </GlassButtonGroupItem>
        </GlassButtonGroup>
        <GlassButtonGroup>
          <GlassButtonGroupItem className="@max-[440px]:px-0">
            <HugeiconsIcon icon={Clock01Icon} />
            <span className="@max-[440px]:sr-only">Snooze</span>
          </GlassButtonGroupItem>
        </GlassButtonGroup>
        <GlassDropdownMenu over="center">
          <GlassButtonGroup>
            <GlassDropdownMenuTrigger asChild>
              <GlassButtonGroupItem aria-label="More" className="px-0">
                <HugeiconsIcon icon={EllipsisIcon} />
              </GlassButtonGroupItem>
            </GlassDropdownMenuTrigger>
          </GlassButtonGroup>
          <GlassDropdownMenuContent>
            <GlassDropdownMenuItem>
              <HugeiconsIcon icon={MailOpenIcon} />
              Mark as read
            </GlassDropdownMenuItem>
            <GlassDropdownMenuItem>
              <HugeiconsIcon icon={Tag01Icon} />
              Add label
            </GlassDropdownMenuItem>
            <GlassDropdownMenuItem>
              <HugeiconsIcon icon={BellOffIcon} />
              Mute thread
            </GlassDropdownMenuItem>
            <GlassDropdownMenuSeparator />
            <GlassDropdownMenuItem destructive>
              <HugeiconsIcon icon={Delete02Icon} />
              Delete
            </GlassDropdownMenuItem>
          </GlassDropdownMenuContent>
        </GlassDropdownMenu>
      </GlassButtonGroup>
    </div>
  )
}
```

> Speed: the preview above has a Default / Quick switch. Quick plays Emil Kowalski's timings; the default is the speed the glass was made with. Set it on one component with `tempo`, or for the whole page once with `setGlassTempo('quick')`; the prop wins over the page. Nothing extra to install.

## API reference

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `tempo` | `'default' \| 'quick'` | `'default'` | On `GlassDropdownMenu`: `quick`: it opens in 250 ms and closes in 200 (Emil Kowalski's timings), the same motion played faster. Left out: the page's tempo (`setGlassTempo`), else `default`, the speed it was made with. |
| `surface` | `'hybrid' \| 'liquid' \| 'frosted'` | `'hybrid'` | On `GlassDropdownMenu`: which glass: `hybrid`, frosted with a clear rim, the clear `liquid` or the milky `frosted` for the control; what opens is always frosted. Without it, the nearest `GlassSurfaceProvider` decides, else `hybrid`. |
| `open / defaultOpen / onOpenChange` | `boolean / boolean / (open: boolean) => void` | — | On `GlassDropdownMenu`: control the menu yourself, or let it keep its own state. |
| `over` | `'center' \| 'edge'` | — | On `GlassDropdownMenu`: the button unfolds into the menu. `center`: the menu settles around it. `edge`: it grows from the button's own edge, away from it. Left out, the list swells out of the control on a neck. |
| `from` | `'top' \| 'bottom'` | `'top'` | On `GlassDropdownMenu`, with `over`: which way the menu comes into place. `top`: the button is thrown down and the menu comes down from above. `bottom`: the other way up. |
| `GlassDropdownMenuTrigger asChild` | `boolean` | `false` | Put the trigger on its single child (a `GlassButtonGroupItem`) instead of a glass button of its own. |
| `GlassDropdownMenuContent side / align` | `'top' \| 'bottom' / 'start' \| 'center' \| 'end'` | `'bottom' / 'center'` | Where the list opens against the trigger: below and centred by default. It flips when there is no room. |
| `GlassDropdownMenuContent sideOffset` | `number` | `12` | The gap between the control and the list, where the neck stretches. With `over="center"`, passing it places the menu yourself. |
| `GlassDropdownMenuItem onSelect` | `() => void` | — | Runs when the item is pressed; the menu then closes (`closeOnSelect={false}` keeps it open). |
| `GlassDropdownMenuItem destructive` | `boolean` | `false` | Paints the item red, for Delete. |
| `GlassDropdownMenuItem disabled` | `boolean` | `false` | Dimmed and skipped by the keyboard. |
| `GlassDropdownMenuSeparator` | `className` | — | A hairline between items. |

## Accessibility

- A button with `aria-haspopup` that opens a `menu` of `menuitem`s (the WAI-ARIA menu button pattern).
- Arrow keys, Home and End move through the items, typing a letter jumps to a match, Enter runs the item, Escape closes and returns focus to the trigger.
- An icon-only trigger needs an `aria-label`.
- With reduced motion the list opens and closes at once. Without WebGL2 it is a plain frosted list.

Source: https://liquidglass.onemorethink.dev/docs/dropdown-menu

# GlassPopover

> A small surface its button unfolds into, right where the button is: the button lets go of its label, its glass grows over it into the popover and settles, and closing folds it back.

```tsx
import { HugeiconsIcon } from '@hugeicons/react'
import { AlarmClockIcon, MoonIcon, SunriseIcon } from '@hugeicons/core-free-icons'
import { useState } from 'react'

import { GlassPopover, GlassPopoverClose, GlassPopoverContent, GlassPopoverDescription, GlassPopoverTitle, GlassPopoverTrigger } from '@/components/liquid-glass/glass-popover'

const times = [
  { id: 'hour', label: 'In an hour', icon: AlarmClockIcon },
  { id: 'tonight', label: 'Tonight at 8', icon: MoonIcon },
  { id: 'tomorrow', label: 'Tomorrow morning', icon: SunriseIcon },
]

const COLS = 13
const ROWS = 7

/** 1 around the middle of the grid, falling to 0 at its edge. */
const fade = (col: number, row: number) => {
  const distance = Math.hypot((col - (COLS - 1) / 2) / (COLS / 2), (row - (ROWS - 1) / 2) / (ROWS / 2))
  return Math.min(1, Math.max(0, (1 - distance) / 0.45))
}

// Press it: the button lets go of its label and unfolds, right where it is, into the popover:
// round all the way, a little past it, then settled. Pick a time and it folds back into the button.
// Behind it, only the Press demo's fine grid on the page's own colour, centred on the button:
// plain DOM, every cell draws its own top and left line, fainter towards the edge.
export default function Demo() {
  const [picked, setPicked] = useState<string | null>(null)
  return (
    <div className="relative isolate flex h-[30rem] w-full max-w-xl items-center justify-center">
      <div aria-hidden className="absolute top-1/2 left-1/2 -z-10 grid -translate-x-1/2 -translate-y-1/2 grid-cols-[repeat(13,40px)]">
        {Array.from({ length: COLS * ROWS }, (_, i) => (
          <span key={i} className="relative size-10" style={{ opacity: fade(i % COLS, Math.floor(i / COLS)) }}>
            <span className="absolute inset-x-0 top-0 h-px bg-black/10 dark:bg-white/10" />
            <span className="absolute inset-y-0 left-0 w-px bg-black/10 dark:bg-white/10" />
          </span>
        ))}
      </div>
      <GlassPopover>
        <GlassPopoverTrigger>
          <HugeiconsIcon icon={AlarmClockIcon} />
          {times.find((t) => t.id === picked)?.label ?? 'Remind me'}
        </GlassPopoverTrigger>
        <GlassPopoverContent>
          <GlassPopoverTitle>Remind me</GlassPopoverTitle>
          <GlassPopoverDescription>We will send one notification, then leave you alone.</GlassPopoverDescription>
          <div className="flex flex-col gap-1.5">
            {times.map(({ id, label, icon }) => (
              <GlassPopoverClose key={id} className="justify-start px-4" onClick={() => setPicked(id)}>
                <HugeiconsIcon icon={icon} />
                {label}
              </GlassPopoverClose>
            ))}
          </div>
        </GlassPopoverContent>
      </GlassPopover>
    </div>
  )
}
```

**Use it for**

- A little more about one control, or a few choices for it, without leaving the page: a reminder time, a colour, a short field.
- Content that belongs to the button and should come out of it and go back into it.

**Not for**

- A plain list of actions: use Dropdown Menu. Picking a value for a form: use Select.
- A hint shown on hover: the button is hidden while the popover is out, so it must be pressed.

```bash
npx shadcn@4.24.1 add https://liquidglass.onemorethink.dev/r/popover.json
```

> The behaviour (the top layer, positioning, focus, Escape, the outside press, ARIA) comes from UI SDK, so Popover needs `@ui-sdk/core` and `@ui-sdk/react`. The install command adds them at the exact version this was built on: UI SDK is in beta and its API may still change.

## Usage

```tsx
import {
  GlassPopover,
  GlassPopoverClose,
  GlassPopoverContent,
  GlassPopoverTitle,
  GlassPopoverTrigger,
} from '@/components/liquid-glass/glass-popover'

<GlassPopover>
  <GlassPopoverTrigger>Remind me</GlassPopoverTrigger>
  <GlassPopoverContent>
    <GlassPopoverTitle>Remind me</GlassPopoverTitle>
    <GlassPopoverClose onClick={() => remind('hour')}>In an hour</GlassPopoverClose>
    <GlassPopoverClose onClick={() => remind('tomorrow')}>Tomorrow morning</GlassPopoverClose>
  </GlassPopoverContent>
</GlassPopover>
```

The popover settles around the button, the button in its middle (`over="edge"` grows it from the button's own edge instead, downwards unless `side` says otherwise). Around the button it stays where it is instead of flipping, so keep the button away from the top and bottom of the screen. Opening, the label goes and a surface comes out of the button, in its own frosted glass from the first frame; its own weight throws it a little way and it comes up into place from below (`from="top"` on `GlassPopover`: down from above), it lands a little past its size and settles, and its corners come last. The content is inside from the start, moves with the glass on both sides, and fades up and sharpens as the glass arrives. The press's light grows with it and reaches the content, and the shadow goes along. Closing is a calmer motion of its own: the content fades first, the surface slides back into the button and slows as it lands, and the button swells a little as it takes it while its label comes back letter by letter. A press on a Close part lights the surface where it lands, and that light goes into the button with it and fades there. While it is out the button is hidden, so it closes by a press outside, Escape or a Close part.

## Your own surface

The motion is `GlassPopup`'s second way out, and it is not tied to a popover. For a surface of your own, `useGlassPopup({ opening: 'morph' })` turns any control into what it opens (a menu, say); the surface should lie over its control, so give its content a negative `sideOffset`, the control's height:

```tsx
import { GlassPopupAnchor, GlassPopupSurface, useGlassPopup } from '@/components/liquid-glass'

const popup = useGlassPopup({ opening: 'morph' })

<MenuTrigger data-glass-host className="rounded-full px-5 h-12 bg-white/60 dark:bg-white/10">
  <GlassPopupAnchor popup={popup} />
  <span>Actions</span>
</MenuTrigger>
<MenuContent data-glass-popup data-glass-skip sideOffset={-48} className="rounded-3xl p-1.5">
  <GlassPopupSurface popup={popup} />
  <div data-glass-list>
    <MenuItem>Rename</MenuItem>
    <MenuItem>Duplicate</MenuItem>
  </div>
</MenuContent>
```

- What rides the glass is the element marked `data-glass-list` (or `role="menu"` / `role="listbox"`) inside the content: wrap your content in one.
- The control keeps its place while the surface is out, with its label hidden: it is the surface now.
- The surface takes its corners from the content's own `rounded-*` class.

> Speed: the preview above has a Default / Quick switch. Quick plays Emil Kowalski's timings; the default is the speed the glass was made with. Set it on one component with `tempo`, or for the whole page once with `setGlassTempo('quick')`; the prop wins over the page. Nothing extra to install.

## API reference

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `tempo` | `'default' \| 'quick'` | `'default'` | On `GlassPopover`: `quick`: it opens in 250 ms and closes in 200 (Emil Kowalski's timings), the same motion played faster. Left out: the page's tempo (`setGlassTempo`), else `default`, the speed it was made with. |
| `surface` | `'hybrid' \| 'liquid' \| 'frosted'` | `'hybrid'` | On `GlassPopover`: which glass: `hybrid`, frosted with a clear rim, the clear `liquid` or the milky `frosted` for the control; what opens is always frosted. Without it, the nearest `GlassSurfaceProvider` decides, else `hybrid`. |
| `open / defaultOpen / onOpenChange` | `boolean / boolean / (open: boolean) => void` | — | On `GlassPopover`: control the popover yourself, or let it keep its own state. |
| `modal` | `boolean \| 'trap-focus'` | `false` | `false` leaves the page usable, and focus leaving the popover closes it; `true` makes the page inert. |
| `GlassPopoverTrigger className` | `string` | — | Classes for the button: 3rem tall with Button's glass by default. Any height works: the popover follows it. |
| `from` | `'bottom' \| 'top'` | `'bottom'` | On `GlassPopover`: which way the popover comes into place. `bottom`: the button is thrown up and the popover comes up from below. `top`: the button is thrown down and it comes down from above. |
| `GlassPopoverContent over` | `'center' \| 'edge'` | `'center'` | Where it lies over the button: around it, the button in its middle, or from the button's own edge. |
| `GlassPopoverContent side / align` | `'top' \| 'bottom' / 'start' \| 'center' \| 'end'` | `'bottom' / 'center'` | `side`, with `over="edge"`: which way it grows from the button (down or up); it flips when there is no room. `align`: how it lines up with the button. |
| `GlassPopoverContent sideOffset` | `number` | — | Place it yourself. Left out, the popover lies over the button as `over` says. |
| `GlassPopoverContent className` | `string` | — | Classes for the popover: `w-72`, `rounded-[26px]`, `p-4` by default. |
| `GlassPopoverTitle / GlassPopoverDescription` | `className` | — | Name the popover and say what it is for. |
| `GlassPopoverClose variant` | `'quiet' \| 'solid'` | `'quiet'` | A soft button in the popover's own tone, or the main action. It closes the popover; `onClick` runs as it does. |

## Accessibility

- A button with `aria-expanded` that opens a `dialog` named by its title.
- Focus moves into the popover as it opens. Escape, a press outside, focus leaving and every Close part close it, and focus returns to the button.
- An icon-only button needs an `aria-label`.
- With reduced motion the popover opens and closes at once. Without WebGL2 it is a plain frosted panel.

Source: https://liquidglass.onemorethink.dev/docs/popover

# GlassMenu

> A menu its button grows into: the button's own glass is thrown towards where the menu lies, below, above or beside it, swells into it and settles, and shrinks back into the button to close. With submenus, checkbox and radio items, groups and shortcuts.

```tsx
import { HugeiconsIcon } from '@hugeicons/react'
import { Delete02Icon, Download01Icon, EllipsisIcon, FolderInputIcon, HeartIcon, Share08Icon } from '@hugeicons/core-free-icons'

import {
  GlassMenu,
  GlassMenuContent,
  GlassMenuItem,
  GlassMenuSeparator,
  GlassMenuSub,
  GlassMenuSubContent,
  GlassMenuSubTrigger,
  GlassMenuTrigger,
} from '@/components/liquid-glass/glass-menu'

const COLS = 13
const ROWS = 9

/** 1 around the middle of the grid, falling to 0 at its edge. */
const fade = (col: number, row: number) => {
  const distance = Math.hypot((col - (COLS - 1) / 2) / (COLS / 2), (row - (ROWS - 1) / 2) / (ROWS / 2))
  return Math.min(1, Math.max(0, (1 - distance) / 0.45))
}

// Press the three dots: the round button's own glass is thrown down, swells into the menu and the dots go.
// Press outside, pick an item or press Escape and it runs the same way back into the button.
// Behind it, only the Press demo's fine grid on the page's own colour, centred on the button:
// plain DOM, every cell draws its own top and left line, fainter towards the edge.
export default function Demo() {
  return (
    <div className="relative isolate flex h-[26rem] w-full max-w-xl items-center justify-center">
      <div aria-hidden className="absolute top-1/2 left-1/2 -z-10 grid -translate-x-1/2 -translate-y-1/2 grid-cols-[repeat(13,40px)]">
        {Array.from({ length: COLS * ROWS }, (_, i) => (
          <span key={i} className="relative size-10" style={{ opacity: fade(i % COLS, Math.floor(i / COLS)) }}>
            <span className="absolute inset-x-0 top-0 h-px bg-black/10 dark:bg-white/10" />
            <span className="absolute inset-y-0 left-0 w-px bg-black/10 dark:bg-white/10" />
          </span>
        ))}
      </div>
      <GlassMenu>
        <GlassMenuTrigger aria-label="More" className="w-12 px-0">
          <HugeiconsIcon icon={EllipsisIcon} />
        </GlassMenuTrigger>
        <GlassMenuContent align="center">
          <GlassMenuItem>
            <HugeiconsIcon icon={HeartIcon} />
            Save to library
          </GlassMenuItem>
          <GlassMenuItem>
            <HugeiconsIcon icon={Share08Icon} />
            Share
          </GlassMenuItem>
          <GlassMenuItem>
            <HugeiconsIcon icon={Download01Icon} />
            Download
          </GlassMenuItem>
          <GlassMenuSub>
            <GlassMenuSubTrigger>
              <HugeiconsIcon icon={FolderInputIcon} />
              Move to
            </GlassMenuSubTrigger>
            <GlassMenuSubContent>
              <GlassMenuItem>Favourites</GlassMenuItem>
              <GlassMenuItem>Archive</GlassMenuItem>
              <GlassMenuItem>New folder…</GlassMenuItem>
            </GlassMenuSubContent>
          </GlassMenuSub>
          <GlassMenuSeparator />
          <GlassMenuItem destructive>
            <HugeiconsIcon icon={Delete02Icon} />
            Delete
          </GlassMenuItem>
        </GlassMenuContent>
      </GlassMenu>
    </div>
  )
}
```

**Use it for**

- A menu with structure: options that stay checked, one choice among a few, groups with a label, a submenu.
- A menu that must open to one side: above a bottom bar, beside a sidebar row.
- The three dots of a card or a row: a small round button that becomes its menu.

**Not for**

- A few plain actions out of a button or a Button Group: use Dropdown Menu.
- Picking a value that stays shown on the control: use Select.
- A short form or a note about one control: use Popover.

```bash
npx shadcn@4.24.1 add https://liquidglass.onemorethink.dev/r/menu.json
```

> The behaviour (keyboard, typeahead, focus, submenus, positioning, ARIA) comes from UI SDK, so Menu needs `@ui-sdk/core` and `@ui-sdk/react`. The install command adds them at the exact version this was built on: UI SDK is in beta and its API may still change.

## Usage

```tsx
import {
  GlassMenu,
  GlassMenuContent,
  GlassMenuItem,
  GlassMenuSeparator,
  GlassMenuTrigger,
} from '@/components/liquid-glass/glass-menu'

<GlassMenu>
  <GlassMenuTrigger aria-label="More" className="w-12 px-0"><Ellipsis /></GlassMenuTrigger>
  <GlassMenuContent align="end">
    <GlassMenuItem onSelect={save}>Save to library</GlassMenuItem>
    <GlassMenuItem onSelect={share}>Share</GlassMenuItem>
    <GlassMenuSeparator />
    <GlassMenuItem destructive onSelect={remove}>Delete</GlassMenuItem>
  </GlassMenuContent>
</GlassMenu>
```

The button's glass is the menu. Pressed, its outline is thrown towards the menu as a pill and swells into it: the edge that faces the menu runs ahead on a spring of its own and the size follows on another, so the edge by the button is carried along behind the body, the glass lands a little past the menu and comes back to it, and only then takes the menu's own corners. The button's label goes at once, and the items come into focus under the glass a little larger than they are and settle to their size. The opening was measured frame by frame on a recording of a native context menu and is played over this menu's own time (`MENU` in `engine.ts`). While the menu is out the button is not there: it has become the menu. Closing, the glass shrinks back into the button, box to box, and a close turned round half way carries on from where it is, at the speed it has. The trigger wears Button's clear glass, so it needs something behind it to bend.

## On any side

`side` on `GlassMenuContent` says where the menu lies (`bottom`, `top`, `left`, `right`) and `align` how it lines up with the button (`start`, `center`, `end`). The glass finds its own way there, and the menu flips to the other side when there is no room.

### Four buttons, four sides

```tsx
import { HugeiconsIcon } from '@hugeicons/react'
import { ArrowDown02Icon, ArrowLeft02Icon, ArrowRight02Icon, ArrowUp02Icon } from '@hugeicons/core-free-icons'

import { GlassMenu, GlassMenuContent, GlassMenuItem, GlassMenuTrigger } from '@/components/liquid-glass/glass-menu'

const COLS = 13
const ROWS = 11

/** 1 around the middle of the grid, falling to 0 at its edge. */
const fade = (col: number, row: number) => {
  const distance = Math.hypot((col - (COLS - 1) / 2) / (COLS / 2), (row - (ROWS - 1) / 2) / (ROWS / 2))
  return Math.min(1, Math.max(0, (1 - distance) / 0.45))
}

const sides = [
  { side: 'top', label: 'Open above', icon: ArrowUp02Icon, place: 'col-start-2 row-start-1' },
  { side: 'left', label: 'Open to the left', icon: ArrowLeft02Icon, place: 'col-start-1 row-start-2' },
  { side: 'right', label: 'Open to the right', icon: ArrowRight02Icon, place: 'col-start-3 row-start-2' },
  { side: 'bottom', label: 'Open below', icon: ArrowDown02Icon, place: 'col-start-2 row-start-3' },
] as const

// Four buttons, four sides. `side` says where the menu lies and the glass finds its own way
// there: the edge that faces the menu runs ahead, the rest of the outline follows.
export default function Demo() {
  return (
    <div className="relative isolate flex h-[34rem] w-full max-w-xl items-center justify-center">
      <div aria-hidden className="absolute top-1/2 left-1/2 -z-10 grid -translate-x-1/2 -translate-y-1/2 grid-cols-[repeat(13,40px)]">
        {Array.from({ length: COLS * ROWS }, (_, i) => (
          <span key={i} className="relative size-10" style={{ opacity: fade(i % COLS, Math.floor(i / COLS)) }}>
            <span className="absolute inset-x-0 top-0 h-px bg-black/10 dark:bg-white/10" />
            <span className="absolute inset-y-0 left-0 w-px bg-black/10 dark:bg-white/10" />
          </span>
        ))}
      </div>
      <div className="grid grid-cols-3 grid-rows-3 gap-2">
        {sides.map(({ side, label, icon, place }) => (
          <div key={side} className={place}>
            <GlassMenu>
              <GlassMenuTrigger aria-label={label} className="w-12 px-0">
                <HugeiconsIcon icon={icon} />
              </GlassMenuTrigger>
              <GlassMenuContent side={side} align="center">
                <GlassMenuItem>Rename</GlassMenuItem>
                <GlassMenuItem>Duplicate</GlassMenuItem>
                <GlassMenuItem>Archive</GlassMenuItem>
              </GlassMenuContent>
            </GlassMenu>
          </div>
        ))}
      </div>
    </div>
  )
}
```

## Options, groups and shortcuts

`GlassMenuCheckboxItem` is an option that stays on or off, and `GlassMenuRadioItem`s in a `GlassMenuRadioGroup` share one value. Both keep the menu open, so several can be set in one visit. `GlassMenuGroup` with a `GlassMenuLabel` names a set of items. An item with a `shortcut` shows its keys through `GlassMenuShortcut`.

### A view menu

```tsx
import { HugeiconsIcon } from '@hugeicons/react'
import { SlidersHorizontalIcon } from '@hugeicons/core-free-icons'
import { useState } from 'react'

import {
  GlassMenu,
  GlassMenuCheckboxItem,
  GlassMenuContent,
  GlassMenuGroup,
  GlassMenuItem,
  GlassMenuLabel,
  GlassMenuRadioGroup,
  GlassMenuRadioItem,
  GlassMenuSeparator,
  GlassMenuShortcut,
  GlassMenuTrigger,
} from '@/components/liquid-glass/glass-menu'

const COLS = 13
const ROWS = 11

/** 1 around the middle of the grid, falling to 0 at its edge. */
const fade = (col: number, row: number) => {
  const distance = Math.hypot((col - (COLS - 1) / 2) / (COLS / 2), (row - (ROWS - 1) / 2) / (ROWS / 2))
  return Math.min(1, Math.max(0, (1 - distance) / 0.45))
}

// A view menu: options that stay on (checkbox items), one choice among a few (radio items),
// a label over each group and a shortcut at the end of an action. Checking an option keeps the
// menu open; the action closes it.
export default function Demo() {
  const [sidebar, setSidebar] = useState(true)
  const [preview, setPreview] = useState(false)
  const [sort, setSort] = useState('name')
  return (
    <div className="relative isolate flex h-[32rem] w-full max-w-xl items-center justify-center">
      <div aria-hidden className="absolute top-1/2 left-1/2 -z-10 grid -translate-x-1/2 -translate-y-1/2 grid-cols-[repeat(13,40px)]">
        {Array.from({ length: COLS * ROWS }, (_, i) => (
          <span key={i} className="relative size-10" style={{ opacity: fade(i % COLS, Math.floor(i / COLS)) }}>
            <span className="absolute inset-x-0 top-0 h-px bg-black/10 dark:bg-white/10" />
            <span className="absolute inset-y-0 left-0 w-px bg-black/10 dark:bg-white/10" />
          </span>
        ))}
      </div>
      <GlassMenu>
        <GlassMenuTrigger>
          <HugeiconsIcon icon={SlidersHorizontalIcon} />
          View
        </GlassMenuTrigger>
        <GlassMenuContent align="center" className="min-w-56">
          <GlassMenuGroup>
            <GlassMenuLabel>Show</GlassMenuLabel>
            <GlassMenuCheckboxItem value="sidebar" checked={sidebar} onCheckedChange={setSidebar}>
              Sidebar
            </GlassMenuCheckboxItem>
            <GlassMenuCheckboxItem value="preview" checked={preview} onCheckedChange={setPreview}>
              Preview
            </GlassMenuCheckboxItem>
          </GlassMenuGroup>
          <GlassMenuSeparator />
          <GlassMenuGroup>
            <GlassMenuLabel>Sort by</GlassMenuLabel>
            <GlassMenuRadioGroup value={sort} onValueChange={setSort}>
              <GlassMenuRadioItem value="name">Name</GlassMenuRadioItem>
              <GlassMenuRadioItem value="date">Date modified</GlassMenuRadioItem>
              <GlassMenuRadioItem value="size">Size</GlassMenuRadioItem>
            </GlassMenuRadioGroup>
          </GlassMenuGroup>
          <GlassMenuSeparator />
          <GlassMenuItem shortcut="Mod+R">
            Refresh
            <GlassMenuShortcut />
          </GlassMenuItem>
        </GlassMenuContent>
      </GlassMenu>
    </div>
  )
}
```

## Submenus

Put a `GlassMenuSub` among the items, with a `GlassMenuSubTrigger` and a `GlassMenuSubContent` inside. The row opens its submenu on hover, on a press and with the arrow key; the submenu is a card of the same glass that fades in beside its row. The menu at the top of the page has one.

```tsx
<GlassMenuContent>
  <GlassMenuItem>Share</GlassMenuItem>
  <GlassMenuSub>
    <GlassMenuSubTrigger>Move to</GlassMenuSubTrigger>
    <GlassMenuSubContent>
      <GlassMenuItem>Favourites</GlassMenuItem>
      <GlassMenuItem>Archive</GlassMenuItem>
    </GlassMenuSubContent>
  </GlassMenuSub>
</GlassMenuContent>
```

## Out of a button group

Wrap a GlassButtonGroup and the content in the menu, and put the trigger on one of the group's items with `asChild`. The whole group's glass is then the one that grows into the menu, and the menu takes its colour.

```tsx
<GlassMenu>
  <GlassButtonGroup>
    <GlassMenuTrigger asChild>
      <GlassButtonGroupItem aria-label="More" className="px-0"><Ellipsis /></GlassButtonGroupItem>
    </GlassMenuTrigger>
  </GlassButtonGroup>
  <GlassMenuContent align="end">
    <GlassMenuItem>Mark as read</GlassMenuItem>
    <GlassMenuItem destructive>Delete</GlassMenuItem>
  </GlassMenuContent>
</GlassMenu>
```

### The three dots of a toolbar

```tsx
import { HugeiconsIcon } from '@hugeicons/react'
import { ArchiveIcon, ArrowLeft02Icon, BellOffIcon, Clock01Icon, Delete02Icon, EllipsisIcon, Flag02Icon, MailOpenIcon, Tag01Icon } from '@hugeicons/core-free-icons'

import { GlassButtonGroup, GlassButtonGroupItem } from '@/components/liquid-glass'
import { GlassMenu, GlassMenuContent, GlassMenuItem, GlassMenuSeparator, GlassMenuTrigger } from '@/components/liquid-glass/glass-menu'

const COLS = 13
const ROWS = 7

/** 1 around the middle of the grid, falling to 0 at its edge. */
const fade = (col: number, row: number) => {
  const distance = Math.hypot((col - (COLS - 1) / 2) / (COLS / 2), (row - (ROWS - 1) / 2) / (ROWS / 2))
  return Math.min(1, Math.max(0, (1 - distance) / 0.45))
}

// The actions of a message. Some share a body of glass, some stand apart: nested groups, with
// the outer one only spacing them. The glass is clear: it bends the grid behind it, and its rim
// mirrors what lies beside it. Back and Snooze are icons until the pointer, a finger or the
// keyboard's focus is on them: then their word comes in beside the icon (`reveal`) and the
// bodies beside them make room. Archive and Report have their word where the row fits
// (`--glass-open`) and do the same where it does not (a phone).
// The three dots stand apart and are a Menu: their glass grows down into the menu and the dots
// go, and it runs back the same way.
// Point at a body and it swells; press and it grows. Behind them, the Press demo's fine grid
// on the page's own colour, centred on the glass: plain DOM, every cell draws its own top
// and left line, fainter towards the edge.
export default function Demo() {
  return (
    <div className="@container relative isolate flex h-72 w-full max-w-xl items-center justify-center">
      <div aria-hidden className="absolute top-1/2 left-1/2 -z-10 grid -translate-x-1/2 -translate-y-1/2 grid-cols-[repeat(13,40px)]">
        {Array.from({ length: COLS * ROWS }, (_, i) => (
          <span key={i} className="relative size-10" style={{ opacity: fade(i % COLS, Math.floor(i / COLS)) }}>
            <span className="absolute inset-x-0 top-0 h-px bg-black/10 dark:bg-white/10" />
            <span className="absolute inset-y-0 left-0 w-px bg-black/10 dark:bg-white/10" />
          </span>
        ))}
      </div>
      <GlassButtonGroup aria-label="Message">
        <GlassButtonGroup>
          <GlassButtonGroupItem reveal="Back">
            <HugeiconsIcon icon={ArrowLeft02Icon} />
          </GlassButtonGroupItem>
        </GlassButtonGroup>
        <GlassButtonGroup>
          <GlassButtonGroupItem reveal="Archive" className="@min-[440px]:[--glass-open:1]">
            <HugeiconsIcon icon={ArchiveIcon} />
          </GlassButtonGroupItem>
          <GlassButtonGroupItem reveal="Report" className="@min-[440px]:[--glass-open:1]">
            <HugeiconsIcon icon={Flag02Icon} />
          </GlassButtonGroupItem>
        </GlassButtonGroup>
        <GlassButtonGroup>
          <GlassButtonGroupItem reveal="Snooze">
            <HugeiconsIcon icon={Clock01Icon} />
          </GlassButtonGroupItem>
        </GlassButtonGroup>
        <GlassMenu>
          <GlassButtonGroup>
            <GlassMenuTrigger asChild>
              <GlassButtonGroupItem aria-label="More" className="px-0">
                <HugeiconsIcon icon={EllipsisIcon} />
              </GlassButtonGroupItem>
            </GlassMenuTrigger>
          </GlassButtonGroup>
          <GlassMenuContent align="end">
            <GlassMenuItem>
              <HugeiconsIcon icon={MailOpenIcon} />
              Mark as read
            </GlassMenuItem>
            <GlassMenuItem>
              <HugeiconsIcon icon={Tag01Icon} />
              Add label
            </GlassMenuItem>
            <GlassMenuItem>
              <HugeiconsIcon icon={BellOffIcon} />
              Mute thread
            </GlassMenuItem>
            <GlassMenuSeparator />
            <GlassMenuItem destructive>
              <HugeiconsIcon icon={Delete02Icon} />
              Delete
            </GlassMenuItem>
          </GlassMenuContent>
        </GlassMenu>
      </GlassButtonGroup>
    </div>
  )
}
```

## The motion on your own popup

Menu is built on `GlassPopup`: `useGlassPopup({ opening: 'grow' })` gives any control that opens a surface the same motion, with `GlassPopupAnchor` as the control's first child and `GlassPopupSurface` as the content's. Wrap the content's children in an element with `data-glass-list`. The numbers (the spring, which side leads, when the label goes and the content shows) are `MENU` in `engine.ts`.

> Speed: the preview above has a Default / Quick switch. Quick plays Emil Kowalski's timings; the default is the speed the glass was made with. Set it on one component with `tempo`, or for the whole page once with `setGlassTempo('quick')`; the prop wins over the page. Nothing extra to install.

## API reference

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `tempo` | `'default' \| 'quick'` | `'default'` | On `GlassMenu`: `quick`: it opens in 250 ms and closes in 200 (Emil Kowalski's timings), the same motion played faster. Left out: the page's tempo (`setGlassTempo`), else `default`, the speed it was made with. |
| `surface` | `'hybrid' \| 'liquid' \| 'frosted'` | `'hybrid'` | On `GlassMenu`: which glass: `hybrid`, frosted with a clear rim, the clear `liquid` or the milky `frosted` for the control; what opens is always frosted. Without it, the nearest `GlassSurfaceProvider` decides, else `hybrid`. |
| `open / defaultOpen / onOpenChange` | `boolean / boolean / (open: boolean) => void` | — | On `GlassMenu`: control the menu yourself, or let it keep its own state. |
| `GlassMenuTrigger className` | `string` | — | The button is a pill 48px tall. `w-12 px-0` makes it round for a single icon (give it an `aria-label`). |
| `GlassMenuTrigger asChild` | `boolean` | `false` | Put the trigger on its single child (a `GlassButtonGroupItem`) instead of a glass button of its own: the group's glass grows into the menu. |
| `GlassMenuContent side` | `'bottom' \| 'top' \| 'left' \| 'right'` | `'bottom'` | Where the menu lies against its button. It flips when there is no room. |
| `GlassMenuContent align` | `'start' \| 'center' \| 'end'` | `'start'` | How the menu lines up with the button along that side. |
| `GlassMenuContent sideOffset` | `number` | `8` | The gap between the button and the menu, in px. |
| `GlassMenuItem onSelect` | `() => void` | — | Runs when the item is pressed; the menu then closes (`closeOnSelect={false}` keeps it open). |
| `GlassMenuItem destructive / disabled` | `boolean` | `false` | `destructive` paints the item red, for Delete. `disabled` dims it and the keyboard skips it. |
| `GlassMenuItem asChild` | `boolean` | `false` | Puts the item on your own element: a link, a router's `<Link>`. |
| `GlassMenuItem shortcut` | `string` | — | The item's keys, as `Mod+R`. Put a `GlassMenuShortcut` inside the item to show them. |
| `GlassMenuCheckboxItem value` | `string` | — | Names the option (required). |
| `GlassMenuCheckboxItem checked / defaultChecked / onCheckedChange` | `boolean / boolean / (checked: boolean) => void` | — | The option's state, yours or its own. A check shows at its end while it is on. |
| `GlassMenuRadioGroup value / defaultValue / onValueChange` | `string / string / (value: string) => void` | — | The one value its `GlassMenuRadioItem`s share; each item carries its own `value`. |
| `GlassMenuGroup / GlassMenuLabel` | `children` | — | A set of items and its quiet heading. |
| `GlassMenuSeparator` | `className` | — | A hairline between items. |
| `GlassMenuSub / GlassMenuSubTrigger / GlassMenuSubContent` | `children` | — | A submenu, the row that opens it and its card. `GlassMenuSubContent` takes `side`, `align` and `sideOffset` too. |

## Accessibility

- A button with `aria-haspopup` that opens a `menu` of `menuitem`, `menuitemcheckbox` and `menuitemradio` rows (the WAI-ARIA menu button pattern).
- Arrow keys, Home and End move through the items, typing a letter jumps to a match, Enter or Space runs the item. The right arrow opens a submenu and the left arrow closes it. Escape closes the menu and returns focus to the button.
- The button is hidden while the menu is out, and still there for the keyboard and for screen readers: focus returns to it on close.
- An icon-only button needs an `aria-label`.
- With reduced motion the menu opens and closes at once. Without WebGL2 it is a plain frosted list.

Source: https://liquidglass.onemorethink.dev/docs/menu

# GlassContextMenu

> The menu of the thing under the pointer. Press it with the right button, or press and hold, and the glass grows out of that very point into Menu's own list.

```tsx
import { HugeiconsIcon } from '@hugeicons/react'
import { Copy01Icon, Delete02Icon, FolderInputIcon, PencilEdit01Icon, Share08Icon } from '@hugeicons/core-free-icons'

import { GlassContextMenu, GlassContextMenuContent, GlassContextMenuTrigger } from '@/components/liquid-glass/glass-context-menu'
import { GlassMenuItem, GlassMenuSeparator, GlassMenuSub, GlassMenuSubContent, GlassMenuSubTrigger } from '@/components/liquid-glass/glass-menu'

// Press the right button anywhere on the card (on a touch screen, press and hold): the glass grows out
// of that very point, down, or up where there is no room, and the card is washed while its menu is out.
// Press another point and it comes again from there. With the keyboard: Tab, then Shift+F10.
export default function Demo() {
  return (
    <div className="flex h-[26rem] w-full items-center justify-center">
      <GlassContextMenu>
        <GlassContextMenuTrigger role="group" tabIndex={0} aria-label="Kazbegi, day 3" className="h-60 w-full max-w-md overflow-hidden rounded-[28px] bg-sky-200 dark:bg-sky-950">
          {/* A picture in flat shapes: the sky, two mountains, the hut on the hill. */}
          <svg aria-hidden viewBox="0 0 448 240" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 size-full">
            <circle cx="350" cy="62" r="24" className="fill-amber-300 dark:fill-amber-100" />
            <path d="M-20 240 130 66l64 72 42-40 150 142z" className="fill-slate-500 dark:fill-slate-600" />
            <path d="m130 66 38 43-22 14-16-12-20 16-13-10z" className="fill-white dark:fill-slate-200" />
            <path d="M-20 196c100-34 200-36 300-2s150 20 190 8v60H-20z" className="fill-emerald-700 dark:fill-emerald-900" />
            <path d="M300 176h28v26h-28zm-5 0 19-17 19 17z" className="fill-orange-700 dark:fill-orange-400" />
          </svg>
          <p className="absolute bottom-4 left-5 bg-emerald-700 text-[15px] font-medium text-white dark:bg-emerald-900">Kazbegi, day 3</p>
        </GlassContextMenuTrigger>
        <GlassContextMenuContent>
          <GlassMenuItem>
            <HugeiconsIcon icon={PencilEdit01Icon} />
            Rename
          </GlassMenuItem>
          <GlassMenuItem>
            <HugeiconsIcon icon={Copy01Icon} />
            Copy
          </GlassMenuItem>
          <GlassMenuItem>
            <HugeiconsIcon icon={Share08Icon} />
            Share
          </GlassMenuItem>
          <GlassMenuSub>
            <GlassMenuSubTrigger>
              <HugeiconsIcon icon={FolderInputIcon} />
              Move to
            </GlassMenuSubTrigger>
            <GlassMenuSubContent>
              <GlassMenuItem>Georgia</GlassMenuItem>
              <GlassMenuItem>Favourites</GlassMenuItem>
              <GlassMenuItem>New album…</GlassMenuItem>
            </GlassMenuSubContent>
          </GlassMenuSub>
          <GlassMenuSeparator />
          <GlassMenuItem destructive>
            <HugeiconsIcon icon={Delete02Icon} />
            Delete
          </GlassMenuItem>
        </GlassContextMenuContent>
      </GlassContextMenu>
    </div>
  )
}
```

**Use it for**

- A second way to what a thing can do, for people who know it is there: a file, a row, a card, a point on a map.
- Dense lists, where a button with three dots on every row would be noise.

**Not for**

- The only way to an action: nobody sees that it is there. Give the row a Menu as well.
- The browser's own menu is the better one: links, images to save, text to copy.
- Everything the app can do, wherever the pointer is: use Command or Menubar.

```bash
npx shadcn@4.24.1 add https://liquidglass.onemorethink.dev/r/context-menu.json
```

> The behaviour (the right button, the long press, Shift+F10, the place, the keys, focus, ARIA) comes from UI SDK's Menu, so Context Menu needs `@ui-sdk/core` and `@ui-sdk/react`. The install command adds them at the exact version this was built on: UI SDK is in beta and its API may still change.

## Usage

```tsx
import { GlassContextMenu, GlassContextMenuContent, GlassContextMenuTrigger } from '@/components/liquid-glass/glass-context-menu'
import { GlassMenuItem, GlassMenuSeparator } from '@/components/liquid-glass/glass-menu'

<GlassContextMenu>
  <GlassContextMenuTrigger asChild>
    <button onClick={open}>Itinerary.pdf</button>
  </GlassContextMenuTrigger>
  <GlassContextMenuContent aria-label="Itinerary.pdf">
    <GlassMenuItem onSelect={open}>Open</GlassMenuItem>
    <GlassMenuItem onSelect={rename}>Rename</GlassMenuItem>
    <GlassMenuSeparator />
    <GlassMenuItem destructive onSelect={remove}>Delete</GlassMenuItem>
  </GlassContextMenuContent>
</GlassContextMenu>
```

It is Menu, asked for somewhere else. The glass starts as nothing at the point that was pressed, is thrown down (or up, where there is no room below) and swells into the menu on the same spring that takes Menu out of its button; closing, it shrinks back into the point. Press another point while it is out and it comes again from there. What stands in it are Menu's own parts: items, checkboxes, radios, groups, submenus and shortcuts. While the menu is out a soft wash lies on what it is about.

## Examples

### A menu for every row

```tsx
import { useState } from 'react'

import { GlassContextMenu, GlassContextMenuContent, GlassContextMenuTrigger } from '@/components/liquid-glass/glass-context-menu'
import { GlassMenuCheckboxItem, GlassMenuGroup, GlassMenuItem, GlassMenuLabel, GlassMenuRadioGroup, GlassMenuRadioItem, GlassMenuSeparator } from '@/components/liquid-glass/glass-menu'
import { Glyph, PANEL, QUIET } from '@/components/liquid-glass/glass-parts'

const days = [
  { id: 'mon', name: 'Fly to Tbilisi', note: 'Lands at 16:40', by: 'Plane' },
  { id: 'tue', name: 'Old town, sulphur baths', note: 'Booked for 18:00', by: 'On foot' },
  { id: 'wed', name: 'Up to Kazbegi', note: 'Three hours', by: 'Car' },
]

// Every row has its own menu, on the same button that opens the row: `asChild` puts the trigger on it.
// Mark a day done and the menu stays, as an option in it does; the row under it keeps its wash until the
// menu has gone. On the last row there is no room below, and the glass grows upwards.
export default function Demo() {
  const [done, setDone] = useState<string[]>(['tue'])
  const [by, setBy] = useState<Record<string, string>>(Object.fromEntries(days.map((day) => [day.id, day.by])))
  return (
    <ul className={`w-full max-w-md p-1.5 ${PANEL}`}>
      {days.map(({ id, name, note }) => (
        <li key={id}>
          <GlassContextMenu>
            <GlassContextMenuTrigger asChild>
              <button type="button" className="flex h-14 w-full cursor-pointer items-center gap-3 rounded-[14px] px-3.5 text-start text-neutral-900 dark:text-white">
                <span className="min-w-0 flex-1">
                  <span className="block truncate text-[15px] leading-5 font-medium">{name}</span>
                  <span className={`block truncate text-[13px] leading-[18px] ${QUIET}`}>
                    {note}, {by[id].toLowerCase()}
                  </span>
                </span>
                {done.includes(id) && <Glyph name="check" />}
              </button>
            </GlassContextMenuTrigger>
            <GlassContextMenuContent aria-label={name}>
              <GlassMenuCheckboxItem value="done" checked={done.includes(id)} onCheckedChange={(on) => setDone((last) => (on ? [...last, id] : last.filter((one) => one !== id)))}>
                Done
              </GlassMenuCheckboxItem>
              <GlassMenuSeparator />
              <GlassMenuGroup>
                <GlassMenuLabel>Getting there</GlassMenuLabel>
                <GlassMenuRadioGroup value={by[id]} onValueChange={(way) => setBy((last) => ({ ...last, [id]: way }))}>
                  <GlassMenuRadioItem value="Plane">Plane</GlassMenuRadioItem>
                  <GlassMenuRadioItem value="Car">Car</GlassMenuRadioItem>
                  <GlassMenuRadioItem value="On foot">On foot</GlassMenuRadioItem>
                </GlassMenuRadioGroup>
              </GlassMenuGroup>
              <GlassMenuSeparator />
              <GlassMenuItem>Move to another day</GlassMenuItem>
            </GlassContextMenuContent>
          </GlassContextMenu>
        </li>
      ))}
    </ul>
  )
}
```

With `asChild` the trigger is your own element, here the button that opens the row, so the keyboard finds the menu where the focus already is. A menu for each of them is fine: closed, it has no glass and no list on the page. An option in it keeps the menu open; an action closes it.

## API reference

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `GlassContextMenu tempo` | `'default' \| 'quick'` | `'default'` | `quick`: it opens in 250 ms and closes in 200, the same motion played faster. Left out: the page's tempo. |
| `GlassContextMenu …` | `UI SDK Menu` | — | `open`, `onOpenChange`, `onAction`, `loop`, `delay`, `modal`, `controller`… |
| `GlassContextMenuTrigger asChild` | `boolean` | `false` | Puts it on your own element (a row, a card, a link) instead of a `div` around it. |
| `GlassContextMenuTrigger disabled` | `boolean` | `false` | The browser's own menu shows there instead. |
| `GlassContextMenuTrigger className` | `string` | — | On the area. Its corners are the wash's too. |
| `GlassContextMenuContent aria-label` | `string` | `'Context menu'` | Names the menu for a screen reader: the name of what it is about is the best one. |
| `GlassContextMenuContent sideOffset` | `number` | `4` | The gap between the point and the menu, in px. |
| `GlassContextMenuContent className` | `string` | — | On the menu: its width (`min-w-56`). |
| `GlassMenuItem …` | `Menu` | — | Everything that stands in it is Menu's: see its page. |

## Accessibility

- Shift+F10 or the menu key opens it on what has the focus, with the first item focused. Put it on something that takes the focus (`asChild` on a button or a link), or give the area a `tabIndex={0}` and a name. A Mac has no such key: what the menu holds must be somewhere else too.
- Inside, the keys are Menu's: arrows, Home and End, typing to an item, Enter or Space, Escape. Focus goes back to where it was.
- A finger presses and holds. While it does, the text under it is not selected.
- Opened with the keyboard, and with reduced motion, it is there and gone at once. Without WebGL2 it is a plain frosted list.

Source: https://liquidglass.onemorethink.dev/docs/context-menu

# GlassMenubar

> File, Edit, View along the top of an app: words in one body of glass. Open one, move along the bar, and the glass of the menu goes with you, as large as each menu it comes to.

```tsx
import { useState } from 'react'

import { GlassMenuCheckboxItem, GlassMenuGroup, GlassMenuItem, GlassMenuLabel, GlassMenuRadioGroup, GlassMenuRadioItem, GlassMenuSeparator, GlassMenuShortcut, GlassMenuSub, GlassMenuSubContent, GlassMenuSubTrigger } from '@/components/liquid-glass/glass-menu'
import { GlassMenubar, GlassMenubarContent, GlassMenubarMenu, GlassMenubarTrigger } from '@/components/liquid-glass/glass-menubar'

const COLS = 13
const ROWS = 11

/** 1 around the middle of the grid, falling to 0 at its edge. */
const fade = (col: number, row: number) => {
  const distance = Math.hypot((col - (COLS - 1) / 2) / (COLS / 2), (row - (ROWS - 1) / 2) / (ROWS / 2))
  return Math.min(1, Math.max(0, (1 - distance) / 0.45))
}

// Press File: the glass of its menu grows out of the word. Now move along the bar, or press and hold
// and move: the same glass goes with you from menu to menu, and is as large as each. With the
// keyboard, ← and → go along the bar, open or not, and ↓ goes into the menu.
// Behind it, only the Press demo's fine grid on the page's own colour.
export default function Demo() {
  const [days, setDays] = useState(true)
  const [notes, setNotes] = useState(false)
  const [zoom, setZoom] = useState('100')
  return (
    <div className="relative isolate flex h-[26rem] w-full max-w-xl justify-center pt-10">
      <div aria-hidden className="absolute top-1/2 left-1/2 -z-10 grid -translate-x-1/2 -translate-y-1/2 grid-cols-[repeat(13,40px)]">
        {Array.from({ length: COLS * ROWS }, (_, i) => (
          <span key={i} className="relative size-10" style={{ opacity: fade(i % COLS, Math.floor(i / COLS)) }}>
            <span className="absolute inset-x-0 top-0 h-px bg-black/10 dark:bg-white/10" />
            <span className="absolute inset-y-0 left-0 w-px bg-black/10 dark:bg-white/10" />
          </span>
        ))}
      </div>
      <GlassMenubar aria-label="Itinerary" className="justify-center">
        <GlassMenubarMenu>
          <GlassMenubarTrigger>File</GlassMenubarTrigger>
          <GlassMenubarContent>
            <GlassMenuItem shortcut="mod+n">
              New trip
              <GlassMenuShortcut />
            </GlassMenuItem>
            <GlassMenuItem shortcut="mod+o">
              Open…
              <GlassMenuShortcut />
            </GlassMenuItem>
            <GlassMenuSub>
              <GlassMenuSubTrigger>Open recent</GlassMenuSubTrigger>
              <GlassMenuSubContent>
                <GlassMenuItem>Georgia in May</GlassMenuItem>
                <GlassMenuItem>Lisbon</GlassMenuItem>
                <GlassMenuItem>Oslo, long weekend</GlassMenuItem>
              </GlassMenuSubContent>
            </GlassMenuSub>
            <GlassMenuSeparator />
            <GlassMenuItem shortcut="mod+p">
              Print
              <GlassMenuShortcut />
            </GlassMenuItem>
          </GlassMenubarContent>
        </GlassMenubarMenu>
        <GlassMenubarMenu>
          <GlassMenubarTrigger>Edit</GlassMenubarTrigger>
          <GlassMenubarContent>
            <GlassMenuItem shortcut="mod+z">
              Undo
              <GlassMenuShortcut />
            </GlassMenuItem>
            <GlassMenuItem shortcut="mod+shift+z" disabled>
              Redo
              <GlassMenuShortcut />
            </GlassMenuItem>
          </GlassMenubarContent>
        </GlassMenubarMenu>
        <GlassMenubarMenu>
          <GlassMenubarTrigger>View</GlassMenubarTrigger>
          <GlassMenubarContent>
            <GlassMenuCheckboxItem value="days" checked={days} onCheckedChange={setDays}>
              Day by day
            </GlassMenuCheckboxItem>
            <GlassMenuCheckboxItem value="notes" checked={notes} onCheckedChange={setNotes}>
              Notes
            </GlassMenuCheckboxItem>
            <GlassMenuSeparator />
            <GlassMenuGroup>
              <GlassMenuLabel>Zoom</GlassMenuLabel>
              <GlassMenuRadioGroup value={zoom} onValueChange={setZoom}>
                <GlassMenuRadioItem value="100">Actual size</GlassMenuRadioItem>
                <GlassMenuRadioItem value="fit">Fit the window</GlassMenuRadioItem>
              </GlassMenuRadioGroup>
            </GlassMenuGroup>
          </GlassMenubarContent>
        </GlassMenubarMenu>
        <GlassMenubarMenu>
          <GlassMenubarTrigger>Help</GlassMenubarTrigger>
          <GlassMenubarContent>
            <GlassMenuItem>Keyboard shortcuts</GlassMenuItem>
            <GlassMenuItem>Write to us</GlassMenuItem>
          </GlassMenubarContent>
        </GlassMenubarMenu>
      </GlassMenubar>
    </div>
  )
}
```

**Use it for**

- An editor, or any app one works in for hours, with more commands than a toolbar shows.
- Commands people look for by kind, and whose shortcuts they learn there.

**Not for**

- The sections of a site or an app: use Navigation Menu, Tab Bar or Sidebar.
- One menu, or a few actions that are always the same: use Menu or Button Group.

```bash
npx shadcn@4.24.1 add https://liquidglass.onemorethink.dev/r/menubar.json
```

> The behaviour (the keys along the bar and through the menus, the way of the pointer, typing to an item, focus, ARIA) comes from UI SDK's Menubar and Menu, so Menubar needs `@ui-sdk/core` and `@ui-sdk/react`. The install command adds them at the exact version this was built on: UI SDK is in beta and its API may still change.

## Usage

```tsx
import { useShortcut } from '@ui-sdk/react/shortcuts'
import { GlassMenubar, GlassMenubarContent, GlassMenubarMenu, GlassMenubarTrigger } from '@/components/liquid-glass/glass-menubar'
import { GlassMenuItem, GlassMenuShortcut } from '@/components/liquid-glass/glass-menu'

// A menu only writes its shortcuts down: bind them where the action is.
useShortcut('mod+s', save)

<GlassMenubar aria-label="Editor">
  <GlassMenubarMenu>
    <GlassMenubarTrigger>File</GlassMenubarTrigger>
    <GlassMenubarContent>
      <GlassMenuItem onSelect={open}>Open…</GlassMenuItem>
      <GlassMenuItem shortcut="mod+s" onSelect={save}>Save <GlassMenuShortcut /></GlassMenuItem>
    </GlassMenubarContent>
  </GlassMenubarMenu>
  <GlassMenubarMenu>
    <GlassMenubarTrigger>Edit</GlassMenubarTrigger>
    <GlassMenubarContent>
      <GlassMenuItem onSelect={undo}>Undo</GlassMenuItem>
    </GlassMenubarContent>
  </GlassMenubarMenu>
</GlassMenubar>
```

A menu grows out of its word as Menu does out of its button, and opens on the press, so one can press, move to a command and let go. Along the bar nothing closes and opens: the glass is one surface, which goes from the box of one menu to that of the next within 250 ms and never past it, with the new rows riding on it. Turned round half way, it goes on from where it is. The keyboard changes menus at once. What stands in the menus are Menu's own parts.

## Examples

### No room for the words

```tsx
import { useState } from 'react'

import { RangeSlider } from '@/components/liquid-glass/controls/RangeSlider'
import { GlassMenuItem, GlassMenuSeparator } from '@/components/liquid-glass/glass-menu'
import { GlassMenubar, GlassMenubarContent, GlassMenubarMenu, GlassMenubarTrigger } from '@/components/liquid-glass/glass-menubar'

const menus = [
  { word: 'File', items: ['New trip', 'Open…', 'Print'] },
  { word: 'Edit', items: ['Undo', 'Redo', 'Find…'] },
  { word: 'View', items: ['Day by day', 'Map', 'Costs'] },
  { word: 'Share', items: ['Invite someone', 'Copy the link'] },
]

// Drag the slider: the window gets narrower, and where the words no longer fit the bar folds into one
// menu, with a submenu for each of them. The children are the same; nothing is written twice.
export default function Demo() {
  const [width, setWidth] = useState(100)
  return (
    <div className="flex h-[22rem] w-full max-w-md flex-col items-center gap-6">
      <div className="flex-1 self-start overflow-hidden rounded-[20px] border border-black/10 bg-white dark:border-white/15 dark:bg-neutral-900" style={{ width: `${width}%` }}>
        <GlassMenubar size="sm" aria-label="Window" className="bg-sky-300 px-3 pt-3 pb-8 dark:bg-sky-900">
          {menus.map(({ word, items }) => (
            <GlassMenubarMenu key={word}>
              <GlassMenubarTrigger>{word}</GlassMenubarTrigger>
              <GlassMenubarContent>
                {items.slice(0, 2).map((item) => (
                  <GlassMenuItem key={item}>{item}</GlassMenuItem>
                ))}
                {items.length > 2 && <GlassMenuSeparator />}
                {items.slice(2).map((item) => (
                  <GlassMenuItem key={item}>{item}</GlassMenuItem>
                ))}
              </GlassMenubarContent>
            </GlassMenubarMenu>
          ))}
        </GlassMenubar>
        <div className="p-4 text-neutral-900 dark:text-white">
          <p className="text-[15px] font-medium">Georgia in May</p>
          <p className="mt-1 text-sm text-pretty text-neutral-600 dark:text-neutral-400">Land in Tbilisi on Monday at 16:40. The baths are booked for Tuesday, and the car for Kazbegi waits on Wednesday morning.</p>
        </div>
      </div>
      <div className="w-full max-w-64">
        <RangeSlider label="Width" showValue={false} min={45} max={100} value={width} onChange={setWidth} />
      </div>
    </div>
  )
}
```

The bar measures itself against what it stands in. Where its words do not fit it folds into one Menu, in which each of its menus is a submenu, and unfolds when there is room again; the focus stays with it. The children are written once. `menuLabel` is the word of that one button.

## From the keyboard

Desktop apps put the focus on the bar with F10. A controller does it.

```tsx
import { useShortcut } from '@ui-sdk/react/shortcuts'
import { GlassMenubar, createMenubarController } from '@/components/liquid-glass/glass-menubar'

const bar = createMenubarController()

useShortcut('f10', () => bar.focus(), { allowInInput: true })

<GlassMenubar aria-label="Editor" controller={bar}>…</GlassMenubar>
```

## API reference

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `size` | `'sm' \| 'md' \| 'lg'` | `'md'` | 32, 40 or 48 px tall, as Button Group. |
| `aria-label` | `string` | `'Main menu'` | Names the bar for a screen reader. |
| `menuLabel` | `string` | `'Menu'` | The word of the one menu it folds into. |
| `disabled` | `boolean` | `false` | Stops every menu from opening. The words can still be reached. |
| `loop` | `boolean` | `true` | Whether the arrow keys go round from the last menu to the first. |
| `controller` | `MenubarController` | — | `createMenubarController()`: `focus`, `close` and `isOpen` from outside. |
| `tempo` | `'default' \| 'quick'` | `'default'` | `quick`: a menu opens in 250 ms and closes in 200, the same motion played faster. Left out: the page's tempo. |
| `surface` | `'hybrid' \| 'liquid' \| 'frosted'` | `'hybrid'` | Which glass the bar is; the menus are always frosted. Without it, the nearest `GlassSurfaceProvider` decides. |
| `className` | `string` | — | On the room it stands in (`w-full` by default). The bar is as wide as its words; `justify-center` puts it in the middle. |
| `GlassMenubarMenu open / defaultOpen / onOpenChange` | `boolean / boolean / (open: boolean) => void` | — | Control one menu yourself, or let it keep its own state. |
| `GlassMenubarTrigger disabled` | `boolean` | `false` | Dims the word and keeps its menu shut. |
| `GlassMenubarTrigger children` | `ReactNode` | — | The word, or an icon with an `aria-label`. |
| `GlassMenubarContent className` | `string` | — | On the menu: its width (`min-w-56`). |
| `GlassMenuItem …` | `Menu` | — | Everything that stands in a menu is Menu's: see its page. |

## Accessibility

- The WAI-ARIA menubar pattern: one tab stop, ← and → (turned round where the text runs right to left), Home, End and typing move along the words; ↓, Enter or Space open a menu on its first item, ↑ on its last.
- In a menu, ← and → go on to the menu beside it, or into and out of a submenu. Escape closes it and puts the focus back on its word.
- A disabled word can be reached and read, and does not open.
- Folded, it is a button that opens a menu, as Menu is. With reduced motion nothing travels; without WebGL2 it is a plain frosted bar and lists.

Source: https://liquidglass.onemorethink.dev/docs/menubar

# GlassTooltip

> A few words on a small pane of glass, beside the control they are about. Rest the pointer on it or reach it with Tab, and they grow out of it.

```tsx
import { HugeiconsIcon } from '@hugeicons/react'
import { ArchiveIcon, Clock01Icon, Delete02Icon, MailOpenIcon } from '@hugeicons/core-free-icons'

import { GlassButton } from '@/components/liquid-glass'
import { GlassTooltip, GlassTooltipContent, GlassTooltipShortcut, GlassTooltipTrigger } from '@/components/liquid-glass/glass-tooltip'

const actions = [
  { label: 'Archive', shortcut: 'e', icon: ArchiveIcon },
  { label: 'Snooze', shortcut: 'h', icon: Clock01Icon },
  { label: 'Mark as unread', shortcut: 'shift+u', icon: MailOpenIcon },
  { label: 'Delete', shortcut: 'mod+backspace', icon: Delete02Icon },
]

const COLS = 13
const ROWS = 7

/** 1 around the middle of the grid, falling to 0 at its edge. */
const fade = (col: number, row: number) => {
  const distance = Math.hypot((col - (COLS - 1) / 2) / (COLS / 2), (row - (ROWS - 1) / 2) / (ROWS / 2))
  return Math.min(1, Math.max(0, (1 - distance) / 0.45))
}

// Rest the pointer on a button: its name grows out of it, a little past its size, then settled.
// Move along the row and each next name is there at once; Tab does the same from the keyboard.
// Behind them, only the Press demo's fine grid on the page's own colour, centred on the row: plain
// DOM, every cell draws its own top and left line, fainter towards the edge.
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
      {actions.map(({ label, shortcut, icon }) => (
        <GlassTooltip key={label} shortcut={shortcut} type="label">
          <GlassTooltipTrigger asChild>
            <GlassButton size="lg" className="w-12 !px-0" aria-label={label}>
              <HugeiconsIcon icon={icon} />
            </GlassButton>
          </GlassTooltipTrigger>
          <GlassTooltipContent>
            {label}
            <GlassTooltipShortcut />
          </GlassTooltipContent>
        </GlassTooltip>
      ))}
    </div>
  )
}
```

**Use it for**

- Naming a button that is only an icon, with its keyboard shortcut.
- A short addition that the page reads well without.

**Not for**

- Anything to press, or more than two lines: use Popover.
- What has to be known: write it on the page. A touch screen has no pointer to rest.

```bash
npx shadcn@4.24.1 add https://liquidglass.onemorethink.dev/r/tooltip.json
```

> The behaviour (the delay, the group, the placement, Escape and the ARIA) comes from UI SDK's Tooltip, so Tooltip needs `@ui-sdk/core` and `@ui-sdk/react`. The install command adds them at the exact version this was built on: UI SDK is in beta and its API may still change.

## Usage

```tsx
import { GlassTooltip, GlassTooltipContent, GlassTooltipShortcut, GlassTooltipTrigger } from '@/components/liquid-glass/glass-tooltip'

<GlassTooltip shortcut="mod+k" type="label">
  <GlassTooltipTrigger asChild>
    <GlassButton className="w-10 !px-0" aria-label="Search"><SearchIcon /></GlassButton>
  </GlassTooltipTrigger>
  <GlassTooltipContent>
    Search
    <GlassTooltipShortcut />
  </GlassTooltipContent>
</GlassTooltip>
```

The words come out of the control on Dialog's spring, from 92% of their size to a little past it, then settled, and leave in 150 ms. Once one is open, the next along the row is there at once, with no motion, so a toolbar reads as one tooltip that follows the pointer. The pane is the glass of every surface that opens over the page.

## Examples

### On every side

```tsx
import { GlassTooltip, GlassTooltipContent, GlassTooltipTrigger } from '@/components/liquid-glass/glass-tooltip'

const sides = ['top', 'right', 'bottom', 'left'] as const

// Each side of a button. Longer words wrap at 16rem. Press one on a touch screen (`toggleable`).
export default function Demo() {
  return (
    <div className="grid grid-cols-2 gap-x-6 gap-y-16 px-10 py-14">
      {sides.map((side) => (
        <GlassTooltip key={side} toggleable delay={200}>
          <GlassTooltipTrigger className="w-28 capitalize">{side}</GlassTooltipTrigger>
          <GlassTooltipContent side={side}>{side === 'bottom' ? 'Longer words take a second line, and stay as wide as they need.' : `On the ${side}`}</GlassTooltipContent>
        </GlassTooltip>
      ))}
    </div>
  )
}
```

`side` is where it opens; it flips when there is no room. With `toggleable` a press opens it too, for an info button on a touch screen.

## API reference

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `GlassTooltip delay` | `number` | `600` | How long the pointer rests on the control before it opens (ms). Keyboard focus opens it at once. |
| `GlassTooltip type` | `'label' \| 'description'` | — | Whether it names the control or adds to its name. By default it names one that has no name of its own. |
| `GlassTooltip shortcut` | `string` | — | The keys that do the same, like `mod+k`: `GlassTooltipShortcut` shows them. It does not bind them. |
| `GlassTooltip toggleable` | `boolean` | `false` | A press on the control opens and closes it. |
| `GlassTooltip …` | `UI SDK Tooltip` | — | `open`, `defaultOpen`, `onOpenChange`, `closeDelay`, `disabled`, `closeOnPress`, `controller`… |
| `GlassTooltipTrigger asChild` | `boolean` | `false` | Puts it on your own element instead of a GlassButton. |
| `GlassTooltipContent side` | `'top' \| 'right' \| 'bottom' \| 'left'` | `'top'` | The side it opens on. |
| `GlassTooltipContent align` | `'start' \| 'center' \| 'end'` | `'center'` | How it lines up with the control along that side. |
| `GlassTooltipContent sideOffset` | `number` | `10` | The gap to the control, in px: it clears a button that swells. |

## Accessibility

- It opens on keyboard focus, closes with Escape, and stays while the pointer is on it.
- It names or describes its control for a screen reader; give an icon button an `aria-label` as well.
- With reduced motion it only fades, and without WebGL2 it is a plain frosted panel.

Source: https://liquidglass.onemorethink.dev/docs/tooltip

# GlassHoverCard

> A look at what is behind a link before following it. Rest the pointer on the link and a small card of glass grows out of it, and stays while you are on it.

```tsx
import { GlassAvatar } from '@/components/liquid-glass/glass-avatar'
import { GlassHoverCard, GlassHoverCardContent, GlassHoverCardTrigger } from '@/components/liquid-glass/glass-hover-card'

const crew = {
  ana: { page: '#ana', name: 'Ana Beridze', role: 'Mountain guide', about: 'Grew up in Stepantsminda and has walked to the glacier more than two hundred times.', trips: 48, speaks: 'Georgian, English, French' },
  kofi: { page: '#kofi', name: 'Kofi Mensah', role: 'Cook', about: 'Two pots, one fire, and nobody has gone to bed hungry yet.', trips: 31, speaks: 'English, Twi' },
  yuki: { page: '#yuki', name: 'Yuki Tanaka', role: 'Photographer', about: 'Up before the sun. You get the pictures a week after the walk.', trips: 12, speaks: 'Japanese, English' },
}
type Person = (typeof crew)[keyof typeof crew]

const COLS = 13
const ROWS = 7

/** 1 around the middle of the grid, falling to 0 at its edge. */
const fade = (col: number, row: number) => {
  const distance = Math.hypot((col - (COLS - 1) / 2) / (COLS / 2), (row - (ROWS - 1) / 2) / (ROWS / 2))
  return Math.min(1, Math.max(0, (1 - distance) / 0.45))
}

const link = (person: Person) => (
  <GlassHoverCardTrigger href={person.page} payload={person}>
    {person.name.split(' ')[0]}
  </GlassHoverCardTrigger>
)

// Rest the pointer on a name: a card grows out of it and says who that is, and stays while you are on
// it. Go on to the next name: the same card travels there and takes the size of what it now says. Tab
// opens it too, a moment after it reaches a name. Behind the text, only the Press demo's fine grid on
// the page's own colour: plain DOM, every cell draws its own top and left line, fainter towards the edge.
export default function Demo() {
  return (
    <div className="relative isolate flex h-[22rem] w-full max-w-xl justify-center pt-10.5">
      <div aria-hidden className="absolute top-1/2 left-1/2 -z-10 grid -translate-x-1/2 -translate-y-1/2 grid-cols-[repeat(13,40px)]">
        {Array.from({ length: COLS * ROWS }, (_, i) => (
          <span key={i} className="relative size-10" style={{ opacity: fade(i % COLS, Math.floor(i / COLS)) }}>
            <span className="absolute inset-x-0 top-0 h-px bg-black/10 dark:bg-white/10" />
            <span className="absolute inset-y-0 left-0 w-px bg-black/10 dark:bg-white/10" />
          </span>
        ))}
      </div>
      <GlassHoverCard>
        <p className="text-[17px] leading-7 text-neutral-900 dark:text-white">
          To Kazbek on Friday, with {link(crew.ana)}, {link(crew.kofi)} and {link(crew.yuki)}.
        </p>
        <GlassHoverCardContent>
          {({ name, role, about, trips, speaks }: Person) => (
            <div className="flex flex-col gap-3">
              <div className="flex items-center gap-3">
                <GlassAvatar aria-hidden name={name} size="lg" />
                <div className="min-w-0">
                  <p className="truncate font-semibold">{name}</p>
                  <p className="text-sm opacity-70">{role}</p>
                </div>
              </div>
              <p className="text-sm">{about}</p>
              <p className="text-[13px] opacity-70">
                {trips} trips · {speaks}
              </p>
            </div>
          )}
        </GlassHoverCardContent>
      </GlassHoverCard>
    </div>
  )
}
```

**Use it for**

- A link to a person, a place or a document that people often follow only to look, and come straight back.
- What a row or a name has no room for, one glance away.

**Not for**

- What has to be found or pressed: use Popover. A touch screen has no pointer to rest.
- The name of an icon, or a few words about a control: use Tooltip.

```bash
npx shadcn@4.24.1 add https://liquidglass.onemorethink.dev/r/hover-card.json
```

> The behaviour (the delay, the way from the link to the card, the placement, Escape) comes from UI SDK's Hover Card, so Hover Card needs `@ui-sdk/core` and `@ui-sdk/react`. The install command adds them at the exact version this was built on: UI SDK is in beta and its API may still change.

## Usage

```tsx
import { GlassHoverCard, GlassHoverCardContent, GlassHoverCardTrigger } from '@/components/liquid-glass/glass-hover-card'

<GlassHoverCard>
  <p>
    With{' '}
    {people.map((person) => (
      <GlassHoverCardTrigger key={person.id} href={person.url} payload={person}>
        {person.name}
      </GlassHoverCardTrigger>
    ))}
  </p>
  <GlassHoverCardContent>{(person: Person) => <Profile {...person} />}</GlassHoverCardContent>
</GlassHoverCard>
```

The card opens once the pointer has rested on the link for 400 ms, on the spring every small surface has, and is gone 300 ms after the pointer has left both. On the way from the link to the card it stays. Links near each other share one card: give each its `payload` and write the content as a function of it, and the card goes to the next link within 250 ms and takes the size of what it now says, instead of closing and opening again. A card for a single link needs no `payload`: its content is plain children.

## Examples

### Beside a list

```tsx
import { GlassAvatar } from '@/components/liquid-glass/glass-avatar'
import { GlassChip } from '@/components/liquid-glass/glass-chip'
import { GlassHoverCard, GlassHoverCardContent, GlassHoverCardTrigger } from '@/components/liquid-glass/glass-hover-card'

const guests = [
  { id: 'mateo', name: 'Mateo Silva', trip: 'Tbilisi to Batumi', from: '4 Jun', nights: 7, paid: true, note: 'Allergic to walnuts. Asks for a room that faces the yard.' },
  { id: 'farah', name: 'Farah Aziz', trip: 'Wine in Kakheti', from: '6 Jun', nights: 2, paid: false, note: 'Lands at 03:40.' },
  { id: 'tomasz', name: 'Tomasz Nowak', trip: 'Kazbek on foot', from: '9 Jun', nights: 3, paid: true, note: 'Brings his own tent, and a dog who has been here before.' },
  { id: 'leilani', name: 'Leilani Kahale', trip: 'Black Sea coast', from: '11 Jun', nights: 4, paid: false, note: 'Travels with her mother: ground floor, please.' },
]
type Guest = (typeof guests)[number]

// The trigger is the whole row (`asChild` puts it on your own link), and the card opens beside it
// (`side="right"`), so the rows under it stay free. Run the pointer down the list and the card goes
// along; what a row has no room for is in it. Press a row and the link just works.
export default function Demo() {
  return (
    <div className="flex w-full max-w-xl pt-4 pb-20">
      <GlassHoverCard>
        <ul className="w-60 rounded-[20px] border border-black/10 bg-white p-1.5 text-neutral-900 dark:border-white/12 dark:bg-[#1c1d20] dark:text-white">
          {guests.map((guest) => (
            <li key={guest.id}>
              <GlassHoverCardTrigger asChild payload={guest}>
                <a href={`#${guest.id}`} className="flex items-center gap-3 rounded-[14px] p-2 outline-none hover:bg-black/5 focus-visible:outline-2 focus-visible:outline-[#3291FF] dark:hover:bg-white/8">
                  <GlassAvatar aria-hidden name={guest.name} />
                  <span className="text-sm font-medium">{guest.name}</span>
                </a>
              </GlassHoverCardTrigger>
            </li>
          ))}
        </ul>
        <GlassHoverCardContent side="right" align="start" sideOffset={14} className="w-64">
          {({ trip, from, nights, paid, note }: Guest) => (
            <div className="flex flex-col gap-2.5">
              <div className="flex items-center justify-between gap-3">
                <p className="min-w-0 truncate font-semibold">{trip}</p>
                <GlassChip size="sm" tone={paid ? 'green' : 'orange'} dot>
                  {paid ? 'Paid' : 'Due'}
                </GlassChip>
              </div>
              <p className="text-sm">{note}</p>
              <p className="text-[13px] opacity-70">
                {from} · {nights} nights
              </p>
            </div>
          )}
        </GlassHoverCardContent>
      </GlassHoverCard>
    </div>
  )
}
```

`asChild` puts the trigger on your own link, here a whole row, and `side="right"` opens the card beside the list, so that it never covers the next row.

### Asked for when it opens

```tsx
import { useEffect, useState } from 'react'

import { GlassHoverCard, GlassHoverCardContent, GlassHoverCardTrigger } from '@/components/liquid-glass/glass-hover-card'
import { GlassSkeleton } from '@/components/liquid-glass/glass-skeleton'

type Place = { title: string; about: string }
const place: Place = {
  title: 'The hut at 3,653 metres',
  about: 'An old weather station under the glacier. Forty beds, one stove, and water from the snow. Nobody books: whoever comes first sleeps inside.',
}

/** The hut under the mountain, in flat shapes. */
const Picture = () => (
  <svg aria-hidden viewBox="0 0 256 112" preserveAspectRatio="xMidYMid slice" className="h-28 w-full rounded-[14px]">
    <path fill="#bfe0f5" d="M0 0h256v112H0z" />
    <path fill="#8ea6bb" d="M0 92 96 14l44 40 26-22 90 62v18H0z" />
    <path fill="#fff" d="m96 14 30 27-14 5-14-7-15 9-9-16z" />
    <path fill="#c8553d" d="M150 78h58l-8-14h-42z" />
    <path fill="#f4ede1" d="M154 78h50v20h-50z" />
    <path fill="#3b4a57" d="M172 84h12v14h-12z" />
    <path fill="#fff" d="M0 98c60-8 170-8 256 0v14H0z" />
  </svg>
)

/** What the card holds is made when it opens: this is the moment to ask for it. */
function Preview() {
  const [found, setFound] = useState<Place | null>(null)
  useEffect(() => {
    const id = setTimeout(() => setFound(place), 900)
    return () => clearTimeout(id)
  }, [])
  return (
    <GlassSkeleton loading={!found} lines={2} label="Loading the place" className="text-sm">
      {found && (
        <span className="flex flex-col gap-2">
          <Picture />
          <span className="mt-1 font-semibold">{found.title}</span>
          <span>{found.about}</span>
        </span>
      )}
    </GlassSkeleton>
  )
}

// The card is asked for when it opens: two grey lines at first, then the page behind the link, and
// the glass grows down around it. Nothing is fetched for a link that nobody rests on.
export default function Demo() {
  return (
    <div className="flex h-[22rem] w-full max-w-md justify-center pt-10">
      <GlassHoverCard>
        <p className="text-[17px] leading-7 text-neutral-900 dark:text-white">
          We sleep in <GlassHoverCardTrigger href="#hut">the old weather station</GlassHoverCardTrigger>.
        </p>
        <GlassHoverCardContent>
          <Preview />
        </GlassHoverCardContent>
      </GlassHoverCard>
    </div>
  )
}
```

What is in the card is made when it opens, so that is the moment to fetch it. The glass grows around whatever comes later.

## API reference

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `GlassHoverCard delay` | `number` | `400` | How long the pointer rests on the link, or the keyboard's focus stays on it, before the card opens (ms). |
| `GlassHoverCard closeDelay` | `number` | `300` | How long it waits before it closes once the pointer has left the link and the card (ms). |
| `GlassHoverCard disabled` | `boolean` | `false` | The card does not open; the links still work. |
| `GlassHoverCard controller` | `HoverCardController` | — | From `createHoverCardController()`: opens and closes the card from anywhere, and connects triggers that stand outside it. |
| `GlassHoverCard …` | `UI SDK HoverCard` | — | `open`, `defaultOpen`, `onOpenChange`, `container`… The card stands in the page's `body` unless `container` says otherwise. |
| `GlassHoverCardTrigger payload` | `Payload` | — | What the content is given while the card is open from this link. |
| `GlassHoverCardTrigger asChild` | `boolean` | `false` | Puts it on your own element (a router's `<Link>`, a GlassButton) instead of a link of its own. |
| `GlassHoverCardTrigger …` | `a props` | — | `href`, `target`, `onClick`… |
| `GlassHoverCardContent children` | `ReactNode \| (payload) => ReactNode` | — | What the card shows; a function of the `payload` where several links share it. |
| `GlassHoverCardContent side` | `'top' \| 'right' \| 'bottom' \| 'left'` | `'bottom'` | The side it opens on. It flips when there is no room. |
| `GlassHoverCardContent align` | `'start' \| 'center' \| 'end'` | `'center'` | How it lines up with the link along that side. |
| `GlassHoverCardContent sideOffset` | `number` | `8` | The gap to the link, in px. |
| `GlassHoverCardContent className` | `string` | — | On the card: its width (18rem by default) and its corners. |

## Accessibility

- The card opens when the keyboard's focus has rested on the link too; Tab goes on into it and out again, and Escape closes it.
- On a touch screen nothing opens and the link just works. A screen reader is not told of the card, so whatever is in it has to be on the page behind the link as well.
- With reduced motion it only fades and is at the next link at once; without WebGL2 it is a plain frosted panel.

Source: https://liquidglass.onemorethink.dev/docs/hover-card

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

# GlassTour

> A walk through a new screen. The page dims except for a window over the one thing being shown, and a card of glass beside it says what it is. Next, and both travel to the next thing.

```tsx
import { useState } from 'react'
import { HugeiconsIcon } from '@hugeicons/react'
import { CompassIcon, PlusSignIcon } from '@hugeicons/core-free-icons'

import { GlassButton } from '@/components/liquid-glass'
import { GlassAvatar } from '@/components/liquid-glass/glass-avatar'
import { GlassChip, GlassChipGroup } from '@/components/liquid-glass/glass-chip'
import { GlassTour, type GlassTourStep } from '@/components/liquid-glass/glass-tour'

const trips = [
  { id: 'kazbek', name: 'Kazbek on foot', guide: 'Ana Beridze', when: '9 Jun' },
  { id: 'kakheti', name: 'Wine in Kakheti', guide: 'Mateo Silva', when: '12 Jun' },
  { id: 'batumi', name: 'Tbilisi to Batumi', guide: 'Yuki Tanaka', when: '20 Jun' },
  { id: 'svaneti', name: 'Svaneti towers', guide: 'Kwame Mensah', when: '1 Jul' },
  { id: 'gudauri', name: 'Ski in Gudauri', guide: 'Ingrid Dahl', when: '14 Dec' },
]

const steps: GlassTourStep[] = [
  { title: 'This is your season', content: 'Every trip you lead, in one place. Four things are worth knowing.' },
  { target: '#tour-filters', title: 'Narrow it down', content: 'Press one or more, and only those trips stay in the list.' },
  { target: '#tour-gudauri', title: 'The far ones are below', content: 'The list is in the order of the days. It goes on for as long as you have trips.', side: 'top' },
  { target: '#tour-new', title: 'Plan another', content: 'A name and a day are enough to begin with. The rest can wait.', align: 'end' },
]

// Press "Show me around": the page dims, a card of glass says hello in the middle, and the dim closes
// in. Next, and a window opens over the filters; it travels from thing to thing with the card beside
// it, and scrolls the list on the way to the last trip. ← and → go back and on, Escape ends it.
export default function Demo() {
  const [touring, setTouring] = useState(false)
  return (
    <div className="flex w-full max-w-md flex-col items-center gap-6">
      <section className="w-full rounded-[24px] border border-black/10 bg-white p-4 text-neutral-900 dark:border-white/12 dark:bg-[#1c1d20] dark:text-white">
        <div className="flex items-center justify-between gap-3">
          <h3 className="ps-1 text-lg font-semibold tracking-tight">Trips</h3>
          <GlassButton id="tour-new" size="sm" icon={<HugeiconsIcon icon={PlusSignIcon} />} iconPosition="start">
            New trip
          </GlassButton>
        </div>
        <GlassChipGroup id="tour-filters" aria-label="Filters" className="mt-3 w-fit">
          <GlassChip defaultPressed>Mine</GlassChip>
          <GlassChip defaultPressed={false}>On foot</GlassChip>
          <GlassChip defaultPressed={false}>Full</GlassChip>
        </GlassChipGroup>
        <ul className="mt-3 h-44 overflow-y-auto">
          {trips.map(({ id, name, guide, when }) => (
            <li key={id} id={`tour-${id}`} className="flex items-center gap-3 rounded-xl p-2">
              <GlassAvatar aria-hidden name={guide} />
              <span className="min-w-0 flex-1 text-sm leading-5">
                <span className="block truncate font-medium">{name}</span>
                <span className="block truncate text-neutral-600 dark:text-neutral-400">{guide}</span>
              </span>
              <span className="text-[13px] text-neutral-600 tabular-nums dark:text-neutral-400">{when}</span>
            </li>
          ))}
        </ul>
      </section>
      <GlassButton size="lg" icon={<HugeiconsIcon icon={CompassIcon} />} iconPosition="start" onClick={() => setTouring(true)}>
        Show me around
      </GlassButton>
      <GlassTour steps={steps} open={touring} onOpenChange={setTouring} />
    </div>
  )
}
```

**Use it for**

- The first visit to a screen with three to five things that are not plain to see.
- "Show me around" in a help menu, or what has moved after a redesign.

**Not for**

- One thing to point out: use Popover.
- A form or a purchase in parts: use Stepper.
- Explaining what a clearer label would say by itself: change the label.

```bash
npx shadcn@4.24.1 add https://liquidglass.onemorethink.dev/r/tour.json
```

> The card's behaviour (the top layer, the focus, Escape and the ARIA) comes from UI SDK's Dialog, so Tour needs `@ui-sdk/core` and `@ui-sdk/react`. The install command adds them at the exact version this was built on: UI SDK is in beta and its API may still change.

## Usage

```tsx
import { GlassTour } from '@/components/liquid-glass/glass-tour'

<GlassTour
  storageKey="tour-2026"
  steps={[
    { title: 'Welcome aboard', content: 'Three things, half a minute.' },
    { target: '#search', title: 'Find a trip', content: 'By place, guide or date.' },
    { target: '#filters', title: 'Narrow it down', side: 'right' },
    { target: '#new-trip', title: 'Your turn', content: 'Press it.', interactive: true },
  ]}
/>
```

A `target` is a selector, a ref or a function; a step without one stands in the middle of the screen. The window takes the target's own corners, a little larger, and what is out of sight is scrolled into view on the way, in the page and in whatever box it lies in. A target that is not on the page, or is hidden on this screen, is passed over and not counted. The card stands under the target or on the `side` you name, goes to another side where there is no room, and stays with its target through a scroll or a new size of the window.

With `storageKey` the tour opens by itself the first time and never again in that browser once it was finished or skipped; a new name shows a new tour. Without it, open it yourself with `open` and `onOpenChange`.

## Examples

### Going on when the thing is pressed

```tsx
import { useState } from 'react'
import { HugeiconsIcon } from '@hugeicons/react'
import { CompassIcon } from '@hugeicons/core-free-icons'

import { GlassButton } from '@/components/liquid-glass'
import { GlassTour, type GlassTourStep } from '@/components/liquid-glass/glass-tour'

const steps: GlassTourStep[] = [
  { target: '#tour-day', title: 'Choose a day', content: 'Press one: it works while it is shown.', interactive: true },
  { target: '#tour-seats', title: 'Seats on that day', content: 'They came with the day. Before it was chosen there was nothing here to show.' },
]
const days = [
  { id: 'fri', name: 'Fri', date: 9, seats: 6 },
  { id: 'sat', name: 'Sat', date: 10, seats: 2 },
  { id: 'sun', name: 'Sun', date: 11, seats: 9 },
]

// The step is kept here (`step`), so the tour can wait for the thing itself: with `interactive` the days
// can be pressed through the window, or reached with Tab, and a press on one goes on to its seats. They
// are not on the page until then, and a step about something that is not there is not counted: before a
// day is chosen the tour is one step long.
export default function Demo() {
  const [touring, setTouring] = useState(false)
  const [step, setStep] = useState(0)
  const [day, setDay] = useState<string | null>(null)
  const seats = days.find(({ id }) => id === day)?.seats
  return (
    <div className="flex w-full max-w-sm flex-col items-center gap-8 pb-20">
      <section className="flex h-44 w-full flex-col gap-3 rounded-[24px] border border-black/10 bg-white p-4 text-neutral-900 dark:border-white/12 dark:bg-[#1c1d20] dark:text-white">
        <h3 className="ps-1 text-lg font-semibold tracking-tight">Wine in Kakheti</h3>
        <div id="tour-day" role="group" aria-label="Day" className="flex gap-2 rounded-2xl">
          {days.map(({ id, name, date }) => (
            <button
              key={id}
              type="button"
              aria-pressed={day === id}
              onClick={() => {
                setDay(id)
                if (touring && step === 0) setStep(1)
              }}
              className="flex h-12 flex-1 cursor-pointer items-center justify-center gap-1.5 rounded-2xl bg-black/5 text-sm outline-none hover:bg-black/8 focus-visible:outline-2 focus-visible:outline-[#3291FF] aria-pressed:bg-[#1e6ef4] aria-pressed:text-white dark:bg-white/8 dark:hover:bg-white/12 dark:aria-pressed:bg-[#1e6ef4]"
            >
              {name} <b className="tabular-nums">{date}</b>
            </button>
          ))}
        </div>
        {seats && (
          <p id="tour-seats" className="w-fit rounded-lg px-1 text-sm text-neutral-600 dark:text-neutral-400">
            {seats} seats left, $140 each
          </p>
        )}
      </section>
      <GlassButton
        size="lg"
        icon={<HugeiconsIcon icon={CompassIcon} />}
        iconPosition="start"
        onClick={() => {
          setDay(null)
          setTouring(true)
        }}
      >
        How do I book?
      </GlassButton>
      <GlassTour steps={steps} open={touring} onOpenChange={setTouring} step={step} onStepChange={setStep} />
    </div>
  )
}
```

With `interactive` the target works while it is shown, under the pointer and with Tab, and nothing else does. Keep `step` yourself and the tour goes on when the thing itself was pressed. What only then comes onto the page is a step from then on.

## API reference

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `steps` | `GlassTourStep[]` | — | The steps, in order. |
| `GlassTourStep target` | `string \| RefObject \| () => Element` | — | What the step is about. Left out, the card stands in the middle of the screen. |
| `GlassTourStep title` | `ReactNode` | — | What it is, in a few words. |
| `GlassTourStep content` | `ReactNode` | — | What it is good for, in a sentence or two. |
| `GlassTourStep side` | `'top' \| 'right' \| 'bottom' \| 'left'` | `'bottom'` | The side of the target the card stands on. Where there is no room it goes to another. |
| `GlassTourStep align` | `'start' \| 'center' \| 'end'` | `'center'` | How the card lines up with the target along that side. |
| `GlassTourStep interactive` | `boolean` | `false` | The target can be used while it is shown. |
| `GlassTourStep padding` | `number` | `8` | The room between the target and the edge of the window, in px. |
| `open / defaultOpen / onOpenChange` | `boolean / (open) => void` | — | Whether it runs, when that is yours to keep, or once the page is there; and the change. |
| `step / defaultStep / onStepChange` | `number / (step) => void` | `0` | Which step it is at, from 0, or the one it begins with; and the change. |
| `storageKey` | `string` | — | Opens it by itself the first time, and remembers under this name, in this browser, that it was seen. |
| `onFinish` | `() => void` | — | Runs when the last step is done, and not when the tour is skipped. |
| `dim` | `number` | `0.4` | How dark the page goes around the window, 0–1. On a dark page 0.6. |
| `nextLabel / backLabel / skipLabel / doneLabel` | `string` | `'Next' / 'Back' / 'Skip' / 'Done'` | What the buttons say. Write them in the page's language. |
| `countLabel` | `(step, steps) => string` | `'2 of 5'` | What a screen reader says for the dots; past five steps it is written in their place. |
| `className` | `string` | — | On the card: its width (22rem by default) and its corners. |

## Accessibility

- A modal dialog named by its title. The focus goes to Next and stays there from step to step, while each new step is said; at the end it is back where it was.
- → and ← go on and back (turned round where the text runs right to left), Escape skips the tour. In a field inside the card the arrows move the caret.
- On an `interactive` step Tab goes from the card into the target and back.
- With reduced motion, and without WebGL2, nothing travels: each step is there at once, scrolled into view.

Source: https://liquidglass.onemorethink.dev/docs/tour

# GlassSearch

> A search field that looks in several layers at once. Left empty, it lets its layers bud off its end as droplets; typed in, they melt back and the field grows down into its results.

```tsx
import { HugeiconsIcon } from '@hugeicons/react'
import { Folder01Icon, LayoutGridIcon, UsersIcon, ZapIcon } from '@hugeicons/core-free-icons'
import { useState } from 'react'

import { GlassSearch, type GlassSearchLayer } from '@/components/liquid-glass/glass-search'

const files = ['Friday khutbah notes.md', 'Hajj checklist.pdf', 'Nawawi forty hadith.pdf', 'Ramadan plan.md', 'Sirah reading list.md', 'Zakat sheet.xlsx']

const layers: GlassSearchLayer[] = [
  {
    value: 'apps',
    label: 'Apps',
    icon: <HugeiconsIcon icon={LayoutGridIcon} />,
    items: [
      { value: 'calendar', label: 'Calendar', keywords: ['hijri'] },
      { value: 'maps', label: 'Maps' },
      { value: 'notes', label: 'Notes' },
      { value: 'prayer-times', label: 'Prayer times', keywords: ['salah', 'adhan'] },
      { value: 'qibla', label: 'Qibla', keywords: ['compass', 'kaaba'] },
      { value: 'quran', label: 'Quran', keywords: ['mushaf'] },
    ],
  },
  {
    value: 'files',
    label: 'Files',
    icon: <HugeiconsIcon icon={Folder01Icon} />,
    // A layer that takes a while: it answers half a second later, and its results join the list then.
    search: (query, signal) =>
      new Promise((resolve) => {
        const id = setTimeout(() => resolve(files.filter((name) => name.toLowerCase().includes(query.toLowerCase())).map((name) => ({ value: name, label: name, description: 'Documents' }))), 500)
        signal.addEventListener('abort', () => clearTimeout(id))
      }),
  },
  {
    value: 'people',
    label: 'People',
    icon: <HugeiconsIcon icon={UsersIcon} />,
    items: [
      { value: 'bilal', label: 'Bilal ibn Rabah', description: 'The first muezzin' },
      { value: 'muadh', label: 'Muadh ibn Jabal', description: 'Teacher of Yemen' },
      { value: 'musab', label: 'Musab ibn Umayr', description: 'Envoy to Medina' },
      { value: 'umar', label: 'Umar ibn al-Khattab', description: 'Al-Faruq' },
    ],
  },
  {
    value: 'actions',
    label: 'Actions',
    icon: <HugeiconsIcon icon={ZapIcon} />,
    items: [
      { value: 'new-note', label: 'New note', keywords: ['create', 'write'] },
      { value: 'sadaqah', label: 'Give sadaqah', keywords: ['charity', 'donate'] },
      { value: 'mute', label: 'Mute for prayer', keywords: ['silence', 'quiet'] },
      { value: 'night', label: 'Night mode', keywords: ['dark'] },
    ],
  },
]

const COLS = 13
const ROWS = 7

/** 1 around the middle of the grid, falling to 0 at its edge. */
const fade = (col: number, row: number) => {
  const distance = Math.hypot((col - (COLS - 1) / 2) / (COLS / 2), (row - (ROWS - 1) / 2) / (ROWS / 2))
  return Math.min(1, Math.max(0, (1 - distance) / 0.45))
}

// Click the field and wait: its layers bud off the end as droplets. Type "n" and they melt back
// in, the best match completes the text and the field grows down into the results; the Files
// layer answers a moment later and the chips line up. Press a droplet or a chip to look in one
// layer alone; choose a result and the field empties.
// Behind it, only the Press demo's fine grid on the page's own colour, centred on the field:
// plain DOM, every cell draws its own top and left line, fainter towards the edge.
export default function Demo() {
  const [opened, setOpened] = useState<string | null>(null)
  return (
    <div className="relative isolate flex h-[30rem] w-full max-w-xl items-center justify-center">
      <div aria-hidden className="absolute top-1/2 left-1/2 -z-10 grid -translate-x-1/2 -translate-y-1/2 grid-cols-[repeat(13,40px)]">
        {Array.from({ length: COLS * ROWS }, (_, i) => (
          <span key={i} className="relative size-10" style={{ opacity: fade(i % COLS, Math.floor(i / COLS)) }}>
            <span className="absolute inset-x-0 top-0 h-px bg-black/10 dark:bg-white/10" />
            <span className="absolute inset-y-0 left-0 w-px bg-black/10 dark:bg-white/10" />
          </span>
        ))}
      </div>
      {/* Three results at once: the list stays inside the example. */}
      <GlassSearch label="Search" placeholder={opened ? `Opened ${opened}. Search again` : 'Search'} layers={layers} limit={3} className="w-full max-w-md" onAction={(item) => setOpened(item.label)} />
    </div>
  )
}
```

**Use it for**

- Finding one thing among several kinds of things from a single field: apps, files, people, actions.
- A command palette that lives on the page instead of in a dialog.
- Sources that answer at different speeds: each layer joins the list when it is ready.

**Not for**

- Picking a value for a form: use Select.
- A handful of known actions: use Menu or Dropdown Menu.
- Filtering one list of one kind of thing: a plain input does it. The layers are the point here.

```bash
npx shadcn@4.24.1 add https://liquidglass.onemorethink.dev/r/search.json
```

> The behaviour (the list, the highlight and arrow keys, Enter, the announcements, ARIA) comes from UI SDK's Command, so Search needs `@ui-sdk/core` and `@ui-sdk/react`. The install command adds them at the exact version this was built on: UI SDK is in beta and its API may still change.

## Usage

```tsx
import { GlassSearch } from '@/components/liquid-glass/glass-search'

<GlassSearch
  label="Search"
  placeholder="Search"
  className="w-full max-w-md"
  onAction={(item, layer) => open(layer.value, item.value)}
  layers={[
    {
      value: 'apps',
      label: 'Apps',
      icon: <LayoutGrid />,
      items: [
        { value: 'notes', label: 'Notes' },
        { value: 'quran', label: 'Quran' },
      ],
    },
    {
      value: 'people',
      label: 'People',
      icon: <Users />,
      items: [{ value: 'muadh', label: 'Muadh ibn Jabal', description: 'Teacher of Yemen' }],
    },
  ]}
/>
```

Left empty under focus or the pointer for two seconds, the field pulls its end back and its layers come out of it as one string of droplets: small at first, growing as they spread, the nearest pinching off where it belongs, then each of the others letting go of the next. Their icons ride with them and, in order, fade up, grow from their centre and clear out of a blur as they land. Type, and the droplets melt back in one quick motion, the best match completes what you typed, and the field grows down into its results; empty it and the glass shuts over them from below, softly, on a spring with some weight. It is one body of glass from start to end, shaded for the height it has at rest, with a hairline of dark on its very edge. Its face is frosted and takes only a little of the kit's light; its rim keeps the light, which leans towards the pointer as it moves around the field, and its shadow is Card's. The glass is clear, so it needs something behind it to bend.

## Layers

A layer is a kind of thing to look in. Give it `items` when you have them up front: typing ranks them (the start of the label first, then the start of a word, then anywhere, then `keywords`), without case or accents. Give it `search` when the answer takes a while: it is called with what was typed and aborted when that changes, and what it resolves with joins the list when it arrives. Layers that answered line up as chips above the results. Press a droplet or a chip and the field looks in that layer alone; it shows in the field, and Backspace in the empty field lets it go. Up to four layers bud off as droplets, as many as leave the field at least 120px to type in; any others show only as chips.

```tsx
const layers: GlassSearchLayer[] = [
  // Known up front: ranked as you type.
  { value: 'apps', label: 'Apps', icon: <LayoutGrid />, items: apps },
  // Takes a while: joins the list when it resolves.
  {
    value: 'files',
    label: 'Files',
    icon: <Folder />,
    search: async (query, signal) => {
      const response = await fetch(`/api/files?q=${encodeURIComponent(query)}`, { signal })
      return response.json()
    },
  },
]
```

> Speed: the preview above has a Default / Quick switch. Quick plays Emil Kowalski's timings; the default is the speed the glass was made with. Set it on one component with `tempo`, or for the whole page once with `setGlassTempo('quick')`; the prop wins over the page. Nothing extra to install.

## API reference

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `tempo` | `'default' \| 'quick'` | `'default'` | On `GlassSearch`: `quick`: it opens in 250 ms and closes in 200 (Emil Kowalski's timings), the same motion played faster. Left out: the page's tempo (`setGlassTempo`), else `default`, the speed it was made with. |
| `layers` | `GlassSearchLayer[]` | — | What the field looks in, in order: `{ value, label, icon, items?, search? }`. |
| `layers[].items` | `{ value: string; label: string; description?: string; icon?: ReactNode; keywords?: string[]; disabled?: boolean }[]` | — | Results known up front. Typing ranks them. |
| `layers[].search` | `(query: string, signal: AbortSignal) => Promise<GlassSearchItem[]>` | — | Results that take a while. Aborted when the text changes; what it resolves with is ranked, not filtered again. |
| `label` | `string` | — | The field's accessible name. |
| `placeholder` | `string` | — | Shown while the field is empty. One too long for the field flows through it without end, as a marquee does. |
| `onAction` | `(item, layer) => unknown` | — | Called when a result is chosen (Enter or a press). Return a promise to keep the result pending. Success clears the field unless you have started another search. |
| `onQueryChange` | `(query: string) => void` | — | Called with the text as it changes. |
| `defaultLayer` | `string \| null` | `null` | The layer the field looks in alone at first. `null` = every layer. |
| `onLayerChange` | `(layer: string \| null) => void` | — | Called when one layer is chosen or let go. |
| `layersAfter` | `number` | `2000` | How long the empty field waits, under focus or the pointer, before its layers bud off (ms). |
| `arrive` | `boolean` | `false` | Play the field's arrival when it mounts: it comes in a little large, out of a blur. For a field that is summoned, in a dialog or on a shortcut. |
| `empty` | `ReactNode` | `'No results'` | Shown when nothing matches. Write it in the page's language. |
| `limit` | `number` | `50` | The most results listed at once. |
| `material` | `'clear' \| 'tinted'` | `'clear'` | Clear glass frosts and bends what is behind; tinted takes the colour of your own `bg-*` class. |
| `surface` | `'hybrid' \| 'liquid' \| 'frosted'` | `'hybrid'` | Which glass: `hybrid`, frosted with a clear rim, the clear `liquid` or the milky `frosted`; clear glass only. Without it, the nearest `GlassSurfaceProvider` decides, else `hybrid`, or `liquid` where you give `tint`, `blur` or `optics`. |
| `tint` | `number` | `0.74` | Clear glass: how much tint covers the backdrop (0–1). |
| `blur` | `number` | `3.5` | Clear glass: how much the backdrop is frosted, in px. |
| `className` | `string` | — | Sizes the field; it is 20rem wide by default and always 48px tall at rest. |

## Accessibility

- A `combobox` text field that controls a `listbox` (UI SDK's Command): focus stays in the field while the arrow keys move the highlight, and result counts are announced after typing pauses.
- Enter runs the highlighted result. Tab or the right arrow at the end of the text takes the completion. Escape empties the field, then lets the chosen layer go; Backspace in the empty field does the same.
- Droplets and chips are buttons named by their layer's `label`. The droplets leave the tab order while they are melted in.
- With reduced motion the droplets and the results appear at once, with no budding or growth.
- Without WebGL2 it is a plain frosted field with round buttons at its end.

Source: https://liquidglass.onemorethink.dev/docs/search

# GlassCommand

> The whole app from the keyboard. Under ⌘K a pane of glass falls in with the caret in its field; what you type sorts through the commands, and the pane is as tall as what is left.

```tsx
import { HugeiconsIcon } from '@hugeicons/react'
import { Add01Icon, Calendar03Icon, FileExportIcon, LanguageCircleIcon, Moon02Icon, Ticket01Icon, UserAdd01Icon } from '@hugeicons/core-free-icons'

import { GlassCommand, type GlassCommandItem } from '@/components/liquid-glass/glass-command'

const items: GlassCommandItem[] = [
  { value: 'new-trip', label: 'New trip', group: 'Trips', icon: <HugeiconsIcon icon={Add01Icon} />, keywords: ['create'], shortcut: 'mod+shift+l' },
  { value: 'invite', label: 'Invite someone', group: 'Trips', icon: <HugeiconsIcon icon={UserAdd01Icon} />, keywords: ['share', 'friend'], shortcut: 'mod+i' },
  { value: 'bookings', label: 'Show bookings', group: 'Trips', icon: <HugeiconsIcon icon={Ticket01Icon} />, keywords: ['flights', 'hotels'] },
  { value: 'export', label: 'Export the plan', group: 'Trips', icon: <HugeiconsIcon icon={FileExportIcon} />, keywords: ['pdf', 'print'], shortcut: 'mod+shift+e' },
  {
    value: 'theme',
    label: 'Change theme',
    group: 'Settings',
    icon: <HugeiconsIcon icon={Moon02Icon} />,
    placeholder: 'Pick a theme',
    keywords: ['dark', 'light'],
    items: [
      { value: 'light', label: 'Light' },
      { value: 'dark', label: 'Dark' },
      { value: 'system', label: 'Same as the system' },
    ],
  },
  {
    value: 'week',
    label: 'Start the week on',
    group: 'Settings',
    icon: <HugeiconsIcon icon={Calendar03Icon} />,
    placeholder: 'Pick a day',
    items: [
      { value: 'monday', label: 'Monday' },
      { value: 'saturday', label: 'Saturday' },
      { value: 'sunday', label: 'Sunday' },
    ],
  },
  {
    value: 'language',
    label: 'Language',
    group: 'Settings',
    icon: <HugeiconsIcon icon={LanguageCircleIcon} />,
    placeholder: 'Pick a language',
    items: [
      { value: 'en', label: 'English' },
      { value: 'ka', label: 'Georgian', description: 'ქართული' },
      { value: 'tr', label: 'Turkish', description: 'Türkçe' },
    ],
  },
]

// Type "ex" or "ntr": the letters that match stand out, and the pane follows what is left of the list.
// ↑ and ↓ move, Enter runs the command. Choose Change theme and its page slides in; Backspace in the
// empty field goes back.
export default function Demo() {
  return (
    <div className="flex h-[30rem] w-full items-start justify-center">
      <GlassCommand items={items} className="w-full max-w-md" />
    </div>
  )
}
```

**Use it for**

- An app with more actions than its toolbar holds, used by people who come back every day.
- Going somewhere, changing a setting, picking a person, without leaving the keyboard.
- A start page or a panel where the commands stand in the page: `GlassCommand` without the dialog.

**Not for**

- Finding content (files, people, pages) with one field on the page: use Search.
- Choosing a value for a form: use Combobox.
- The only way to an action. What the palette does must be somewhere on the page too.

```bash
npx shadcn@4.24.1 add https://liquidglass.onemorethink.dev/r/command.json
```

> The behaviour (the keys, the ranking, the pages, focus, ARIA) comes from UI SDK's Command and Dialog, so Command needs `@ui-sdk/core` and `@ui-sdk/react`. The install command adds them at the exact version this was built on: UI SDK is in beta and its API may still change.

## Usage

```tsx
import { GlassCommandDialog } from '@/components/liquid-glass/glass-command'
import { GlassDialogTrigger } from '@/components/liquid-glass/glass-dialog'
import { GlassKbd } from '@/components/liquid-glass/glass-kbd'

<GlassCommandDialog
  items={[
    { value: 'trip', label: 'New trip', group: 'Trips', icon: <Plus />, shortcut: 'mod+shift+l', onSelect: createTrip },
    {
      value: 'theme',
      label: 'Change theme',
      group: 'Settings',
      items: [
        { value: 'light', label: 'Light', onSelect: () => setTheme('light') },
        { value: 'dark', label: 'Dark', onSelect: () => setTheme('dark') },
      ],
    },
  ]}
>
  <GlassDialogTrigger>Search <GlassKbd keys="mod+k" size="sm" /></GlassDialogTrigger>
</GlassCommandDialog>
```

The pane is Dialog's, and falls 32 px into its place on Dialog's spring, so that the line under its field lies a third of the way down the screen; on a phone it stands at the top, clear of the keyboard. Its height follows the list. Typing matches the letters of a name in order, with others between them ("ntr" finds New trip), and the letters that match stand out; the second line, the group and the `keywords` are matched as they are written. Escape steps back one thing at a time: the text, the page, the pane.

## Examples

### Over the page, under ⌘K

```tsx
import { HugeiconsIcon } from '@hugeicons/react'
import { Add01Icon, FileExportIcon, Search01Icon, Ticket01Icon, UserAdd01Icon, Wallet01Icon } from '@hugeicons/core-free-icons'
import { useState } from 'react'

import { GlassCommandDialog, type GlassCommandItem } from '@/components/liquid-glass/glass-command'
import { GlassDialogTrigger } from '@/components/liquid-glass/glass-dialog'
import { GlassKbd } from '@/components/liquid-glass/glass-kbd'

const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms))

const items: GlassCommandItem[] = [
  { value: 'new-trip', label: 'New trip', group: 'Trips', icon: <HugeiconsIcon icon={Add01Icon} /> },
  { value: 'invite', label: 'Invite someone', group: 'Trips', icon: <HugeiconsIcon icon={UserAdd01Icon} /> },
  { value: 'bookings', label: 'Show bookings', group: 'Trips', icon: <HugeiconsIcon icon={Ticket01Icon} /> },
  { value: 'split', label: 'Split the costs', description: 'Between everyone on the trip', group: 'Money', icon: <HugeiconsIcon icon={Wallet01Icon} /> },
  { value: 'export', label: 'Export the plan', description: 'Takes a moment', group: 'Money', icon: <HugeiconsIcon icon={FileExportIcon} />, onSelect: () => wait(1500) },
]

// Press ⌘K (Ctrl K elsewhere), or the button: the pane falls in with the caret in its field. Run a
// command and it goes; open it again and that command stands on top, under Recent. "Export the plan"
// returns a Promise: its row is busy until it settles, and the pane waits for it.
export default function Demo() {
  const [recent, setRecent] = useState<string[]>([])
  return (
    <div className="flex h-60 items-center justify-center">
      <GlassCommandDialog
        items={items}
        recent={recent}
        onAction={(item) => setRecent((last) => [item.value, ...last.filter((value) => value !== item.value)].slice(0, 2))}
      >
        <GlassDialogTrigger size="lg" icon={<HugeiconsIcon icon={Search01Icon} />} iconPosition="start">
          Search commands <GlassKbd keys="mod+k" size="sm" className="ms-2" />
        </GlassDialogTrigger>
      </GlassCommandDialog>
    </div>
  )
}
```

The same keys open it and close it, and what you put inside `GlassCommandDialog` opens it too: a phone has no ⌘K. Keep the values that `onAction` brings and hand them back as `recent`, and those commands stand on top the next time. A command that returns a Promise stays, busy, until it settles; then the pane goes. The `shortcut` of a command runs it while the pane is closed as well, and one that has a page opens the palette on that page.

### A page that is fetched

```tsx
import { HugeiconsIcon } from '@hugeicons/react'
import { Ticket01Icon, UserAdd01Icon } from '@hugeicons/core-free-icons'
import { useState } from 'react'

import { GlassAvatar } from '@/components/liquid-glass/glass-avatar'
import { GlassCommand, type GlassCommandItem } from '@/components/liquid-glass/glass-command'

const people = ['Amara Okafor', 'Diego Fuentes', 'Hana Suzuki', 'Leyla Demir', 'Nino Beridze', 'Omar Haddad', 'Sofia Lindgren', 'Tariq Aziz']

// Stands in for your server: it answers after half a second, and fails when the text is "error".
const findPeople = (query: string, signal: AbortSignal) =>
  new Promise<GlassCommandItem[]>((resolve, reject) => {
    const id = setTimeout(() => {
      if (query === 'error') return reject(new Error('No connection'))
      resolve(people.filter((name) => name.toLowerCase().includes(query.toLowerCase())).map((name) => ({ value: name, label: name, icon: <GlassAvatar name={name} size="xs" /> })))
    }, 500)
    signal.addEventListener('abort', () => clearTimeout(id))
  })

const items: GlassCommandItem[] = [
  { value: 'invite', label: 'Invite to the trip', icon: <HugeiconsIcon icon={UserAdd01Icon} />, placeholder: 'Search people', loadItems: findPeople },
  { value: 'bookings', label: 'Show bookings', icon: <HugeiconsIcon icon={Ticket01Icon} /> },
]

// Choose Invite to the trip: its page opens at once and the people on it are fetched, then again for
// what you type. Until the answer is there the pane keeps its height, and what still matches stays.
// Type "error" to see it fail; Retry, or Enter, asks again.
export default function Demo() {
  const [last, setLast] = useState('Nobody invited yet')
  return (
    <div className="flex h-[30rem] w-full max-w-md flex-col gap-4">
      <p className="text-center text-sm text-neutral-600 dark:text-neutral-400">{last}</p>
      <GlassCommand items={items} defaultPages={['invite']} onAction={(item) => setLast(item.value === 'bookings' ? 'Two flights and a hotel' : `${item.label} is invited`)} />
    </div>
  )
}
```

A command with `items` opens a page of its own, which slides in; Backspace in the empty field, Escape or the button with its name goes back, to what was typed before. With `loadItems(query, signal)` the page is fetched when it opens and again as you type; `signal` is aborted when the text changes, so hand it to `fetch`. Until the answer is there the pane keeps its height, and what still matches of the last answer stays. On the palette itself, `loadItems` adds commands after your own for what is typed on the first page.

## From your own code

A controller drives it from outside: open a page, empty the field, run what is highlighted.

```tsx
import { GlassCommand, createCommandController } from '@/components/liquid-glass/glass-command'

const palette = createCommandController()

<GlassCommand items={items} controller={palette} className="w-96" />
<button onClick={() => palette.push('theme')}>Theme…</button>
```

## API reference

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `items` | `GlassCommandItem[]` | — | The commands, in order. Those with the same `group`, next to each other, stand under its name. |
| `GlassCommandItem value / label` | `string / string` | — | What names the command (no two share one, on any page), and the name that is shown. |
| `GlassCommandItem description / icon / keywords` | `string / ReactNode / string[]` | — | A second, quieter line; an icon or a `sm` Avatar; more words it is found by. |
| `GlassCommandItem group` | `string` | — | The heading it stands under. |
| `GlassCommandItem shortcut` | `string` | — | Keys that run it, like `mod+shift+l`, written at its end as a Kbd. |
| `GlassCommandItem onSelect` | `() => unknown` | — | Runs it. A Promise keeps it busy until it settles; if it fails, the palette stays. |
| `GlassCommandItem items / loadItems` | `GlassCommandItem[] / (query, signal) => Promise<GlassCommandItem[]>` | — | A page of its own: its commands, or a function that fetches them. |
| `GlassCommandItem placeholder` | `string` | — | The words in the empty field on its page. |
| `GlassCommandItem disabled` | `boolean` | `false` | Dimmed, and passed over by the keys. |
| `loadItems` | `(query: string, signal: AbortSignal) => Promise<GlassCommandItem[]>` | — | More commands for what is typed on the first page, after your own. |
| `recent` | `string[]` | — | The values of the commands run last, newest first: on top while nothing is typed. |
| `recentLabel` | `string` | `'Recent'` | The heading over them. |
| `onAction` | `(item: GlassCommandItem) => unknown` | — | Runs after a command's own `onSelect`, with the command. A Promise keeps it busy too. |
| `label` | `string` | `'Commands'` | The accessible name of the palette and its field. |
| `placeholder` | `string` | `'Search commands'` | The words in the empty field. |
| `query / defaultQuery / onQueryChange` | `string / string / (query: string) => void` | — | What is typed: yours to keep, or only to begin with. |
| `pages / defaultPages / onPagesChange` | `string[] / string[] / (pages: string[]) => void` | — | The pages that are open, each by its command's `value`. |
| `empty` | `ReactNode` | `'No results'` | Shown when nothing matches. |
| `loadingLabel` | `string` | `'Loading'` | Beside the spinner while commands are fetched. |
| `errorLabel` | `string` | `'Could not load'` | What it says when fetching them failed. |
| `retryLabel` | `string` | `'Retry'` | The button that asks again. Enter does it too. |
| `footer` | `ReactNode` | — | What stands under the list in place of the keys; `null` for nothing. The keys are not shown on a touch screen. |
| `keyLabels` | `{ move?; run?; back?; close? }` | — | The words beside the keys, in your language: `Move`, `Run`, `Back`, `Close`. |
| `controller` | `CommandController` | — | `createCommandController()`: `push`, `pop`, `setQuery`, `run`, `focus` from outside. |
| `className` | `string` | — | On the glass: its width (36rem at most) and its corners. |
| `GlassCommandDialog shortcut` | `string \| null` | `'mod+k'` | The keys that open it and close it from anywhere; `null` for none. |
| `GlassCommandDialog children` | `ReactNode` | — | What opens it beside the keys: a `GlassDialogTrigger`. |
| `GlassCommandDialog open / defaultOpen / onOpenChange` | `boolean / boolean / (open: boolean) => void` | — | Open it yourself, or let it keep its own state. |
| `GlassCommandDialog dim` | `number` | `0.3` | How dark the page goes behind it, 0–1. |
| `…` | `div props` | — | Every other native prop goes to the element around the field and the list. |

## Accessibility

- A `combobox` over a `listbox` that is always open: the caret stays in the field while ↑, ↓, Page Up and Page Down move the highlight, and Enter runs it. Disabled commands are skipped.
- How many commands are left, and that nothing matches, is announced once typing pauses. A shortcut is said through `aria-keyshortcuts`; the caps are only drawn.
- In the dialog the page behind is inert, focus starts in the field and goes back to where it was.
- With reduced motion the pane only fades, a page does not slide and the height changes at once. Without WebGL2 it is a plain frosted panel.

Source: https://liquidglass.onemorethink.dev/docs/command

# GlassInput

> A text field of frosted glass. Type in it and its clear button pinches off its end as a droplet; clear it and the droplet melts back in. A value that fails its check shakes the field, and its message rises in under it.

```tsx
import { Field, FieldLabel } from '@ui-sdk/react/field'
import { HugeiconsIcon } from '@hugeicons/react'
import { Mail01Icon } from '@hugeicons/core-free-icons'
import { useLayoutEffect, useRef, useState } from 'react'

import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassInput, GlassInputError } from '@/components/liquid-glass/glass-input'
import { followGlass } from '@/components/liquid-glass/glass-layer'

const COLS = 13
const ROWS = 7

/** 1 around the middle of the grid, falling to 0 at its edge. */
const fade = (col: number, row: number) => {
  const distance = Math.hypot((col - (COLS - 1) / 2) / (COLS / 2), (row - (ROWS - 1) / 2) / (ROWS / 2))
  return Math.min(1, Math.max(0, (1 - distance) / 0.45))
}

// Press Subscribe with the field empty, or with "hollis": the Field shakes and the message rises
// in under it, then goes up and out two seconds later. The field has no clear button here
// (`clearable={false}`): Subscribe beside it is the one thing to press.
// Where there is no room for the two side by side (a phone, a narrow column: the demo asks its
// own width, `@container`, not the screen's) the button goes under the field, in the middle and as wide as its word, and moves
// down out of the message's way while it shows (`onShownChange`); the glass is told it moves (`followGlass`).
// The button is tinted glass in Apple's system blue, the one colour on the page.
// Behind it, only the Press demo's fine grid on the page's own colour, centred on the field (it
// stays still while the Field shakes): plain DOM, every cell draws its own top and left line,
// fainter towards the edge.
const Grid = () => (
  <div aria-hidden className="absolute top-1/2 left-1/2 -z-10 grid -translate-x-1/2 -translate-y-1/2 grid-cols-[repeat(13,40px)]">
    {Array.from({ length: COLS * ROWS }, (_, i) => (
      <span key={i} className="relative size-10" style={{ opacity: fade(i % COLS, Math.floor(i / COLS)) }}>
        <span className="absolute inset-x-0 top-0 h-px bg-black/10 dark:bg-white/10" />
        <span className="absolute inset-y-0 left-0 w-px bg-black/10 dark:bg-white/10" />
      </span>
    ))}
  </div>
)

export default function Demo() {
  const [subscribed, setSubscribed] = useState('')
  // Which message's pill is showing: the button makes room while either is.
  const [missing, setMissing] = useState(false)
  const [mismatch, setMismatch] = useState(false)
  const room = missing || mismatch
  const slot = useRef<HTMLDivElement>(null)
  useLayoutEffect(() => {
    if (slot.current) followGlass(slot.current)
  }, [room])
  return (
    <div className="@container relative isolate flex h-[24rem] w-full max-w-xl items-center justify-center">
      {/* The field and its button on one row, the same height (both `lg`, 48 px) (one under the other where it is narrow). The
          label above the field and the message below it are placed off its edges, so the row is
          laid out by the two alone. */}
      <form
        className="flex w-full max-w-md flex-col gap-2 @md:flex-row @md:items-center"
        onSubmit={(event) => {
          event.preventDefault()
          setSubscribed(String(new FormData(event.currentTarget).get('email')))
        }}
      >
        <div className="relative min-w-0 @md:flex-1">
          <Grid />
          {/* Relative: the label and the message are placed off the Field, which is what shakes. */}
          <Field name="email" className="relative">
            <FieldLabel className="absolute bottom-full mb-2 px-4 text-sm font-medium text-neutral-900 dark:text-white">Email</FieldLabel>
            <GlassInput
              size="lg"
              type="email"
              required
              autoComplete="email"
              placeholder="you@example.com"
              clearable={false}
              start={<HugeiconsIcon icon={Mail01Icon} />}
              onValueChange={() => setSubscribed('')}
              className="w-full"
            />
            <div className="absolute inset-x-0 top-full mt-2">
              <GlassInputError match="valueMissing" onShownChange={setMissing}>
                Enter your email address.
              </GlassInputError>
              <GlassInputError match="typeMismatch" onShownChange={setMismatch}>
                Enter a valid email address.
              </GlassInputError>
            </div>
          </Field>
        </div>
        {/* Moved by a transform, so the field above it stays where it is: down by the message's
            height and its gaps (12 + 32 px) while one shows, only where it stands under the field. */}
        <div
          ref={slot}
          className={`@max-md:self-center transition-transform duration-[250ms] ease-[cubic-bezier(0.2,0.8,0.2,1)] motion-reduce:transition-none ${room ? '@max-md:translate-y-11' : ''}`}
        >
          <GlassButton type="submit" size="lg" material="tinted" className="bg-[#007AFF] text-white dark:bg-[#0A84FF]">
            {subscribed ? 'Subscribed' : 'Subscribe'}
          </GlassButton>
        </div>
      </form>
    </div>
  )
}
```

**Use it for**

- Short text in a form: a name, an email address, a website, a code.
- A value someone types once and gets right: a username, a coupon, a reference number.
- Text with fixed words around it (`https://`, `.com`, a unit) that are not part of the value.

**Not for**

- Looking in several kinds of things at once, with results: use Search.
- Choosing from a known list: use Select.
- Long text over several lines: use Textarea.

```bash
npx shadcn@4.24.1 add https://liquidglass.onemorethink.dev/r/input.json
```

> The behaviour (the native field, the form it is in, UI SDK's Field and its label and errors, and the reason each change is made) comes from UI SDK's Input, so Input needs `@ui-sdk/core` and `@ui-sdk/react`. The install command adds them at the exact version this was built on: UI SDK is in beta and its API may still change.

## Usage

```tsx
import { Field, FieldLabel } from '@ui-sdk/react/field'
import { GlassInput, GlassInputError } from '@/components/liquid-glass/glass-input'

<form onSubmit={subscribe}>
  <Field name="email">
    <FieldLabel>Email</FieldLabel>
    <GlassInput type="email" required autoComplete="email" placeholder="you@example.com" clearLabel="Clear email" />
    <GlassInputError match="valueMissing">Enter your email address.</GlassInputError>
    <GlassInputError match="typeMismatch">Enter a valid email address.</GlassInputError>
  </Field>
  <GlassButton type="submit">Subscribe</GlassButton>
</form>
```

Empty, the field is one body of glass. Type, and its clear button pinches off the field's end as a droplet, the body pulling back to make room, and its cross comes in out of a blur once the droplet is out. Press it and the text goes, the caret stays in the field, and the droplet melts back in. The field is a surface: it holds still under the pointer, a press lights it where it lands, and placing the caret melts nothing. Its glass is Search's field glass, frosted, with a hairline of dark on its very edge and Card's shadow, so a field and a search field side by side are one material. It is clear, so it needs something behind it to bend.

## Validation

Submit a form with a value that fails its check (`required`, `type="email"`, `pattern`…) and the field shakes from side to side, two pixels each way in 200 ms (inside a Field the whole Field does, its label with it), while its message rises in under it as a pill: from a little below, a little small and blurred, on a spring that just passes its place. Two seconds later the pill goes up, grows and blurs away; submit again and a new one comes in as the old one leaves. The field also shakes when your code marks it invalid (the Field's `invalid`). `GlassInputError` is UI SDK's FieldError: put it right after the GlassInput inside the Field, one per message, with the same `match`. It takes no room of its own (the pill floats over what is below it), and the message stays for screen readers after the pill has gone; `hideAfter={0}` keeps the pill too. The shake and the pill are Lué Studio's contact form (lue.studio/contact), taken from its code and checked frame by frame against a recording of it.

## API reference

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `size` | `'sm' \| 'md' \| 'lg'` | `'md'` | 32, 40 or 48 px tall. |
| `start` | `ReactNode` | — | Inside the glass, before the text: an icon, or text such as `https://`. Not part of the value. |
| `end` | `ReactNode` | — | Inside the glass, after the text and before the droplet. |
| `clearable` | `boolean` | `true` | A clear button that pinches off the field's end as a droplet while there is text. |
| `clearLabel` | `string` | `'Clear'` | The clear button's accessible name. Write it in the page's language. |
| `shake` | `boolean` | `true` | Shake from side to side when the value fails its check: on a submit, and when the Field marks it invalid. Inside a Field the whole Field shakes, its label and its message too. |
| `value / defaultValue / onValueChange` | `UI SDK Input` | — | As on UI SDK's Input: the value, for a controlled field, or the one it starts with; and the change, with its reason (`input-change`, `clear-press`, `reset`, `imperative`). `details.cancel()` keeps the text as it was. |
| `controller` | `InputController` | — | From `createInputController()` of `@ui-sdk/react/input`: reads, writes, clears and focuses the field from anywhere. |
| `material` | `'clear' \| 'tinted'` | `'clear'` | Clear glass frosts and bends what is behind; tinted takes the colour of your own `bg-*` class. |
| `surface` | `'hybrid' \| 'liquid' \| 'frosted'` | `'hybrid'` | Which glass: `hybrid`, frosted with a clear rim, the clear `liquid` or the milky `frosted`; clear glass only. Without it, the nearest `GlassSurfaceProvider` decides, else `hybrid`, or `liquid` where you give `tint`, `blur` or `optics`. |
| `tint` | `number` | `0.74` | Clear glass: how much tint covers the backdrop (0–1). |
| `blur` | `number` | `3.5` | Clear glass: how much the backdrop is frosted, in px. |
| `className` | `string` | — | On the glass: its width (18rem by default) and, for tinted glass, its `bg-*`. |
| `inputClassName` | `string` | — | On the native input inside. |
| `GlassInputError match` | `ValidityKey \| boolean` | — | When the message shows, as on UI SDK's FieldError: a validity flag (`'valueMissing'`, `'typeMismatch'`…), `true` for an error of your own, or left out for any problem. |
| `GlassInputError hideAfter` | `number` | `2000` | How long the pill stays before it goes up and out (ms); `0` keeps it while the value is wrong. The message stays for screen readers either way. |
| `GlassInputError onShownChange` | `(shown: boolean) => void` | `—` | Called with `true` as the pill comes in and `false` as it starts to go, on the same frame. The pill takes no room, so this is how what is below makes room for it: the example moves its button down on a phone. |
| `…` | `input props` | — | Every native input prop goes to the input: `type`, `name`, `placeholder`, `autoComplete`, `required`, `pattern`, `disabled`, `readOnly`… |

## Accessibility

- A native `<input>`: text editing, selection, autocomplete and the form behave as they always do. Name it with a Field's label or `aria-label`.
- The clear button is a button named by `clearLabel`. It is in the tab order only while there is text; pressing it empties the field, reports `clear-press` and puts the caret back.
- Inside a Field, an invalid value marks the input `aria-invalid` and the Field's errors describe it.
- A failed check marks the input `aria-invalid`, describes it with the message (UI SDK's FieldError) and moves the focus to it. The pill is a picture of that message, hidden from screen readers, and the message stays after the pill has gone.
- With reduced motion the cross and the pill fade in and out, and the field does not shake; the droplet's own motion is the engine's, which reduced motion stills.
- Without WebGL2 it is a plain frosted field with a clear button at its end.

Source: https://liquidglass.onemorethink.dev/docs/input

# GlassInputGroup

> One field of Input's glass that holds an input and the controls that belong to it: a Copy button, a unit, a count. Around a textarea they stand in a bar under the text.

```tsx
import { useRef, useState } from 'react'

import { GlassInputGroup, GlassInputGroupButton, GlassInputGroupInput, GlassInputGroupText } from '@/components/liquid-glass/glass-input-group'

const COLS = 13
const ROWS = 7

/** 1 around the middle of the grid, falling to 0 at its edge. */
const fade = (col: number, row: number) => {
  const distance = Math.hypot((col - (COLS - 1) / 2) / (COLS / 2), (row - (ROWS - 1) / 2) / (ROWS / 2))
  return Math.min(1, Math.max(0, (1 - distance) / 0.45))
}

// Press Copy: it lies in the field's own glass, and says Copied for a moment. A press on `https://`
// puts the caret in the input, as a press on a label would.
// Behind it, only the Press demo's fine grid on the page's own colour, centred on the field: plain
// DOM, every cell draws its own top and left line, fainter towards the edge.
export default function Demo() {
  const [link, setLink] = useState('board.example/porto')
  const [copied, setCopied] = useState(false)
  const back = useRef(0)
  const copy = () => {
    void navigator.clipboard?.writeText(`https://${link}`).catch(() => {})
    setCopied(true)
    clearTimeout(back.current)
    back.current = window.setTimeout(() => setCopied(false), 1600)
  }
  return (
    <div className="relative isolate flex h-[18rem] w-full max-w-xl items-center justify-center">
      <div aria-hidden className="absolute top-1/2 left-1/2 -z-10 grid -translate-x-1/2 -translate-y-1/2 grid-cols-[repeat(13,40px)]">
        {Array.from({ length: COLS * ROWS }, (_, i) => (
          <span key={i} className="relative size-10" style={{ opacity: fade(i % COLS, Math.floor(i / COLS)) }}>
            <span className="absolute inset-x-0 top-0 h-px bg-black/10 dark:bg-white/10" />
            <span className="absolute inset-y-0 left-0 w-px bg-black/10 dark:bg-white/10" />
          </span>
        ))}
      </div>
      <GlassInputGroup size="lg" className="w-96 max-w-full">
        <GlassInputGroupText>https://</GlassInputGroupText>
        <GlassInputGroupInput aria-label="Link to the board" value={link} onValueChange={setLink} spellCheck={false} />
        <GlassInputGroupButton onClick={copy}>{copied ? 'Copied' : 'Copy'}</GlassInputGroupButton>
      </GlassInputGroup>
    </div>
  )
}
```

**Use it for**

- A button that acts on this one value: copy it, show it, make a new one.
- A value with a unit or a currency that can be changed.
- A box to write in with its tools and its count underneath.

**Not for**

- Fixed words or an icon beside the text, or only a clear button: use Input.
- A number that is stepped up and down: use Number Input.
- Buttons with no field among them: use Button Group.

```bash
npx shadcn@4.24.1 add https://liquidglass.onemorethink.dev/r/input-group.json
```

> The behaviour (the native field, a press on a text that goes to it, the form and UI SDK's Field) comes from UI SDK's Input, so Input Group needs `@ui-sdk/core` and `@ui-sdk/react`. The install command adds them at the exact version this was built on: UI SDK is in beta and its API may still change.

## Usage

```tsx
import { GlassInputGroup, GlassInputGroupButton, GlassInputGroupInput, GlassInputGroupText } from '@/components/liquid-glass/glass-input-group'

<GlassInputGroup className="w-96">
  <GlassInputGroupText>https://</GlassInputGroupText>
  <GlassInputGroupInput aria-label="Link to the board" value={link} onValueChange={setLink} />
  <GlassInputGroupButton onClick={copy}>{copied ? 'Copied' : 'Copy'}</GlassInputGroupButton>
</GlassInputGroup>
```

Write what stands in it in reading order. The glass, the text, the sizes and the shake of a value that fails its check are Input's, so the two stand in one form as one material; wrap it in a `GlassField` for a label and errors. There is one body of glass however much it holds: a button in it is a soft capsule, 8 px less tall than the field and 4 px in, so its round end runs along the field's. Its label changes as every glass button's does.

## Examples

### A unit to choose

```tsx
import { HugeiconsIcon } from '@hugeicons/react'
import { ArrowDown01Icon } from '@hugeicons/core-free-icons'
import { useState } from 'react'

import { GlassDropdownMenu, GlassDropdownMenuContent, GlassDropdownMenuItem, GlassDropdownMenuTrigger } from '@/components/liquid-glass/glass-dropdown-menu'
import { GlassField, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { GlassInputGroup, GlassInputGroupButton, GlassInputGroupInput } from '@/components/liquid-glass/glass-input-group'

const units = [
  { short: 'kg', name: 'Kilograms' },
  { short: 'lb', name: 'Pounds' },
  { short: 'st', name: 'Stones' },
]

// Press the unit: the list swells out of the whole field, on a neck that stretches and snaps. The
// GlassDropdownMenu goes around the group, and its trigger on the button.
export default function Demo() {
  const [unit, setUnit] = useState(units[0])
  return (
    <div className="flex h-72 w-64 max-w-full items-start">
      <GlassField name="weight">
        <GlassFieldLabel>Weight of the parcel</GlassFieldLabel>
        <GlassDropdownMenu>
          <GlassInputGroup size="lg" className="w-full">
            <GlassInputGroupInput inputMode="decimal" defaultValue="4.2" />
            <GlassDropdownMenuTrigger asChild>
              <GlassInputGroupButton aria-label={`Unit: ${unit.name}`}>
                {unit.short}
                <HugeiconsIcon icon={ArrowDown01Icon} />
              </GlassInputGroupButton>
            </GlassDropdownMenuTrigger>
          </GlassInputGroup>
          <GlassDropdownMenuContent align="end">
            {units.map((u) => (
              <GlassDropdownMenuItem key={u.short} onSelect={() => setUnit(u)}>
                {u.name}
              </GlassDropdownMenuItem>
            ))}
          </GlassDropdownMenuContent>
        </GlassDropdownMenu>
      </GlassField>
    </div>
  )
}
```

Put a `GlassDropdownMenu` around the group and its trigger on a button in it, as with a Button Group: the list swells out of the whole field, which holds still under the pointer.

### A box with its bar

```tsx
import { HugeiconsIcon } from '@hugeicons/react'
import { Attachment01Icon, SmileIcon } from '@hugeicons/core-free-icons'
import { useState } from 'react'

import { GlassInputGroup, GlassInputGroupButton, GlassInputGroupSeparator, GlassInputGroupText, GlassInputGroupTextarea } from '@/components/liquid-glass/glass-input-group'

const MOST = 140

// Write a few lines: the glass grows with them and the bar goes down with its edge. What comes after
// the text stands in that bar, and `ms-auto` sends the rest of it to the end.
export default function Demo() {
  const [text, setText] = useState('')
  return (
    <GlassInputGroup className="w-96 max-w-full">
      <GlassInputGroupTextarea aria-label="Update for the team" placeholder="What changed today?" maxLength={MOST} value={text} onValueChange={setText} />
      <GlassInputGroupButton aria-label="Attach a file" className="px-0">
        <HugeiconsIcon icon={Attachment01Icon} />
      </GlassInputGroupButton>
      <GlassInputGroupButton aria-label="Add an emoji" className="px-0">
        <HugeiconsIcon icon={SmileIcon} />
      </GlassInputGroupButton>
      <GlassInputGroupText className="ms-auto">{MOST - text.length} left</GlassInputGroupText>
      <GlassInputGroupSeparator />
      <GlassInputGroupButton disabled={!text.trim()} onClick={() => setText('')}>
        Post
      </GlassInputGroupButton>
    </GlassInputGroup>
  )
}
```

With `GlassInputGroupTextarea` in place of the input, what comes after it stands in a bar under the text, and the glass grows with the lines. `ms-auto` on one of them sends it, and what follows, to the end.

## API reference

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `GlassInputGroup size` | `'sm' \| 'md' \| 'lg'` | `'md'` | 32, 40 or 48 px tall, as Input. What is in it follows. |
| `GlassInputGroup disabled` | `boolean` | `false` | Turns off the input and every button in it. |
| `GlassInputGroup shake` | `boolean` | `true` | Shake from side to side when the value fails its check, as Input does. |
| `GlassInputGroup droplet` | `object` | — | A clear button that pinches off the group's end as a droplet, as Input's: `out` while there is something to clear, and the button's own props (`onClick`, an `aria-label`). |
| `GlassInputGroup material` | `'clear' \| 'tinted'` | `'clear'` | Clear glass frosts and bends what is behind; tinted takes the colour of your own `bg-*` class. |
| `GlassInputGroup surface` | `'hybrid' \| 'liquid' \| 'frosted'` | `'hybrid'` | Which glass, as on Input. Without it, the nearest `GlassSurfaceProvider` decides. Under a menu, the menu's own `surface` does. |
| `GlassInputGroup className` | `string` | — | On the glass: its width (18rem by default), its corners and, for tinted glass, its `bg-*`. |
| `GlassInputGroupInput …` | `UI SDK Input` | — | Every native input prop, and `value`, `defaultValue`, `onValueChange` and `controller` (from `createInputController()`). |
| `GlassInputGroupTextarea rows` | `number` | `2` | The lines it has room for while empty. |
| `GlassInputGroupTextarea maxRows` | `number` | `8` | The lines it grows to; past them the text scrolls. |
| `GlassInputGroupTextarea …` | `UI SDK Textarea` | — | Every native textarea prop, and `submitShortcut` and `onSubmit` as on Textarea. |
| `GlassInputGroupButton asChild` | `boolean` | `false` | Puts the button on your own element (a router link) instead of a `<button>`. |
| `GlassInputGroupButton className` | `string` | — | `px-0` makes it a disc, for an icon; give it an `aria-label` then. |
| `GlassInputGroupText` | `span props` | — | What is only read: `https://`, a unit, a count, a shortcut. A press on it goes to the input. |
| `GlassInputGroupSeparator` | `className` | — | A hairline between two of them. |

## Accessibility

- A native input or textarea, named by its Field's label or an `aria-label`; each button is a stop of its own after it, in reading order.
- A button that is only an icon needs an `aria-label`. It can be pressed over the whole height of the field.
- A failed check marks the input `aria-invalid` and moves the focus to it.
- With reduced motion the glass takes its new height at once and the field does not shake; without WebGL2 it is a plain frosted field.

Source: https://liquidglass.onemorethink.dev/docs/input-group

# GlassEditableText

> Text on the page that becomes a field where it stands: the name of a board, a heading, a note. Press it, and Input's glass comes in round the very same letters.

```tsx
import { useState } from 'react'

import { GlassEditableText } from '@/components/liquid-glass/glass-editable-text'

const COLS = 13
const ROWS = 7

/** 1 around the middle of the grid, falling to 0 at its edge. */
const fade = (col: number, row: number) => {
  const distance = Math.hypot((col - (COLS - 1) / 2) / (COLS / 2), (row - (ROWS - 1) / 2) / (ROWS / 2))
  return Math.min(1, Math.max(0, (1 - distance) / 0.45))
}

// Press the title: the glass comes in round the letters, and none of them moves. Write, and Enter saves it,
// Escape puts back what there was. The line under it is one of its own, and may be empty.
// Behind them, only the Press demo's fine grid on the page's own colour: plain DOM, every cell draws its own
// top and left line, fainter towards the edge.
export default function Demo() {
  const [name, setName] = useState('Weekend in Lisbon')
  return (
    <div className="relative isolate flex h-[18rem] w-full max-w-xl items-center justify-center">
      <div aria-hidden className="absolute top-1/2 left-1/2 -z-10 grid -translate-x-1/2 -translate-y-1/2 grid-cols-[repeat(13,40px)]">
        {Array.from({ length: COLS * ROWS }, (_, i) => (
          <span key={i} className="relative size-10" style={{ opacity: fade(i % COLS, Math.floor(i / COLS)) }}>
            <span className="absolute inset-x-0 top-0 h-px bg-black/10 dark:bg-white/10" />
            <span className="absolute inset-y-0 left-0 w-px bg-black/10 dark:bg-white/10" />
          </span>
        ))}
      </div>
      <div className="flex w-80 max-w-full flex-col gap-3">
        <GlassEditableText as="h2" label="Trip name" required value={name} onSave={setName} className="text-3xl font-semibold tracking-tight text-neutral-900 dark:text-white" />
        <GlassEditableText as="p" label="Description" placeholder="Add a description" defaultValue="Four days, two trams, one long lunch." className="text-[15px] leading-6 text-neutral-600 dark:text-neutral-400" />
      </div>
    </div>
  )
}
```

**Use it for**

- A name that is read all day and changed now and then: of a list, a file, a trip.
- A line or a note that should not look like a form.

**Not for**

- Something a form asks for: use Input or Textarea, in a Field.
- Text with headings, lists and links: use Rich Text Editor.
- A choice from a list: use Select.

```bash
npx shadcn@4.24.1 add https://liquidglass.onemorethink.dev/r/editable-text.json
```

> The glass and the message are Input's, which is built on UI SDK, so Editable Text needs `@ui-sdk/core` and `@ui-sdk/react`. The install command adds them at the exact version this was built on: UI SDK is in beta and its API may still change.

## Usage

```tsx
import { GlassEditableText } from '@/components/liquid-glass/glass-editable-text'

<GlassEditableText
  as="h1"
  label="Board name"
  required
  className="text-3xl font-semibold tracking-tight"
  value={board.name}
  onSave={(name) => renameBoard(board.id, name)}
/>
```

The font, the size and the colour are your classes, on the element you name with `as`; the component brings no look of its own to the text. The field lies over it in the same font and on the same lines, and the caret is where you pressed. Enter saves, Escape puts back what there was, and going somewhere else saves too, unless `submitOnBlur` is false.

It keeps 28 px at its end for the pencil, so nothing moves when that comes; centred text has the same room on both sides. On a touch screen the pencil is always there. Give text that will be written on an iPhone 16 px or more: Safari zooms the page in on a smaller field.

## Examples

### A server that may refuse

```tsx
import { useState } from 'react'

import { GlassEditableText } from '@/components/liquid-glass/glass-editable-text'

const start = [
  { id: 1, name: 'Tickets', count: 4 },
  { id: 2, name: 'Places to stay', count: 7 },
  { id: 3, name: 'Packing', count: 12 },
]

/** What your server would do: it takes a moment, and refuses a name that is there already. */
const rename = (names: string[], next: string) =>
  new Promise<void>((done, refuse) => setTimeout(() => (names.includes(next) ? refuse(new Error(`There is a “${next}” already`)) : done()), 1200))

// Rename a list: the new name is there at once, and a spinner turns until the server has it. Now call one
// “Packing”: it is refused, the old name comes back with a shake, and the message says why. Press it again
// and what you wrote is still in the field.
export default function Demo() {
  const [lists, setLists] = useState(start)
  return (
    <ul className="flex w-full max-w-xs flex-col gap-5 text-neutral-900 dark:text-white">
      {lists.map(({ id, name, count }) => (
        <li key={id} className="flex items-baseline justify-between gap-4">
          <GlassEditableText
            label="List name"
            required
            className="min-w-0 text-lg leading-7 font-medium"
            value={name}
            onSave={async (next) => {
              await rename(lists.filter((list) => list.id !== id).map((list) => list.name), next)
              setLists((was) => was.map((list) => (list.id === id ? { ...list, name: next } : list)))
            }}
            errorLabel={(error) => (error as Error).message}
          />
          <span className="text-sm text-neutral-600 tabular-nums dark:text-neutral-400">{count}</span>
        </li>
      ))}
    </ul>
  )
}
```

Return a Promise from `onSave` and the new text shows at once, with a spinner in the pencil's place until it settles. If it fails, the old text comes back with Input's shake, and its message says why (`errorLabel`). What was written is not lost: it is in the field when the text is pressed again. Have your own `value` changed by the time the Promise is done.

### From a menu, and with lines

```tsx
import { HugeiconsIcon } from '@hugeicons/react'
import { Delete02Icon, Edit02Icon, MoreHorizontalIcon } from '@hugeicons/core-free-icons'
import { useState } from 'react'

import { GlassEditableText } from '@/components/liquid-glass/glass-editable-text'
import { GlassMenu, GlassMenuContent, GlassMenuItem, GlassMenuTrigger } from '@/components/liquid-glass/glass-menu'

// `editing` opens it from somewhere else: take Rename in the menu, and the whole name is marked, ready
// for another. The note under it has lines: Enter is a new one, ⌘ or Ctrl with Enter saves.
export default function Demo() {
  const [name, setName] = useState('Ferry to Naxos')
  const [renaming, setRenaming] = useState(false)
  return (
    <div className="flex min-h-[20rem] w-full max-w-sm flex-col gap-3 text-neutral-900 dark:text-white">
      <div className="flex items-center justify-between gap-4">
        <GlassEditableText as="h3" label="Name" required className="min-w-0 text-2xl leading-8 font-semibold tracking-tight" value={name} onSave={setName} editing={renaming} onEditingChange={setRenaming} />
        <GlassMenu>
          <GlassMenuTrigger aria-label={`More about ${name}`} className="h-10! w-10 px-0!">
            <HugeiconsIcon icon={MoreHorizontalIcon} />
          </GlassMenuTrigger>
          <GlassMenuContent align="end">
            <GlassMenuItem onSelect={() => setRenaming(true)}>
              <HugeiconsIcon icon={Edit02Icon} />
              Rename
            </GlassMenuItem>
            <GlassMenuItem destructive>
              <HugeiconsIcon icon={Delete02Icon} />
              Delete
            </GlassMenuItem>
          </GlassMenuContent>
        </GlassMenu>
      </div>
      <GlassEditableText
        as="p"
        multiline
        label="Note"
        placeholder="Add a note"
        className="text-[15px] leading-6 text-neutral-600 dark:text-neutral-400"
        defaultValue={'Leaves at 07:25 from gate E7.\nMateo has the tickets, Yuki the biscuits.'}
      />
    </div>
  )
}
```

`editing` opens it from somewhere else, and the whole text is marked then, ready for another. With `multiline` Enter is a new line, and ⌘ or Ctrl with Enter saves; the glass takes the height of the text as it is written.

## API reference

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value / defaultValue / onValueChange` | `string` | `''` | The text. `onValueChange` runs once it is saved. |
| `onSave` | `(value: string) => unknown` | — | Saves the new text; not called when nothing has changed. A Promise shows a spinner until it settles, and one that fails brings the old text back. |
| `as` | `'h1' … 'h6' \| 'p' \| 'div' \| 'span'` | `'span'` | The element the text is. |
| `multiline` | `boolean` | `false` | Room for more than one line. |
| `submitOnBlur` | `boolean` | `true` | Whether going somewhere else saves. `false` puts the old text back. |
| `required` | `boolean` | `false` | An empty text is not taken: the field shakes and stays. |
| `maxLength` | `number` | — | The most letters it takes. |
| `placeholder` | `string` | `'Add text'` | Stands there quietly while there is no text. |
| `editing / defaultEditing / onEditingChange` | `boolean` | `false` | Whether it is being written. |
| `disabled` | `boolean` | `false` | It is text and nothing more: no pencil, and a press does nothing. |
| `label` | `string` | `'Text'` | What the text is, for a screen reader in the field: `Board name`. |
| `editLabel` | `string` | `'Edit'` | The pencil's name, read out before the text. |
| `savingLabel` | `string` | `'Saving'` | What a screen reader says while it is being saved. |
| `errorLabel` | `string \| (error) => string` | `'Could not save'` | The message when saving fails, or a function that makes one from what `onSave` threw. |
| `className` | `string` | — | On the element: its font, its size, its colour, its width. |
| `…` | `HTML` | — | Every other native prop goes to the element. |

## Accessibility

- A heading stays a heading: its text is plain text that can be marked and copied, and beside it stands a button, “Edit Weekend in Lisbon”.
- Tab reaches the pencil, Enter, Space or F2 opens the field with the text marked, and after Enter or Escape the focus is on the pencil again.
- In a dialog Escape leaves the field and not the dialog.
- While it is saved the element is `aria-busy`, and a message about a failure is read out at once.
- With reduced motion the glass fades in where it stands and nothing shakes. Without WebGL2 it is a plain frosted field.

Source: https://liquidglass.onemorethink.dev/docs/editable-text

# GlassNumberInput

> A number with a minus and a plus at its two ends, in one field of glass. Step it and the figure rolls the way it goes; press the figure and it is a plain field to write in.

```tsx
import { GlassField, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { GlassNumberInput } from '@/components/liquid-glass/glass-number-input'

const COLS = 13
const ROWS = 7

/** 1 around the middle of the grid, falling to 0 at its edge. */
const fade = (col: number, row: number) => {
  const distance = Math.hypot((col - (COLS - 1) / 2) / (COLS / 2), (row - (ROWS - 1) / 2) / (ROWS / 2))
  return Math.min(1, Math.max(0, (1 - distance) / 0.45))
}

// Press plus or minus, or hold one: the figure rolls the way it goes. At 1 and at 12 the field gives a
// small nudge and stops. Press the figure to write another; the arrow keys and the wheel step it too.
// Behind it, only the Press demo's fine grid on the page's own colour, centred on the field: plain
// DOM, every cell draws its own top and left line, fainter towards the edge.
export default function Demo() {
  return (
    <div className="relative isolate flex h-[18rem] w-full max-w-xl items-center justify-center">
      <div aria-hidden className="absolute top-1/2 left-1/2 -z-10 grid -translate-x-1/2 -translate-y-1/2 grid-cols-[repeat(13,40px)]">
        {Array.from({ length: COLS * ROWS }, (_, i) => (
          <span key={i} className="relative size-10" style={{ opacity: fade(i % COLS, Math.floor(i / COLS)) }}>
            <span className="absolute inset-x-0 top-0 h-px bg-black/10 dark:bg-white/10" />
            <span className="absolute inset-y-0 left-0 w-px bg-black/10 dark:bg-white/10" />
          </span>
        ))}
      </div>
      <GlassField name="guests" className="w-48">
        <GlassFieldLabel>Guests</GlassFieldLabel>
        <GlassNumberInput size="lg" defaultValue={9} min={1} max={12} decrementLabel="One guest fewer" incrementLabel="One guest more" />
      </GlassField>
    </div>
  )
}
```

**Use it for**

- A small amount that is mostly changed by one or two: guests, copies, a quantity.
- An exact figure with a unit, a currency or a percent.

**Not for**

- A rough value out of a range, where the exact figure matters less: use Slider.
- Digits that are not an amount (a card, a postcode, a code): use Input with `inputMode="numeric"`.
- A date or a time: use Date Reel.

```bash
npx shadcn@4.24.1 add https://liquidglass.onemorethink.dev/r/number-input.json
```

> The behaviour (reading and writing numbers in the page's language, the steps, the holding, the keys, the wheel and what the form gets) comes from UI SDK's Number Input, so Number Input needs `@ui-sdk/core` and `@ui-sdk/react`. The install command adds them at the exact version this was built on: UI SDK is in beta and its API may still change.

## Usage

```tsx
import { GlassField, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { GlassNumberInput } from '@/components/liquid-glass/glass-number-input'

<GlassField name="guests">
  <GlassFieldLabel>Guests</GlassFieldLabel>
  <GlassNumberInput defaultValue={2} min={1} max={12} />
</GlassField>
```

Press a button, or hold it and the number runs until you let go or the range ends. The figure is Slider's counter: its drums turn the way the value went, and a new step catches them where they are. Press the figure, or reach it with Tab, and it is a plain field with a caret; leave it, and what was written is read, put on a step and between `min` and `max`. A step past either end gives the field a small nudge, Input's shake at half its width, once for each press.

## Examples

### Formats, and chevrons at the end

```tsx
import { GlassField, GlassFieldLabel, GlassFieldRow } from '@/components/liquid-glass/glass-field'
import { GlassNumberInput } from '@/components/liquid-glass/glass-number-input'

// The number is written as the page's language writes it, and read back the same way: type 1,300 or
// 1300. The form gets 1300. `stacked` puts both buttons at the end, for a column of figures.
export default function Demo() {
  return (
    <GlassFieldRow className="max-w-lg">
      <GlassField name="budget">
        <GlassFieldLabel>Budget</GlassFieldLabel>
        <GlassNumberInput className="w-full" defaultValue={1250} min={0} step={50} format={{ style: 'currency', currency: 'EUR', maximumFractionDigits: 0 }} />
      </GlassField>
      <GlassField name="discount">
        <GlassFieldLabel>Discount</GlassFieldLabel>
        <GlassNumberInput className="w-full" defaultValue={0.15} min={0} max={1} step={0.05} format={{ style: 'percent' }} />
      </GlassField>
      <GlassField name="weight">
        <GlassFieldLabel>Weight</GlassFieldLabel>
        <GlassNumberInput className="w-full" layout="stacked" defaultValue={72.5} min={0} step={0.5} format={{ style: 'unit', unit: 'kilogram' }} />
      </GlassField>
      <GlassField name="seat">
        <GlassFieldLabel>Seat height</GlassFieldLabel>
        <GlassNumberInput className="w-full" layout="stacked" defaultValue={46} min={38} max={58} format={{ style: 'unit', unit: 'centimeter' }} />
      </GlassField>
    </GlassFieldRow>
  )
}
```

`format` takes the options of `Intl.NumberFormat`: a currency, a unit, a percent (a fraction: 15% is `0.15`). Typing accepts the same format or the bare number, and the form gets the number as it is. `layout="stacked"` puts both buttons at the end, for a column of figures; on a phone the two wide buttons of `split` are easier to press.

## API reference

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value / defaultValue / onValueChange` | `number \| null` | — | The number, `null` for an empty field: yours to control, or the one it starts with; and the change, with its reason (`increment-press`, `step-key`, `input-change`…). |
| `onValueCommit` | `(value, details) => void` | — | Runs once an interaction has ended: a button or a key let go, a written number taken. For saving. |
| `min / max` | `number` | — | The ends of the range. A written number past them is put back to the nearest. |
| `step` | `number` | `1` | How far one step goes (0.01 for a percent). |
| `largeStep` | `number` | `10 steps` | How far Page Up, Page Down and Shift with an arrow key or a button go. |
| `smallStep` | `number` | `a tenth of a step` | How far Alt with an arrow key goes. |
| `format` | `Intl.NumberFormatOptions` | — | How the number is written: `{ style: 'currency', currency: 'EUR' }`, a unit, a percent. |
| `locale` | `string` | — | The language it is written in. Default: the page's. |
| `wheel` | `boolean` | `true` | The wheel steps it, only while the field has the focus. |
| `layout` | `'split' \| 'stacked'` | `'split'` | Minus and plus at the two ends, or two chevrons at the end. |
| `size` | `'sm' \| 'md' \| 'lg'` | `'md'` | 32, 40 or 48 px tall, as Input. |
| `decrementLabel` | `string` | `'Decrease'` | The minus's accessible name. Write it in the page's language. |
| `incrementLabel` | `string` | `'Increase'` | The plus's accessible name. |
| `name / form` | `string` | — | Submits the number as it is, `1234.5`, never as it is written. |
| `disabled / readOnly / required` | `boolean` | `false` | As on a native input. |
| `controller` | `NumberInputController` | — | From `createNumberInputController()`: reads, sets and steps it from anywhere. |
| `material / surface / shake` | `GlassInputGroup props` | — | The glass, and the shake of a value that fails its check, as on Input Group. |
| `className` | `string` | — | On the glass: its width (8, 10 or 12rem by `size`), its corners and, for tinted glass, its `bg-*`. |
| `inputClassName` | `string` | — | On the native input inside. |
| `…` | `input props` | — | Every other native input prop goes to the input: `placeholder`, `aria-label`, `autoFocus`… |

## Accessibility

- A text field with a number keyboard on a phone. The arrow keys step it, Page Up and Page Down by ten, Home and End go to the ends of the range.
- The buttons are named, and out of the tab order: the keys do the same from the field. At an end the button says it is unavailable.
- The drums are a picture of the number, hidden from screen readers; the field holds the number itself.
- With reduced motion the new number is simply there and the field does not nudge; without WebGL2 it is a plain frosted field.

Source: https://liquidglass.onemorethink.dev/docs/number-input

# GlassPasswordInput

> A password in a field of glass, with an eye at its end. Press it and the dots turn into letters, one after another; for a new password a meter and a list of rules stand under it.

```tsx
import { GlassField, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { GlassPasswordInput } from '@/components/liquid-glass/glass-password-input'

const COLS = 13
const ROWS = 7

/** 1 around the middle of the grid, falling to 0 at its edge. */
const fade = (col: number, row: number) => {
  const distance = Math.hypot((col - (COLS - 1) / 2) / (COLS / 2), (row - (ROWS - 1) / 2) / (ROWS / 2))
  return Math.min(1, Math.max(0, (1 - distance) / 0.45))
}

// Press the eye: it opens, and the dots turn into letters, one after another. Press it again and they
// turn back. Write a password of your own and the meter under it goes along.
// Behind it, only the Press demo's fine grid on the page's own colour, centred on the field: plain
// DOM, every cell draws its own top and left line, fainter towards the edge.
export default function Demo() {
  return (
    <div className="relative isolate flex h-[18rem] w-full max-w-xl items-center justify-center">
      <div aria-hidden className="absolute top-1/2 left-1/2 -z-10 grid -translate-x-1/2 -translate-y-1/2 grid-cols-[repeat(13,40px)]">
        {Array.from({ length: COLS * ROWS }, (_, i) => (
          <span key={i} className="relative size-10" style={{ opacity: fade(i % COLS, Math.floor(i / COLS)) }}>
            <span className="absolute inset-x-0 top-0 h-px bg-black/10 dark:bg-white/10" />
            <span className="absolute inset-y-0 left-0 w-px bg-black/10 dark:bg-white/10" />
          </span>
        ))}
      </div>
      <GlassField name="password" className="w-80">
        <GlassFieldLabel>New password</GlassFieldLabel>
        <GlassPasswordInput size="lg" strength defaultValue="Kestrel-over-9-hills" className="w-full" />
      </GlassField>
    </div>
  )
}
```

**Use it for**

- Signing in: the field alone, which a password manager fills.
- Choosing a new password, with `strength`, `rules` or both.

**Not for**

- A code that comes in a message, or a PIN: use OTP Input.
- Text that only looks secret, such as an API key to be copied: use Input Group with a Copy button.

```bash
npx shadcn@4.24.1 add https://liquidglass.onemorethink.dev/r/password-input.json
```

> The behaviour (the native field, the caret that stays in its place, Caps Lock, hiding the password again as the form is sent) comes from UI SDK's Password Input, so Password Input needs `@ui-sdk/core` and `@ui-sdk/react`. The install command adds them at the exact version this was built on: UI SDK is in beta and its API may still change.

## Usage

```tsx
import { GlassField, GlassFieldError, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { GlassPasswordInput } from '@/components/liquid-glass/glass-password-input'

<GlassField name="password">
  <GlassFieldLabel>Password</GlassFieldLabel>
  <GlassPasswordInput required className="w-full" />
  <GlassFieldError match="valueMissing">Enter your password.</GlassFieldError>
</GlassField>
```

The field changes once, as the eye is pressed; what turns is a picture over it, which no script on the page can read. Pressed again on the way, it turns back from where it is. The password is hidden again when the form is sent and when the page is left. While Caps Lock is on, the field says so. Pasting is always allowed.

## Examples

### Rules

```tsx
import { GlassField, GlassFieldError, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { GlassForm, GlassFormMessage, GlassFormSubmit } from '@/components/liquid-glass/glass-form'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import { GlassPasswordInput } from '@/components/liquid-glass/glass-password-input'

const rules = [
  { label: '12 characters or more', test: /.{12}/ },
  { label: 'A number', test: /\d/ },
  { label: 'No part of your email', test: (password: string) => password !== '' && !/noor|ortiz/i.test(password) },
]

// Write a password: each rule is ticked as it is met. Save before all of them are, and the ones that
// are left turn red. The caret in the field, turn on Caps Lock: the field says so.
export default function Demo() {
  return (
    <GlassForm className="min-h-[21rem] max-w-80 self-center" onSubmit={() => new Promise<void>((done) => setTimeout(done, 900))}>
      <GlassField name="email">
        <GlassFieldLabel>Email</GlassFieldLabel>
        <GlassInput type="email" autoComplete="username" defaultValue="noor.ortiz@example.com" clearable={false} className="w-full" />
      </GlassField>
      <GlassField name="password">
        <GlassFieldLabel>New password</GlassFieldLabel>
        <GlassPasswordInput required rules={rules} className="w-full" />
        <GlassFieldError match="valueMissing">Choose a password.</GlassFieldError>
      </GlassField>
      <div className="flex items-center gap-4">
        <GlassFormMessage sent="Your password is changed." className="ps-4" />
        <GlassFormSubmit pendingLabel="Saving" sentLabel="Saved" className="ms-auto">
          Save
        </GlassFormSubmit>
      </div>
    </GlassForm>
  )
}
```

Each of the `rules` is ticked as it is met. A password that breaks one is not sent: the field shakes, and the rules that are left turn red. Ask for length before anything else.

`strength` puts a meter under the field: four steps and a word. `scorePassword` is a rule of thumb: it counts how much there is to guess, and gives little for common words, years and runs like `4321`. It has no list of leaked passwords. Give `score` a function of a library such as zxcvbn if you want one, and check on your server either way.

## API reference

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `strength` | `boolean` | `false` | A meter under the field: four steps and a word. |
| `score` | `(password: string) => number` | `scorePassword` | How strong a password is, from 1 to 4; 0 for nothing to say. |
| `strengthLabels` | `[string, string, string, string]` | `['Weak', 'Fair', 'Good', 'Strong']` | The words of the four steps. Write them in the page's language. |
| `strengthLabel` | `string` | `'Password strength'` | What a screen reader calls the meter. |
| `rules` | `{ label: string; test: RegExp \| ((password: string) => boolean) }[]` | — | What a password must have, as a list that is ticked while it is written. One that breaks a rule is not sent. |
| `metLabel` | `string` | `'met'` | What a screen reader says after a rule that is met. |
| `unmetLabel` | `string` | `'not met'` | And after one that is not. |
| `showLabel` | `string` | `'Show password'` | The eye's accessible name. That it is pressed says the rest. |
| `capsLockLabel` | `string` | `'Caps Lock is on'` | What the field says while Caps Lock is on; in a narrow field only its mark is seen. |
| `value / defaultValue / onValueChange` | `UI SDK Password Input` | — | The password, for a controlled field, or the one it starts with; and the change, with its reason. |
| `visible / defaultVisible / onVisibleChange` | `boolean` | — | Whether it is shown: yours to control, or as it starts; and the change, with its reason (`toggle-press`, `form-submit`…). |
| `autoComplete` | `string` | `'current-password'` | For password managers. With `strength` or `rules` it is `new-password`. |
| `size` | `'sm' \| 'md' \| 'lg'` | `'md'` | 32, 40 or 48 px tall, as Input. |
| `shake` | `boolean` | `true` | Shake from side to side when the password fails its check, as Input does. |
| `surface` | `'hybrid' \| 'liquid' \| 'frosted'` | `'hybrid'` | Which glass, as on Input. Without it, the nearest `GlassSurfaceProvider` decides. |
| `name / form` | `string` | — | The password is sent with the form under this name; a GlassField's `name` does it too. |
| `disabled / readOnly / required` | `boolean` | `false` | As on a native input. One that is read-only can still be shown. |
| `controller` | `PasswordInputController` | — | From `createPasswordInputController()`: reads, sets, shows and hides it from anywhere. |
| `className` | `string` | — | On the whole: its width (18rem by default) and the field's corners. |
| `inputClassName` | `string` | — | On the native input inside. |
| `…` | `input props` | — | Every other native prop goes to the input: `aria-label`, `placeholder`, `onBlur`… |

## Accessibility

- One native password field, named by a GlassField's label or an `aria-label`. The eye is a button that stays pressed while the password is shown; Space or Enter on it leaves the focus there.
- The rules describe the field, each with whether it is met. The word of the meter is said once the typing pauses.
- Colour is never the only sign: the meter has a word, a rule its tick.
- With reduced motion the letters are simply there; without WebGL2 it is a plain frosted field.

Source: https://liquidglass.onemorethink.dev/docs/password-input

# GlassPhoneInput

> A telephone number from anywhere, in one field of glass. The country is a button at its start, the number is grouped as it is written there, and what you get is one text: `+995555123456`.

```tsx
import { GlassField, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { GlassPhoneInput } from '@/components/liquid-glass/glass-phone-input'

const COLS = 13
const ROWS = 11

/** 1 around the middle of the grid, falling to 0 at its edge. */
const fade = (col: number, row: number) => {
  const distance = Math.hypot((col - (COLS - 1) / 2) / (COLS / 2), (row - (ROWS - 1) / 2) / (ROWS / 2))
  return Math.min(1, Math.max(0, (1 - distance) / 0.45))
}

// Press the flag and look for a country by its name or its code: the list swells out of the whole
// field. Write a number and it is grouped as it is written there; paste one that begins with + and
// the flag goes along.
// Behind it, only the Press demo's fine grid on the page's own colour: plain DOM, every cell draws its
// own top and left line, fainter towards the edge.
export default function Demo() {
  return (
    <div className="relative isolate flex h-[30rem] w-full max-w-xl items-start justify-center pt-8">
      <div aria-hidden className="absolute top-1/2 left-1/2 -z-10 grid -translate-x-1/2 -translate-y-1/2 grid-cols-[repeat(13,40px)]">
        {Array.from({ length: COLS * ROWS }, (_, i) => (
          <span key={i} className="relative size-10" style={{ opacity: fade(i % COLS, Math.floor(i / COLS)) }}>
            <span className="absolute inset-x-0 top-0 h-px bg-black/10 dark:bg-white/10" />
            <span className="absolute inset-y-0 left-0 w-px bg-black/10 dark:bg-white/10" />
          </span>
        ))}
      </div>
      <GlassField name="phone" className="w-80">
        <GlassFieldLabel>Phone</GlassFieldLabel>
        <GlassPhoneInput size="lg" defaultCountry="TR" defaultValue="+905321234567" className="w-full" />
      </GlassField>
    </div>
  )
}
```

**Use it for**

- A number you will call or send a message to, where it may be of any country.
- Numbers of a few countries only, with `countries`.

**Not for**

- Making sure that a number is real: send it a code, and take that with OTP Input.
- Choosing a country and nothing else: use Combobox.

```bash
npx shadcn@4.24.1 add https://liquidglass.onemorethink.dev/r/phone-input.json
```

> The behaviour of the list (the keys, the search, the focus, positioning, ARIA) comes from UI SDK's Select, so Phone Input needs `@ui-sdk/core` and `@ui-sdk/react`. The install command adds them at the exact version this was built on: UI SDK is in beta and its API may still change.

> It checks how long a number is, not whether there is such a number. It knows the dial code and the length of the numbers of 245 countries and territories, from a small table in `glass-phone-data.ts`; there is no libphonenumber in it. A number of the right length may belong to nobody.

## Usage

```tsx
import { GlassField, GlassFieldError, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { GlassPhoneInput } from '@/components/liquid-glass/glass-phone-input'

<GlassField name="phone">
  <GlassFieldLabel>Phone</GlassFieldLabel>
  <GlassPhoneInput defaultCountry="GE" required className="w-full" />
  <GlassFieldError match="valueMissing">Enter your phone number.</GlassFieldError>
  <GlassFieldError match="customError">That number is not complete.</GlassFieldError>
</GlassField>
```

Spaces, brackets and dashes may be written or not. The 0 that is dialled at home may stay while you write; it goes when the field is left. A number that begins with + or 00 says its country itself: once its code is whole, the code goes into the button. Where countries share a code (+1, +7, +44, +39…) the first digits tell them apart, unless the country was chosen by hand. `onValueChange` gives the number as far as it is written, with its `country` and whether it is `complete`.

## Examples

### A few countries, in a form

```tsx
import { useState } from 'react'

import { GlassField, GlassFieldError, GlassFieldHint, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { GlassForm, GlassFormMessage, GlassFormSubmit } from '@/components/liquid-glass/glass-form'
import { GlassPhoneInput } from '@/components/liquid-glass/glass-phone-input'

// Leave out a digit and press Save: the form waits, and the field says why. The line under it is what
// your code gets, whatever way the number was written. Only the four countries of the tour can be chosen.
export default function Demo() {
  const [phone, setPhone] = useState('+99555512345')
  return (
    <GlassForm className="min-h-[20rem] max-w-80" onSubmit={() => new Promise<void>((done) => setTimeout(done, 900))}>
      <GlassField name="guide">
        <GlassFieldLabel>Phone of the guide</GlassFieldLabel>
        <GlassPhoneInput required value={phone} onValueChange={setPhone} defaultCountry="GE" countries={['AM', 'AZ', 'GE', 'TR']} className="w-full" />
        <GlassFieldHint className="tabular-nums">{phone || 'No number yet'}</GlassFieldHint>
        <GlassFieldError match="valueMissing">Enter a phone number.</GlassFieldError>
        <GlassFieldError match="customError">That number is not complete.</GlassFieldError>
      </GlassField>
      <div className="flex items-center gap-4">
        <GlassFormMessage sent="The guide will be called." className="ps-4" />
        <GlassFormSubmit pendingLabel="Saving" sentLabel="Saved" className="ms-auto">
          Save
        </GlassFormSubmit>
      </div>
    </GlassForm>
  )
}
```

A number that is too short or too long holds the form back, and `<GlassFieldError match="customError">` says so. With `countries` the others are not in the list, and a number with another dial code is not taken. The flags are the system's emoji: Windows has none and shows the two letters of the country.

## API reference

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value` | `string` | — | The number as E.164 has it (`+995555123456`), when it is yours to keep; an empty text for none. |
| `defaultValue` | `string` | `''` | The number at first, when the field keeps it itself. |
| `onValueChange` | `(value: string, details: { country: string; complete: boolean }) => void` | — | Called with the number as far as it is written, its country and whether it is as long as that country's numbers are. |
| `defaultCountry` | `string` | `'US'` | The country it begins with, by its ISO code. Give the visitor's, if you know it; it may come late. Without one it is the first of `countries` where the US is not among them. |
| `onCountryChange` | `(country: string) => void` | — | Called with the ISO code when the country changes: chosen, or read off the number. |
| `countries` | `string[]` | — | Only these countries, by their ISO codes. Default all. |
| `locale` | `string` | — | The language of the countries' names, which are the browser's own. Default: the page's. |
| `countryLabel` | `string` | `'Country'` | What a screen reader says before the country on its button. Write it in the page's language. |
| `searchLabel` | `string` | `'Search countries'` | The placeholder and the name of the search over the list. |
| `incompleteLabel` | `string` | `'Enter a complete phone number.'` | What the browser says of a number that is too short or too long, where no GlassFieldError does. |
| `empty` | `ReactNode` | `'No results'` | Shown when no country matches. |
| `announcement` | `(change) => string \| null` | — | What a screen reader hears as the list is searched, in your language; UI SDK's own option. |
| `placeholder` | `string` | — | Default: the shape of a number of the country, in noughts. |
| `size` | `'sm' \| 'md' \| 'lg'` | `'md'` | 32, 40 or 48 px tall, as Input. |
| `disabled / readOnly / required` | `boolean` | `false` | As on a native input. |
| `name / form` | `string` | — | The number is sent with the form under this name, with its plus and code; a GlassField's `name` does it too. |
| `shake` | `boolean` | `true` | Shake from side to side when the number fails its check, as Input does. |
| `tempo` | `'default' \| 'quick'` | `'default'` | `quick`: the list opens in 250 ms and shuts in 200, the same motion played faster. Left out: the page's tempo. |
| `surface` | `'hybrid' \| 'liquid' \| 'frosted'` | `'hybrid'` | Which glass the field is made of, as on Input. Without it, the nearest `GlassSurfaceProvider` decides. |
| `className` | `string` | — | On the glass: its width (18rem by default) and its corners. |
| `inputClassName` | `string` | — | On the native input inside. |
| `…` | `input props` | — | Every other native prop goes to the input: `aria-label`, `autoFocus`, `onBlur`… |

## Accessibility

- A native `tel` field with the telephone keyboard and `autocomplete="tel"`, named by a GlassField's label or an `aria-label`. The button before it says the country and its code.
- Enter, Space, ↓ or ↑ on the button opens the list at the country there is, with the caret in the search. A country is found by its name in the page's language or in English, by its code or by its two letters. Once it is chosen the caret is in the number; Escape goes back to the button.
- The caret stays beside the digit it was at while the spaces move, and Backspace at a space takes the digit before it.
- A number reads from the left in every language, also where the page reads from the right. With reduced motion the list only fades; without WebGL2 field and list are plain frosted ones.

Source: https://liquidglass.onemorethink.dev/docs/phone-input

# GlassOtpInput

> A one-time code, with a cell of glass for each of its characters. A digit drops into its cell while the lit rim moves on to the next; a code that is right sends a light across them all.

```tsx
import { useState } from 'react'

import { GlassOtpInput } from '@/components/liquid-glass/glass-otp-input'

const COLS = 13
const ROWS = 7

/** 1 around the middle of the grid, falling to 0 at its edge. */
const fade = (col: number, row: number) => {
  const distance = Math.hypot((col - (COLS - 1) / 2) / (COLS / 2), (row - (ROWS - 1) / 2) / (ROWS / 2))
  return Math.min(1, Math.max(0, (1 - distance) / 0.45))
}

// Write 482 196, or paste it with its space: each digit drops into its cell while the lit rim moves
// on, and a light runs across. Any other six digits are wrong: they turn red and shake, and the next
// digit begins a new code.
// Behind it, only the Press demo's fine grid on the page's own colour, centred on the cells: plain
// DOM, every cell draws its own top and left line, fainter towards the edge.
export default function Demo() {
  const [answer, setAnswer] = useState<'right' | 'wrong' | null>(null)
  return (
    <div className="relative isolate flex h-[18rem] w-full max-w-xl items-center justify-center">
      <div aria-hidden className="absolute top-1/2 left-1/2 -z-10 grid -translate-x-1/2 -translate-y-1/2 grid-cols-[repeat(13,40px)]">
        {Array.from({ length: COLS * ROWS }, (_, i) => (
          <span key={i} className="relative size-10" style={{ opacity: fade(i % COLS, Math.floor(i / COLS)) }}>
            <span className="absolute inset-x-0 top-0 h-px bg-black/10 dark:bg-white/10" />
            <span className="absolute inset-y-0 left-0 w-px bg-black/10 dark:bg-white/10" />
          </span>
        ))}
      </div>
      <GlassOtpInput
        aria-label="Code from the message"
        groups={[3, 3]}
        onValueChange={() => setAnswer(null)}
        onComplete={(code) => setAnswer(code === '482196' ? 'right' : 'wrong')}
        success={answer === 'right'}
        invalid={answer === 'wrong'}
      />
      <p role="status" className="absolute top-[calc(50%+44px)] text-sm text-neutral-600 dark:text-neutral-400">
        {answer === 'right' ? 'That is it. You are in.' : answer === 'wrong' ? 'Not that one. Try 482 196.' : 'The code is 482 196'}
      </p>
    </div>
  )
}
```

**Use it for**

- A code from a message, an email or an authenticator app.
- A short PIN, with `mask`; the number on a ticket, with `pattern`.

**Not for**

- A password: use Password Input.
- Anything of no fixed length, or longer than eight: use Input.

```bash
npx shadcn@4.24.1 add https://liquidglass.onemorethink.dev/r/otp-input.json
```

> The behaviour (the one input under the cells, the caret between them, the keys, the paste, the form) comes from UI SDK's OTP Input, so OTP Input needs `@ui-sdk/core` and `@ui-sdk/react`. The install command adds them at the exact version this was built on: UI SDK is in beta and its API may still change.

## Usage

```tsx
import { GlassOtpInput } from '@/components/liquid-glass/glass-otp-input'

const [answer, setAnswer] = useState<'right' | 'wrong' | null>(null)

<GlassOtpInput
  aria-label="Code from the message"
  groups={[3, 3]}
  onValueChange={() => setAnswer(null)}
  onComplete={async (code) => setAnswer((await verify(code)) ? 'right' : 'wrong')}
  success={answer === 'right'}
  invalid={answer === 'wrong'}
/>
```

`onComplete` runs when the last cell is filled, whoever filled it: a hand, a paste, or the phone that read the message. A paste may have spaces and dashes in it. `invalid` turns the cells red, shakes them and takes the whole code, so that the next digit begins a new one; `success` turns them green, from the first to the last. Say either in words too: colour alone does not reach everybody.

## Examples

### Letters, a PIN, a form

```tsx
import { GlassField, GlassFieldError, GlassFieldHint, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { GlassForm, GlassFormMessage, GlassFormSubmit } from '@/components/liquid-glass/glass-form'
import { GlassOtpInput } from '@/components/liquid-glass/glass-otp-input'

// A PIN of four shows dots. The code on a ticket has letters in it, and takes nothing else. Send the
// form with a cell empty: it waits, and says so.
export default function Demo() {
  return (
    <GlassForm className="max-w-80" onSubmit={() => new Promise<void>((done) => setTimeout(done, 900))}>
      <GlassField name="ticket">
        <GlassFieldLabel>Ticket</GlassFieldLabel>
        <GlassOtpInput size="sm" groups={[4, 3]} pattern="alphanumeric" autoComplete="off" defaultValue="KZB4" required />
        <GlassFieldHint>Seven letters and digits, on its back.</GlassFieldHint>
        <GlassFieldError>The ticket has seven.</GlassFieldError>
      </GlassField>
      <GlassField name="pin">
        <GlassFieldLabel>PIN of the door</GlassFieldLabel>
        <GlassOtpInput length={4} mask autoComplete="off" required />
        <GlassFieldError>The PIN has four digits.</GlassFieldError>
      </GlassField>
      <div className="flex items-center gap-4">
        <GlassFormMessage sent="The door is open." className="ps-4" />
        <GlassFormSubmit pendingLabel="Opening" sentLabel="Open" className="ms-auto">
          Open
        </GlassFormSubmit>
      </div>
    </GlassForm>
  )
}
```

`pattern` says which characters are taken: `digits`, `letters`, `alphanumeric` or an expression for one of them. `groups` puts a dash between the cells that stand apart. In a form a code that is not whole holds it back, and a GlassField's error turns the cells red as `invalid` does. For anything that is not sent in a message, turn the autofill off with `autoComplete="off"`.

## API reference

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `length` | `number` | `6` | How many characters the code has, 4 to 8. With `groups`, as many as they say. |
| `groups` | `number[]` | — | How many cells stand together, with a dash between: `[3, 3]`. |
| `onComplete` | `(code: string) => void` | — | Called with the whole code when the last cell is filled. |
| `invalid` | `boolean` | `false` | The code is wrong: red, shaken, and taken as a whole. A GlassField's `invalid` does it too. |
| `success` | `boolean` | `false` | The code is right: green, and a light runs across. |
| `mask` | `boolean` | `false` | Dots in place of the characters, for a PIN. Not a password field: the input holds the text as it is. |
| `pattern` | `'digits' \| 'letters' \| 'alphanumeric' \| RegExp` | `'digits'` | Which characters are taken; anything else is left out. |
| `value / defaultValue / onValueChange` | `string` | — | The code, for a controlled field, or the one it starts with; and the change, with its reason. |
| `size` | `'sm' \| 'md' \| 'lg'` | `'md'` | The cells are 36 × 44, 44 × 52 or 52 × 60 px. Where there is no room they get narrower. |
| `autoComplete` | `string` | `'one-time-code'` | Has the phone offer the code out of its message. |
| `inputMode` | `string` | — | The keyboard of a touch screen. Default: numbers for digits, letters otherwise. |
| `disabled / readOnly / required` | `boolean` | `false` | As on a native input. |
| `name / form` | `string` | — | The code is sent with the form under this name; a GlassField's `name` does it too. |
| `controller` | `OTPInputController` | — | From `createOTPInputController()`: reads, sets, empties and focuses it from anywhere. |
| `shake` | `boolean` | `true` | Shake from side to side when the code fails its check, as Input does. |
| `surface` | `'hybrid' \| 'liquid' \| 'frosted'` | `'hybrid'` | Which glass, as on Input. Without it, the nearest `GlassSurfaceProvider` decides. |
| `className` | `string` | — | On the row: the room between the cells (`gap-*`, 8 px by default). |
| `cellClassName` | `string` | — | On each cell: a size or corners of your own. |
| `id / autoFocus / aria-*` | `input props` | — | Go to the input. Every other prop goes to the row. |

## Accessibility

- To a screen reader it is one text field, named by a GlassField's label or an `aria-label`; the cells are only a picture of it.
- ← and → go from cell to cell, Home and End to the ends, and a digit takes the place of the one it is on. Backspace empties cells from the last. A press on a filled cell goes to it.
- A code reads from the left in every language, also where the page reads from the right.
- With reduced motion digits and the lit rim are there at once, and no light runs; without WebGL2 the cells are plain frosted ones.

Source: https://liquidglass.onemorethink.dev/docs/otp-input

# GlassTagsInput

> A field that turns words into chips as they are written. A comma or Enter ends one, a pasted list becomes as many, and a press on a chip lets you write in it where it stands.

```tsx
import { GlassField, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { GlassTagsInput } from '@/components/liquid-glass/glass-tags-input'

const COLS = 13
const ROWS = 7

/** 1 around the middle of the grid, falling to 0 at its edge. */
const fade = (col: number, row: number) => {
  const distance = Math.hypot((col - (COLS - 1) / 2) / (COLS / 2), (row - (ROWS - 1) / 2) / (ROWS / 2))
  return Math.min(1, Math.max(0, (1 - distance) / 0.45))
}

// Write a word and a comma: it becomes a chip, and when a line is full the glass grows by another.
// Write one that is there already and its chip nods. Press a chip to write in it where it stands.
// Behind it, only the Press demo's fine grid on the page's own colour, centred on the field: plain
// DOM, every cell draws its own top and left line, fainter towards the edge.
export default function Demo() {
  return (
    <div className="relative isolate flex h-[18rem] w-full max-w-xl items-start justify-center pt-20">
      <div aria-hidden className="absolute top-1/2 left-1/2 -z-10 grid -translate-x-1/2 -translate-y-1/2 grid-cols-[repeat(13,40px)]">
        {Array.from({ length: COLS * ROWS }, (_, i) => (
          <span key={i} className="relative size-10" style={{ opacity: fade(i % COLS, Math.floor(i / COLS)) }}>
            <span className="absolute inset-x-0 top-0 h-px bg-black/10 dark:bg-white/10" />
            <span className="absolute inset-y-0 left-0 w-px bg-black/10 dark:bg-white/10" />
          </span>
        ))}
      </div>
      <GlassField name="tags" className="w-80">
        <GlassFieldLabel>Tags for this picture</GlassFieldLabel>
        <GlassTagsInput defaultValue={['harbour', 'night', 'boats']} placeholder="Add a tag" className="w-full" />
      </GlassField>
    </div>
  )
}
```

**Use it for**

- Words in no list of yours: tags of a picture, ingredients, names.
- Several addresses at once, checked with `validate`.

**Not for**

- Values out of a list that is fixed: use Multi Select.
- Chips that are pressed on and off, with nothing to write: use Chip.
- A sentence: use Input or Textarea.

```bash
npx shadcn@4.24.1 add https://liquidglass.onemorethink.dev/r/tags-input.json
```

> The behaviour (the values, the keys of the chips and of the list, the form, positioning, ARIA) comes from UI SDK's Combobox, so Tags Input needs `@ui-sdk/core` and `@ui-sdk/react`. The install command adds them at the exact version this was built on: UI SDK is in beta and its API may still change.

## Usage

```tsx
import { GlassField, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { GlassTagsInput } from '@/components/liquid-glass/glass-tags-input'

const [tags, setTags] = useState(['harbour', 'night'])

<GlassField name="tags">
  <GlassFieldLabel>Tags</GlassFieldLabel>
  <GlassTagsInput value={tags} onValueChange={setTags} placeholder="Add a tag" className="w-full" />
</GlassField>
```

What is still in the field when it is left becomes a chip too, so nothing that was written is lost. Capitals do not make another word: `Night` is there already if `night` is. In the empty field Backspace takes back the last one in two presses, as in Multi Select: the first turns its chip blue, the second removes it. The glass grows by a line when one is full. In a form each word is sent under `name`.

## Examples

### Checked, five at most

```tsx
import { GlassField, GlassFieldError, GlassFieldHint, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { GlassForm, GlassFormMessage, GlassFormSubmit } from '@/components/liquid-glass/glass-form'
import { GlassTagsInput } from '@/components/liquid-glass/glass-tags-input'

// Paste a list of addresses, one to a line or with commas: each becomes a chip. One that is no address
// stays in the field, which says why. Five guests are the most.
export default function Demo() {
  return (
    <GlassForm className="min-h-[20rem] max-w-80" onSubmit={() => new Promise<void>((done) => setTimeout(done, 900))}>
      <GlassField name="guests">
        <GlassFieldLabel>Guests</GlassFieldLabel>
        <GlassTagsInput
          inputMode="email"
          required
          max={5}
          validate={(tag) => (/^\S+@\S+\.\S+$/.test(tag) ? undefined : 'That is not an address.')}
          defaultValue={['mina@example.com', 'tomas@example.com']}
          placeholder="Email addresses"
          className="w-full"
        />
        <GlassFieldHint>They get the plan of the trip.</GlassFieldHint>
        <GlassFieldError match="valueMissing">Invite somebody.</GlassFieldError>
        <GlassFieldError match="customError">Enter a whole address, five at most.</GlassFieldError>
      </GlassField>
      <div className="flex items-center gap-4">
        <GlassFormMessage sent="They are invited." className="ps-4" />
        <GlassFormSubmit pendingLabel="Inviting" sentLabel="Invited" className="ms-auto">
          Invite
        </GlassFormSubmit>
      </div>
    </GlassForm>
  )
}
```

`validate` looks at a word before it is taken and returns what is wrong with it, or nothing. A word that is refused stays in the field, which shakes and holds the form back until it is put right or taken out; `<GlassFieldError match="customError">` is the message, and without one the browser shows yours. At `max` the field takes no more letters and says so in the words of `maxLabel`.

### Suggestions

```tsx
import { GlassField, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { GlassTagsInput } from '@/components/liquid-glass/glass-tags-input'

const known = ['Bread', 'Cheese', 'Coriander', 'Garlic', 'Mushrooms', 'Pomegranate', 'Tarragon', 'Walnuts']

// Write a few letters: ↓ goes into the list, Enter takes what is written, in it or not. What is taken
// already is no longer offered.
export default function Demo() {
  return (
    <div className="flex h-[26rem] w-80 max-w-full items-start">
      <GlassField name="pantry">
        <GlassFieldLabel>What is in the kitchen</GlassFieldLabel>
        <GlassTagsInput suggestions={known} defaultValue={['Aubergines', 'Walnuts']} placeholder="Add an ingredient" className="w-full" />
      </GlassField>
    </div>
  )
}
```

With `suggestions` a list opens out of the field while something in it matches. Enter takes what is written; ↓ goes into the list first. A word that is written as one of them takes its spelling, and what is taken is no longer offered.

## API reference

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value` | `string[]` | — | The words (controlled), in their order. |
| `defaultValue` | `string[]` | — | The words at first, when the field keeps them itself. |
| `onValueChange` | `(value: string[]) => void` | — | Called with the new words. |
| `suggestions` | `string[]` | — | Words to choose from in a list; any other word is taken too. |
| `validate` | `(tag: string) => string \| null \| undefined` | — | Returns what is wrong with a word, or nothing when it is right. |
| `max` | `number` | — | How many there can be at most. |
| `maxLabel` | `(max: number) => string` | `'No more than …'` | What the field says once they are there. |
| `duplicateLabel` | `(tag: string) => string` | `'… is already there'` | What a screen reader says of a word that is there already. |
| `editLabel` | `string` | `'Edit'` | What a screen reader says for a chip, before its word. |
| `removeLabel` | `string` | `'Remove'` | And for its remove button. |
| `announcement` | `(change) => string \| null` | — | What a screen reader hears as the list changes and a chip goes, in your language; UI SDK's own option. Default its English words. |
| `placeholder` | `string` | — | Shown while there is no word. |
| `size` | `'sm' \| 'md' \| 'lg'` | `'md'` | One line is 32, 40 or 48 px tall, as Input; the chips follow. |
| `disabled` | `boolean` | `false` | Dimmed and not interactive. |
| `readOnly` | `boolean` | `false` | It keeps its words: none is written, changed or removed. |
| `required` | `boolean` | `false` | The form is not sent without a word. |
| `name` | `string` | — | Submits each word under this name; a GlassField's `name` does it too. |
| `form` | `string` | — | The id of a form elsewhere on the page. |
| `shake` | `boolean` | `true` | Shake from side to side when a word is refused, as Input does. |
| `tempo` | `'default' \| 'quick'` | `'default'` | `quick`: the list opens in 250 ms and shuts in 200, the same motion played faster. Left out: the page's tempo. |
| `surface` | `'hybrid' \| 'liquid' \| 'frosted'` | `'hybrid'` | Which glass the field is made of, as on Input. Without it, the nearest `GlassSurfaceProvider` decides. |
| `className` | `string` | — | On the glass: its width (18rem by default) and its corners. |
| `inputClassName` | `string` | — | On the native input inside. |
| `…` | `input props` | — | Every other native prop goes to the input: `aria-label`, `inputMode`, `onBlur`… |

## Accessibility

- A text field named by a GlassField's label or an `aria-label`; with `suggestions` it is a combobox. It is one tab stop however many chips it holds.
- ← from the start of the field goes to the chips; in right-to-left text it is →. Enter there writes in one, Delete removes it, Escape goes back to the field.
- In a chip, Enter or a comma keeps what is written, Escape puts back what was there, and one that is emptied goes.
- The chip that Backspace marks, a word that is there already and one that goes are said. With reduced motion chips come and go where they stand, and one that would nod only turns blue; without WebGL2 it is a plain frosted field.

Source: https://liquidglass.onemorethink.dev/docs/tags-input

# GlassTextarea

> A field of frosted glass for more than one line. Write, and the glass stretches down to make room for each new line; past the last it has room for, the text scrolls.

```tsx
import { Field, FieldLabel } from '@ui-sdk/react/field'
import { useLayoutEffect, useRef, useState } from 'react'

import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassInputError } from '@/components/liquid-glass/glass-input'
import { followGlass } from '@/components/liquid-glass/glass-layer'
import { GlassTextarea } from '@/components/liquid-glass/glass-textarea'

const COLS = 13
const ROWS = 7

/** 1 around the middle of the grid, falling to 0 at its edge. */
const fade = (col: number, row: number) => {
  const distance = Math.hypot((col - (COLS - 1) / 2) / (COLS / 2), (row - (ROWS - 1) / 2) / (ROWS / 2))
  return Math.min(1, Math.max(0, (1 - distance) / 0.45))
}

// Write a few lines: the glass stretches down to make room for each, and Send steps down with it.
// Press Send with the field empty: the Field shakes and the message rises in under it, and Send
// makes room for it (`onShownChange`); the glass of what moves is told (`followGlass`).
// Send is tinted glass in Apple's system blue, the one colour on the page.
// Behind it, only the Press demo's fine grid on the page's own colour: plain DOM, every cell draws
// its own top and left line, fainter towards the edge.
export default function Demo() {
  const [sent, setSent] = useState(false)
  const [missing, setMissing] = useState(false)
  const row = useRef<HTMLDivElement>(null)
  useLayoutEffect(() => {
    if (row.current) followGlass(row.current)
  }, [missing])
  return (
    <div className="relative isolate flex min-h-[24rem] w-full max-w-xl items-center justify-center">
      <div aria-hidden className="absolute top-1/2 left-1/2 -z-10 grid -translate-x-1/2 -translate-y-1/2 grid-cols-[repeat(13,40px)]">
        {Array.from({ length: COLS * ROWS }, (_, i) => (
          <span key={i} className="relative size-10" style={{ opacity: fade(i % COLS, Math.floor(i / COLS)) }}>
            <span className="absolute inset-x-0 top-0 h-px bg-black/10 dark:bg-white/10" />
            <span className="absolute inset-y-0 left-0 w-px bg-black/10 dark:bg-white/10" />
          </span>
        ))}
      </div>
      <form
        className="flex w-80 max-w-full flex-col"
        onSubmit={(event) => {
          event.preventDefault()
          setSent(true)
        }}
      >
        <Field name="note" className="flex flex-col gap-2">
          <FieldLabel className="px-4 text-sm font-medium text-neutral-900 dark:text-white">Note for the driver</FieldLabel>
          <GlassTextarea required placeholder="The gate code, where to leave it…" className="w-full" onValueChange={() => setSent(false)} />
          <GlassInputError match="valueMissing" onShownChange={setMissing}>
            Write a note first.
          </GlassInputError>
        </Field>
        <div ref={row} className={`mt-3 flex justify-end transition-transform duration-[250ms] ease-[cubic-bezier(0.2,0.8,0.2,1)] motion-reduce:transition-none ${missing ? 'translate-y-9' : ''}`}>
          <GlassButton type="submit" material="tinted" className="bg-[#007AFF] text-white dark:bg-[#0A84FF]">
            {sent ? 'Sent' : 'Send'}
          </GlassButton>
        </div>
      </form>
    </div>
  )
}
```

**Use it for**

- Text of a sentence or more: a note, a message, a description.
- A message box that starts as one line and grows (`rows={1}`).

**Not for**

- Short text on one line: use Input.
- Looking for something: use Search.

```bash
npx shadcn@4.24.1 add https://liquidglass.onemorethink.dev/r/textarea.json
```

> The behaviour (the native field, its size, the form and UI SDK's Field) comes from UI SDK's Textarea, so Textarea needs `@ui-sdk/core` and `@ui-sdk/react`. The install command adds them at the exact version this was built on: UI SDK is in beta and its API may still change.

## Usage

```tsx
import { Field, FieldLabel } from '@ui-sdk/react/field'
import { GlassInputError } from '@/components/liquid-glass/glass-input'
import { GlassTextarea } from '@/components/liquid-glass/glass-textarea'

<Field name="note">
  <FieldLabel>Note for the driver</FieldLabel>
  <GlassTextarea required rows={3} maxRows={8} />
  <GlassInputError match="valueMissing">Write a note first.</GlassInputError>
</Field>
```

Its glass, text and corners are Input's, so the two stand in one form as one material, and one line of it is exactly as tall as an Input of the same `size`. The text has its new line at once and the glass follows within 250 ms, without a swing: a line is written many times a minute. A value that fails its check shakes the field, and `GlassInputError` is its message, as with Input.

## Examples

### A message box

```tsx
import { useRef, useState } from 'react'

import { GlassTextarea, createInputController } from '@/components/liquid-glass/glass-textarea'

// One line until there is more to say. Enter sends, Shift+Enter starts a new line, and past five
// lines the text scrolls. The messages are flat colour on the page's own.
export default function Demo() {
  const [field] = useState(createInputController)
  const [messages, setMessages] = useState(['Are we still on for Friday?'])
  const list = useRef<HTMLDivElement>(null)
  const send = (value: string) => {
    if (!value.trim()) return
    setMessages((before) => [...before, value.trim()].slice(-3))
    field.clear()
  }
  return (
    <div className="flex min-h-[18rem] w-80 max-w-full flex-col justify-end gap-3">
      <div ref={list} aria-live="polite" className="flex flex-col gap-2">
        {messages.map((message, i) => (
          <p key={`${i}-${message}`} className="max-w-[85%] self-end rounded-[18px] bg-[#0088ff] px-3.5 py-2 text-sm leading-5 whitespace-pre-wrap text-white">
            {message}
          </p>
        ))}
      </div>
      <GlassTextarea controller={field} rows={1} maxRows={5} submitShortcut="enter" onSubmit={send} aria-label="Message" placeholder="Message" className="w-full" />
    </div>
  )
}
```

`submitShortcut="enter"` sends with Enter and leaves Shift+Enter for a new line; `mod+enter` is the other way round.

## API reference

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `rows` | `number` | `3` | The lines it has room for while empty. |
| `maxRows` | `number` | `8` | The lines it grows to; past them the text scrolls. |
| `size` | `'sm' \| 'md' \| 'lg'` | `'md'` | Input's sizes: one line is 32, 40 or 48 px tall. |
| `shake` | `boolean` | `true` | Shake from side to side when the value fails its check, as Input does. |
| `value / defaultValue / onValueChange` | `UI SDK Textarea` | — | The value, for a controlled field, or the one it starts with; and the change, with its reason. |
| `controller` | `InputController` | — | From `createInputController()`: reads, writes, clears and focuses the field from anywhere. |
| `submitShortcut` | `'enter' \| 'mod+enter'` | — | Which keys submit. Without it, Enter always starts a new line. |
| `onSubmit` | `(value: string, details) => void` | — | Runs on that shortcut. Without it, the shortcut submits the form around the field. |
| `material` | `'clear' \| 'tinted'` | `'clear'` | Clear glass frosts and bends what is behind; tinted takes the colour of your own `bg-*` class. |
| `surface` | `'hybrid' \| 'liquid' \| 'frosted'` | `'hybrid'` | Which glass, as on Input. Without it, the nearest `GlassSurfaceProvider` decides. |
| `tint` | `number` | `0.74` | Clear glass: how much tint covers the backdrop (0–1). |
| `blur` | `number` | `3.5` | Clear glass: how much the backdrop is frosted, in px. |
| `className` | `string` | — | On the glass: its width (18rem by default), its corners and, for tinted glass, its `bg-*`. |
| `…` | `textarea props` | — | Every native textarea prop goes to the textarea: `name`, `placeholder`, `required`, `maxLength`, `disabled`, `readOnly`… |

## Accessibility

- A native `<textarea>`: editing, selection, spell checking and the form behave as they always do. Name it with a Field's label or `aria-label`.
- A failed check marks it `aria-invalid`, describes it with the message and moves the focus to it.
- With reduced motion the glass takes its new height at once and the field does not shake; without WebGL2 it is a plain frosted field.

Source: https://liquidglass.onemorethink.dev/docs/textarea

# GlassRichTextEditor

> A text with form: headings, lists, quotes, links and words that stand out, written in Textarea's glass or straight on the page. Select some words, and the tools for them come up over them.

```tsx
import { GlassRichTextEditor } from '@/components/liquid-glass/glass-rich-text-editor'

const plan = `<h2>Three days in Lisbon</h2>
<p>We land on <strong>Friday at 18:40</strong>. Ines has the keys, and the door code is <code>4821</code>.</p>
<ul>
  <li>Alfama on foot, before the heat</li>
  <li>The <em>late</em> ferry to Cacilhas</li>
  <li>Dinner at <a href="https://example.com/taberna">Taberna da Rua</a>, a table for six</li>
</ul>
<blockquote><p>Bring good shoes: it is all hills.</p></blockquote>`

const COLS = 13
const ROWS = 7

/** 1 around the middle of the grid, falling to 0 at its edge. */
const fade = (col: number, row: number) => {
  const distance = Math.hypot((col - (COLS - 1) / 2) / (COLS / 2), (row - (ROWS - 1) / 2) / (ROWS / 2))
  return Math.min(1, Math.max(0, (1 - distance) / 0.45))
}

// Select a few words: the tools for them come up over them. Write `- ` or `## ` at the start of a line, or
// **two stars** round a word, and it takes shape; undo gives the marks back. Behind it, only the Press demo's
// fine grid on the page's own colour: plain DOM, every cell draws its own top and left line, fainter towards the edge.
export default function Demo() {
  return (
    <div className="relative isolate flex min-h-[28rem] w-full max-w-xl items-center justify-center">
      <div aria-hidden className="absolute top-1/2 left-1/2 -z-10 grid -translate-x-1/2 -translate-y-1/2 grid-cols-[repeat(13,40px)]">
        {Array.from({ length: COLS * ROWS }, (_, i) => (
          <span key={i} className="relative size-10" style={{ opacity: fade(i % COLS, Math.floor(i / COLS)) }}>
            <span className="absolute inset-x-0 top-0 h-px bg-black/10 dark:bg-white/10" />
            <span className="absolute inset-y-0 left-0 w-px bg-black/10 dark:bg-white/10" />
          </span>
        ))}
      </div>
      <GlassRichTextEditor aria-label="Plan for Lisbon" defaultValue={plan} placeholder="Where to, and with whom?" />
    </div>
  )
}
```

**Use it for**

- A text with parts: a post, a report, a plan, the description of a product.
- A comment where a word may be bold and an address a link (`toolbar` with a few tools).
- Text that comes in by paste, from a document or a page, and has to come in clean.

**Not for**

- Plain words, a note or a message: use Textarea.
- What is asked of an assistant: use Prompt Input.
- Pictures, tables or several people writing at once: take a full editor such as Tiptap.

```bash
npx shadcn@4.24.1 add https://liquidglass.onemorethink.dev/r/rich-text-editor.json
```

> UI SDK has no editor of this kind, so the writing itself is the kit's own (`glass-editor.ts`, installed with it). The tools around it (the toolbar, the bubble, the tooltip, the shortcuts, the undo stack, the Field) come from UI SDK, so Rich Text Editor needs `@ui-sdk/core` and `@ui-sdk/react`. The install command adds them at the exact version this was built on: UI SDK is in beta and its API may still change.

## Usage

```tsx
import { GlassField, GlassFieldError, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { GlassRichText, GlassRichTextEditor } from '@/components/liquid-glass/glass-rich-text-editor'

const [html, setHtml] = useState('')

<GlassField name="post">
  <GlassFieldLabel>What happened</GlassFieldLabel>
  <GlassRichTextEditor required value={html} onValueChange={setHtml} maxLength={2000} />
  <GlassFieldError match="valueMissing">Write something first.</GlassFieldError>
</GlassField>

// Where it is read:
<GlassRichText html={post.html} />
```

The value is HTML, and an empty string while nothing is written: paragraphs, `h1` to `h3`, lists in lists, quotes, bold, italic, underlined, struck out, code and links. Whatever else comes in, by `value` or by paste, comes in as its words, and a link to `javascript:` as no link. Lists stay lists, out of Word and Google Docs too. `GlassRichText` shows such HTML on a page and cleans it the same way, whoever wrote it.

Markdown takes shape as it is typed: `# `, `## `, `- `, `1. ` and `> ` at the start of a line, `**bold**`, `_italic_`, `~~struck out~~`, a word in backticks and `[words](address)`. Undo gives the marks back as they were written. An address pasted over some words makes them a link.

## Examples

### On the page itself

```tsx
import { GlassRichTextEditor } from '@/components/liquid-glass/glass-rich-text-editor'

const report = `<h1>What we heard in spring</h1>
<p>We spoke with <strong>24 people</strong> who run small kitchens, in Oslo, Accra and Osaka. Most of them plan the week on paper, and lose the paper by Wednesday.</p>
<h2>What they asked for</h2>
<ol>
  <li>One list for the whole team
    <ul>
      <li>on the wall, and on every phone</li>
      <li>that still opens with no signal in the cold room</li>
    </ul>
  </li>
  <li>Orders that repeat, with the one line that changes</li>
  <li>A way to say <em>we are out of it</em> in one press</li>
</ol>
<blockquote><p>I do not need another app. I need Tuesday to be over.</p><p>Kwame, Accra</p></blockquote>
<h2>What we do next</h2>
<p>Yuki draws the shared list first. Nothing else starts before <a href="https://example.com/kitchens">the three kitchens</a> have used it for a week.</p>
<h3>Not now</h3>
<p>Prices, suppliers and <code>CSV</code> files. They came up twice, both times from us.</p>`

// Scroll the page: the tools stay at its top, and the text goes by under their glass. The text itself has no
// glass: it is there to be read. Press a tool, or write `1. ` or `> ` at the start of a line.
export default function Demo() {
  return (
    <div className="h-[28rem] w-full max-w-2xl overflow-y-auto overscroll-contain rounded-[28px] border border-black/10 bg-white px-5 pt-3 pb-10 sm:px-12 dark:border-white/12 dark:bg-[#1c1d20]">
      <GlassRichTextEditor variant="plain" size="lg" aria-label="Report" defaultValue={report} placeholder="Start with what you found out" />
    </div>
  )
}
```

With `variant="plain"` the text lies on the page, as long as it gets, and the tools stay at the top while it goes by under their glass. Give the page around it its own ground and margins.

### Your own tools

```tsx
import { HugeiconsIcon } from '@hugeicons/react'
import { SmileIcon } from '@hugeicons/core-free-icons'
import { useState } from 'react'

import { GlassAvatar } from '@/components/liquid-glass/glass-avatar'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassButtonGroup, GlassButtonGroupItem } from '@/components/liquid-glass/glass-button-group'
import { GlassEmojiPicker } from '@/components/liquid-glass/glass-emoji-picker'
import { GlassRichText, GlassRichTextEditor, GlassRichTextEditorTool, useGlassRichTextEditor } from '@/components/liquid-glass/glass-rich-text-editor'

/** A tool of your own: it writes at the caret, wherever that was. */
function Emoji() {
  const { insertText } = useGlassRichTextEditor()
  return (
    <GlassEmojiPicker asChild aria-label="Add an emoji" finalFocus="#comment" onEmojiSelect={insertText}>
      <GlassButtonGroupItem aria-label="Add an emoji" className="w-8 px-0!">
        <HugeiconsIcon icon={SmileIcon} />
      </GlassButtonGroupItem>
    </GlassEmojiPicker>
  )
}

// Four tools and one of your own in place of the kit's row, and a limit. Post it: what was written is shown
// by GlassRichText, which needs no editor.
export default function Demo() {
  const [text, setText] = useState('')
  const [posts, setPosts] = useState(['<p>The <strong>new map</strong> is up. Tell me what is missing:</p><ul><li>the back gate</li><li>where the bikes go</li></ul>'])
  return (
    <div className="flex w-full max-w-md flex-col gap-5">
      {posts.map((post, i) => (
        <div key={i} className="flex gap-3 text-neutral-900 dark:text-white">
          <GlassAvatar name={i ? 'Noor Haddad' : 'Mateus Lima'} size="md" />
          <div className="min-w-0 flex-1 text-sm leading-5">
            <p className="font-semibold">{i ? 'Noor Haddad' : 'Mateus Lima'}</p>
            <GlassRichText html={post} />
          </div>
        </div>
      ))}
      <GlassRichTextEditor
        id="comment"
        aria-label="Comment"
        placeholder="Write a comment"
        value={text}
        onValueChange={setText}
        maxLength={280}
        rows={2}
        toolbar={
          <div className="flex items-center justify-between gap-2">
            <GlassButtonGroup aria-label="Comment tools">
              <GlassRichTextEditorTool tool="bold" />
              <GlassRichTextEditorTool tool="italic" />
              <GlassRichTextEditorTool tool="bullets" />
              <GlassRichTextEditorTool tool="link" />
              <Emoji />
            </GlassButtonGroup>
            <GlassButton
              disabled={!text}
              onClick={() => {
                setPosts([...posts.slice(-1), text])
                setText('')
              }}
            >
              Post
            </GlassButton>
          </div>
        }
      />
    </div>
  )
}
```

`toolbar` takes your own row: `GlassRichTextEditorTool` is one of the kit's tools, and `useGlassRichTextEditor` lets a button of yours write at the caret or run a tool. `toolbar={false}` leaves only the bubble and the shortcuts.

## API reference

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value` | `string` | — | The text as HTML (controlled). `''`: nothing is written. |
| `defaultValue` | `string` | `''` | The text at first, when the editor keeps it itself; a form's reset goes back to it. |
| `onValueChange` | `(value: string) => void` | — | Called with the new HTML on every change. |
| `variant` | `'glass' \| 'plain'` | `'glass'` | In Textarea's glass, or on the page itself with the tools staying at the top. |
| `size` | `'sm' \| 'md' \| 'lg'` | `'md'` | The text and its room, as Textarea's. |
| `rows` | `number` | `5` | The lines it has room for while empty. |
| `maxRows` | `number` | `14` | The lines it grows to; past them the text scrolls. On a `plain` page there is no end unless you give one. |
| `toolbar` | `ReactNode \| false` | — | Your own row of tools in place of the kit's, or none. |
| `bubble` | `boolean` | `true` | The tools for some words come up over them when they are selected; on a phone under them. |
| `maxLength` | `number` | — | The most letters it takes, a new line counted as one; how many there are is written under the text. |
| `placeholder` | `string` | — | What it says while it is empty. |
| `name / form` | `string` | — | Submits the HTML with the form under this name; a GlassField's `name` does it too. |
| `required` | `boolean` | `false` | The form is not sent while nothing is written. |
| `disabled` | `boolean` | `false` | Dimmed and not interactive, with its tools. |
| `readOnly` | `boolean` | `false` | It can be read, selected and copied, and not changed: no tools. To show a text on a page, use GlassRichText. |
| `surface` | `'hybrid' \| 'liquid' \| 'frosted'` | `'hybrid'` | Which glass is under the text, as on Textarea. |
| `labels` | `Partial<GlassRichTextEditorLabels>` | — | Every word it brings itself (names of the tools, the link's field, the count), for a page in another language. |
| `className` | `string` | — | On the whole of it: its width and its place. |
| `…` | `div props` | — | Everything else goes to the element that is written in: `id`, `aria-label`, `onKeyDown`, `onBlur`, `spellCheck`, `ref`… |
| `GlassRichTextEditorTool tool` | `GlassEditorTool` | — | `bold`, `italic`, `underline`, `strike`, `code`, `h1`, `h2`, `h3`, `bullets`, `numbers`, `quote`, `indent`, `outdent`, `link`, `undo` or `redo`. In a GlassButtonGroup in `toolbar`; its children take the place of the icon. |
| `useGlassRichTextEditor()` | `{ run, isOn, can, insertText, focus, length }` | — | For a button of your own in `toolbar`: does what a tool does, says whether one is on or possible, writes at the caret. |
| `GlassRichText html` | `string` | — | Shows such HTML on a page: only what the editor knows, whoever wrote it. |

## Accessibility

- The text is a multi-line `textbox` of real headings, lists and quotes. Name it with a GlassField's label or `aria-label`.
- The tools are one toolbar with one tab stop: arrow keys move along it, each says whether it is pressed and which keys do the same, and Escape goes back to the words. Alt+F10 goes from the text to the tools.
- Tab leaves the text, as in any field. ⌘] and ⌘[ (Ctrl on Windows) move an item one list in or out; Backspace at the start of a line takes off its list, its quote or its heading.
- ⌘K asks for the address of a link: Enter takes it, Escape leaves it as it was, and the focus returns to the text. What is no address shakes the field.
- The count is read out as the focus comes, and once more when there is no room left.
- With reduced motion the bubble only fades and the glass takes its new height at once. Without WebGL2 everything is plain and frosted.

Source: https://liquidglass.onemorethink.dev/docs/rich-text-editor

# GlassEmojiPicker

> Every emoji, in a pane that swells out of a button: write what you look for, or turn the pages. And six of them in one pill of glass, to answer a message with.

```tsx
import { useState } from 'react'

import { GlassEmojiPicker } from '@/components/liquid-glass/glass-emoji-picker'

const COLS = 13
const ROWS = 7

/** 1 around the middle of the grid, falling to 0 at its edge. */
const fade = (col: number, row: number) => {
  const distance = Math.hypot((col - (COLS - 1) / 2) / (COLS / 2), (row - (ROWS - 1) / 2) / (ROWS / 2))
  return Math.min(1, Math.max(0, (1 - distance) / 0.45))
}

// Press the plant: the pane swells out of its button. Write a word (`party`, `cat`, `+1`) and go down with the
// arrow keys, or scroll: the kinds at the foot follow. The hand beside the search is the skin tone. What you
// take stands first the next time. Behind it, only the Press demo's fine grid on the page's own colour, centred
// on the button: plain DOM, every cell draws its own top and left line, fainter towards the edge.
export default function Demo() {
  const [emoji, setEmoji] = useState('🌱')
  return (
    <div className="flex h-[33rem] w-full max-w-xl justify-center pt-10">
      <div className="relative isolate flex h-fit w-78 max-w-full items-center gap-3">
        <div aria-hidden className="absolute top-1/2 left-1/2 -z-10 grid -translate-x-1/2 -translate-y-1/2 grid-cols-[repeat(13,40px)]">
          {Array.from({ length: COLS * ROWS }, (_, i) => (
            <span key={i} className="relative size-10" style={{ opacity: fade(i % COLS, Math.floor(i / COLS)) }}>
              <span className="absolute inset-x-0 top-0 h-px bg-black/10 dark:bg-white/10" />
              <span className="absolute inset-y-0 left-0 w-px bg-black/10 dark:bg-white/10" />
            </span>
          ))}
        </div>
        <GlassEmojiPicker size="lg" aria-label="Icon of the project" onEmojiSelect={setEmoji}>
          {emoji}
        </GlassEmojiPicker>
        <div className="text-neutral-900 dark:text-white">
          <p className="text-[17px] leading-6 font-semibold">Harbour garden</p>
          <p className="text-[13px] leading-5 text-neutral-600 dark:text-neutral-400">Amara, Jonas and 9 others</p>
        </div>
      </div>
    </div>
  )
}
```

**Use it for**

- An emoji in a text, a message or a comment.
- A picture for a thing that has none: a project, a list, a channel.
- A quick answer to a message: `GlassReactionBar`.

**Not for**

- A score: use Rating.
- One of a few set pictures: use Radio Group or Listbox.

```bash
npx shadcn@4.24.1 add https://liquidglass.onemorethink.dev/r/emoji-picker.json
```

> The pane (its place, its focus, Escape, ARIA) is UI SDK's Popover, so Emoji Picker needs `@ui-sdk/core` and `@ui-sdk/react`; the search and the grid are the kit's own. The install command adds them at the exact version this was built on: UI SDK is in beta and its API may still change. The names of the emoji come with it, about 24 kB compressed; the emoji themselves are the visitor's system's, and one it cannot draw is not shown.

## Usage

```tsx
import { GlassEmojiPicker, GlassReactionBar } from '@/components/liquid-glass/glass-emoji-picker'

const [icon, setIcon] = useState('🌱')
const [mine, setMine] = useState<string | null>(null)

<GlassEmojiPicker aria-label="Icon of the project" onEmojiSelect={setIcon}>
  {icon}
</GlassEmojiPicker>

<GlassReactionBar value={mine} onValueChange={setMine} />
```

What is taken often stands first the next time. That, and the skin tone, are kept in the visitor's browser under `storageKey`; `null` keeps nothing. The search finds an emoji by its English name, by what people call it (`tada`, `+1`) and a flag by its country's two letters.

## Examples

### Reactions

```tsx
import { useState } from 'react'

import { GlassReactionBar } from '@/components/liquid-glass/glass-emoji-picker'

const COLS = 13
const ROWS = 7

/** 1 around the middle of the grid, falling to 0 at its edge. */
const fade = (col: number, row: number) => {
  const distance = Math.hypot((col - (COLS - 1) / 2) / (COLS / 2), (row - (ROWS - 1) / 2) / (ROWS / 2))
  return Math.min(1, Math.max(0, (1 - distance) / 0.45))
}

// Move along the pill: the emoji under the pointer swells and the others make room, as in a dock. Under a
// finger, slide and lift it where you want. The + has all the others. The same one again takes it back.
export default function Demo() {
  const [mine, setMine] = useState<string | null>('❤️')
  return (
    <div className="relative isolate flex h-[32rem] w-full max-w-xl justify-center pt-6">
      <div aria-hidden className="absolute top-32 left-1/2 -z-10 grid -translate-x-1/2 -translate-y-1/2 grid-cols-[repeat(13,40px)]">
        {Array.from({ length: COLS * ROWS }, (_, i) => (
          <span key={i} className="relative size-10" style={{ opacity: fade(i % COLS, Math.floor(i / COLS)) }}>
            <span className="absolute inset-x-0 top-0 h-px bg-black/10 dark:bg-white/10" />
            <span className="absolute inset-y-0 left-0 w-px bg-black/10 dark:bg-white/10" />
          </span>
        ))}
      </div>
      <div className="flex h-fit w-80 max-w-full flex-col items-start gap-3">
        <GlassReactionBar value={mine} onValueChange={setMine} />
        <div className="relative rounded-[20px] rounded-ss-md bg-white px-4 py-3 text-[15px] leading-5 text-neutral-900 dark:bg-neutral-800 dark:text-white">
          We got the flat by the harbour. Keys on Friday, and there is room for all of you.
          {mine && <span className="absolute end-3 -bottom-4 grid h-7 place-items-center rounded-full border border-black/10 bg-white px-2 text-sm dark:border-white/15 dark:bg-neutral-700">{mine}</span>}
        </div>
      </div>
    </div>
  )
}
```

The six together are as long as at rest: the one under the pointer grows, the others make room, and the glass holds still. Under a finger, slide along them and lift it over the one you want. One from the + takes the last place.

### The pane alone

```tsx
import { useState } from 'react'

import { GlassEmojiPanel } from '@/components/liquid-glass/glass-emoji-picker'

// The pane alone, in the page. Take a few: they are written over it, one after the other.
export default function Demo() {
  const [taken, setTaken] = useState<string[]>([])
  return (
    <div className="flex w-full flex-col items-center gap-4">
      <output className="h-8 text-2xl leading-8 text-neutral-900 dark:text-white">{taken.length ? taken.slice(-8).join(' ') : <span className="text-sm text-neutral-600 dark:text-neutral-400">Nothing taken yet</span>}</output>
      <GlassEmojiPanel onEmojiSelect={(emoji) => setTaken((before) => [...before, emoji])} />
    </div>
  )
}
```

GlassEmojiPanel is the same pane, always open in the page. To put the picker on a button of your own, in a toolbar say, use `asChild`; `closeOnSelect={false}` keeps it open for several.

## API reference

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `onEmojiSelect` | `(emoji: string, { name }) => void` | — | Called with the emoji that was taken, in the chosen skin tone, and its English name. |
| `tone / defaultTone / onToneChange` | `0 \| 1 \| 2 \| 3 \| 4 \| 5` | `0` | The skin tone: 0 is yellow, 1 to 5 from the lightest to the darkest. Yours to control, or only at first. |
| `storageKey` | `string \| null` | `'glass-emoji'` | Where the browser keeps what was taken and the skin tone; pickers with the same one share them. |
| `frequent` | `string[]` | — | What stands first until enough has been taken. |
| `labels` | `Partial<GlassEmojiLabels>` | — | Every word it brings itself, for a page in another language. The names and search words of the emoji are English. |
| `children` | `ReactNode` | — | What the button shows: the emoji that was chosen, say. Default a smiling face. |
| `asChild` | `boolean` | `false` | Puts the picker on your own button. The pane then comes in as a tooltip does. |
| `size` | `'sm' \| 'md' \| 'lg'` | `'md'` | The button: 32, 40 or 48 px. |
| `closeOnSelect` | `boolean` | `true` | Closes once an emoji is taken. |
| `open / defaultOpen / onOpenChange` | `boolean / boolean / (open) => void` | — | Whether the pane is open: yours to control, or only at first. |
| `side` | `'top' \| 'bottom'` | `'bottom'` | The side of the button it opens on; it takes the other one where there is no room. |
| `finalFocus` | `UI SDK Popover` | — | Where the focus goes as it closes (an element, a selector, a function). Default the button. |
| `disabled` | `boolean` | `false` | The button is dimmed and opens nothing. |
| `surface` | `'hybrid' \| 'liquid' \| 'frosted'` | `'hybrid'` | Which glass the button is made of. |
| `tempo` | `'default' \| 'quick'` | — | `quick`: it opens in 250 ms and shuts in 200. |
| `className` | `string` | — | On the button, or on the pane of GlassEmojiPanel: its size, its corners, its place. |
| `GlassReactionBar value / defaultValue / onValueChange` | `string \| null` | — | The emoji that is chosen; the same one pressed again gives `null`. |
| `GlassReactionBar emojis` | `string[]` | `👍 ❤️ 😂 😮 😢 🙏` | The ones it offers. |
| `GlassReactionBar more` | `boolean` | `true` | The + at the end, which opens the picker. |
| `GlassReactionBar size` | `'sm' \| 'md' \| 'lg'` | `'lg'` | 32, 40 or 48 px tall, as Button Group. |

## Accessibility

- The focus stays in the search field, a `combobox` with a grid. Down goes into the emoji; from there the arrow keys move through them, Home and End to the ends of a row (with ⌘ or Ctrl to the first and the last), Page Up and Page Down by what is in sight, and Enter takes one.
- Each is read by its name, and how many a search has found is announced. The first Escape empties the search, the second shuts the pane and the focus returns to the button.
- Only the rows in sight are on the page; the grid says how many there are and which one you are on.
- The reactions are one toolbar with one tab stop, each a button that says whether it is pressed. The one with the focus swells as the one under the pointer does.
- On a touch screen the pane opens without the keyboard: press the search for it.
- With reduced motion nothing swells or slides. Without WebGL2 the pane is frosted.

Source: https://liquidglass.onemorethink.dev/docs/emoji-picker

# GlassFileUpload

> A well of frosted glass for files. Carry one over it and the glass swells and leans after the pointer; let go, and the files stand under it as rows, each on its way by itself.

```tsx
import { GlassFileUpload } from '@/components/liquid-glass/glass-file-upload'

/** A flat picture where you would have a photo: the sea, a hill and the sun. */
const picture = (sky: string, sea: string, hill: string, sun: string) =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 80 80"><path fill="${sky}" d="M0 0h80v80H0z"/><circle cx="56" cy="26" r="9" fill="${sun}"/><path fill="${hill}" d="M0 58 26 30l20 22 10-9 24 21v16H0z"/><path fill="${sea}" d="M0 60h80v20H0z"/></svg>`
const file = (name: string, type: string, size: number, content = '') => new File([content.padEnd(size)], name, { type })

const papers = [
  file('Old harbour from the ferry.jpeg', 'image/svg+xml', 2_400_000, picture('#f6b38b', '#2f6f8f', '#7b4b3a', '#ffe08a')),
  file('Boarding passes, Ana and Mateo, Tbilisi to Lisbon.pdf', 'application/pdf', 312_000),
  file('Budget.xlsx', 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet', 48_000),
]

/** The server: it takes a few seconds, and loses the budget the first time. */
let lost = false
const send = (file: File, { signal, onProgress }: { signal: AbortSignal; onProgress: (share: number) => void }) =>
  new Promise<void>((done, fail) => {
    let share = 0
    const timer = setInterval(() => {
      share += 0.01 + Math.random() * 0.03
      if (share < 1 && !(file.name === 'Budget.xlsx' && !lost && share > 0.5)) return onProgress(share)
      clearInterval(timer)
      if (share >= 1) return done()
      lost = true
      fail('The connection was lost')
    }, 110)
    signal.addEventListener('abort', () => clearInterval(timer))
  })

// Carry files over the well: the glass swells and leans after the pointer, and its line runs. Let go,
// and they stand under it, each on its way. A long name is cut in the middle, so its ending is always
// there; × stops a file or takes it away, and Retry sends one that failed again.
// Press the well for the browser's own picker, or paste a picture while the focus is in it.
export default function Demo() {
  return <GlassFileUpload multiple accept="image/*,.pdf,.xlsx,.csv" maxSize={10_000_000} hint="Pictures, PDF and tables, up to 10 MB" upload={send} defaultValue={papers} locale="en" />
}
```

**Use it for**

- Files that go with something: papers for a booking, receipts, pictures of a flat.
- One picture of a person or a team (`variant="avatar"`).
- A place with no room for a well: a button and its rows (`variant="button"`).

**Not for**

- Choosing the part of a picture that shows: use Image Cropper, after this.
- Files that belong to a message: use Attachment.
- One long task with nothing to choose: use Progress.

```bash
npx shadcn@4.24.1 add https://liquidglass.onemorethink.dev/r/file-upload.json
```

> The behaviour (the picker, drops and pastes, the checks, the native input a form reads, the keys of the list and what a screen reader is told) comes from UI SDK's File Input, so File Upload needs `@ui-sdk/core` and `@ui-sdk/react`. The install command adds them at the exact version this was built on: UI SDK is in beta and its API may still change.

## Usage

```tsx
import { GlassFileUpload } from '@/components/liquid-glass/glass-file-upload'

const send = (file: File, { signal, onProgress }: { signal: AbortSignal; onProgress: (share: number) => void }) =>
  new Promise<string>((done, fail) => {
    const request = new XMLHttpRequest()
    request.upload.onprogress = (event) => onProgress(event.loaded / event.total)
    request.onload = () => (request.status < 300 ? done(request.responseText) : fail('The server did not take it'))
    request.onerror = () => fail('The connection was lost')
    signal.addEventListener('abort', () => request.abort())
    request.open('POST', '/files')
    request.send(file)
  })

<GlassFileUpload
  multiple
  accept="image/*,.pdf"
  maxSize={10_000_000}
  hint="Pictures and PDF, up to 10 MB"
  upload={send}
  onUploaded={(id, file) => add(id)}
/>
```

Three files are sent at a time and the rest wait. × stops one that is on its way (`signal`) or takes one away, and a file that failed has Retry; a string that `upload` rejects with is what its row says. Taking the whole of it off the page stops what is left. A file that does not go in is named under the well with the reason. The glass is Input's, so a well and a field stand in one form as one material.

## Examples

### In a form

```tsx
import { GlassField, GlassFieldError, GlassFieldHint, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { GlassFileUpload } from '@/components/liquid-glass/glass-file-upload'
import { GlassForm, GlassFormMessage, GlassFormSubmit } from '@/components/liquid-glass/glass-form'

// Without `upload` the files go with the form, under the field's name. Press Send with none: the
// field shakes and says so. Three at most, each up to 2 MB: what does not fit is named under the well
// with the reason, and what does goes in all the same. `size="sm"` is the well as one row.
export default function Demo() {
  return (
    <GlassForm
      className="max-w-96"
      onSubmit={async ({ papers }: { papers: File | File[] }) => {
        // Here they are, with every other value of the form: `papers` is a File, or an array of them.
        await new Promise((done) => setTimeout(done, 400 * [papers].flat().length))
      }}
    >
      <GlassField name="papers">
        <GlassFieldLabel>Papers for the guide</GlassFieldLabel>
        <GlassFileUpload size="sm" multiple required accept=".pdf,image/*" maxFiles={3} maxSize={2_000_000} hint="PDF or pictures, up to 2 MB" className="w-full" />
        <GlassFieldHint>Passports, insurance, the booking: three at most.</GlassFieldHint>
        <GlassFieldError match="valueMissing">Add one paper at least.</GlassFieldError>
      </GlassField>
      <div className="flex items-center gap-4">
        <GlassFormMessage sent="Sent. Kofi has them now." className="ps-4" />
        <GlassFormSubmit className="ms-auto">Send</GlassFormSubmit>
      </div>
    </GlassForm>
  )
}
```

Without `upload` the files go with the form, as a file input's do: under `name`, or the name of the Field around it. `required`, the Field's label and its errors work as with any field. Give it one or the other: with both, each file is sent twice.

### One picture

```tsx
import { GlassFileUpload } from '@/components/liquid-glass/glass-file-upload'

/** A flat portrait: hair, skin and shirt on one colour. Yours is a photo. */
const portrait = `data:image/svg+xml,${encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 80 80"><path fill="#f2c14e" d="M0 0h80v80H0z"/><path fill="#3b2417" d="M22 36c0-16 8-23 18-23s18 7 18 23v24H22z"/><path fill="#f1c9a5" d="M33 46h14v14H33z"/><ellipse cx="40" cy="36" rx="13" ry="15.5" fill="#f1c9a5"/><path fill="#3b2417" d="M26 34c0-12 6-18 14-18s14 6 14 18c-4-2-6-6-7-9-5 4-14 5-21 9z"/><path fill="#2f6f8f" d="M12 80c1-14 11-22 21-23 3 4 11 4 14 0 10 1 20 9 21 23z"/></svg>',
)}`

/** The server: it takes two seconds. */
const send = (_: File, { signal, onProgress }: { signal: AbortSignal; onProgress: (share: number) => void }) =>
  new Promise<void>((done) => {
    let share = 0
    const timer = setInterval(() => {
      share += 0.05
      if (share < 1) return onProgress(share)
      clearInterval(timer)
      done()
    }, 100)
    signal.addEventListener('abort', () => clearInterval(timer))
  })

// One picture in a round well. Press it, or drop a picture on it: it takes the place of the one there
// is, and the rim of its glass fills while it is sent. × gives the old one back.
// The other has none yet.
export default function Demo() {
  return (
    <div className="flex flex-wrap items-start justify-center gap-x-6 gap-y-10">
      <GlassFileUpload variant="avatar" size="lg" src={portrait} hint="Ana Beridze, guide" maxSize={5_000_000} upload={send}>
        Change Ana's picture
      </GlassFileUpload>
      <GlassFileUpload variant="avatar" size="lg" hint="A picture of the boat, up to 5 MB" maxSize={5_000_000} upload={send}>
        Choose a picture of the boat
      </GlassFileUpload>
    </div>
  )
}
```

`src` is the picture there is now. A new one stands in its place at once, and the rim of the glass fills while it is sent. To have the part of it chosen first, open an Image Cropper from `onValueChange`: its page shows how.

### A button alone

```tsx
import { GlassFileUpload } from '@/components/liquid-glass/glass-file-upload'

const receipt = new File([''.padEnd(84_000)], 'Fish house, 8 May.pdf', { type: 'application/pdf' })

// Where there is no room for a well: `variant="button"` is a GlassButton and the rows under it. Files
// can be dropped on it and pasted all the same.
export default function Demo() {
  return (
    <section className="w-full max-w-sm">
      <h3 className="text-[17px] leading-6 font-semibold text-neutral-900 dark:text-white">Dinner in Batumi</h3>
      <p className="mt-0.5 mb-4 text-sm leading-5 text-neutral-600 dark:text-neutral-400">Shared by Mateo, Yuki and Ana. 186 GEL</p>
      <GlassFileUpload variant="button" multiple accept="image/*,.pdf" hint="Receipts, up to 5 MB" maxSize={5_000_000} defaultValue={[receipt]} locale="en" className="w-full" />
    </section>
  )
}
```

`list={false}` leaves the rows out, for a list of your own. Its parts are in `glass-file.tsx`, and they take a File or what your server knows of one:

```tsx
import { GlassFileName, GlassFileThumb, formatFileSize } from '@/components/liquid-glass/glass-file'

<li className="flex items-center gap-3">
  <GlassFileThumb file={{ name: ticket.name }} src={ticket.picture} />
  <div className="min-w-0">
    <GlassFileName name={ticket.name} />
    <span>{formatFileSize(ticket.size)}</span>
  </div>
</li>
```

## API reference

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `upload` | `(file: File, { signal, onProgress }) => Promise<Result>` | — | Sends one file. Tell `onProgress` how far it is (0 to 1), stop when `signal` aborts, and settle when the file is there. A string it rejects with is the row's message. |
| `onUploaded` | `(result: Result, file: File) => void` | — | Runs with what `upload` returned, once a file is there. |
| `accept` | `string \| string[]` | — | What goes in, as the native attribute: `image/*`, `.pdf`. An `avatar` takes pictures by default. |
| `multiple` | `boolean` | `false` | More than one file. Without it a new one takes the place of the last. |
| `maxFiles` | `number` | — | How many in all. |
| `minSize / maxSize` | `number` | — | The smallest and the largest file, in bytes. |
| `validate` | `(file: File) => string \| null` | — | A check of your own: what it returns is the reason the file is left out, written after its name. |
| `value / defaultValue / onValueChange` | `File[]` | — | The files, when they are yours to keep, or the first ones; and the change, with what came and what went (`details.added`, `details.removed`). |
| `name` | `string` | — | The form sends the files under this name. |
| `variant` | `'well' \| 'button' \| 'avatar'` | `'well'` | A well, a Button alone, or a round well for one picture. |
| `size` | `'sm' \| 'md' \| 'lg'` | `'md'` | A well of 64 px (one row), 160 or 224; a button of 32, 40 or 48; a picture of 64, 96 or 128. |
| `children` | `ReactNode` | `'Drop files here, or choose them'` | What it says; `Choose files` where there is no mouse to drop with. On an `avatar` only a screen reader says it. |
| `hint` | `ReactNode` | — | A quiet line under it: what may go in. |
| `icon` | `ReactNode` | — | An icon of yours in place of the arrow, or of the camera. |
| `src` | `string` | — | `avatar`: the picture there is now. |
| `list` | `boolean` | `true` | Show the files as rows. |
| `dropTarget` | `'element' \| 'document'` | `'element'` | Where drops are taken: on the component, or anywhere on the page. |
| `pasteTarget` | `'document' \| string \| Element` | — | Where else pastes are taken; while the focus is in it they always are. |
| `shake` | `boolean` | `true` | Shake as Input does when a required file is missing or one cannot go in. |
| `surface` | `'hybrid' \| 'liquid' \| 'frosted'` | `'hybrid'` | Which glass, as on Input. Without it, the nearest `GlassSurfaceProvider` decides. |
| `locale` | `string` | — | The language of sizes and percentages. Default: the page's (`<html lang>`). |
| `dropLabel / refuseLabel` | `string` | `'Let go to add' / 'This cannot go here'` | What the well says while files are over it. |
| `rejectLabel` | `(file: File, reason: string) => string` | — | Why a file was left out, in your words. `reason` is `file-type`, `file-too-large`, `file-too-small`, `too-many-files` or what `validate` returned. |
| `rejectedLabel / closeLabel` | `(count: number) => string / string` | `'3 files were left out' / 'Close'` | The heading over several of those, and the button that closes them. |
| `waitingLabel / uploadingLabel / uploadedLabel / failedLabel` | `string` | `'Waiting' / 'Uploading' / 'Uploaded' / 'Could not be uploaded'` | How a file stands, on its row and for a screen reader. |
| `retryLabel / cancelLabel / removeLabel` | `string` | `'Retry' / 'Cancel' / 'Remove'` | A row's buttons. A screen reader says the file's name after them. |
| `className` | `string` | — | On the whole of it: its width (24rem by default). |
| `wellClassName` | `string` | — | On the glass: its height (`h-64`) and its corners (`rounded-*`). |
| `…` | `UI SDK File Input` | — | `required`, `disabled`, `directory`, `capture`, `form`, `onReject`, `announcement`, `controller`… |
| `GlassFileThumb file / src` | `{ name, type? } / string` | — | The picture that a file is, or the mark of its kind in the kind's colour. `src` is a picture from your server. Its size is a class (`size-16`; 40 px by default). |
| `GlassFileName name` | `string` | — | A name on one line, cut in its middle where there is no room, so its ending always shows. |

## Accessibility

- The whole well is one button: Tab reaches it, Enter and Space open the picker. Dropping is never the only way in.
- The rows are a list with one tab stop: the arrow keys, Home and End move along it, Delete or Backspace takes a file away, and Tab goes on to that row's buttons. When a row goes, the focus is on the next one.
- A screen reader hears how many files came and how many were left out, why, and when each one is there or has failed. Every bar is a `progressbar` named after its file.
- With reduced motion the glass stays where it is and the rows fade in; without WebGL2 it is a plain frosted well.

Source: https://liquidglass.onemorethink.dev/docs/file-upload

# GlassSignaturePad

> A name written by hand, on a sheet of frosted glass with a line to sign on. The ink is thick where the hand is slow and thin where it is quick.

```tsx
import { GlassSignaturePad } from '@/components/liquid-glass/glass-signature-pad'

const COLS = 13
const ROWS = 7

/** 1 around the middle of the grid, falling to 0 at its edge. */
const fade = (col: number, row: number) => {
  const distance = Math.hypot((col - (COLS - 1) / 2) / (COLS / 2), (row - (ROWS - 1) / 2) / (ROWS / 2))
  return Math.min(1, Math.max(0, (1 - distance) / 0.45))
}

// Sign on the line: slow, the ink is thick, and quick, it is thin. Undo runs the last stroke backwards, and
// Clear all of them. Or press “Type instead” and write your name.
// Behind it, only the Press demo's fine grid on the page's own colour: plain DOM, every cell draws its own
// top and left line, fainter towards the edge.
export default function Demo() {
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
      <GlassSignaturePad aria-label="Your signature" />
    </div>
  )
}
```

**Use it for**

- A signature that goes with something: a contract, a delivery, a consent.
- Showing one that was given before, at any size (`readOnly`).

**Not for**

- Agreeing, where no signature is needed: use Checkbox, or Slide to Confirm.
- A name for its own sake: use Input.
- A picture of a paper that is signed already: use File Upload.

```bash
npx shadcn@4.24.1 add https://liquidglass.onemorethink.dev/r/signature-pad.json
```

> The Field around it (its label, its errors, whether it is off) is UI SDK's, so Signature Pad needs `@ui-sdk/core` and `@ui-sdk/react`. The install command adds them at the exact version this was built on: UI SDK is in beta and its API may still change. The ink is its own: no drawing library is used.

## Usage

```tsx
import { GlassSignaturePad, signatureToPng, type GlassSignature } from '@/components/liquid-glass/glass-signature-pad'

// In a form: a PNG in a data URL, under this name.
<GlassSignaturePad name="signature" required />

// Or yours to keep, and to make into a picture when you need one.
const [signature, setSignature] = useState<GlassSignature | null>(null)

<GlassSignaturePad value={signature} onValueChange={setSignature} className="h-52 w-full" />
<button onClick={() => send(signatureToPng(signature))}>Send</button>
```

Sign with a finger, a pen or a mouse. The width of the line follows the speed of the hand, and the pressure of a pen that knows it; between its points it is drawn as curves, so it has no corners. ⌘ or Ctrl with Z does what Undo does. “Type instead” is for whoever cannot draw or has only a keyboard: the name is written in a script the system has, and what was drawn is there again on the way back.

## Examples

### In a form

```tsx
import { useState } from 'react'

import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassField, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { GlassInputError } from '@/components/liquid-glass/glass-input'
import { GlassSignaturePad } from '@/components/liquid-glass/glass-signature-pad'

// A receipt for a parcel. Send it unsigned: the field shakes and says what is missing. Sign, and send it again:
// what the form gets under `signature` is the picture you see then, black, cut to the ink and twice its size.
export default function Demo() {
  const [picture, setPicture] = useState<string | null>(null)
  return (
    <form
      className="flex min-h-[24rem] w-96 max-w-full flex-col gap-4 text-neutral-900 dark:text-white"
      onReset={() => setPicture(null)}
      onSubmit={(event) => {
        event.preventDefault()
        setPicture(String(new FormData(event.currentTarget).get('signature')))
      }}
    >
      <GlassField name="signature">
        <GlassFieldLabel>Received by</GlassFieldLabel>
        <GlassSignaturePad required className="w-full" />
        <GlassInputError match="valueMissing">Sign on the line first.</GlassInputError>
      </GlassField>
      <div className="mt-6 flex h-12 items-center justify-between gap-4">
        {picture ? <img src={picture} alt="The signature that was sent" className="h-12 min-w-0 object-contain dark:invert" /> : <span className="text-sm text-neutral-600 dark:text-neutral-400">Parcel 4134, one box</span>}
        <div className="flex gap-2">
          {picture && <GlassButton type="reset">Again</GlassButton>}
          <GlassButton type="submit" material="tinted" className="bg-[#007AFF] text-white dark:bg-[#0A84FF]">
            Send
          </GlassButton>
        </div>
      </div>
    </form>
  )
}
```

In a Field it has a label and errors, as every field has, and the form gets it under the Field's name. The picture is cut to the ink, on nothing, and twice the size it had on the screen. The ink on a dark page is white; in the picture it is always black.

### Kept, and shown again

```tsx
import { useState } from 'react'

import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassSignaturePad, signatureToPng, signatureToSvg, type GlassSignature } from '@/components/liquid-glass/glass-signature-pad'

/** Hands the browser a file to save. */
const save = (name: string, address: string) => Object.assign(document.createElement('a'), { download: name, href: address }).click()

// What you get is data, not a picture: sign on the large pad and the small one shows the same signature, on its
// own line. Undo there follows too. PNG and SVG are made from it when you ask, black, and cut to the ink.
export default function Demo() {
  const [signature, setSignature] = useState<GlassSignature | null>({ text: 'Lucía Ortega' })
  return (
    <div className="flex w-full max-w-2xl flex-col items-center gap-6">
      <GlassSignaturePad aria-label="Signature of the tenant" value={signature} onValueChange={setSignature} className="h-52 w-[28rem] max-w-full" />
      <div className="flex max-w-full flex-wrap items-center justify-center gap-4">
        <GlassSignaturePad readOnly aria-label="The same, on the contract" value={signature} className="h-32 w-56" />
        <div className="flex gap-2">
          <GlassButton disabled={!signature} onClick={() => save('signature.png', signatureToPng(signature, { scale: 3 }))}>
            PNG
          </GlassButton>
          <GlassButton disabled={!signature} onClick={() => save('signature.svg', `data:image/svg+xml,${encodeURIComponent(signatureToSvg(signature))}`)}>
            SVG
          </GlassButton>
        </div>
      </div>
    </div>
  )
}
```

The value is plain data: the strokes and the size of the pad they were drawn on, or the typed name. A pad of another size shows it on its own line, smaller where it has to be, and so does this one when the window changes. `signatureToSvg` gives one path that stays sharp at any size; a typed name is a text in it, so for its very letters take `signatureToPng`.

## API reference

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value / defaultValue / onValueChange` | `GlassSignature \| null` | `null` | The signature: `{ width, height, strokes }`, or `{ text }` for a typed name. You are told after each stroke, letter, Undo and Clear. |
| `name` | `string` | — | The form gets it under this name, as a PNG in a data URL. By default the name of the Field around it. |
| `form` | `string` | — | The id of a form elsewhere on the page. |
| `required` | `boolean` | `false` | The form is not sent without it. |
| `disabled` | `boolean` | `false` | Nothing can be done with it, and it is not sent. |
| `readOnly` | `boolean` | `false` | It is shown and not changed: no buttons, and no × on the line. |
| `typing` | `boolean` | `true` | Whether a name can be typed in place of drawing. Without it, whoever cannot draw needs another way to sign. |
| `surface` | `'hybrid' \| 'liquid' \| 'frosted'` | `'hybrid'` | Which glass the sheet is. |
| `labels` | `Partial<GlassSignaturePadLabels>` | — | Its own words in your language: `pad`, `hint`, `signed`, `unsigned`, `undo`, `clear`, `type`, `draw`, `name`. |
| `className` | `string` | — | On the sheet: its width (24rem by default), its height (`h-*`, 12rem), its corners (`rounded-*`). |
| `signatureToPng` | `(signature, { scale, color, background }?) => string` | `2, #000000, —` | A PNG in a data URL, cut to the ink; an empty text without one. In the browser only. |
| `signatureToSvg` | `(signature, { color }?) => string` | `#000000` | The same as an SVG. In the browser only. |

## Accessibility

- Nobody has to draw: “Type instead” comes first with Tab and leads to a text field, and either way the form gets a picture.
- The pad is a group with the name of its Field or your `aria-label`, and says whether it is signed.
- Undo and Clear are there only while there is something to take away; when they go, the focus stays on the pad.
- A finger on the sheet draws and does not scroll the page: leave room beside it on a phone.
- With reduced motion, and without WebGL2, strokes are gone at once; without WebGL2 the sheet is a plain frosted one.

Source: https://liquidglass.onemorethink.dev/docs/signature-pad

# GlassImageCropper

> A picture moved and zoomed under a frame of clear glass. What lies outside the frame goes dark and out of focus; what lies in it is the file you get.

```tsx
import { GlassImageCropper } from '@/components/liquid-glass/glass-image-cropper'

/** A flat picture where you would have a photo: a bay in the evening, 1600 by 1200. */
const bay = `data:image/svg+xml,${encodeURIComponent(
  `<svg xmlns="http://www.w3.org/2000/svg" width="1600" height="1200" viewBox="0 0 160 120"><path fill="#f6b38b" d="M0 0h160v120H0z"/><path fill="#f9cba0" d="M0 34h160v40H0z"/><circle cx="112" cy="40" r="13" fill="#fff1c9"/><path fill="#b0607a" d="M0 66 26 40l18 17 20-24 30 33 22-15 44 22v20H0z"/><path fill="#7b3f5e" d="M0 78 20 62l24 14 28-18 26 20z"/><path fill="#2f6f8f" d="M0 74h160v46H0z"/><path fill="#3f86a6" d="M0 82h160v5H0zm0 14h160v4H0z"/><path fill="#fff1c9" d="M96 78h32v2H96zm5 6h22v2h-22zm-3 7h28v2H98z"/><path fill="#fdf6ea" d="M52 56v32h20C70 74 62 62 52 56zM49 64v24H36c1-10 6-19 13-24z"/><path fill="#c8402f" d="M32 91h46c-3 7-8 9-12 9H42c-5 0-9-4-10-9z"/><path fill="#fff" d="M10 70h6v6h-6zm9-3h5v9h-5zm8 4h6v5h-6z"/><path fill="#c8402f" d="m9 70 4-4 4 4zm9-3 3.500-4 3.500 4zm8 4 4-3 4 3z"/></svg>`,
)}`

// Drag the picture under the frame, and past its edge: it gives, and comes back when it is let go. The
// wheel, two fingers or the slider zoom it, and a grid of thirds is there while it moves. Pull a side of
// the frame: once it is let go it fills the stage again. The two buttons turn and mirror the picture.
export default function Demo() {
  return <GlassImageCropper src={bay} alt="A boat in a bay, in the evening" />
}
```

**Use it for**

- A picture that has to fit a place: an avatar, a cover, a card.
- Straight after File Upload, before the picture is sent.

**Not for**

- Taking the file into the page: use File Upload.
- Looking at a picture closely: use Lightbox.

```bash
npx shadcn@4.24.1 add https://liquidglass.onemorethink.dev/r/image-cropper.json
```

> The state (the crop, in the picture's own pixels), the keys and the ARIA come from UI SDK's Image Cropper, so Image Cropper needs `@ui-sdk/core` and `@ui-sdk/react`. The install command adds them at the exact version this was built on: UI SDK is in beta, this part of it is marked experimental, and its API may still change.

## Usage

```tsx
import { GlassImageCropper, type GlassImageCropperHandle } from '@/components/liquid-glass/glass-image-cropper'

const cropper = useRef<GlassImageCropperHandle>(null)

<GlassImageCropper ref={cropper} src={file} alt="Your picture" aspect={1} shape="round" />
<GlassButton
  onClick={async () => {
    const picture = await cropper.current?.getCropped({ type: 'image/webp', quality: 0.9, width: 512 })
    if (picture) await send(picture)
  }}
>
  Save
</GlassButton>
```

Drag the picture, zoom it with the wheel, two fingers or the slider, and turn or mirror it with the two buttons. Past its edge it follows you less and less, up to half a frame, and comes back when it is let go, so the frame is never left empty. A grid of thirds is there while something moves. `src` is a File as File Upload hands it over, or an address; a picture from another site has to allow it to be read (CORS), or no browser lets it be cut.

## Examples

### The frame's shape

```tsx
import { useEffect, useRef, useState } from 'react'

import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassImageCropper, type GlassImageCropperHandle } from '@/components/liquid-glass/glass-image-cropper'
import { GlassTabs } from '@/components/liquid-glass/glass-tabs'

/** A flat picture where you would have a photo: a street with three houses, 1600 by 1200. */
const street = `data:image/svg+xml,${encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" width="1600" height="1200" viewBox="0 0 160 120"><path fill="#a9d6e5" d="M0 0h160v120H0z"/><path fill="#fdf6ea" d="M18 22a8 8 0 0 1 15-3 6 6 0 0 1 9 5 5 5 0 0 1-2 9H16a6 6 0 0 1 2-11zm96-8a7 7 0 0 1 13-2 6 6 0 0 1 8 5 4 4 0 0 1-1 8h-22a5 5 0 0 1 2-11z"/><path fill="#d9a441" d="M8 52h44v52H8z"/><path fill="#c8553d" d="M52 40h50v64H52z"/><path fill="#588b8b" d="M102 48h46v56h-46z"/><path fill="#8a5a1c" d="m4 52 26-16 26 16z"/><path fill="#7d2f20" d="M48 40h58v5H48z"/><path fill="#2f5454" d="m98 48 27-14 27 14z"/><path fill="#fdf6ea" d="M16 60h10v13H16zm18 0h10v13H34zm26-9h9v12h-9zm17 0h9v12h-9zm17 0h5v12h-5zM60 70h9v12h-9zm34 0h5v12h-5zM110 56h10v13h-10zm20 0h10v13h-10z"/><path fill="#3a2417" d="M25 84h12v20H25zm50-14h13v34H75zm43 14h14v20h-14z"/><path fill="#6b7f5a" d="M0 104h160v16H0z"/><path fill="#8fa678" d="M0 104h160v3H0z"/></svg>',
)}`

const frames = [
  { value: 'free', label: 'Free' },
  { value: '1', label: '1:1' },
  { value: '4/3', label: '4:3' },
  { value: '16/9', label: '16:9' },
] as const
type Frame = (typeof frames)[number]['value']
const aspect = { free: 'free', '1': 1, '4/3': 4 / 3, '16/9': 16 / 9 } as const

// Another shape, and the frame goes over to it with the picture in it. Cut writes what is in the frame
// as a file of its own, 800 px wide here, and it stands beside the button.
export default function Demo() {
  const cropper = useRef<GlassImageCropperHandle>(null)
  const [frame, setFrame] = useState<Frame>('16/9')
  const [cut, setCut] = useState<{ url: string; size: string }>()
  useEffect(() => () => void (cut && URL.revokeObjectURL(cut.url)), [cut])
  return (
    <div className="flex w-96 max-w-full flex-col items-center gap-5">
      <GlassTabs aria-label="Frame" options={frames} value={frame} onValueChange={setFrame} />
      <GlassImageCropper ref={cropper} src={street} alt="A street with three houses" aspect={aspect[frame]} className="w-full" />
      <div className="flex h-14 items-center gap-4">
        <GlassButton
          onClick={async () => {
            const file = await cropper.current?.getCropped({ type: 'image/jpeg', quality: 0.9, width: 800 })
            if (file) setCut({ url: URL.createObjectURL(file), size: `${Math.round(file.size / 1000)} kB` })
          }}
        >
          Cut
        </GlassButton>
        {cut && (
          <>
            <img src={cut.url} alt="What was in the frame" className="h-14 max-w-32 rounded-lg object-contain" />
            <span className="text-sm text-neutral-600 dark:text-neutral-400">{cut.size}</span>
          </>
        )}
      </div>
    </div>
  )
}
```

`aspect` is the frame's width over its height. With `free` its sides and corners can be pulled; let go, and the frame fills the stage again with the same part of the picture in it. `getCropped` writes a file of its own, as wide as you ask.

### An avatar, in a Dialog

```tsx
import { useRef, useState } from 'react'

import { GlassDialog, GlassDialogClose, GlassDialogContent, GlassDialogFooter, GlassDialogTitle, GlassDialogTrigger } from '@/components/liquid-glass/glass-dialog'
import { GlassFileUpload } from '@/components/liquid-glass/glass-file-upload'
import { GlassImageCropper, type GlassImageCropperHandle } from '@/components/liquid-glass/glass-image-cropper'

/** A flat portrait where you would have a photo: a guide on a hill, 1200 by 900. */
const portrait = `data:image/svg+xml,${encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="900" viewBox="0 0 120 90"><path fill="#f2c14e" d="M0 0h120v90H0z"/><path fill="#e0a93b" d="M0 60 34 34l24 18 26-26 36 30v34H0z"/><path fill="#7a9e7e" d="M0 74c30-10 80-12 120-2v18H0z"/><path fill="#3b2417" d="M64 40c0-11 5-16 12-16s13 5 13 16v17H64z"/><path fill="#f1c9a5" d="M71 47h10v10H71z"/><ellipse cx="76.500" cy="40" rx="9" ry="11" fill="#f1c9a5"/><path fill="#3b2417" d="M67 39c0-9 4-13 10-13s10 4 10 13c-3-1-5-4-5-6-4 3-10 3-15 6z"/><path fill="#2f6f8f" d="M56 90c0-20 6-31 15-33 2 3 8 3 10 0 10 2 16 13 16 33z"/></svg>',
)}`

// Choose a picture, or drop one on the round well: the dialog opens with it, and what you save is what
// was in the frame. × puts the first one back. Without a picture of your own, press Crop.
// UI SDK keeps the dialog open while `action` cuts the picture.
export default function Demo() {
  const cropper = useRef<GlassImageCropperHandle>(null)
  const [open, setOpen] = useState(false)
  const [source, setSource] = useState<string | File>(portrait)
  const [picture, setPicture] = useState<File[]>([])
  return (
    <div className="flex flex-col items-center gap-5">
      <GlassFileUpload
        variant="avatar"
        size="lg"
        src={portrait}
        value={picture}
        onValueChange={([file]) => {
          setSource(file ?? portrait)
          if (file) setOpen(true)
          else setPicture([])
        }}
      >
        Change your picture
      </GlassFileUpload>
      <GlassDialog open={open} onOpenChange={setOpen}>
        <GlassDialogTrigger>Crop</GlassDialogTrigger>
        <GlassDialogContent>
          <GlassDialogTitle>Your Picture</GlassDialogTitle>
          {/* As far from the pane's edge as its buttons are, and corners that run along the pane's. */}
          <GlassImageCropper ref={cropper} src={source} shape="round" minWidth={128} className="-mx-2 w-auto" stageClassName="rounded-[24px]" />
          <GlassDialogFooter>
            <GlassDialogClose>Cancel</GlassDialogClose>
            <GlassDialogClose
              variant="solid"
              action={async () => {
                const file = await cropper.current?.getCropped({ type: 'image/webp', width: 512 })
                if (file) setPicture([file])
              }}
            >
              Save
            </GlassDialogClose>
          </GlassDialogFooter>
        </GlassDialogContent>
      </GlassDialog>
    </div>
  )
}
```

File Upload hands over the picture, the Dialog opens with it, and Save keeps the dialog open until the file is written. The slider and the buttons lie on the stage, over the picture, so nothing of glass lies on the glass of the pane.

## API reference

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `src` | `string \| Blob` | — | The picture: a File, a Blob or an address. |
| `alt` | `string` | — | What it shows, for a screen reader. |
| `aspect` | `number \| 'free'` | `'free'` | The frame's width over its height (`1`, `4 / 3`, `16 / 9`), or `free`. A round one is always 1. |
| `shape` | `'rect' \| 'round'` | `'rect'` | `round` for an avatar. |
| `ref getCropped` | `({ type?, quality?, width? }) => Promise<File>` | — | What is in the frame, as a file: `type` is `image/png` by default, `width` as many pixels as the picture has there. A round one is clear at its corners, except as a JPEG, which keeps the square. |
| `crop / defaultCrop` | `{ x, y, width, height, rotation?, flipX?, flipY? }` | — | The crop in the picture's own pixels, when it is yours to keep, or the one it starts with. Default: as much of the picture as the frame can hold. |
| `onCropChange` | `(crop, details) => void` | — | Runs with the crop on every step it changes by, and once the picture is there. |
| `maxZoom` | `number` | `4` | How far it zooms in: 1 is the most of the picture that the frame can hold. |
| `minWidth` | `number` | `1` | The fewest pixels of the picture that may fill the frame's width, so a small one is not blown up. |
| `controls` | `boolean` | `true` | The slider and the two buttons at the foot of the stage. |
| `controller` | `ImageCropperController` | — | From `createImageCropperController()`: `rotate`, `flip`, `setZoom`, `setCrop` and `getCrop` from anywhere, for controls of your own. |
| `disabled` | `boolean` | `false` | Nothing can be changed. |
| `cropLabel / zoomLabel / rotateLabel / flipLabel` | `string` | `'Crop' / 'Zoom' / 'Rotate' / 'Flip'` | What a screen reader says for the frame, the slider and the two buttons. |
| `edgeLabel` | `(edge: 'top' \| 'right' \| 'bottom' \| 'left') => string` | — | The same for the sides of a free frame. Default `Top edge`… |
| `positionLabel` | `(crop) => string` | — | What it says of where the frame is. Default `600 by 600 pixels, at 120, 40`. |
| `loadingLabel / errorLabel` | `string` | `'Loading' / 'This picture cannot be shown'` | While the picture is on its way, and in place of one that cannot be shown. |
| `className` | `string` | — | On the whole of it: its width (24rem by default). |
| `stageClassName` | `string` | — | On the stage: its height (`aspect-square` by default, or `h-80`, `aspect-video`) and its corners (`rounded-*`). |

## Accessibility

- The frame is a slider named `Crop`: the arrow keys move the picture under it (with Shift ten times as far), + and − zoom, R turns, Shift and R turns back. It says how large the crop is and where.
- Each side of a free frame is a slider of its own, moved by the arrow keys; the corners are only a shortcut for the pointer.
- Escape in the middle of a drag puts everything back, and leaves the dialog around it open.
- With reduced motion everything is in its new place at once; without WebGL2 the frame is a plain pale rim.

Source: https://liquidglass.onemorethink.dev/docs/image-cropper

# GlassDialog

> A pane of glass that rises over the whole page: the page dims and waits, the pane comes up in the middle of the screen in Card's frosted glass, a little past its size, then settled, and keeps the focus until it is closed.

```tsx
import { HugeiconsIcon } from '@hugeicons/react'
import { PencilIcon } from '@hugeicons/core-free-icons'
import { useState } from 'react'

import { GlassDialog, GlassDialogClose, GlassDialogContent, GlassDialogDescription, GlassDialogFooter, GlassDialogTitle, GlassDialogTrigger } from '@/components/liquid-glass/glass-dialog'

const COLS = 13
const ROWS = 7

/** 1 around the middle of the grid, falling to 0 at its edge. */
const fade = (col: number, row: number) => {
  const distance = Math.hypot((col - (COLS - 1) / 2) / (COLS / 2), (row - (ROWS - 1) / 2) / (ROWS / 2))
  return Math.min(1, Math.max(0, (1 - distance) / 0.45))
}

// Press it: the page dims and a pane of glass rises in the middle of the screen, a little past
// its size, then settled. Focus lands in the field with the name selected; Enter saves, and
// Escape, Cancel or a press outside closes it and gives focus back to the button.
// The field is a capsule, in line with the buttons under it.
// Behind the button, only the Press demo's fine grid on the page's own colour, centred on it:
// plain DOM, every cell draws its own top and left line, fainter towards the edge.
export default function Demo() {
  const [name, setName] = useState('Spring launch')
  return (
    <div className="relative isolate flex h-[22rem] w-full max-w-xl items-center justify-center">
      <div aria-hidden className="absolute top-1/2 left-1/2 -z-10 grid -translate-x-1/2 -translate-y-1/2 grid-cols-[repeat(13,40px)]">
        {Array.from({ length: COLS * ROWS }, (_, i) => (
          <span key={i} className="relative size-10" style={{ opacity: fade(i % COLS, Math.floor(i / COLS)) }}>
            <span className="absolute inset-x-0 top-0 h-px bg-black/10 dark:bg-white/10" />
            <span className="absolute inset-y-0 left-0 w-px bg-black/10 dark:bg-white/10" />
          </span>
        ))}
      </div>
      <GlassDialog>
        <GlassDialogTrigger size="lg" icon={<HugeiconsIcon icon={PencilIcon} />} iconPosition="start">
          {name}
        </GlassDialogTrigger>
        <GlassDialogContent>
          <GlassDialogTitle>Rename Board</GlassDialogTitle>
          <GlassDialogDescription>Everyone on the team will see the new name.</GlassDialogDescription>
          {/* A form with method="dialog" closes the dialog when it is submitted, and only if it is valid. */}
          <form method="dialog" className="flex flex-col gap-4" onSubmit={(event) => setName(String(new FormData(event.currentTarget).get('name')).trim())}>
            <input
              name="name"
              aria-label="Board name"
              defaultValue={name}
              required
              autoComplete="off"
              className="-mx-2 h-12 rounded-full bg-current/8 px-5 outline-none placeholder:opacity-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3291FF]"
            />
            <GlassDialogFooter>
              <GlassDialogClose>Cancel</GlassDialogClose>
              <GlassDialogClose type="submit" variant="solid">
                Save
              </GlassDialogClose>
            </GlassDialogFooter>
          </form>
        </GlassDialogContent>
      </GlassDialog>
    </div>
  )
}
```

**Use it for**

- A task the rest of the page should wait for: renaming something, a short form, a choice that needs a sentence of context.
- Something that can be opened from anywhere: a menu item, a keyboard shortcut, your own code. It belongs to the page, not to one button.

**Not for**

- A little more about one control: use Popover, which comes out of its button and leaves the page usable.
- A list of actions: use Menu or Dropdown Menu. Picking a value: use Select.
- News that asks nothing of the visitor (saved, copied): do not take the page away for it.
- Asking before something common that can be undone (moving a file to the trash), or anything as the page loads: ask only before what cannot be taken back.

```bash
npx shadcn@4.24.1 add https://liquidglass.onemorethink.dev/r/dialog.json
```

> The behaviour (the top layer, the inert page, the focus trap, Escape, the outside press, forms, ARIA) comes from UI SDK, so Dialog needs `@ui-sdk/core` and `@ui-sdk/react`. The install command adds them at the exact version this was built on: UI SDK is in beta and its API may still change.

## Usage

```tsx
import {
  GlassDialog,
  GlassDialogClose,
  GlassDialogContent,
  GlassDialogDescription,
  GlassDialogFooter,
  GlassDialogTitle,
  GlassDialogTrigger,
} from '@/components/liquid-glass/glass-dialog'

<GlassDialog>
  <GlassDialogTrigger>Archive</GlassDialogTrigger>
  <GlassDialogContent>
    <GlassDialogTitle>Archive this board?</GlassDialogTitle>
    <GlassDialogDescription>It leaves the sidebar. You can bring it back from Settings.</GlassDialogDescription>
    <GlassDialogFooter>
      <GlassDialogClose>Cancel</GlassDialogClose>
      <GlassDialogClose variant="solid" onClick={archive}>Archive</GlassDialogClose>
    </GlassDialogFooter>
  </GlassDialogContent>
</GlassDialog>
```

The page dims and stops answering, and the pane comes up in the middle of the screen: it fades up as it grows from a little under its size, lands a little past it and settles. It wears the glass of every surface that opens over the page (a Popover, a Menu, the list of a Select), tuned so that what is on the pane reads over a page of text: a 60% tint (white, or black on a dark page), a 10 px frost in place of Card's 3, and a rim that bends the page it covers, close to the edge. It takes Card's `tint`, `blur` and `optics`, and its text follows the tone of the glass. It only fades and grows about its own middle and never slides, so the page the glass shows is the page behind it at every moment. Closing is quicker than opening: the pane sinks a little and goes, and the dim lifts with it. A press on a Close part lights the pane where it lands. The trigger is a GlassButton and takes its props (`material`, `size`, `icon`); `asChild` puts it on an element of your own.

## Inside the pane

The pane is laid out as Apple lays out an alert in its Human Interface Guidelines. The title and the message lead, 22 px in from the edge; the buttons sit closer to it, 14 px, as capsules a finger can find (48 px). One or two buttons share the row in one width, the main action trailing; three, or two whose words do not fit side by side, stack, the main action on top and Cancel at the bottom. Write them in the order of a row, Cancel first: the footer turns them over when it stacks (`stack` stacks them always). The pane's corners are the buttons' corners grown by the space around them (14 + 24 = 38 px), so the two curves run together. An alert is narrower than a dialog: 20rem, the width of an alert on a phone, where a dialog keeps 28rem for a form. `GlassDialogIcon` puts an icon over the title, as a Mac shows the app's icon in an alert. The main action is Apple's blue and a destructive answer Apple's red, each with its dark-mode value. Command-Period closes the pane, as Escape does.

- The title says what happened, in two lines at most, never just "Error". A whole sentence ends in its mark ("Empty the trash?"); a fragment takes a capital on each word and no mark ("Rename Board").
- The message is there only when it adds something: short, in whole sentences. It does not explain the buttons; their words should.
- Three answers at most, each a verb or two for what it does ("Empty Trash", "Save"), never "Yes" or "No", and "OK" only when the pane only informs. The way out is always called "Cancel", and it is never the main action.
- `variant="destructive"` is for an answer that destroys what the visitor did not set out to destroy ("Don't Save" when they only closed a draft). When they chose it (Empty Trash), the answer that confirms it is the main action, `solid`, and Cancel is always there beside a destructive one.
- An alert that comes back every time can offer to stop asking: a checkbox ("Don't ask again") above the buttons.

### Three answers, stacked

```tsx
import { HugeiconsIcon } from '@hugeicons/react'
import { Cancel01Icon, FileEditIcon } from '@hugeicons/core-free-icons'
import { useState } from 'react'

import { GlassButton } from '@/components/liquid-glass'
import { createAlertDialogController, GlassDialog, GlassDialogClose, GlassDialogContent, GlassDialogDescription, GlassDialogFooter, GlassDialogTitle } from '@/components/liquid-glass/glass-dialog'

const COLS = 13
const ROWS = 7

/** 1 around the middle of the grid, falling to 0 at its edge. */
const fade = (col: number, row: number) => {
  const distance = Math.hypot((col - (COLS - 1) / 2) / (COLS / 2), (row - (ROWS - 1) / 2) / (ROWS / 2))
  return Math.min(1, Math.max(0, (1 - distance) / 0.45))
}

const SAID = { save: 'Saved and closed', discard: 'Closed without saving' } as const

// Three answers, so they stack: the main one (Save) on top, Cancel at the bottom, and between
// them the one that throws the changes away. Closing was what the visitor chose, not losing
// their work, so that answer is the destructive one: red words, never the main action.
// They are written in the order of a row, Cancel first; the footer turns them over as it stacks.
// The answer comes back as the `returnValue` of the controller's Promise.
// Behind the button, only the Press demo's fine grid on the page's own colour, centred on it:
// plain DOM, every cell draws its own top and left line, fainter towards the edge.
export default function Demo() {
  const [close] = useState(() => createAlertDialogController())
  const [said, setSaid] = useState<keyof typeof SAID | null>(null)
  const ask = async () => {
    const { returnValue } = await close.open()
    if (returnValue === 'save' || returnValue === 'discard') setSaid(returnValue)
  }
  return (
    <div className="relative isolate flex h-[22rem] w-full max-w-xl items-center justify-center">
      <div aria-hidden className="absolute top-1/2 left-1/2 -z-10 grid -translate-x-1/2 -translate-y-1/2 grid-cols-[repeat(13,40px)]">
        {Array.from({ length: COLS * ROWS }, (_, i) => (
          <span key={i} className="relative size-10" style={{ opacity: fade(i % COLS, Math.floor(i / COLS)) }}>
            <span className="absolute inset-x-0 top-0 h-px bg-black/10 dark:bg-white/10" />
            <span className="absolute inset-y-0 left-0 w-px bg-black/10 dark:bg-white/10" />
          </span>
        ))}
      </div>
      {said ? (
        <GlassButton size="lg" icon={<HugeiconsIcon icon={FileEditIcon} />} iconPosition="start" onClick={() => setSaid(null)}>
          {SAID[said]}
        </GlassButton>
      ) : (
        <GlassButton size="lg" icon={<HugeiconsIcon icon={Cancel01Icon} />} iconPosition="start" onClick={() => void ask()}>
          Close Draft
        </GlassButton>
      )}
      <GlassDialog alert controller={close}>
        <GlassDialogContent>
          <GlassDialogTitle>Save the changes to “Spring launch”?</GlassDialogTitle>
          <GlassDialogDescription>If you don’t, they will be lost.</GlassDialogDescription>
          <GlassDialogFooter>
            <GlassDialogClose>Cancel</GlassDialogClose>
            <GlassDialogClose variant="destructive" value="discard">
              Don’t Save
            </GlassDialogClose>
            <GlassDialogClose variant="solid" value="save">
              Save
            </GlassDialogClose>
          </GlassDialogFooter>
        </GlassDialogContent>
      </GlassDialog>
    </div>
  )
}
```

## Forms

Put a `<form method="dialog">` in the pane and give the main action `type="submit"`: the form closes the dialog when it is submitted, and only once it is valid, so Enter in a field saves. The submit button's `value` comes back as `details.returnValue` in `onOpenChange`. Focus starts in the first field with its text selected; `initialFocus` on the content picks another place. The example at the top of the page is such a form.

```tsx
<GlassDialogContent>
  <GlassDialogTitle>Rename Board</GlassDialogTitle>
  <form method="dialog" onSubmit={(event) => rename(new FormData(event.currentTarget))}>
    <input name="name" required defaultValue={name} />
    <GlassDialogFooter>
      <GlassDialogClose>Cancel</GlassDialogClose>
      <GlassDialogClose type="submit" variant="solid">Save</GlassDialogClose>
    </GlassDialogFooter>
  </form>
</GlassDialogContent>
```

## Opening it yourself

A dialog does not need a trigger. Control it with `open` and `onOpenChange`, or create a controller and open it from anywhere: a menu item, a row of a table, your own code. `controller.open()` returns a Promise that resolves when the dialog closes, with the reason and the `returnValue`. Focus goes back to wherever it was before the dialog opened.

```tsx
import { createDialogController, GlassDialog, GlassDialogContent } from '@/components/liquid-glass/glass-dialog'

const [rename] = useState(() => createDialogController())

<GlassMenu>
  <GlassMenuTrigger aria-label="More" className="w-12 px-0"><Ellipsis /></GlassMenuTrigger>
  <GlassMenuContent>
    <GlassMenuItem onSelect={() => rename.open()}>Rename…</GlassMenuItem>
  </GlassMenuContent>
</GlassMenu>

<GlassDialog controller={rename}>
  <GlassDialogContent>…</GlassDialogContent>
</GlassDialog>
```

## A question that must be answered

`alert` on `GlassDialog` makes it an alert dialog, for a question the visitor has to answer before anything happens: deleting something, leaving unsaved work. It is the same pane in the same glass. What changes is how it is left: a press outside does not close it, focus starts on the first Close part, so put the answer that loses nothing first, and screen readers hear it as an `alertdialog`. Escape still closes it, as that first answer would. `variant="destructive"` writes the Close part that destroys something in red.

### Empty the trash?

```tsx
import { HugeiconsIcon } from '@hugeicons/react'
import { Delete02Icon, RotateCcwIcon } from '@hugeicons/core-free-icons'
import { useRef, useState } from 'react'

import { GlassButton } from '@/components/liquid-glass'
import { Checkbox } from '@/components/liquid-glass/controls/Checkbox'
import { createConfirm, GlassDialog, GlassDialogClose, GlassDialogContent, GlassDialogDescription, GlassDialogFooter, GlassDialogIcon, GlassDialogTitle } from '@/components/liquid-glass/glass-dialog'

const COLS = 13
const ROWS = 7

/** 1 around the middle of the grid, falling to 0 at its edge. */
const fade = (col: number, row: number) => {
  const distance = Math.hypot((col - (COLS - 1) / 2) / (COLS / 2), (row - (ROWS - 1) / 2) / (ROWS / 2))
  return Math.min(1, Math.max(0, (1 - distance) / 0.45))
}

// A question that must be answered before anything is deleted. `alert` makes the dialog an
// alert dialog: a press outside does not close it, and focus starts on Cancel, the answer that
// loses nothing. It is asked from code: `ask()` opens the dialog below and resolves `true` only
// when the Close part with `value="confirm"` closed it; Cancel and Escape resolve `false`.
// Written as Apple's guidelines ask: the title says what will happen, the message only what it
// cannot, and the answers are verbs. Emptying the trash is what the visitor set out to do, so the
// answer that does it is the main action, not a red one. An alert that comes back every time
// offers to stop asking: once ticked, the next press empties the trash at once.
// Behind the button, only the Press demo's fine grid on the page's own colour, centred on it:
// plain DOM, every cell draws its own top and left line, fainter towards the edge.
export default function Demo() {
  const [ask] = useState(() => createConfirm())
  const [emptied, setEmptied] = useState(false)
  const [suppress, setSuppress] = useState(false)
  // Read once the answer is in: the box is ticked while the question is open.
  const suppressed = useRef(false)
  suppressed.current = suppress
  const [asking, setAsking] = useState(true)
  const empty = async () => {
    if (!asking) return setEmptied(true)
    if (!(await ask())) return
    setEmptied(true)
    if (suppressed.current) setAsking(false)
  }
  return (
    <div className="relative isolate flex h-[22rem] w-full max-w-xl items-center justify-center">
      <div aria-hidden className="absolute top-1/2 left-1/2 -z-10 grid -translate-x-1/2 -translate-y-1/2 grid-cols-[repeat(13,40px)]">
        {Array.from({ length: COLS * ROWS }, (_, i) => (
          <span key={i} className="relative size-10" style={{ opacity: fade(i % COLS, Math.floor(i / COLS)) }}>
            <span className="absolute inset-x-0 top-0 h-px bg-black/10 dark:bg-white/10" />
            <span className="absolute inset-y-0 left-0 w-px bg-black/10 dark:bg-white/10" />
          </span>
        ))}
      </div>
      {emptied ? (
        <GlassButton size="lg" icon={<HugeiconsIcon icon={RotateCcwIcon} />} iconPosition="start" onClick={() => setEmptied(false)}>
          Put them back
        </GlassButton>
      ) : (
        <GlassButton size="lg" icon={<HugeiconsIcon icon={Delete02Icon} />} iconPosition="start" onClick={() => void empty()}>
          Empty Trash
        </GlassButton>
      )}
      <GlassDialog alert controller={ask.controller}>
        <GlassDialogContent>
          <GlassDialogIcon>
            <HugeiconsIcon icon={Delete02Icon} />
          </GlassDialogIcon>
          <GlassDialogTitle>Empty the trash?</GlassDialogTitle>
          <GlassDialogDescription>Three boards will be deleted for good. You can’t undo this.</GlassDialogDescription>
          {/* The box sits on the label's line and close to it: 2 px down, 8 px from the words. */}
          <div className="flex [&>div]:gap-2 [&_[role=checkbox]]:translate-y-0.5">
            <Checkbox label="Don’t ask again" size="sm" checked={suppress} onChange={setSuppress} />
          </div>
          <GlassDialogFooter>
            <GlassDialogClose>Cancel</GlassDialogClose>
            <GlassDialogClose variant="solid" value="confirm">
              Empty Trash
            </GlassDialogClose>
          </GlassDialogFooter>
        </GlassDialogContent>
      </GlassDialog>
    </div>
  )
}
```

To ask from code, create the question once with `createConfirm()`, give its `controller` to the dialog and `value="confirm"` to the Close part that agrees. Calling it opens the dialog and returns a Promise of the answer: `true` for that part, `false` for every other way out. Questions asked while one is open wait their turn.

```tsx
import { createConfirm, GlassDialog, GlassDialogClose, GlassDialogContent, GlassDialogFooter, GlassDialogTitle } from '@/components/liquid-glass/glass-dialog'

const [ask] = useState(() => createConfirm())

async function remove() {
  if (await ask()) await deleteBoard()
}

<GlassDialog alert controller={ask.controller}>
  <GlassDialogContent>
    <GlassDialogTitle>Delete this board?</GlassDialogTitle>
    <GlassDialogFooter>
      <GlassDialogClose>Cancel</GlassDialogClose>
      <GlassDialogClose variant="destructive" value="confirm">Delete</GlassDialogClose>
    </GlassDialogFooter>
  </GlassDialogContent>
</GlassDialog>
```

## Inside a frame

`inline` on `GlassDialogContent` keeps the pane and its dim inside the positioned box around the dialog instead of over the page: an app preview, a panel, a card. Pair it with `modal="trap-focus"`, which keeps Tab inside the pane and leaves the page around the frame usable.

### An album in its own frame

```tsx
import { HugeiconsIcon } from '@hugeicons/react'
import { Link02Icon } from '@hugeicons/core-free-icons'
import { useState } from 'react'

import { GlassDialog, GlassDialogClose, GlassDialogContent, GlassDialogDescription, GlassDialogFooter, GlassDialogTitle, GlassDialogTrigger } from '@/components/liquid-glass/glass-dialog'

const photos = ['#0a84ff', '#ff6b3d', '#ffd60a', '#30d158', '#bf5af2', '#ff375f', '#64d2ff', '#ff9f0a']

// An album in a frame of its own, as an app preview would be. `inline` keeps the dialog and its
// dim inside the frame (the nearest positioned box), and `modal="trap-focus"` leaves the page
// around it usable. The pane's rim bends the photos it covers: flat colour, plain DOM.
// (The frame clips instead of hiding its overflow: a box that hides it can still be scrolled,
// and focus moving to the button would scroll it by the few px its glass reaches past the edge.)
export default function Demo() {
  const [copied, setCopied] = useState(false)
  return (
    <div className="relative isolate flex h-[26rem] w-full max-w-xl items-end justify-center overflow-clip rounded-[28px] bg-white pb-8 text-neutral-900 dark:bg-neutral-900 dark:text-white">
      <div aria-hidden className="absolute inset-0 -z-10 flex flex-col p-5">
        <div className="flex items-baseline justify-between px-1 pb-4">
          <span className="text-lg font-semibold tracking-tight">Lisbon, May</span>
          <span className="text-sm opacity-60">8 photos</span>
        </div>
        <div className="grid flex-1 grid-cols-4 gap-3">
          {photos.map((colour) => (
            <span key={colour} className="rounded-2xl" style={{ background: colour }} />
          ))}
        </div>
      </div>
      <GlassDialog modal="trap-focus">
        <GlassDialogTrigger size="lg" icon={<HugeiconsIcon icon={Link02Icon} />} iconPosition="start">
          {copied ? 'Link copied' : 'Share album'}
        </GlassDialogTrigger>
        <GlassDialogContent inline>
          <GlassDialogTitle>Share This Album</GlassDialogTitle>
          <GlassDialogDescription>Anyone with the link can see all 8 photos. You can turn it off at any time.</GlassDialogDescription>
          <GlassDialogFooter>
            <GlassDialogClose>Not Now</GlassDialogClose>
            <GlassDialogClose variant="solid" onClick={() => setCopied(true)}>
              Copy Link
            </GlassDialogClose>
          </GlassDialogFooter>
        </GlassDialogContent>
      </GlassDialog>
    </div>
  )
}
```

## Long content

The pane is never a scroll box itself: the glass is drawn a little past its edge, and a scroll box would cut it. It is a column no taller than the screen, so give the part that should scroll `min-h-0 overflow-y-auto` and keep the title and the actions outside it.

## API reference

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `open / defaultOpen / onOpenChange` | `boolean / boolean / (open: boolean, details) => void` | — | On `GlassDialog`: control the dialog yourself, or let it keep its own state. `details.reason` says why it changed and `details.returnValue` what closed it. |
| `alert` | `boolean` | `false` | An alert dialog: always modal, a press outside does not close it, focus starts on the first Close part, and its role is `alertdialog`. Its controller comes from `createAlertDialogController()` or `createConfirm()`. |
| `modal` | `boolean \| 'trap-focus'` | `true` | `true`: the page is inert and does not scroll. `trap-focus`: Tab stays in the pane, the page still scrolls and takes presses. `false`: a pane beside the page, with no dim. |
| `dismissible` | `boolean` | `true` | Whether Escape and a press outside close it. `false` while a form has unsaved changes; `onDismissAttempt` then tells you someone tried. |
| `controller` | `DialogController` | — | From `createDialogController()`: opens and closes the dialog from anywhere, and connects triggers outside it. |
| `GlassDialogTrigger material / size / icon / iconPosition / tint / pull` | `GlassButton props` | — | The trigger is a GlassButton: clear glass, `md`, by default. |
| `GlassDialogTrigger asChild` | `boolean` | `false` | Put the trigger on its single child (your own button, a `GlassButtonGroupItem`) instead of a GlassButton. |
| `GlassDialogTrigger shortcut` | `string` | — | Keys that open it, as `mod+k` (Command on Apple platforms, Control elsewhere). |
| `GlassDialogContent dim` | `number` | `0.3` | How dark the page goes behind the pane, 0–1. `0` leaves it as it is. |
| `GlassDialogContent tint / blur / optics` | `number / number / GlassOptics` | `0.6 / 10.25` | The pane's glass, as on Card: how much tint covers the page, how much it is frosted (px), and the fine-tuning. |
| `GlassDialogContent inline` | `boolean` | `false` | Keep the pane and its dim inside the positioned box around the dialog instead of over the page. |
| `GlassDialogContent initialFocus / finalFocus` | `string \| Element \| () => Element` | — | Where focus goes as it opens (default: the first focusable element) and after it closes (default: where it was). |
| `GlassDialogContent className` | `string` | — | Classes for the pane: `w-[min(28rem,calc(100%-2rem))]` (`20rem` for an alert), `rounded-[38px]`, `px-[22px] pt-[23px] pb-3.5`, `gap-4` by default. |
| `GlassDialogIcon` | `className` | — | An icon over the title, at its leading edge: your app's mark or a symbol of what the pane is about. |
| `GlassDialogTitle / GlassDialogDescription` | `className` | — | Name the dialog and say what it is for. |
| `GlassDialogFooter stack` | `boolean` | — | The answers, written Cancel first. One or two share the row in one width; three, or two that do not fit, stack with the main action on top. `true` stacks them always, `false` keeps three in a row. |
| `GlassDialogClose variant` | `'quiet' \| 'solid' \| 'destructive'` | `'quiet'` | A soft button in the pane's own tone (Cancel and every other answer), the main action in Apple's blue (systemBlue), or Apple's red (systemRed) in words on the soft button for an answer that destroys what the visitor did not set out to destroy. It closes the dialog; `onClick` runs as it does. |
| `GlassDialogClose type / value / action` | `'submit' / string / () => unknown` | — | `type="submit"` submits the `<form method="dialog">` around it. `value` is reported as the `returnValue`. An `action` that returns a Promise keeps the dialog open, and the button pending, until it settles. |

## Accessibility

- A modal `dialog` (an `alertdialog` with `alert`) named by its title and described by its description: always give it a `GlassDialogTitle`.
- Focus moves into the pane as it opens and Tab stays inside it; the rest of the page is inert and does not scroll.
- Escape, a press outside and every Close part close it, and focus returns to the trigger, or to where it was. An alert dialog is not closed by a press outside.
- An icon-only trigger or Close part needs an `aria-label`.
- With reduced motion the pane only fades. Without WebGL2 it is a plain frosted panel.

Source: https://liquidglass.onemorethink.dev/docs/dialog

# GlassLightbox

> Pictures looked at closely. The thumbnail itself flies up to the middle of the screen while the page goes dark and out of focus behind it; put back, it flies home.

```tsx
import { GlassLightbox, GlassLightboxImage } from '@/components/liquid-glass/glass-lightbox'

/** A flat picture where you would have a photo. */
const picture = (width: number, height: number, shapes: string) =>
  `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="${width * 10}" height="${height * 10}" viewBox="0 0 ${width} ${height}">${shapes}</svg>`)}`

const trip = [
  {
    alt: 'A road over a mountain pass',
    caption: 'The pass above Kazbegi, an hour before the snow.',
    src: picture(180, 120, '<path fill="#bfe0ea" d="M0 0h180v120H0z"/><circle cx="142" cy="28" r="11" fill="#fff4d2"/><path fill="#8fb3c4" d="m0 74 34-38 24 24 30-42 38 46 22-18 32 30v44H0z"/><path fill="#fff" d="m34 36 10 10-7 2-5-4-6 5-4-1zM88 18l14 17-9-2-6 5-7-6-5 4z"/><path fill="#5d8a6b" d="M0 84c30-14 62-8 90 0s60 8 90-4v40H0z"/><path fill="#41684f" d="M0 98c40-8 80 2 110 6s50 0 70-6v22H0z"/><path fill="#e9e2d0" d="M70 120c8-10 34-12 34-20s-28-7-28-13 16-6 24-7l3 1c-6 2-16 3-16 6s30 4 30 13-26 12-28 20z"/><path fill="#c8553d" d="M92 95h11v5H92zm2-4h7v4h-7z"/>'),
  },
  {
    alt: 'A red and white lighthouse',
    src: picture(100, 140, '<path fill="#f7c59f" d="M0 0h100v140H0z"/><path fill="#fbe0c3" d="M0 52h100v30H0z"/><path fill="#2f6f8f" d="M0 92h100v48H0z"/><path fill="#4487a5" d="M0 99h100v3H0zm0 12h100v3H0z"/><path fill="#4b3b47" d="M22 140c2-20 12-32 30-32s30 14 34 32z"/><path fill="#fff" d="M43 44h16l6 66H37z"/><path fill="#c8402f" d="m41.700 58 18.600 0 1.300 14H40.400zM39 86h24l1.400 14H37.800z"/><path fill="#2b2b33" d="M40 40h22v5H40z"/><path fill="#fff4d2" d="M45 29h12v11H45z"/><path fill="#c8402f" d="m43 29 8-9 8 9z"/><path fill="#fff" d="M74 30c4-5 8-3 9 0 2-3 6-4 8 0-4-1-7 0-8 3-2-3-5-4-9-3z"/>'),
  },
  {
    alt: 'Three houses on a street',
    caption: 'Lunch was in the red one.',
    src: picture(160, 120, '<path fill="#a9d6e5" d="M0 0h160v120H0z"/><path fill="#fdf6ea" d="M18 22a8 8 0 0 1 15-3 6 6 0 0 1 9 5 5 5 0 0 1-2 9H16a6 6 0 0 1 2-11zm96-8a7 7 0 0 1 13-2 6 6 0 0 1 8 5 4 4 0 0 1-1 8h-22a5 5 0 0 1 2-11z"/><path fill="#d9a441" d="M8 52h44v52H8z"/><path fill="#c8553d" d="M52 40h50v64H52z"/><path fill="#588b8b" d="M102 48h46v56h-46z"/><path fill="#8a5a1c" d="m4 52 26-16 26 16z"/><path fill="#7d2f20" d="M48 40h58v5H48z"/><path fill="#2f5454" d="m98 48 27-14 27 14z"/><path fill="#fdf6ea" d="M16 60h10v13H16zm18 0h10v13H34zm26-9h9v12h-9zm17 0h9v12h-9zm17 0h5v12h-5zM60 70h9v12h-9zm34 0h5v12h-5zM110 56h10v13h-10zm20 0h10v13h-10z"/><path fill="#3a2417" d="M25 84h12v20H25zm50-14h13v34H75zm43 14h14v20h-14z"/><path fill="#6b7f5a" d="M0 104h160v16H0z"/><path fill="#8fa678" d="M0 104h160v3H0z"/>'),
  },
  {
    alt: 'A tent under the stars',
    caption: 'No signal until Sunday.',
    src: picture(120, 120, '<path fill="#1f2a4d" d="M0 0h120v120H0z"/><path fill="#2c3a66" d="m0 78 26-30 18 18 24-32 26 34 26-20v72H0z"/><circle cx="92" cy="24" r="9" fill="#fdf0c8"/><circle cx="96" cy="21" r="8" fill="#1f2a4d"/><path fill="#fdf0c8" d="M18 18h2v2h-2zm22 10h2v2h-2zm18-16h2v2h-2zm14 20h2v2h-2zm-42-2h1v1h-1zm76 14h2v2h-2zM8 38h2v2H8z"/><path fill="#16321f" d="M0 88h120v32H0z"/><path fill="#e7a13a" d="m60 60 30 38H30z"/><path fill="#b9762a" d="m60 60 30 38H72z"/><path fill="#fdf0c8" d="m56 74 9 24H48z"/>'),
  },
  {
    alt: 'Fruit on a market stall',
    src: picture(160, 110, '<path fill="#f3ead7" d="M0 0h160v110H0z"/><path fill="#c8553d" d="M0 0h20v26a10 10 0 0 1-20 0zm40 0h20v26a10 10 0 0 1-20 0zm40 0h20v26a10 10 0 0 1-20 0zm40 0h20v26a10 10 0 0 1-20 0z"/><path fill="#fff" d="M20 0h20v26a10 10 0 0 1-20 0zm40 0h20v26a10 10 0 0 1-20 0zm40 0h20v26a10 10 0 0 1-20 0zm40 0h20v26a10 10 0 0 1-20 0z"/><path fill="#8a5a1c" d="M8 76h144v34H8z"/><path fill="#a8712b" d="M8 76h46v34H8zm98 0h46v34h-46z"/><g fill="#e7863a"><circle cx="20" cy="72" r="8"/><circle cx="35" cy="71" r="8"/><circle cx="28" cy="61" r="8"/></g><g fill="#7a9e3f"><circle cx="68" cy="72" r="8"/><circle cx="83" cy="72" r="8"/><circle cx="76" cy="61" r="8"/><circle cx="96" cy="71" r="7"/></g><g fill="#b83b4b"><circle cx="118" cy="72" r="7"/><circle cx="131" cy="72" r="7"/><circle cx="144" cy="72" r="7"/><circle cx="125" cy="62" r="7"/><circle cx="138" cy="62" r="7"/></g>'),
  },
  {
    alt: 'A boat in a bay, in the evening',
    caption: 'The last evening, from the pier at Batumi.',
    src: picture(200, 110, '<path fill="#f6b38b" d="M0 0h200v110H0z"/><path fill="#f9cba0" d="M0 32h200v38H0z"/><circle cx="146" cy="38" r="13" fill="#fff1c9"/><path fill="#b0607a" d="m0 62 32-24 22 16 26-23 38 32 28-14 54 21v20H0z"/><path fill="#2f6f8f" d="M0 70h200v40H0z"/><path fill="#3f86a6" d="M0 78h200v4H0zm0 14h200v4H0z"/><path fill="#fff1c9" d="M128 74h36v2h-36zm6 6h24v2h-24zm-4 7h32v2h-32z"/><path fill="#fdf6ea" d="M72 48v34h22c-2-15-10-28-22-34zm-3 8v26H54c1-11 7-21 15-26z"/><path fill="#c8402f" d="M50 85h50c-3 7-8 9-13 9H61c-6 0-10-4-11-9z"/>'),
  },
]

// Press a picture: it flies up out of its own box while the page goes dark behind it. Swipe or use the
// arrow keys for the next one, zoom with the wheel, two fingers or a double press, and pull it down or
// press Escape to put it back: it flies home to its place, or to the one you went on to.
export default function Demo() {
  return (
    <GlassLightbox>
      <div className="grid w-full max-w-lg grid-cols-3 gap-2 sm:gap-3">
        {trip.map((shot) => (
          <GlassLightboxImage key={shot.alt} {...shot} className="aspect-square" />
        ))}
      </div>
    </GlassLightbox>
  )
}
```

**Use it for**

- Pictures that are small on the page and worth a closer look: a gallery, a product, a post.
- Going through a set of them without leaving the page.
- A video that plays over the page (`video`).

**Not for**

- Two versions of one picture: use Compare Slider.
- Choosing the part of a picture that shows: use Image Cropper.
- Words, a form or a question over the page: use Dialog.

```bash
npx shadcn@4.24.1 add https://liquidglass.onemorethink.dev/r/lightbox.json
```

> The top layer, the inert page, the focus and Escape come from UI SDK's Dialog, so Lightbox needs `@ui-sdk/core` and `@ui-sdk/react`. The install command adds them at the exact version this was built on: UI SDK is in beta and its API may still change.

## Usage

```tsx
import { GlassLightbox, GlassLightboxImage } from '@/components/liquid-glass/glass-lightbox'

<GlassLightbox>
  <div className="grid grid-cols-3 gap-2">
    {photos.map((photo) => (
      <GlassLightboxImage
        key={photo.id}
        src={photo.large}
        thumbnail={photo.small}
        width={photo.width}
        height={photo.height}
        alt={photo.alt}
        caption={photo.caption}
        className="aspect-square"
      />
    ))}
  </div>
</GlassLightbox>
```

The pictures stand anywhere inside GlassLightbox, in a layout of your own, and are browsed in the order of the page. Swipe or press an arrow for the next one; two fingers, the wheel or a double press zoom, and past the edge or the last zoom the picture gives a little and comes back. Pull it down, press beside it or press Escape, and it flies home, to the thumbnail of the picture you went on to, which is brought into view. The controls are buttons of clear glass over the picture; they go after three seconds in which nothing moves.

With `thumbnail` the page only loads the small file, and the large one is fetched once it is opened: the small one flies up and stands in for it until then. Give the large picture's `width` and `height` when the thumbnail is cut to another shape.

## Examples

### A few of many, with a download

```tsx
import { HugeiconsIcon } from '@hugeicons/react'
import { Download04Icon, Link01Icon, Tick02Icon } from '@hugeicons/core-free-icons'
import { useState } from 'react'

import { GlassLightbox, GlassLightboxAction, GlassLightboxImage, type GlassLightboxPicture } from '@/components/liquid-glass/glass-lightbox'

/** A flat picture where you would have a photo: a chair, in the colours it is sold in. */
const chair = (wall: string, floor: string, seat: string, side: string, wood: string) =>
  `data:image/svg+xml,${encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" width="1500" height="1200" viewBox="0 0 150 120"><path fill="${wall}" d="M0 0h150v120H0z"/><path fill="${floor}" d="M0 88h150v32H0z"/><path fill="${wood}" d="m46 78-6 32h5l8-32zm52 0 8 32h5l-6-32zM56 78l-2 20h4l3-20zm34 0 3 20h4l-2-20z"/><path fill="${seat}" d="M48 22c0-6 4-9 10-9h34c6 0 10 3 10 9l3 42H45z"/><path fill="${side}" d="M36 48c6-2 11 1 12 8l1 10h52l1-10c1-7 6-10 12-8l-5 28c-1 5-4 8-9 8H50c-5 0-8-3-9-8z"/></svg>`,
  )}`

const views = [
  { alt: 'The chair in red', caption: 'Brick, in wool.', src: chair('#e9e2d6', '#cdbfa8', '#c8553d', '#a9442f', '#6b4a2b') },
  { alt: 'The chair in green', caption: 'Moss, in wool.', src: chair('#e4e8dd', '#c3c9b2', '#5d8a6b', '#47705a', '#6b4a2b') },
  { alt: 'The chair in yellow', caption: 'Straw, in linen.', src: chair('#dfe6ea', '#b9c6cc', '#d9a441', '#b9862c', '#4a3524') },
  { alt: 'The chair in blue', caption: 'Dusk, in linen.', src: chair('#efe3dc', '#d4beb1', '#3f6f9f', '#315a83', '#8a5a1c') },
  { alt: 'The chair in dark grey', caption: 'Slate, in wool.', src: chair('#e6e6e8', '#c5c5ca', '#4a4d57', '#393b44', '#8a5a1c') },
]

/** What stands beside Close, for the picture that is open. */
function Actions({ src, alt }: GlassLightboxPicture) {
  const [copied, setCopied] = useState('')
  const copy = async () => {
    await navigator.clipboard.writeText(`https://example.com/chair#${alt.split(' ').at(-1)}`)
    setCopied(src)
  }
  return (
    <>
      <GlassLightboxAction label="Copy link" onClick={copy}>
        <HugeiconsIcon icon={copied === src ? Tick02Icon : Link01Icon} />
      </GlassLightboxAction>
      <GlassLightboxAction label="Download" asChild>
        <a href={src} download={`${alt}.svg`}>
          <HugeiconsIcon icon={Download04Icon} />
        </a>
      </GlassLightboxAction>
    </>
  )
}

// Three of five pictures stand on the page. The third has a number over it, and the two after it have no
// place of their own: go on to them, close, and they sink away where they are instead of flying home.
export default function Demo() {
  return (
    <GlassLightbox actions={(picture) => <Actions {...picture} />}>
      <div className="grid w-full max-w-md grid-cols-3 grid-rows-2 gap-2">
        <GlassLightboxImage {...views[0]} className="col-span-2 row-span-2 aspect-square" />
        <GlassLightboxImage {...views[1]} />
        <GlassLightboxImage {...views[2]}>
          <img src={views[2].src} alt={views[2].alt} className="size-full object-cover" />
          <span className="absolute inset-0 grid place-items-center bg-black/55 text-lg font-semibold text-white">+{views.length - 3}</span>
        </GlassLightboxImage>
        {views.slice(3).map((view) => (
          <GlassLightboxImage key={view.alt} {...view} className="hidden" />
        ))}
      </div>
    </GlassLightbox>
  )
}
```

`actions` stand beside the button that closes it, each a `GlassLightboxAction`; a function is given the picture that is open. A thumbnail can be anything with an `<img>` in it (`children`), and a picture with no place on the page (`className="hidden"`) is still part of the set.

### A video

```tsx
import { useState } from 'react'

import { GlassLightbox, GlassLightboxImage } from '@/components/liquid-glass/glass-lightbox'
import { Glyph } from '@/components/liquid-glass/glass-parts'

const SEA = '<path fill="#f6b38b" d="M0 0h160v90H0z"/><path fill="#f9cba0" d="M0 30h160v28H0z"/><circle cx="118" cy="34" r="10" fill="#fff1c9"/>'
const BOAT = '<path fill="#fdf6ea" d="M62 28v30h20c-2-14-10-25-20-30zm-3 7v23H46c1-10 6-18 13-23z"/><path fill="#c8402f" d="M42 61h46c-3 7-8 9-12 9H52c-5 0-9-4-10-9z"/>'
const WAVES = '<path fill="#2f6f8f" d="M-20 64c10-4 10 4 20 0s10 4 20 0 10 4 20 0 10 4 20 0 10 4 20 0 10 4 20 0 10 4 20 0 10 4 20 0 10 4 20 0 10 4 20 0v40H-20z"/>'

/** The still: a flat picture where you would have the first frame. */
const still = `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="1600" height="900" viewBox="0 0 160 90">${SEA}${BOAT}${WAVES}</svg>`)}`

/** Where you would have `<video src="/boat.mp4" controls autoPlay />`: the same picture, moving. */
function Player() {
  const [plays, setPlays] = useState(true)
  const state = plays ? '' : '[animation-play-state:paused]!'
  return (
    <div className="relative overflow-hidden">
      <style>{'@keyframes boat{50%{transform:translateY(3px) rotate(3deg)}}@keyframes waves{to{transform:translateX(20px)}}'}</style>
      <svg viewBox="0 0 160 90" aria-label="A boat on the waves" role="img" className="size-full">
        <g dangerouslySetInnerHTML={{ __html: SEA }} />
        <g className={`origin-[64px_66px] motion-safe:[animation:boat_3s_ease-in-out_infinite] ${state}`} dangerouslySetInnerHTML={{ __html: BOAT }} />
        <g className={`motion-safe:[animation:waves_2.4s_linear_infinite] ${state}`} dangerouslySetInnerHTML={{ __html: WAVES }} />
      </svg>
      <button type="button" aria-label={plays ? 'Pause' : 'Play'} onClick={() => setPlays(!plays)} className="absolute bottom-3 left-3 grid size-11 cursor-pointer place-items-center rounded-full bg-black/55 text-white">
        <Glyph name={plays ? 'pause' : 'play'} className="size-5" />
      </button>
    </div>
  )
}

// The thumbnail is a still. It flies up like any picture, and the player takes its place once it has
// landed; closed, the still flies home. The controls go away after three seconds, the player stays.
export default function Demo() {
  return (
    <GlassLightbox label="Video">
      <GlassLightboxImage src={still} alt="A boat on the waves" caption="Off Batumi, twelve seconds." video={<Player />} className="aspect-video w-full max-w-sm" />
    </GlassLightbox>
  )
}
```

`video` is a `<video>` or a player of yours: it takes the picture's place once that has landed, and the picture is its still. Its own controls stay its own: a swipe begins anywhere but in the 72 px at its foot (Firefox keeps every press on a native player to itself: there the buttons and the keys go on).

## API reference

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `GlassLightbox open / defaultOpen / onOpenChange` | `boolean / boolean / (open, details) => void` | — | As on Dialog. The reason is `swipe` when the picture was pulled down. |
| `GlassLightbox index / defaultIndex / onIndexChange` | `number / number / (index: number) => void` | `0` | Which picture is open, in the order of the page. |
| `GlassLightbox actions` | `ReactNode \| (({ src, alt, index }) => ReactNode)` | — | Beside the button that closes it: GlassLightboxActions. |
| `GlassLightbox strip` | `boolean` | `true` | The row of thumbnails at the foot, where there is more than one picture. |
| `GlassLightbox maxZoom` | `number` | `4` | How far it zooms in: 1 is the whole picture on the screen. |
| `GlassLightbox dim` | `number` | `0.72` | How dark the page goes (0–1). White words stand on it: keep it over 0.6. |
| `GlassLightbox label` | `string` | `'Pictures'` | What a screen reader says for the whole of it. |
| `GlassLightbox counterLabel` | `(position: number, count: number) => string` | — | Which one of them it is, shown at the top and read out. Default `2 of 6`. |
| `GlassLightbox closeLabel / previousLabel / nextLabel` | `string` | `'Close' / 'Previous' / 'Next'` | The names of the buttons, in the page's language. |
| `GlassLightbox loadingLabel / errorLabel` | `string` | `'Loading' / 'This picture cannot be shown'` | While a large picture is on its way, and in place of one that cannot be shown. |
| `GlassLightbox className` | `string` | — | On what opens over the page. |
| `GlassLightboxImage src` | `string` | — | The picture, as large as you have it. |
| `GlassLightboxImage alt` | `string` | — | What it shows. The thumbnail is a button of this name. |
| `GlassLightboxImage thumbnail` | `string` | `src` | A smaller file for the page. |
| `GlassLightboxImage caption` | `ReactNode` | — | A line or two under the open picture. A long one scrolls. |
| `GlassLightboxImage width / height` | `number` | — | The large picture's own size: its shape, before it has arrived. |
| `GlassLightboxImage video` | `ReactNode` | — | A `<video>` or a player that takes the picture's place. It is not zoomed. |
| `GlassLightboxImage children` | `ReactNode` | — | What stands on the page in place of the plain `<img>`. The picture flies out of the first `<img>` in it. |
| `GlassLightboxImage className` | `string` | — | On the thumbnail: its size (`aspect-square`, `h-40`) and its corners (`rounded-2xl` by default). |
| `GlassLightboxAction label` | `string` | — | Its name. The rest is GlassButton's: `onClick`, `asChild` for a link, `icon`. |

## Accessibility

- A `dialog`: the page behind it is inert, the focus stays in it and goes back to the thumbnail of the picture that was open last. Each new picture is read out with its number.
- Everything a hand does has a key: ← and → (turned round where the text runs right to left), Home and End, + and − to zoom, 0 for the whole of it. Zoomed in, the arrow keys move the picture, and Page Up and Page Down go on.
- The controls never go from under the keyboard or the pointer, and a tap brings them back.
- With reduced motion pictures fade in and out where they stand. Without WebGL2 the buttons are frosted and CSS moves the picture.

Source: https://liquidglass.onemorethink.dev/docs/lightbox

# GlassCompareSlider

> Two versions of a picture, one under the other, parted by a line that is moved by a round lens of clear glass.

```tsx
import { GlassCompareSlider } from '@/components/liquid-glass/glass-compare-slider'

/** A flat picture where you would have a photo: the same bay, at noon and in the evening. */
const bay = (sky: string, haze: string, sun: string, far: string, near: string, sea: string, light: string, sail: string, hull: string, houses: string) =>
  `data:image/svg+xml,${encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" width="1800" height="1200" viewBox="0 0 180 120"><path fill="${sky}" d="M0 0h180v120H0z"/><path fill="${haze}" d="M0 36h180v38H0z"/><circle cx="132" cy="38" r="13" fill="${sun}"/><path fill="${far}" d="m0 66 28-26 20 17 22-24 34 33 24-15 52 22v20H0z"/><path fill="${near}" d="m0 78 24-16 26 14 30-18 28 20z"/><path fill="${houses}" d="M12 66h7v10h-7zm10-4h6v14h-6zm9 5h7v9h-7z"/><path fill="${sea}" d="M0 74h180v46H0z"/><path fill="${light}" d="M112 80h38v2h-38zm6 7h26v2h-26zm-4 8h34v2h-34zM16 92h30v2H16zm12 10h24v2H28z"/><path fill="${sail}" d="M70 54v34h22c-2-15-10-28-22-34zm-3 8v26H53c1-11 6-20 14-26z"/><path fill="${hull}" d="M49 91h49c-3 7-8 9-13 9H60c-6 0-10-4-11-9z"/></svg>`,
  )}`

const noon = bay('#8fcbe8', '#c4e6f2', '#fff7dc', '#8aa88f', '#5d8a6b', '#2b8fb8', '#8fd3e8', '#ffffff', '#d9483a', '#fdf6ea')
const evening = bay('#4b3b73', '#e88a6a', '#ffe2a8', '#7b3f5e', '#4a2b4d', '#1f3f66', '#f2a878', '#f7d9c0', '#8a2f38', '#ffd27a')

// Drag the lens, or anywhere on the picture: the line goes after your hand, and the lens bends the two
// pictures and the line between them. Before and After go as the line comes near. The first time it is
// seen, the lens swings a little by itself. The arrow keys move it too.
export default function Demo() {
  return (
    <GlassCompareSlider
      before={<img src={noon} alt="A boat in a bay, at noon" />}
      after={<img src={evening} alt="The same bay, in the evening" />}
      beforeLabel="Noon"
      afterLabel="Evening"
      className="aspect-[3/2] max-w-xl"
    />
  )
}
```

**Use it for**

- Before and after: a photo and its edit, a place then and now, a render and the real thing.
- Two versions that differ in detail, where one beside the other would hide it: light and dark, two maps.

**Not for**

- Pictures that are not of the same thing: use Lightbox.
- Choosing one of two: use Tabs or Switch.
- A number: use Slider.

```bash
npx shadcn@4.24.1 add https://liquidglass.onemorethink.dev/r/compare-slider.json
```

> The keys and the ARIA come from UI SDK's Slider, so Compare Slider needs `@ui-sdk/core` and `@ui-sdk/react`. The install command adds them at the exact version this was built on: UI SDK is in beta and its API may still change.

## Usage

```tsx
import { GlassCompareSlider } from '@/components/liquid-glass/glass-compare-slider'

<GlassCompareSlider
  before={<img src="/raw.jpg" alt="The bay as it was shot" />}
  after={<img src="/graded.jpg" alt="The same, graded" />}
  className="aspect-[3/2]"
/>
```

Drag the lens, or anywhere on the picture: the line goes after the hand. Each side is cut at the line and never laid out again, so what is in it does not move. Before and After stand in their corners and fade as the line comes near them. The first time it is seen the lens gives one small swing, to say that it can be moved; `nudge={false}` leaves it still.

## Examples

### Not a picture, and only pointed at

```tsx
import { GlassCompareSlider } from '@/components/liquid-glass/glass-compare-slider'

const days = [
  { day: 'Mon', from: 12, to: 19 },
  { day: 'Tue', from: 11, to: 21 },
  { day: 'Wed', from: 14, to: 24 },
  { day: 'Thu', from: 13, to: 18 },
]

/** One page, in two sets of colours. */
function Page({ dark = false }: { dark?: boolean }) {
  const ink = dark ? 'bg-[#1c1d20] text-white' : 'bg-white text-neutral-900'
  const quiet = dark ? 'text-neutral-400' : 'text-neutral-600'
  return (
    <div className={`flex h-full flex-col gap-5 p-6 sm:p-8 ${ink}`}>
      <div className="flex items-end justify-between">
        <div>
          <p className="text-lg font-semibold">Tbilisi</p>
          <p className={`text-sm ${quiet}`}>Clear until the evening</p>
        </div>
        <p className="text-4xl font-semibold tabular-nums">19°</p>
      </div>
      <div className="flex flex-col gap-3">
        {days.map(({ day, from, to }) => (
          <div key={day} className="flex items-center gap-3 text-sm">
            <span className="w-9 font-medium">{day}</span>
            <span className={`w-7 text-end tabular-nums ${quiet}`}>{from}°</span>
            <span className={`relative h-1.5 flex-1 rounded-full ${dark ? 'bg-white/12' : 'bg-black/8'}`}>
              <span className={`absolute inset-y-0 rounded-full ${dark ? 'bg-[#ff9230]' : 'bg-[#ff8d28]'}`} style={{ left: `${(from - 8) * 5}%`, right: `${(28 - to) * 5}%` }} />
            </span>
            <span className="w-7 tabular-nums">{to}°</span>
          </div>
        ))}
      </div>
    </div>
  )
}

// Not a picture: the same card twice, in light and in dark. With `follow` the line goes with the pointer
// and nothing has to be pressed; a finger still drags it.
export default function Demo() {
  return <GlassCompareSlider follow before={<Page />} after={<Page dark />} beforeLabel="Light" afterLabel="Dark" label="Light and dark" className="h-80 max-w-md" />
}
```

`before` and `after` take anything that is only looked at: they get the same box. With `follow` the line goes with a pointer that is over it, with nothing pressed; a finger drags it as before.

### Up and down, and set from outside

```tsx
import { useState } from 'react'

import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassCompareSlider } from '@/components/liquid-glass/glass-compare-slider'

/** A flat plan where you would have an aerial photo: a riverside, before the park and with it. */
const plan = (ground: string, paths: string, extra: string) =>
  `data:image/svg+xml,${encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="1200" viewBox="0 0 120 120"><path fill="${ground}" d="M0 0h120v120H0z"/><path fill="#6fb3cf" d="M70 0c-6 26 16 40 10 62s-20 34-12 58h28c-8-24 8-36 14-58S92 28 100 0z"/><path fill="none" stroke="${paths}" stroke-width="5" d="M0 30h73M0 88h70M34 0v120M88 62h32"/>${extra}</svg>`,
  )}`

const yard = plan(
  '#d8d3c8',
  '#b7b0a3',
  '<path fill="#a59d8f" d="M6 38h22v18H6zm34 0h26v14H40zm0 20h16v22H40zM6 62h14v18H6zm2-54h18v14H8zm34 0h20v14H42z"/><path fill="#8d8577" d="M6 38h22v4H6zm34 0h26v4H40zm0 20h16v4H40zM6 62h14v4H6zm2-54h18v4H8zm34 0h20v4H42zm62 14h12v20h-12zm0 56h12v26h-12z"/>',
)
const park = plan(
  '#a9c98f',
  '#efe6cf',
  '<path fill="#efe6cf" d="M58 70a9 9 0 1 1-18 0 9 9 0 0 1 18 0"/><path fill="#6fb3cf" d="M53 70a4 4 0 1 1-8 0 4 4 0 0 1 8 0"/><g fill="#5d8a4f"><circle cx="12" cy="44" r="5"/><circle cx="23" cy="50" r="6"/><circle cx="10" cy="56" r="4"/><circle cx="44" cy="42" r="5"/><circle cx="58" cy="46" r="6"/><circle cx="12" cy="70" r="6"/><circle cx="24" cy="78" r="5"/><circle cx="14" cy="14" r="6"/><circle cx="26" cy="20" r="4"/><circle cx="46" cy="14" r="6"/><circle cx="60" cy="20" r="5"/><circle cx="14" cy="102" r="6"/><circle cx="26" cy="108" r="5"/><circle cx="48" cy="104" r="6"/><circle cx="108" cy="24" r="6"/><circle cx="114" cy="40" r="4"/><circle cx="106" cy="84" r="5"/><circle cx="114" cy="98" r="6"/></g>',
)

// The line goes up and down. The buttons set the value from outside, and the line glides there; the
// words go as it comes near them.
export default function Demo() {
  const [value, setValue] = useState(45)
  return (
    <div className="flex w-full max-w-sm flex-col items-center gap-5">
      <GlassCompareSlider
        orientation="vertical"
        value={value}
        onValueChange={setValue}
        before={<img src={yard} alt="The riverside with its warehouses" />}
        after={<img src={park} alt="The same place as a park" />}
        beforeLabel="2019"
        afterLabel="Today"
        className="aspect-square"
      />
      <div className="flex gap-3">
        <GlassButton onClick={() => setValue(100)}>2019</GlassButton>
        <GlassButton onClick={() => setValue(0)}>Today</GlassButton>
      </div>
    </div>
  )
}
```

`value` is how much of `before` shows, from 0 to 100. Set it yourself and the line glides there. For two videos add `live`, and the lens shows them moving.

## API reference

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `before / after` | `ReactNode` | — | The two versions: pictures, videos, or anything that is only looked at. `before` is on the side where the text starts, or on top. |
| `value / defaultValue` | `number` | `50` | How much of `before` shows, from 0 to 100, when it is yours to keep, or at first. |
| `onValueChange` | `(value: number) => void` | — | Called with the new value, all the while it moves. |
| `onValueCommit` | `(value: number) => void` | — | Called once with the value it is left at. |
| `orientation` | `'horizontal' \| 'vertical'` | `'horizontal'` | Side by side, or one over the other. |
| `follow` | `boolean` | `false` | The line goes with a pointer that is only over it. |
| `nudge` | `boolean` | `true` | The small swing the first time it is seen. |
| `live` | `boolean` | `false` | What moves under the lens moves in it too: for videos. It is then drawn on every frame. |
| `beforeLabel / afterLabel` | `ReactNode` | `'Before' / 'After'` | The words in the two corners; `null` for none. |
| `label` | `string` | `'Compare'` | What a screen reader says for the lens. |
| `disabled` | `boolean` | `false` | It cannot be moved. |
| `className` | `string` | — | On the whole of it: its shape (`aspect-video`, `h-80`) and its corners (`rounded-3xl` by default). |

## Accessibility

- A native range input does the work, so nothing needs a drag: the arrow keys go a step, Page Up and Page Down ten, Home and End to the ends. It is read as a percentage of `before`.
- Both versions are in the page for a screen reader: give each picture an `alt` that says how it differs.
- On a touch screen the page still scrolls under a finger that goes the other way.
- With reduced motion the line is where it is put at once, and nothing swings. Without WebGL2 the lens is a frosted disc.

Source: https://liquidglass.onemorethink.dev/docs/compare-slider

# GlassSheet

> A pane of glass pulled in from an edge of the screen while the page dims and waits. Drag it and it follows; throw it, and it goes.

```tsx
import { HugeiconsIcon } from '@hugeicons/react'
import { Share08Icon } from '@hugeicons/core-free-icons'
import { useState } from 'react'

import { Switch } from '@/components/liquid-glass/controls/Switch'
import { GlassSheet, GlassSheetClose, GlassSheetContent, GlassSheetDescription, GlassSheetFooter, GlassSheetTitle, GlassSheetTrigger } from '@/components/liquid-glass/glass-sheet'

const COLS = 13
const ROWS = 7

/** 1 around the middle of the grid, falling to 0 at its edge. */
const fade = (col: number, row: number) => {
  const distance = Math.hypot((col - (COLS - 1) / 2) / (COLS / 2), (row - (ROWS - 1) / 2) / (ROWS / 2))
  return Math.min(1, Math.max(0, (1 - distance) / 0.45))
}

// Press it: the page dims and a pane of glass comes up from the bottom edge, a little past its
// place, then settled. Drag it down by anywhere that is not a control, and let go: it goes, or
// comes back. Escape, Cancel and a press outside close it too, and give focus back to the button.
// Behind the button, only the Press demo's fine grid on the page's own colour, centred on it:
// plain DOM, every cell draws its own top and left line, fainter towards the edge.
export default function Demo() {
  const [copied, setCopied] = useState(false)
  return (
    <div className="relative isolate flex h-[22rem] w-full max-w-xl items-center justify-center">
      <div aria-hidden className="absolute top-1/2 left-1/2 -z-10 grid -translate-x-1/2 -translate-y-1/2 grid-cols-[repeat(13,40px)]">
        {Array.from({ length: COLS * ROWS }, (_, i) => (
          <span key={i} className="relative size-10" style={{ opacity: fade(i % COLS, Math.floor(i / COLS)) }}>
            <span className="absolute inset-x-0 top-0 h-px bg-black/10 dark:bg-white/10" />
            <span className="absolute inset-y-0 left-0 w-px bg-black/10 dark:bg-white/10" />
          </span>
        ))}
      </div>
      <GlassSheet onOpenChange={(open) => open && setCopied(false)}>
        <GlassSheetTrigger size="lg" icon={<HugeiconsIcon icon={Share08Icon} />} iconPosition="start">
          {copied ? 'Link copied' : 'Share'}
        </GlassSheetTrigger>
        <GlassSheetContent>
          <GlassSheetTitle>Share Board</GlassSheetTitle>
          <GlassSheetDescription>Anyone with the link can open it until you turn it off.</GlassSheetDescription>
          <div className="mt-1 flex flex-col gap-4">
            <Switch label="Let them comment" labelSide="right" checked />
            <Switch label="Let them edit" labelSide="right" checked={false} />
          </div>
          <GlassSheetFooter>
            <GlassSheetClose>Cancel</GlassSheetClose>
            <GlassSheetClose variant="solid" onClick={() => setCopied(true)}>
              Copy Link
            </GlassSheetClose>
          </GlassSheetFooter>
        </GlassSheetContent>
      </GlassSheet>
    </div>
  )
}
```

**Use it for**

- Something done beside the page and then put away: sharing, filters, a cart.
- The details of one row, or a long list, without leaving the page.
- A phone, where a pane near the thumb is easier to reach than one in the middle.

**Not for**

- A question that has to be answered: use Dialog with `alert`.
- A few plain actions: use Dropdown Menu or Menu.

```bash
npx shadcn@4.24.1 add https://liquidglass.onemorethink.dev/r/sheet.json
```

> The behaviour (the drag, the throw, the snap points, the top layer, the inert page, the focus trap, Escape and the ARIA) comes from UI SDK's Drawer, so Sheet needs `@ui-sdk/core` and `@ui-sdk/react`. The install command adds them at the exact version this was built on: UI SDK is in beta and its API may still change.

## Usage

```tsx
import { GlassSheet, GlassSheetBody, GlassSheetClose, GlassSheetContent, GlassSheetFooter, GlassSheetTitle, GlassSheetTrigger } from '@/components/liquid-glass/glass-sheet'

<GlassSheet side="right">
  <GlassSheetTrigger>Filters</GlassSheetTrigger>
  <GlassSheetContent>
    <GlassSheetTitle>Filters</GlassSheetTitle>
    <GlassSheetBody>…</GlassSheetBody>
    <GlassSheetFooter>
      <GlassSheetClose>Clear</GlassSheetClose>
      <GlassSheetClose variant="solid" onClick={apply}>Apply</GlassSheetClose>
    </GlassSheetFooter>
  </GlassSheetContent>
</GlassSheet>
```

The pane is Dialog's: its glass, its corners, its title and its buttons, 8 px in from the edges of the screen. It travels on the kit's press spring, damped so it lands about 1% past its place. Under the finger it moves as it is dragged and resists past its place; let go of near the edge, or thrown, it leaves, and the dim goes with it. What is long goes in a `GlassSheetBody`, which scrolls; at its top, pulling on moves the sheet.

## Examples

### From the side, and in two steps

```tsx
import { GlassSheet, GlassSheetBody, GlassSheetClose, GlassSheetContent, GlassSheetDescription, GlassSheetFooter, GlassSheetTitle, GlassSheetTrigger } from '@/components/liquid-glass/glass-sheet'

const stops = ['Harbour', 'Old Town', 'Botanical Garden', 'Central Station', 'University', 'Museum Quarter', 'River Park', 'Observatory', 'Fish Market', 'Lighthouse', 'Airport', 'Ferry Terminal']

const Stops = () => (
  <GlassSheetBody>
    <ul className="flex flex-col">
      {stops.map((stop, i) => (
        <li key={stop} className="flex items-center justify-between border-b border-current/10 py-3 last:border-0">
          {stop}
          <span className="text-sm tabular-nums opacity-60">{8 + Math.floor(i / 4)}:{String((i * 13) % 60).padStart(2, '0')}</span>
        </li>
      ))}
    </ul>
  </GlassSheetBody>
)

// From the right it is as tall as the screen, and its list scrolls inside it. With `snapPoints` the
// sheet rests half open first: pull it up, or press the grabber, for the rest.
export default function Demo() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-4">
      <GlassSheet side="right">
        <GlassSheetTrigger>From the right</GlassSheetTrigger>
        <GlassSheetContent>
          <GlassSheetTitle>Line 4</GlassSheetTitle>
          <GlassSheetDescription>Every stop, and the first tram of the day.</GlassSheetDescription>
          <Stops />
          <GlassSheetFooter>
            <GlassSheetClose variant="solid">Done</GlassSheetClose>
          </GlassSheetFooter>
        </GlassSheetContent>
      </GlassSheet>
      <GlassSheet snapPoints={[0.45, 0.9]}>
        <GlassSheetTrigger>In two steps</GlassSheetTrigger>
        <GlassSheetContent className="h-[90dvh]">
          <GlassSheetTitle>Line 4</GlassSheetTitle>
          <GlassSheetDescription>Every stop, and the first tram of the day.</GlassSheetDescription>
          <Stops />
        </GlassSheetContent>
      </GlassSheet>
    </div>
  )
}
```

`snapPoints` are places to rest on the way: a share of the screen, px, or `"content"`. The grabber is then a button that steps between them.

## API reference

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `GlassSheet side` | `'bottom' \| 'top' \| 'left' \| 'right' \| 'start' \| 'end'` | `'bottom'` | The edge it comes from. |
| `GlassSheet snapPoints` | `(number \| string)[]` | — | Places it can rest, from its edge: a share of the screen up to 1, px, or `"content"`. |
| `GlassSheet open / defaultOpen / onOpenChange` | `UI SDK Drawer` | — | As on Dialog. The reason is `swipe` when it was dragged out. |
| `GlassSheet dismissible` | `boolean` | `true` | Whether Escape, a press outside and a throw can close it. |
| `GlassSheet modal` | `boolean \| 'trap-focus'` | `true` | `false` leaves the page as it is and usable beside the sheet. |
| `GlassSheet driver` | `'pointer' \| 'scroll-snap' \| 'auto'` | `'pointer'` | What moves it. `pointer` is the same motion on every device. |
| `GlassSheetContent grabber` | `boolean` | `top and bottom` | The bar at the edge that says the pane can be pulled. |
| `GlassSheetContent grabberLabel` | `string` | `'Resize'` | The grabber's name where it is a button (`snapPoints`). Write it in the page's language. |
| `GlassSheetContent dim` | `number` | `0.3` | How dark the page goes behind it (0–1). |
| `GlassSheetContent tint / blur / optics` | `number / number / GlassOptics` | `0.6 / 10.25` | The pane's glass, as on Dialog. |
| `GlassSheetTrigger asChild` | `boolean` | `false` | Puts it on your own element instead of a GlassButton. |
| `GlassSheetClose variant` | `'quiet' \| 'solid' \| 'destructive'` | `'quiet'` | Dialog's buttons: Cancel, the main action, an answer that destroys something. |

## Accessibility

- A `dialog` named by its title: the page behind is inert, focus moves in, stays in, and goes back to the button after.
- Dragging is never the only way: Escape, a press outside and a `GlassSheetClose` close it too.
- With snap points the grabber is a button: a press steps on, the arrow keys, Home and End choose.
- With reduced motion it fades in where it stands; without WebGL2 it is a plain frosted panel.

Source: https://liquidglass.onemorethink.dev/docs/sheet

# GlassFloatingWindow

> A small window that stays over the page while you go on working in it: drag it, throw it to a corner, pull its edges, or fold it into a pill.

```tsx
import { useState } from 'react'

import { RangeSlider } from '@/components/liquid-glass/controls/RangeSlider'
import { GlassFloatingWindow } from '@/components/liquid-glass/glass-floating-window'

const colours = ['#0a84ff', '#30d158', '#ffd60a', '#ff9f0a', '#ff375f', '#bf5af2']

// An editor in a frame, with its inspector over the canvas. Drag it by its title bar and let go: it
// glides on and stops at the edge. Pull a side to size it; the minus folds it into a pill in its corner,
// and a press on the pill opens it again. The canvas stays in use all the while. (`inline` keeps the
// window in this frame; without it, it floats over the whole page.)
export default function Demo() {
  const [colour, setColour] = useState(colours[0])
  const [size, setSize] = useState(56)
  const [corner, setCorner] = useState(24)
  return (
    <div className="relative isolate h-[30rem] w-full max-w-2xl overflow-clip rounded-[28px] bg-white text-neutral-900 dark:bg-neutral-900 dark:text-white">
      <div aria-hidden className="absolute inset-0 grid grid-cols-6 grid-rows-4 gap-3 p-5 opacity-90">
        <span className="col-span-2 row-span-2 rounded-2xl bg-[#ff6b3d]" />
        <span className="col-span-4 rounded-2xl bg-[#ffd60a]" />
        <span className="col-span-3 rounded-2xl bg-[#64d2ff]" />
        <span className="row-span-3 rounded-2xl bg-[#ff375f]" />
        <span className="col-span-3 row-span-2 rounded-2xl bg-[#30d158]" />
        <span className="col-span-2 row-span-2 rounded-2xl bg-[#bf5af2]" />
      </div>
      <div className="absolute inset-0 grid place-items-center">
        <span className="shadow-lg transition-[border-radius] duration-150" style={{ width: `${size * 3}px`, height: `${size * 2}px`, background: colour, borderRadius: corner }} />
      </div>
      <GlassFloatingWindow inline title="Shape" corner="top-end" width={260}>
        <div className="flex flex-col gap-4">
          <div role="group" aria-label="Colour" className="flex justify-between">
            {colours.map((one) => (
              <button
                key={one}
                type="button"
                aria-label={one}
                aria-pressed={one === colour}
                onClick={() => setColour(one)}
                className="size-7 cursor-pointer rounded-full outline-2 outline-offset-2 outline-transparent outline-solid focus-visible:outline-[#3291FF] aria-pressed:outline-current"
                style={{ background: one }}
              />
            ))}
          </div>
          <RangeSlider label="Size" value={size} onChange={setSize} min={24} max={100} size="sm" />
          <RangeSlider label="Corners" value={corner} onChange={setCorner} max={64} size="sm" />
        </div>
      </GlassFloatingWindow>
    </div>
  )
}
```

**Use it for**

- Something you keep at hand while you use the page: an inspector, a list of layers, notes.
- Something that goes on meanwhile: a call, a video, an upload.

**Not for**

- A question that has to be answered: use Dialog.
- Something done beside the page and then put away: use Sheet.
- A little more about one control: use Popover.

```bash
npx shadcn@4.24.1 add https://liquidglass.onemorethink.dev/r/floating-window.json
```

> The behaviour is written here: UI SDK has no such part. The window stands on Dialog's glass, though, so Floating Window needs `@ui-sdk/core` and `@ui-sdk/react`. The install command adds them at the exact version this was built on: UI SDK is in beta and its API may still change.

## Usage

```tsx
import { GlassFloatingWindow } from '@/components/liquid-glass/glass-floating-window'

<GlassFloatingWindow title="Layer" corner="top-end" storageKey="inspector">
  <Inspector />
</GlassFloatingWindow>
```

It is there from the start, or when `open` says so, and takes no focus: the page stays in use. Drag it by its title bar and let go: it glides on and stops 16 px from the edge of the screen, or, with `snap`, goes to the nearest corner. The minus folds it into a pill in its own corner. It is as tall as what it holds until its edges are pulled, keeps to its corner when the screen changes, and is never past the edge. Of several, the one you use is in front.

On a screen (or, with `inline`, in a box) under 480 px wide it stands at the foot, as a Sheet does: pull it down and it folds. The pills then lie side by side under what is open.

## Examples

### A call, over the whole page

```tsx
import { HugeiconsIcon } from '@hugeicons/react'
import { Call02Icon, CallEnd01Icon, Mic01Icon, MicOff01Icon } from '@hugeicons/core-free-icons'
import { useEffect, useState } from 'react'

import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassFloatingWindow } from '@/components/liquid-glass/glass-floating-window'

/** Where you would have the other side's `<video>`: Amina, in flat shapes. */
function Face() {
  return (
    <svg viewBox="0 0 160 100" role="img" aria-label="Amina" className="block w-full">
      <path fill="#7fb7be" d="M0 0h160v100H0z" />
      <path fill="#d3f3ee" d="M104 10h44v48h-44z" />
      <path fill="#7fb7be" d="M124 10h4v48h-4zm-20 22h44v4h-44z" />
      <path fill="#dacc3e" d="M34 100c0-20 14-30 34-30s34 10 34 30z" />
      <path fill="#3b2a26" d="M44 48c0-18 10-28 24-28s24 10 24 28v22c0 6-48 6-48 0z" />
      <path fill="#b9785a" d="M61 60h14v14c0 6-14 6-14 0z" />
      <path fill="#cf8d6c" d="M54 44c0-10 5-14 14-14s14 4 14 14c0 14-5 23-14 23s-14-9-14-23z" />
      <path fill="#3b2a26" d="M52 44c0-12 6-18 16-18s16 6 16 18c-6-2-12-6-15-11-3 5-10 9-17 11z" />
      <path fill="none" stroke="#7d4a35" strokeWidth="1.6" strokeLinecap="round" d="M63 56c3 3 7 3 10 0" />
    </svg>
  )
}

const time = (seconds: number) => `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, '0')}`

// Start the call: its window stands over the page, in the corner it was left in the last time, and the
// page stays in use. Throw it: with `snap` it goes to the nearest corner. Fold it, and the pill says how
// long the call has been. On a phone it stands at the foot.
export default function Demo() {
  const [open, setOpen] = useState(false)
  const [muted, setMuted] = useState(false)
  const [seconds, setSeconds] = useState(0)
  useEffect(() => {
    if (!open) return setSeconds(0)
    const timer = setInterval(() => setSeconds((was) => was + 1), 1000)
    return () => clearInterval(timer)
  }, [open])
  return (
    <div className="flex h-40 items-center justify-center">
      <GlassButton size="lg" icon={<HugeiconsIcon icon={Call02Icon} />} iconPosition="start" disabled={open} onClick={() => setOpen(true)}>
        Call Amina
      </GlassButton>
      <GlassFloatingWindow
        open={open}
        onOpenChange={setOpen}
        title={
          <>
            Amina <span className="ms-1 font-normal tabular-nums opacity-70">{time(seconds)}</span>
          </>
        }
        snap
        resizable={false}
        width={280}
        storageKey="call-window"
        closeLabel="Hang up"
        bodyClassName="p-0"
      >
        <Face />
        <div className="flex justify-center gap-3 py-3">
          <button
            type="button"
            aria-label="Microphone"
            aria-pressed={!muted}
            onClick={() => setMuted(!muted)}
            className="grid size-11 cursor-pointer place-items-center rounded-full bg-current/10 hover:bg-current/15 [&_svg]:size-5"
          >
            <HugeiconsIcon icon={muted ? MicOff01Icon : Mic01Icon} />
          </button>
          <button type="button" aria-label="End call" onClick={() => setOpen(false)} className="grid size-11 cursor-pointer place-items-center rounded-full bg-[#e0202a] text-white hover:brightness-95 [&_svg]:size-5">
            <HugeiconsIcon icon={CallEnd01Icon} />
          </button>
        </div>
      </GlassFloatingWindow>
    </div>
  )
}
```

`snap` keeps it in the corners, and `storageKey` remembers which one it was in, in this browser. `bodyClassName="p-0"` lets a picture fill it. The title can be anything: folded, the pill still shows it.

### Several, in a frame

```tsx
import { GlassFloatingWindow } from '@/components/liquid-glass/glass-floating-window'

const layers = ['Sun', 'Mountains', 'Sea', 'Boat']
const notes = [
  { who: 'Mateo', text: 'Move the boat a little to the left?' },
  { who: 'Yuki', text: 'The sun could be lower.' },
]

// Three windows in one frame: the one you press comes to the front. The arrow keys move the one whose
// title bar has the focus, with Shift they size it, and Enter takes it to the next corner.
export default function Demo() {
  return (
    <div className="relative isolate h-[30rem] w-full max-w-2xl overflow-clip rounded-[28px] bg-[#f9cba0] text-neutral-900">
      <div aria-hidden className="absolute inset-0">
        <span className="absolute top-[18%] left-[62%] size-28 rounded-full bg-[#fff1c9]" />
        <span className="absolute top-[42%] left-0 h-[30%] w-[46%] rounded-t-[90px] bg-[#b0607a]" />
        <span className="absolute top-[48%] left-[36%] h-[24%] w-[64%] rounded-t-[70px] bg-[#7b3f5e]" />
        <span className="absolute inset-x-0 top-[62%] bottom-0 bg-[#2f6f8f]" />
        <span className="absolute inset-x-0 top-[70%] h-2 bg-[#4487a5]" />
        <span className="absolute inset-x-0 top-[84%] h-2 bg-[#4487a5]" />
        <span className="absolute top-[64%] left-[42%] h-10 w-36 rounded-b-full bg-[#c8402f]" />
        <span className="absolute top-[40%] left-[52%] h-28 w-16 rounded-tr-full bg-[#fdf6ea]" />
      </div>
      <GlassFloatingWindow inline title="Layers" corner="top-start" width={200} minWidth={160}>
        <ul className="flex flex-col gap-2.5">
          {layers.map((layer) => (
            <li key={layer}>{layer}</li>
          ))}
        </ul>
      </GlassFloatingWindow>
      <GlassFloatingWindow inline title="Notes" corner="bottom-end" width={260}>
        <ul className="flex flex-col gap-3 leading-5">
          {notes.map(({ who, text }) => (
            <li key={who}>
              <span className="font-semibold">{who}</span>
              <br />
              {text}
            </li>
          ))}
        </ul>
      </GlassFloatingWindow>
      <GlassFloatingWindow inline title="History" corner="bottom-start" defaultMinimized width={220}>
        <p className="leading-5">12 changes since this morning, the last one 4 minutes ago.</p>
      </GlassFloatingWindow>
    </div>
  )
}
```

With `inline` a window stays inside the positioned box around it: an editor's canvas, an app preview. Clip that box (`overflow-clip`), since the glass is drawn a little past the window's edge.

## API reference

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title` | `ReactNode` | — | What it is, in a word or two: it names the window and its pill. |
| `icon` | `ReactNode` | — | An icon before the title. |
| `open / defaultOpen / onOpenChange` | `boolean / boolean / (open: boolean) => void` | `defaultOpen: true` | Whether it is there. It is closed with its button or Escape. |
| `minimized / defaultMinimized / onMinimizedChange` | `boolean / boolean / (minimized: boolean) => void` | `false` | Whether it is folded into its pill. |
| `corner` | `'top-start' \| 'top-end' \| 'bottom-start' \| 'bottom-end'` | `'bottom-end'` | Where it stands at first. |
| `snap` | `boolean` | `false` | Let go of, it goes to the nearest corner. |
| `resizable` | `boolean` | `true` | Whether its edges can be pulled. |
| `width / height` | `number` | `320 / auto` | Its size at first, in px. Without a height it is as tall as what it holds. |
| `minWidth / minHeight` | `number` | `220 / 140` | The smallest it can be pulled, in px. |
| `storageKey` | `string` | — | Remembers its place, its size and whether it is folded, in this browser, under this name. |
| `inline` | `boolean` | `false` | Keeps it inside the positioned box around it instead of over the page. |
| `tint / blur / optics` | `number / number / GlassOptics` | `0.6 / 10.25` | Its glass, as on Dialog. |
| `moveLabel / moveHint` | `string` | `'Move' / 'Arrow keys move it…'` | What a screen reader says for the title bar: before the title, and how to move it by keys. |
| `minimizeLabel / closeLabel` | `string` | `'Minimize' / 'Close'` | The names of the two buttons, in the page's language. |
| `className` | `string` | — | On the window: its layer (`z-*`; 50 and up by default, the one in use on top). |
| `bodyClassName` | `string` | — | On what holds your content: its padding. |

## Accessibility

- A `dialog` named by its title that is not modal: the page stays in use, and the window takes no focus when it opens. Closed or folded, it hands the focus on.
- The title bar is a button: the arrow keys move the window by 16 px (with `snap`, to the corner on that side), with Shift they size it, Enter takes it to the next corner, and its folded pill is a button too. Nothing needs a drag.
- Escape during a drag puts it back where it was; otherwise it closes the window the focus is in, after anything that has opened in it.
- With reduced motion it is in its new place at once. Without WebGL2 it is a plain frosted panel that moves the same.

Source: https://liquidglass.onemorethink.dev/docs/floating-window

# GlassAccordion

> A list of glass pills that each open into a card: the pill grows in width and height into a card with its content while the others make room, and up and down buttons step from card to card. A block of tiles that part is its other form.

```tsx
import {
  GlassAccordion,
  GlassAccordionClose,
  GlassAccordionContent,
  GlassAccordionItem,
  GlassAccordionList,
  GlassAccordionNext,
  GlassAccordionPrevious,
  GlassAccordionTrigger,
} from '@/components/liquid-glass/glass-accordion'

const COLS = 15
const ROWS = 13

/** 1 around the middle of the grid, falling to 0 at its edge. */
const fade = (col: number, row: number) => {
  const distance = Math.hypot((col - (COLS - 1) / 2) / (COLS / 2), (row - (ROWS - 1) / 2) / (ROWS / 2))
  return Math.min(1, Math.max(0, (1 - distance) / 0.45))
}

const pillars = [
  { value: 'shahada', title: 'Shahada', text: 'The testimony that there is no god but Allah, and that Muhammad is His messenger.' },
  { value: 'salah', title: 'Salah', text: 'Five prayers a day, at dawn, noon, afternoon, sunset and night, facing the Kaaba.' },
  { value: 'zakat', title: 'Zakat', text: 'One fortieth of the savings held for a year, given to those in need.' },
  { value: 'sawm', title: 'Sawm', text: 'The fast of Ramadan: no food or drink from dawn until sunset, for a month.' },
  { value: 'hajj', title: 'Hajj', text: 'The pilgrimage to Mecca, once in a lifetime for those who are able to make it.' },
]

// Press a pill: it grows into a card with its text while the others make room. The arrows step
// from card to card without closing one; the cross, or Escape, hands the card back to its pill.
// Behind them, only the Press demo's fine grid on the page's own colour, centred on the list:
// plain DOM, every cell draws its own top and left line, fainter towards the edge.
export default function Demo() {
  return (
    <GlassAccordion className="flex h-[34rem] max-w-xl items-center gap-4 px-4 sm:gap-6">
      <div aria-hidden className="absolute top-1/2 left-1/2 -z-10 grid -translate-x-1/2 -translate-y-1/2 grid-cols-[repeat(15,40px)]">
        {Array.from({ length: COLS * ROWS }, (_, i) => (
          <span key={i} className="relative size-10" style={{ opacity: fade(i % COLS, Math.floor(i / COLS)) }}>
            <span className="absolute inset-x-0 top-0 h-px bg-black/10 dark:bg-white/10" />
            <span className="absolute inset-y-0 left-0 w-px bg-black/10 dark:bg-white/10" />
          </span>
        ))}
      </div>
      <div className="flex flex-col gap-5">
        <GlassAccordionPrevious aria-label="Previous pillar" />
        <GlassAccordionNext aria-label="Next pillar" />
      </div>
      <GlassAccordionList aria-label="The five pillars of Islam">
        {pillars.map((pillar) => (
          <GlassAccordionItem key={pillar.value} value={pillar.value}>
            <GlassAccordionTrigger>{pillar.title}</GlassAccordionTrigger>
            <GlassAccordionContent>
              <p>
                <span className="font-medium">{pillar.title}.</span> {pillar.text}
              </p>
            </GlassAccordionContent>
          </GlassAccordionItem>
        ))}
      </GlassAccordionList>
      <GlassAccordionClose aria-label="Close" className="absolute end-4 top-4" />
    </GlassAccordion>
  )
}
```

**Use it for**

- A short list of things to look at one at a time, each with a few lines to say: the five pillars of Islam, the features of a product on a landing page, the steps of a tour beside a picture.
- Questions and answers, the sections of a settings page, the details of an order: use the tiles (`variant="tiles"`).

**Not for**

- Switching between views of the same thing, where one is always shown: use Tabs.
- Actions, or a value to pick: use Menu, Dropdown Menu or Select.
- Content everyone needs to read: do not hide it behind a press.

```bash
npx shadcn@4.24.1 add https://liquidglass.onemorethink.dev/r/accordion.json
```

> The behaviour (which items are open, the keyboard, the headings, ARIA, find in page) comes from UI SDK, so Accordion needs `@ui-sdk/core` and `@ui-sdk/react`. The install command adds them at the exact version this was built on: UI SDK is in beta and its API may still change.

## Usage

```tsx
import {
  GlassAccordion,
  GlassAccordionClose,
  GlassAccordionContent,
  GlassAccordionItem,
  GlassAccordionList,
  GlassAccordionNext,
  GlassAccordionPrevious,
  GlassAccordionTrigger,
} from '@/components/liquid-glass/glass-accordion'

<GlassAccordion>
  <GlassAccordionPrevious />
  <GlassAccordionNext />

  <GlassAccordionList>
    <GlassAccordionItem value="salah">
      <GlassAccordionTrigger>Salah</GlassAccordionTrigger>
      <GlassAccordionContent>Five prayers a day, facing the Kaaba.</GlassAccordionContent>
    </GlassAccordionItem>
    <GlassAccordionItem value="sawm">
      <GlassAccordionTrigger>Sawm</GlassAccordionTrigger>
      <GlassAccordionContent>The fast of Ramadan, from dawn until sunset.</GlassAccordionContent>
    </GlassAccordionItem>
  </GlassAccordionList>

  <GlassAccordionClose />
</GlassAccordion>
```

Closed, every item is a pill as wide as its label. Press one and it grows into a card over 0.45 s (0.3 s with `tempo="quick"`, shrinking back in 0.25 s), width and height together, while the pills above and below make room. Its label leaves at once; the content arrives once the card has room for it, rising a little. Press another pill and the two change places. The motion is that of Chánh Đại's Apple Accordion (MIT), written on the engine's frame so each pill's glass is drawn at the size the pill has on that frame.

A card is closed by Escape, by `GlassAccordionClose`, or by opening another: its own label is gone while it is open. `GlassAccordionPrevious` and `GlassAccordionNext` open the item above or below without closing the card, and skip disabled items. The three buttons show only while a card is open and are yours to place, with classes; leave them out if you do not need them. The items go inside `GlassAccordionList`, and a card is at most 400 px wide and never wider than the accordion less 80 px. `value` and `onValueChange` say which card is open (a list, as UI SDK keeps it), to show something beside the list that goes with it.

The pills wear the glass of everything that opens over the page, Dialog's pane among them: a 60% tint (white, or black on a dark page), a 10 px frost and a rim that bends the page close to the edge. So put the accordion over something: a picture, a coloured section, a page of text. `tint`, `blur` and `optics` on `GlassAccordion` set your own, and the text follows the tone of the glass.

## Tiles

### A block of tiles that part (variant="tiles")

```tsx
import { GlassAccordion, GlassAccordionContent, GlassAccordionItem, GlassAccordionTrigger } from '@/components/liquid-glass/glass-accordion'

const COLS = 13
const ROWS = 11

/** 1 around the middle of the grid, falling to 0 at its edge. */
const fade = (col: number, row: number) => {
  const distance = Math.hypot((col - (COLS - 1) / 2) / (COLS / 2), (row - (ROWS - 1) / 2) / (ROWS / 2))
  return Math.min(1, Math.max(0, (1 - distance) / 0.45))
}

const questions = [
  {
    value: 'hours',
    question: 'When does the fast begin and end?',
    answer: 'It begins at dawn, with the call to the fajr prayer, and ends at sunset, with the call to maghrib.',
  },
  {
    value: 'excused',
    question: 'Who may leave the fast?',
    answer: 'The sick and the traveller may leave it and make up the days later. Those who cannot fast at all feed a person in need for each day.',
  },
  {
    value: 'fitr',
    question: 'What is zakat al-fitr?',
    answer: 'A small charity given for every member of the household before the Eid prayer, so that no one goes without on the day of Eid.',
  },
  {
    value: 'zakat',
    question: 'How is zakat worked out?',
    answer: 'One fortieth of the savings above the nisab that have been held for a lunar year.',
  },
]

// Press a question: its tile steps away from the block, its corners round, and its height springs
// open a little past its size while the answer clears from a blur. Press another and the two
// move together. Behind the tiles, only the Press demo's fine grid on the page's own colour,
// centred on them: plain DOM, every cell draws its own top and left line, fainter towards the edge.
export default function Demo() {
  return (
    <div className="relative isolate flex h-[30rem] w-full max-w-xl items-center justify-center">
      <div aria-hidden className="absolute top-1/2 left-1/2 -z-10 grid -translate-x-1/2 -translate-y-1/2 grid-cols-[repeat(13,40px)]">
        {Array.from({ length: COLS * ROWS }, (_, i) => (
          <span key={i} className="relative size-10" style={{ opacity: fade(i % COLS, Math.floor(i / COLS)) }}>
            <span className="absolute inset-x-0 top-0 h-px bg-black/10 dark:bg-white/10" />
            <span className="absolute inset-y-0 left-0 w-px bg-black/10 dark:bg-white/10" />
          </span>
        ))}
      </div>
      <GlassAccordion variant="tiles" defaultValue={['hours']} className="max-w-md">
        {questions.map((item) => (
          <GlassAccordionItem key={item.value} value={item.value}>
            <GlassAccordionTrigger>{item.question}</GlassAccordionTrigger>
            <GlassAccordionContent>{item.answer}</GlassAccordionContent>
          </GlassAccordionItem>
        ))}
      </GlassAccordion>
    </div>
  )
}
```

`variant="tiles"` is the accordion for questions and answers. Its items are the accordion's own children, with no list and no buttons. Closed, the tiles lie against each other as one block: only its outer corners are round. Press a question and its tile steps 10 px away from its neighbours, all four of its corners round, and the corners that face it round with them. Its height opens on a spring that goes about a tenth past its size and settles; closing, it sinks as far under its rest height and comes back. The answer clears from a 2 px blur as it fades in. Pressing the open tile closes it, and `bounce={false}` lets the height settle without going past its size.

```tsx
<GlassAccordion variant="tiles" defaultValue={['hours']}>
  <GlassAccordionItem value="hours">
    <GlassAccordionTrigger>When does the fast begin and end?</GlassAccordionTrigger>
    <GlassAccordionContent>From dawn until sunset.</GlassAccordionContent>
  </GlassAccordionItem>
  <GlassAccordionItem value="fitr">
    <GlassAccordionTrigger>What is zakat al-fitr?</GlassAccordionTrigger>
    <GlassAccordionContent>A charity given before the Eid prayer.</GlassAccordionContent>
  </GlassAccordionItem>
</GlassAccordion>
```

## More than one open

One item is open at a time. `multiple` lets several stay open: each pill is its own card, and each open tile stands apart. `collapsible={false}` keeps one item open at all times. `value` and `onValueChange` control it; the value is always a list of the open items.

```tsx
const [open, setOpen] = useState(['profile'])

<GlassAccordion variant="tiles" multiple value={open} onValueChange={setOpen}>
  <GlassAccordionItem value="profile">…</GlassAccordionItem>
  <GlassAccordionItem value="billing">…</GlassAccordionItem>
  <GlassAccordionItem value="team" disabled>…</GlassAccordionItem>
</GlassAccordion>
```

## Content the page can find

Closed content leaves the page. `keepMounted` keeps it in the HTML, hidden, so a crawler that runs no script still reads it; `hiddenUntilFound` also lets the browser's find in page match its text, and the item opens when it does. Set either on `GlassAccordion` for every item, or on one `GlassAccordionContent`.

> Speed: the preview above has a Default / Quick switch. Quick plays Emil Kowalski's timings; the default is the speed the glass was made with. Set it on one component with `tempo`, or for the whole page once with `setGlassTempo('quick')`; the prop wins over the page. Nothing extra to install.

## API reference

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `tempo` | `'default' \| 'quick'` | `'default'` | On `GlassAccordion`: `quick`: a card opens in 0.3 s and closes in 0.25 instead of 0.45, and the tiles move on a stiffer spring (Emil Kowalski's timings). Left out: the page's tempo (`setGlassTempo`), else `default`, the speed it was made with. |
| `variant` | `'pills' \| 'tiles'` | `'pills'` | Pills that each open into a card, or a block of tiles that part to let one open. |
| `value / defaultValue / onValueChange` | `string[] / string[] / (value: string[], details) => void` | — | On `GlassAccordion`: the values of the open items. Control them yourself, or let the accordion keep its own state. |
| `multiple` | `boolean` | `false` | Whether several items can be open at once. |
| `collapsible` | `boolean` | `true` | Whether the open item can close. `false` keeps one open. |
| `disabled` | `boolean` | `false` | Stops every item from opening or closing. On `GlassAccordionItem`: that item. |
| `bounce` | `boolean` | `true` | Tiles: whether the height goes a little past its size before it settles. |
| `tint / blur / optics` | `number / number / GlassOptics` | `0.6 / 10.25` | The glass, as on Card: how much tint covers the page, how much it is frosted (px), and the fine-tuning. |
| `keepMounted / hiddenUntilFound` | `boolean` | `false` | Keep closed content in the page, hidden; let find in page open it. Also on `GlassAccordionContent`, for one item. |
| `controller` | `AccordionController` | — | From `createAccordionController()`: opens, closes and toggles items from anywhere (`open(value)`, `closeAll()`). |
| `GlassAccordionList className` | `string` | — | Pills: the column the items stand in (`flex flex-col items-start gap-3`). |
| `GlassAccordionItem value` | `string` | — | Names the item in the accordion's `value`; the up and down buttons step only to items that have one. `onOpenChange` runs before it opens or closes. |
| `GlassAccordionItem className` | `string` | — | Classes for the pill (its corners are 28 px; its size belongs to the motion) or for the tile (`px-6` by default; its 18 px corners and the 10 px around an open tile belong to the motion). |
| `GlassAccordionTrigger / GlassAccordionContent className` | `string` | — | Classes for the label (a pill's: `h-14 ps-3.5 pe-8 text-base font-medium`) and for the content (a card's: `p-7 text-base`). |
| `GlassAccordionPrevious / Next / Close` | `button props` | — | Pills: the kit's own `GlassButton`, as 36 px discs. `className` places them, `aria-label` names them in your language (default `Previous`, `Next`, `Close`), and `children` replaces the icon. |

## Accessibility

- Every label is a `<button>` inside a heading (`h3`), with `aria-expanded` and `aria-controls`; its content is a `region` named by the label.
- Pills: focus moves into the card as it opens, and Escape or Close returns it to the pill. The up and down buttons keep focus, so pressing one again keeps stepping; at an end they are `aria-disabled`, not removed.
- Tiles: Tab moves from question to question; Enter and Space open and close.
- Closed content is out of the page, or hidden with `keepMounted`, so it is never read or focused while closed.
- With reduced motion a card or a tile takes its size at once and the content only fades. Without WebGL2 the pills and the tiles are plain frosted panels.

Source: https://liquidglass.onemorethink.dev/docs/accordion

# GlassToaster

> News that arrives on the page: the page leans in towards the place where a toast is about to stand, the toast comes up out of it, and a ripple runs out as the page lets go. Toasts pile up behind the newest one; press the pile and it opens into a list under a header of glass buttons that shows less or clears it. Each toast is swiped away.

```tsx
import { HugeiconsIcon } from '@hugeicons/react'
import { Notification01Icon } from '@hugeicons/core-free-icons'
import { useEffect, useRef, useState } from 'react'

import { GlassButton } from '@/components/liquid-glass'
import { createToaster, GlassToaster } from '@/components/liquid-glass/glass-toast'

const COLS = 13
const ROWS = 7

/** 1 around the middle of the grid, falling to 0 at its edge. */
const fade = (col: number, row: number) => {
  const distance = Math.hypot((col - (COLS - 1) / 2) / (COLS / 2), (row - (ROWS - 1) / 2) / (ROWS / 2))
  return Math.min(1, Math.max(0, (1 - distance) / 0.45))
}

const NEWS = [
  { title: 'Event created', description: 'Friday, June 12 at 10:00', action: 'Undo' },
  { title: 'Message sent', description: 'To the whole design team', action: 'Undo' },
  { title: 'Hollis joined the board', description: 'They can edit the launch plan', action: 'Open' },
  { title: 'Invoice sent', description: 'Inès Moreau · $240.00', action: 'View' },
]

// Press it: at the top right of the screen the page leans in, a toast comes up out of it and a
// ripple runs out as the page lets go. Press again and the toasts pile up behind the newest.
// Press the pile and it opens into a list under its header: Show less folds it back, and the
// cross opens into Clear under the pointer. Swipe a toast down, close it from its
// corner, or wait: each leaves by itself after five seconds.
// The toaster here is the demo's own (`createToaster`), so its toasts do not mix with the page's.
// In an app, place `<GlassToaster />` once and call `toast()` from anywhere.
// Behind the button, only the Press demo's fine grid on the page's own colour, centred on it:
// plain DOM, every cell draws its own top and left line, fainter towards the edge.
export default function Demo() {
  const [toast] = useState(() => createToaster())
  const count = useRef(0)
  // The toasts leave with the demo.
  useEffect(() => () => void toast.dismiss(), [toast])
  const notify = () => {
    const news = NEWS[count.current++ % NEWS.length]
    toast(news.title, { description: news.description, action: { label: news.action } })
  }
  return (
    <div className="relative isolate flex h-[22rem] w-full max-w-xl items-center justify-center">
      <div aria-hidden className="absolute top-1/2 left-1/2 -z-10 grid -translate-x-1/2 -translate-y-1/2 grid-cols-[repeat(13,40px)]">
        {Array.from({ length: COLS * ROWS }, (_, i) => (
          <span key={i} className="relative size-10" style={{ opacity: fade(i % COLS, Math.floor(i / COLS)) }}>
            <span className="absolute inset-x-0 top-0 h-px bg-black/10 dark:bg-white/10" />
            <span className="absolute inset-y-0 left-0 w-px bg-black/10 dark:bg-white/10" />
          </span>
        ))}
      </div>
      <GlassButton size="lg" icon={<HugeiconsIcon icon={Notification01Icon} />} iconPosition="start" onClick={notify}>
        Notify
      </GlassButton>
      <GlassToaster toaster={toast} title="Notifications" />
    </div>
  )
}
```

**Use it for**

- News that asks nothing of the visitor, or offers one way back: saved, sent, copied, archived with an Undo.
- The outcome of something that took a moment: an upload, a save over a slow connection. One toast loads, then turns into the result.
- Something nobody pressed: a message from someone else, a payment that came in.

**Not for**

- A question that must be answered: use Dialog with `alert`. A toast leaves by itself.
- What is wrong with one field of a form: say it beside the field, where it stays.
- Every row checked or every key typed: the page leaning in marks a moment, and a moment that repeats is noise. Keep such toasts rare, or give the toaster `gather={false}`.

```bash
npx shadcn@4.24.1 add https://liquidglass.onemorethink.dev/r/toast.json
```

> The behaviour (the queue and its timers, the top layer, the stack's measures, the swipe, F6 and Escape, the announcements to screen readers) comes from UI SDK, so Toast needs `@ui-sdk/core` and `@ui-sdk/react`. The install command adds them at the exact version this was built on: UI SDK is in beta and its API may still change.

## Usage

```tsx
import { GlassToaster, toast } from '@/components/liquid-glass/glass-toast'

// Once, near the root of your app.
<GlassToaster />

// From anywhere: a component, a server action's callback, plain code.
toast('Event created')
toast.success('Changes saved', { description: 'Friday at 10:00' })
toast('Message archived', { action: { label: 'Undo', onAction: restore } })
```

Place `GlassToaster` once and call `toast()` from anywhere; it returns the toast's id. As a toast arrives, the page around where it will stand is drawn in towards that place for a third of a second, softening in a ring around it. Half way through, the toast comes up out of it: it fades up as it grows from 80%, lands a little past its size and settles, on the spring Dialog's pane rises on. Then the page lets go and one crest runs outwards, leaving it flat. The toast wears the glass of every surface that opens over the page (Dialog's pane, a Popover, a Menu): a 60% tint, a 10 px frost and a rim that bends the page it covers, and its text follows the tone of the glass.

The stack stands at the top right of the screen unless you place it elsewhere (`side`, `align`). Newer toasts come in front: the ones behind stand as tall as the newest, a little smaller each, and show 10 px under it. It looks the same wherever it stands, the newest on top and the rest under it: at the bottom of the screen the stack stands on its place, so the newest is lifted by the ones under it. Press the pile, or move the keyboard's focus into it, and it opens into a list, as a notification centre does: each toast under the one before it, below a header with the list's name (`title`) and two small glass buttons. The header's row only frosts the page behind it, with the toasts' own blur: no tint, no line, no bend and no edge. The frost has nowhere it begins: it grows from nothing well past the row to twice the toasts' blur under the name, so the name reads over whatever the list covers and no card stands behind it. Show less folds the list back into the pile. The other is a cross that opens into Clear while the pointer is on it, as Show less folds into an arrow, and dismisses every toast. The words are yours to translate (`labels`), `expanded` keeps the stack a list, and a list left with one toast closes by itself. The timers wait while the pointer or focus is in the stack. A toast leaves after five seconds (`duration`, in ms, on one toast or on a toaster made with `createToaster`; `Infinity` keeps it). It can be swiped towards the edge it stands on or the end it is aligned to, the glass following the finger over a picture of the page it already has, and the close button in its corner shows while the pointer is on it. However a toast is closed, it goes where it stands, as a notification does: within a seventh of a second what it says blurs away and the glass fades as it grows a little, so the page shows sharp through it before it has gone. A swiped one goes the same way on its way off to the side.

## Types and promises

`toast.success`, `.info`, `.warning`, `.error` and `.loading` set the toast's type: it brings its own icon, and decides how the toast is announced (an error interrupts, the others wait for a pause). `toast.promise()` shows a loading toast and turns the same toast into the result when the promise settles; each message is a string, or options with a description and an action. A loading toast stays until it is updated or dismissed.

### Every type, and a promise

```tsx
import { useEffect, useState } from 'react'

import { GlassButton } from '@/components/liquid-glass'
import { createToaster, GlassToaster } from '@/components/liquid-glass/glass-toast'

const COLS = 13
const ROWS = 7

/** 1 around the middle of the grid, falling to 0 at its edge. */
const fade = (col: number, row: number) => {
  const distance = Math.hypot((col - (COLS - 1) / 2) / (COLS / 2), (row - (ROWS - 1) / 2) / (ROWS / 2))
  return Math.min(1, Math.max(0, (1 - distance) / 0.45))
}

/** An upload that takes two seconds, and fails every second time. */
let uploads = 0
const upload = () => new Promise<void>((resolve, reject) => setTimeout(++uploads % 2 ? resolve : () => reject(new Error('Network error')), 2000))

// Each type brings its own icon, and says how the toast is announced: an error interrupts a
// screen reader, the others wait for a pause. `toast.promise` shows one toast that loads, then
// turns into the result in place: saved the first time, failed the second, with a way to retry.
// The stack stands at the bottom of the screen, at its end (`side`, `align`).
// Behind the buttons, only the Press demo's fine grid on the page's own colour, centred on them:
// plain DOM, every cell draws its own top and left line, fainter towards the edge.
export default function Demo() {
  const [toast] = useState(() => createToaster())
  // The toasts leave with the demo.
  useEffect(() => () => void toast.dismiss(), [toast])
  const send = () => {
    toast.promise(upload, {
      loading: 'Uploading photos…',
      success: { title: 'Photos uploaded', description: '12 photos added to Summer trip' },
      error: { title: 'Upload failed', description: 'Check your connection and try again.', action: { label: 'Retry', onAction: send } },
    })
  }
  return (
    <div className="relative isolate flex h-[22rem] w-full max-w-xl items-center justify-center">
      <div aria-hidden className="absolute top-1/2 left-1/2 -z-10 grid -translate-x-1/2 -translate-y-1/2 grid-cols-[repeat(13,40px)]">
        {Array.from({ length: COLS * ROWS }, (_, i) => (
          <span key={i} className="relative size-10" style={{ opacity: fade(i % COLS, Math.floor(i / COLS)) }}>
            <span className="absolute inset-x-0 top-0 h-px bg-black/10 dark:bg-white/10" />
            <span className="absolute inset-y-0 left-0 w-px bg-black/10 dark:bg-white/10" />
          </span>
        ))}
      </div>
      <div className="flex max-w-sm flex-wrap justify-center gap-3">
        <GlassButton onClick={() => toast.success('Changes saved')}>Success</GlassButton>
        <GlassButton onClick={() => toast.info('A new version is ready', { description: 'Reload the page to use it.' })}>Info</GlassButton>
        <GlassButton onClick={() => toast.warning('Storage is almost full')}>Warning</GlassButton>
        <GlassButton onClick={() => toast.error('Changes not saved', { description: 'You are offline. Reconnect, then try again.' })}>Error</GlassButton>
        <GlassButton onClick={send}>Promise</GlassButton>
      </div>
      <GlassToaster toaster={toast} side="bottom" align="end" />
    </div>
  )
}
```

## Actions

An `action` is a soft pill at the end of the toast, like Undo; with an `href` it is a link. Pressing it runs `onAction` and closes the toast, and a Promise returned from it keeps the toast open and the button pending until it settles. A `cancel` is a second button, plain text beside the action, that only dismisses (`GlassToastClose` in a toast you render yourself). `onDismiss` tells you why a toast is closing (`timeout`, `swipe`, `close-press`, `escape-key`, `action`), and `dismissible: false` takes the swipe, Escape and the corner button away for a toast that has to be answered with its own button.

```tsx
const id = toast('Message archived', {
  action: { label: 'Undo', onAction: async () => { await restore() } },
  onDismiss: ({ reason }) => console.log(reason),
})

toast.update(id, { title: 'Message restored', type: 'success' })
toast.dismiss(id) // or toast.dismiss() for every toast
```

## A toast of your own

The toaster's children render each toast. `GlassToast` is the pane of glass; put `GlassToastTitle`, `GlassToastDescription`, `GlassToastAction` and `GlassToastClose` in it, and anything of yours beside them. Empty, each part shows the text of the toast it is in. `icon` replaces the type's icon with an avatar or an app's mark, and whatever else a toast needs travels in `data`. `side` and `align` place the stack: `top` or `bottom`, and `start`, `center` or `end`; the page leans in wherever it stands.

### Messages, at the bottom of the screen

```tsx
import { HugeiconsIcon } from '@hugeicons/react'
import { Mail01Icon } from '@hugeicons/core-free-icons'
import { useEffect, useRef, useState } from 'react'

import { GlassButton } from '@/components/liquid-glass'
import { createToaster, GlassToast, GlassToastAction, GlassToastDescription, GlassToastTitle, GlassToaster } from '@/components/liquid-glass/glass-toast'

type Sender = { initials: string; color: string }

const COLS = 13
const ROWS = 7

/** 1 around the middle of the grid, falling to 0 at its edge. */
const fade = (col: number, row: number) => {
  const distance = Math.hypot((col - (COLS - 1) / 2) / (COLS / 2), (row - (ROWS - 1) / 2) / (ROWS / 2))
  return Math.min(1, Math.max(0, (1 - distance) / 0.45))
}

const MESSAGES = [
  { title: 'Hollis Grant', description: 'Can you review the draft before noon?', data: { initials: 'HG', color: '#2563eb' } },
  { title: 'Inès Moreau', description: 'The invoice went out this morning.', data: { initials: 'IM', color: '#db2777' } },
  { title: 'Tomás Rey', description: 'Lunch at one? The usual place.', data: { initials: 'TR', color: '#059669' } },
]

// A toast of your own: the toaster's children render each toast, and whatever else it needs
// comes in `data`. Here every message carries its sender, drawn as a disc of flat colour before
// the text, and the stack stands at the bottom of the screen, in the middle: the page leans in
// towards it there. Swipe a message down to dismiss it.
// Behind the button, only the Press demo's fine grid on the page's own colour, centred on it:
// plain DOM, every cell draws its own top and left line, fainter towards the edge.
export default function Demo() {
  const [toast] = useState(() => createToaster({ duration: 8000 }))
  const [replied, setReplied] = useState('')
  const count = useRef(0)
  // The toasts leave with the demo.
  useEffect(() => () => void toast.dismiss(), [toast])
  const receive = () => {
    const message = MESSAGES[count.current++ % MESSAGES.length]
    toast({ ...message, action: { label: 'Reply', onAction: () => setReplied(message.title) } })
  }
  return (
    <div className="relative isolate flex h-[22rem] w-full max-w-xl flex-col items-center justify-center gap-4">
      <div aria-hidden className="absolute top-1/2 left-1/2 -z-10 grid -translate-x-1/2 -translate-y-1/2 grid-cols-[repeat(13,40px)]">
        {Array.from({ length: COLS * ROWS }, (_, i) => (
          <span key={i} className="relative size-10" style={{ opacity: fade(i % COLS, Math.floor(i / COLS)) }}>
            <span className="absolute inset-x-0 top-0 h-px bg-black/10 dark:bg-white/10" />
            <span className="absolute inset-y-0 left-0 w-px bg-black/10 dark:bg-white/10" />
          </span>
        ))}
      </div>
      <GlassButton size="lg" icon={<HugeiconsIcon icon={Mail01Icon} />} iconPosition="start" onClick={receive}>
        New message
      </GlassButton>
      <p aria-live="polite" className="h-5 text-sm text-neutral-500 dark:text-neutral-400">
        {replied && `Replying to ${replied}`}
      </p>
      <GlassToaster toaster={toast} side="bottom" align="center" aria-label="Messages">
        {(item) => {
          const sender = item.data as Sender
          return (
            <GlassToast
              icon={
                <span aria-hidden className="grid size-9 shrink-0 place-items-center rounded-full text-xs font-semibold text-white" style={{ background: sender.color }}>
                  {sender.initials}
                </span>
              }
            >
              <div className="flex min-w-0 flex-1 flex-col gap-0.5">
                <GlassToastTitle />
                <GlassToastDescription />
              </div>
              <GlassToastAction />
            </GlassToast>
          )
        }}
      </GlassToaster>
    </div>
  )
}
```

## The page leaning in

The lean is `gatherPage()`, in `glass-gather.ts`, and it is ported from the page effect of glimm (glimm.dev, MIT): the gather that reads the page further out around a point, the ring of blur around it, and the crest and trough of the ripple are its, with its numbers, but for the ring, which is wider for a toast: 40 px of blur where glimm has 16 (Sweep's lean keeps 16). glimm moves the page itself, which takes HTML-in-Canvas (Chrome 157 and later). This moves a picture of the page, painted by the kit's own `dom-snapshot`, so it runs wherever WebGL2 does. The picture is of the field around the toast alone and is taken once (again every 120 ms only while something in it moves by itself), and it shows only where it moves the page: everywhere else, and before and after, the page under it is the page. A scroll or a resize lets go at once. It carries no colour band of its own.

```tsx
// The page stays still: toasts only come up.
<GlassToaster gather={false} />

// The lean by itself, for something of your own that arrives (a point of the viewport, CSS px).
import { gatherPage } from '@/components/liquid-glass/glass-gather'

gatherPage({ x: 640, y: 80 })

// The lean alone, for a page that waits on something it was asked for: you say how far in it is
// (0 to 1 is a toast's own lean; up to 2 is further in) and when it ends. `keep` is left as it
// is while the page leans in around it. The ripple is yours to run too: where its crest is, as a
// share of the field (0 to 1), and how strong.
import { leanPage } from '@/components/liquid-glass/glass-gather'

const page = leanPage({ x: 640, y: 400 }, { keep: button })
page?.lean(1)
page?.ripple(0.4, 1)
page?.end()
```

## API reference

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `toast(message, options) / toast(options)` | `(…) => string` | — | Shows a toast and returns its id. `toast.success`, `.info`, `.warning`, `.error` and `.loading` set the type; `toast.promise(promise, { loading, success, error })` follows a promise; `toast.update(id, options)` changes one and `toast.dismiss(id?)` closes one, or all. |
| `title / description` | `ReactNode` | — | On a toast: the main message, and more detail under it. |
| `duration` | `number` | `5000` | On a toast, or in `createToaster({ duration })`: how long it shows, in ms. `Infinity` keeps it until it is dismissed. Timers wait while the pointer or focus is in the stack, and while the page is hidden. |
| `action` | `{ label, onAction?, href?, dismiss? }` | — | On a toast: a button that does something, like Undo. A Promise from `onAction` keeps the toast open until it settles; `href` makes it a link. |
| `cancel / dismissible / onDismiss` | `{ label, onCancel? } / boolean / (details) => void` | — | On a toast: a button that only dismisses it, whether the visitor can dismiss it (default `true`), and a callback with the reason it closes; `details.cancel()` keeps it. |
| `id / type / priority / data` | `string / ToastType / 'polite' \| 'assertive' / unknown` | — | On a toast: an id of your own (a toast with an id that is showing is updated in place), its type, how it is announced, and anything else for your own rendering. |
| `GlassToaster side / align` | `'top' \| 'bottom' / 'start' \| 'center' \| 'end'` | `'top' / 'end'` | Where the stack stands: the top right corner by default. On either side the newest is on top and the rest show under it. Swiping towards the side dismisses a toast and, unless it is centred, so does swiping towards the end it is aligned to. |
| `GlassToaster gather` | `boolean` | `true` | The page leans in towards a toast as it arrives, and ripples as it lets go. `false` leaves the page still. |
| `GlassToaster maxVisible / expanded` | `number / boolean` | `3 / false` | How many toasts show at once (the rest wait, with their timers stopped), and whether the stack is always a list (its header then has no Show less). |
| `GlassToaster title / labels` | `ReactNode / { less?: string; clear?: string }` | `— / { less: 'Show less', clear: 'Clear' }` | The name of the open list, at the start of its header (left out: the two buttons alone), and the words on those buttons, in the page's language. |
| `GlassToaster offset` | `number` | `16` | How far the stack keeps from the edges of the screen, in px. |
| `GlassToaster toaster` | `Toaster` | — | From `createToaster()`: a second queue, for a second toaster with its own toasts. |
| `GlassToaster shortcut / aria-label` | `string \| null / string` | `'F6' / 'Notifications'` | The key that moves focus into the stack and back (`null` turns it off), and the name of the region: set it in the page's language. |
| `GlassToaster tint / blur / optics` | `number / number / GlassOptics` | `0.6 / 10.25` | The toasts' glass, as on Card: how much tint covers the page, how much it is frosted (px), and the fine-tuning. |
| `GlassToaster children` | `(toast, item) => ReactNode` | — | Renders each toast, with `GlassToast` and its parts. Left out, a toast shows its icon, title, description, cancel button and action. |
| `GlassToast icon` | `ReactNode` | — | What stands before the text, in place of the type's icon. `null`: nothing. |
| `GlassToast className` | `string` | — | Classes for the pane: `rounded-[22px]` by default. |
| `GlassToastTitle / GlassToastDescription` | `children, className` | — | The toast's title and description; the toast's own text when they have no children. |
| `GlassToastAction onAction / dismiss` | `(event, details) => unknown / boolean` | — | The action's button. `onAction` runs in place of the toast's own; `dismiss={false}` keeps the toast open after it. |
| `GlassToastClose action` | `() => unknown` | — | A text button that closes the toast. Its `action` runs first; a Promise from it keeps the toast open until it settles. |

## Accessibility

- Every toast is announced once through a live region, without taking focus: politely, and an error at once. Keep messages short, and give one that has to stay `duration: Infinity`.
- While it has toasts the stack is a landmark named Notifications: set `aria-label` in the page's language.
- F6 moves focus to the newest toast and back, and the pile opens into a list as the keyboard's focus comes in; Tab goes through the header's buttons, the toasts and their buttons, and Escape dismisses the toast that has focus. The stack stays reachable over a modal dialog.
- The timers wait while the pointer or focus is in the stack, while the page is hidden and while its window is inactive.
- With reduced motion the page stays still and a toast only fades. Without WebGL2 it is a plain frosted panel, and the page stays still too.

Source: https://liquidglass.onemorethink.dev/docs/toast

# GlassAlert

> A message that stays on the page, where it matters: over the form it is about or at the head of a list. Close it and it folds away while what is under it moves up into its place.

```tsx
import { useState } from 'react'

import { GlassAlert, GlassAlertAction } from '@/components/liquid-glass/glass-alert'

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
      <ul className="rounded-[20px] border border-black/10 bg-white px-4 text-sm dark:border-white/12 dark:bg-[#1c1d20]">
        {legs.map(({ from, to, at }) => (
          <li key={to} className="flex h-12 items-center justify-between gap-4 border-b border-black/10 last:border-0 dark:border-white/15">
            <span className="font-medium">
              {from} to {to}
            </span>
            <span className="text-neutral-600 tabular-nums dark:text-neutral-400">{at === 'Fri 8:40' && moved ? 'Fri 9:55' : at}</span>
          </li>
        ))}
      </ul>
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
npx shadcn@4.24.1 add https://liquidglass.onemorethink.dev/r/alert.json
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

It is read, not touched, so by default it is plain: a wash of its tone, the tone's mark, and soft buttons. A line that is alone keeps its button at its end; with a title and a text the buttons stand under them. Closing takes 250 ms, and the gap it had in its column goes with it, so nothing jumps when it has gone. With `open` it unfolds the same way.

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
        <span className="absolute -top-10 left-6 size-40 rounded-full bg-[#ffd60a]" />
        <span className="absolute top-20 -right-10 size-56 rounded-full bg-[#f2f0e6]" />
        <span className="absolute -bottom-12 left-1/4 size-48 rounded-full bg-[#30b0c7]" />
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
| `variant` | `'plain' \| 'glass'` | `'plain'` | A quiet wash of the tone, or a card of glass in it, for over a picture. |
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

## Accessibility

- A `status`; one in orange or red that comes while the page is open is an `alert` and is read at once. Give it a `role` of your own to change that.
- A colour is not heard, and not seen by everybody: say in the title what happened. Each tone also has a mark of its own.
- When it is closed from the keyboard, Tab goes on from where it stood.
- With reduced motion it fades and nothing folds; without WebGL2 the glass is a plain frosted panel.

Source: https://liquidglass.onemorethink.dev/docs/alert

# GlassEmptyState

> Nothing here yet, and what to do about it: a mark on a disc of frosted glass that floats a little, a few words, and a button that puts the first thing there.

```tsx
import { GlassEmptyState, GlassEmptyStateAction } from '@/components/liquid-glass/glass-empty-state'

// What a page shows before there is anything on it: what will stand here, and the button that puts the
// first one there. The disc of glass floats, three px in six seconds: enough to say the page is alive.
export default function Demo() {
  return (
    <GlassEmptyState
      title="No trips yet"
      actions={
        <>
          <GlassEmptyStateAction>Plan a trip</GlassEmptyStateAction>
          <GlassEmptyStateAction variant="quiet">Import a booking</GlassEmptyStateAction>
        </>
      }
    >
      The ones you plan stand here, the next one first, with their tickets and the people who come along.
    </GlassEmptyState>
  )
}
```

**Use it for**

- A page, a list or a table before there is anything in it.
- A search that finds nothing, a list that did not load, a page without a connection.
- A list that is done, when that is good news.

**Not for**

- Something that is on its way: use Skeleton or Spinner.
- A failure beside things that are there: use Alert.

```bash
npx shadcn@4.24.1 add https://liquidglass.onemorethink.dev/r/empty-state.json
```

## Usage

```tsx
import { GlassEmptyState, GlassEmptyStateAction } from '@/components/liquid-glass/glass-empty-state'

<GlassEmptyState
  title="No trips yet"
  actions={
    <>
      <GlassEmptyStateAction onClick={plan}>Plan a trip</GlassEmptyStateAction>
      <GlassEmptyStateAction variant="quiet" asChild><a href="/import">Import a booking</a></GlassEmptyStateAction>
    </>
  }
>
  The ones you plan stand here, the next one first.
</GlassEmptyState>

// In a table, a card or an open list:
<GlassEmptyState size="sm" kind="search" title="Nothing matches" />
```

Say what will stand here, not only that there is nothing, and give one button that begins it. The words are always yours: the component brings none. The disc floats three px in six seconds, moved by the browser alone: the glass is not drawn again for it. The buttons are Buttons of the size of the whole, so it needs `@ui-sdk/core` and `@ui-sdk/react`, which Button is built on.

## Examples

### Five reasons

```tsx
import { useState } from 'react'

import { GlassTabs } from '@/components/liquid-glass'
import { GlassEmptyState, GlassEmptyStateAction, type GlassEmptyStateKind } from '@/components/liquid-glass/glass-empty-state'

const kinds = [
  { value: 'empty', label: 'Empty', title: 'No messages', text: 'When somebody writes to you, it is here.', action: 'Write one' },
  { value: 'search', label: 'Search', title: 'No stays in Omalo in January', text: 'The road is closed until May. Try another valley, or later dates.', action: 'Change the dates' },
  { value: 'error', label: 'Error', title: 'The list did not load', text: 'Something went wrong on our side. Your bookings are safe.', action: 'Try again' },
  { value: 'offline', label: 'Offline', title: 'You are offline', text: 'The tickets you have opened before are still in your bag.', action: 'Open the bag' },
  { value: 'done', label: 'Done', title: 'Everything is packed', text: 'Nothing is left on the list. The taxi comes at 6:40.', action: 'Show the list' },
] as const

// Five reasons to have nothing, each with its own mark and its own way of being said to a screen
// reader: a search that finds nothing is a status, an error interrupts.
export default function Demo() {
  const [kind, setKind] = useState<GlassEmptyStateKind>('search')
  const { title, text, action } = kinds.find(({ value }) => value === kind)!
  return (
    <div className="flex w-full flex-col items-center gap-2">
      <GlassTabs size="sm" options={kinds.map(({ value, label }) => ({ value, label }))} value={kind} onValueChange={setKind} aria-label="Why there is nothing" />
      <GlassEmptyState key={kind} kind={kind} title={title} actions={<GlassEmptyStateAction variant="quiet">{action}</GlassEmptyStateAction>}>
        {text}
      </GlassEmptyState>
    </div>
  )
}
```

### In a list

```tsx
import { useState } from 'react'

import { GlassEmptyState, GlassEmptyStateAction } from '@/components/liquid-glass/glass-empty-state'
import { GlassInput } from '@/components/liquid-glass/glass-input'

const people = ['Ana Beridze', 'Mateo Silva', 'Ngozi Adeyemi', 'Yuki Tanaka']

// In a list: `size="sm"` is plain, takes the colour of the text around it and is no wider than it has
// to be. Write something that nobody is called, then clear it from there.
export default function Demo() {
  const [text, setText] = useState('Omar')
  const found = people.filter((name) => name.toLowerCase().includes(text.trim().toLowerCase()))
  return (
    <div className="flex w-full max-w-xs flex-col gap-3 text-neutral-900 dark:text-white">
      <GlassInput value={text} onValueChange={setText} placeholder="Find a guest" aria-label="Find a guest" className="w-full" />
      <div className="flex h-49 flex-col rounded-[20px] border border-black/10 bg-white px-4 text-sm dark:border-white/12 dark:bg-[#1c1d20]">
        {found.length ? (
          <ul>
            {found.map((name) => (
              <li key={name} className="flex h-12 items-center border-b border-black/10 font-medium last:border-0 dark:border-white/15">
                {name}
              </li>
            ))}
          </ul>
        ) : (
          <GlassEmptyState size="sm" kind="search" className="flex-1" title={`Nobody is called ${text}`} actions={<GlassEmptyStateAction variant="quiet" onClick={() => setText('')}>Show everybody</GlassEmptyStateAction>}>
            Only the guests of this trip are here.
          </GlassEmptyState>
        )}
      </div>
    </div>
  )
}
```

`size="sm"` stands in something: a card, a table, a list that has opened. It has no glass of its own, takes the colour of the text around it, and its buttons are soft pills, so it may lie on glass.

## API reference

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `kind` | `'empty' \| 'search' \| 'error' \| 'offline' \| 'done'` | `'empty'` | Why there is nothing. It brings the mark, and how a screen reader hears it. |
| `size` | `'sm' \| 'md' \| 'lg'` | `'md'` | In a card, a table or a list; in a part of a page; or a whole page. The disc is 40, 64 or 80 px. |
| `title` | `ReactNode` | — | What there is none of, in a few words. Give it a heading (`<h2>`) where it is one. |
| `children` | `ReactNode` | — | One or two lines more: why, or what will stand here. |
| `actions` | `ReactNode` | — | What to do about it: one `GlassEmptyStateAction`, and a `quiet` one beside it. |
| `icon` | `ReactNode` | — | An icon of yours on the disc, in place of the kind's mark. |
| `art` | `ReactNode` | — | A picture of yours in place of the disc. |
| `className` | `string` | — | On the whole of it: its room (`py-*`), its height. |
| `GlassEmptyStateAction variant` | `'solid' \| 'quiet'` | `'solid'` | The main one, in blue, or another way. |
| `GlassEmptyStateAction asChild` | `boolean` | `false` | Puts the button on your own link instead of a `<button>`. Every other prop is the button's. |

## Accessibility

- `search`, `offline` and `done` are a `status`, `error` is an `alert`, and `empty` is plain text of the page. A `role` of yours wins.
- The mark is only for the eye: the title says it in words.
- With reduced motion the disc is still; without WebGL2 it is a plain frosted one.

Source: https://liquidglass.onemorethink.dev/docs/empty-state

# GlassBanner

> One line for everybody, across the top or the foot of the page: a strip of frosted glass that the page goes by under. It takes its own room, and gives it back when it is closed.

```tsx
import { useState } from 'react'

import { GlassBanner, GlassBannerAction } from '@/components/liquid-glass/glass-banner'

const trains = [
  { to: 'Batumi', at: '23:55', colour: '#0a5fd6' },
  { to: 'Zugdidi', at: '21:40', colour: '#0f766e' },
  { to: 'Poti', at: '22:10', colour: '#b45309' },
  { to: 'Ozurgeti', at: '20:15', colour: '#15803d' },
  { to: 'Kutaisi', at: '19:30', colour: '#be123c' },
  { to: 'Gori', at: '18:05', colour: '#7e22ce' },
]

// A page in a window: scroll it, and it goes by under the banner, which is glass from side to side.
// Close the banner and it slides out over the edge while the page moves up into its place.
export default function Demo() {
  const [open, setOpen] = useState(true)
  return (
    <div className="w-full max-w-xl overflow-hidden rounded-[20px] border border-black/10 bg-white text-neutral-900 dark:border-white/12 dark:bg-[#1c1d20] dark:text-white">
      <div className="h-96 overflow-y-auto" tabIndex={0} role="group" aria-label="The page">
        <GlassBanner open={open} onOpenChange={setOpen} dismissible action={<GlassBannerAction>Timetable</GlassBannerAction>}>
          Night trains are back
        </GlassBanner>
        <div className="px-5 pt-5 pb-8">
          <h3 className="text-[22px] leading-7 font-semibold">Tonight from Tbilisi</h3>
          <p className="mt-1 text-sm text-neutral-600 dark:text-neutral-400">Six trains, all with places to lie down.</p>
          <ul className="mt-4 grid grid-cols-2 gap-3">
            {trains.map(({ to, at, colour }) => (
              <li key={to} className="flex h-32 flex-col justify-between rounded-2xl p-4 text-white" style={{ background: colour }}>
                <span className="text-[17px] leading-6 font-semibold">{to}</span>
                <span className="text-[28px] leading-8 font-semibold tabular-nums">{at}</span>
              </li>
            ))}
          </ul>
          {!open && (
            <button type="button" onClick={() => setOpen(true)} className="mt-5 cursor-pointer text-sm font-medium text-blue-700 dark:text-blue-400">
              Show the banner again
            </button>
          )}
        </div>
      </div>
    </div>
  )
}
```

**Use it for**

- News for everybody who is here: a launch, an outage, a change of hours.
- A state of the whole account: a trial that ends, a payment that is due.

**Not for**

- Something about one part of the page: use Alert, there.
- News that may go by itself: use Toast.
- More than one banner at a time: give one its `messages`.

```bash
npx shadcn@4.24.1 add https://liquidglass.onemorethink.dev/r/banner.json
```

## Usage

```tsx
import { GlassBanner, GlassBannerAction } from '@/components/liquid-glass/glass-banner'

// First in the page, before the header:
<GlassBanner
  action={<GlassBannerAction asChild><a href="/routes">See the timetable</a></GlassBannerAction>}
  dismissible
  storageKey="night-trains"
>
  Night trains to Batumi are back.
</GlassBanner>

// One flat colour, for what has to be seen at once:
<GlassBanner tone="red">Tickets cannot be bought right now.</GlassBanner>
```

Put it first in the page (last, with `side="bottom"`): it is 44 px of the page itself, so nothing is hidden behind it, and it stays at the edge of the window as the page scrolls. With a `storageKey` it stays closed in that browser once it was closed; a page that comes from a server hides it before the first paint, so nothing jumps. Give new news a new key.

## Examples

### Messages that take turns

```tsx
import { GlassBanner, GlassBannerAction } from '@/components/liquid-glass/glass-banner'

const messages = [
  { text: 'Free changes until May', action: <GlassBannerAction>How it works</GlassBannerAction> },
  { text: 'Bicycles travel on every train', action: <GlassBannerAction>Book a place</GlassBannerAction> },
  { text: 'The office in Kutaisi is closed on Sunday' },
]

// Three messages that take turns every six seconds. Rest the pointer on them and they wait; the
// button at the start stops them for good. With Tab every button can be reached, and the message it
// belongs to comes forward.
export default function Demo() {
  return (
    <div className="flex h-72 w-full max-w-xl flex-col overflow-hidden rounded-[20px] border border-black/10 bg-white dark:border-white/12 dark:bg-[#1c1d20]">
      <GlassBanner messages={messages} dismissible />
      <div aria-hidden className="grid flex-1 grid-cols-3 gap-3 p-5">
        {['#0a84ff', '#ff9f0a', '#30d158'].map((colour) => (
          <span key={colour} className="rounded-2xl" style={{ background: colour }} />
        ))}
      </div>
    </div>
  )
}
```

Each message is there for six seconds, then the next comes up out of a blur, as a label that changes in a Button does. They wait while the pointer or the focus is on them, and the button at the start stops them. The strip is as tall as the tallest of them, so the page never moves for a turn.

### One flat colour

```tsx
import { GlassBanner, GlassBannerAction } from '@/components/liquid-glass/glass-banner'

// With a `tone` it is one flat colour, for what has to be seen at once. At most one of these stands
// on a page; the last one here is at the foot of it.
export default function Demo() {
  return (
    <div className="flex w-full max-w-xl flex-col gap-3 overflow-hidden rounded-[20px]">
      <GlassBanner tone="red" sticky={false} action={<GlassBannerAction>Status</GlassBannerAction>}>
        Tickets cannot be bought right now
      </GlassBanner>
      <GlassBanner tone="orange" sticky={false} dismissible>
        Trains to Borjomi run an hour late today
      </GlassBanner>
      <GlassBanner tone="green" sticky={false} dismissible>
        Payments work again. Thank you for waiting.
      </GlassBanner>
      <GlassBanner tone="blue" sticky={false} dismissible action={<GlassBannerAction>Choose a plan</GlassBannerAction>}>
        Your trial ends on Friday
      </GlassBanner>
      <GlassBanner tone="neutral" side="bottom" sticky={false} action={<GlassBannerAction>Reload</GlassBannerAction>}>
        A new version is ready
      </GlassBanner>
    </div>
  )
}
```

## API reference

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `children` | `ReactNode` | — | What it says: one line. |
| `action` | `ReactNode` | — | What can be done about it: one `GlassBannerAction`. |
| `messages` | `{ text, action? }[]` | — | Several messages that take turns, in place of `children` and `action`. With an empty list there is no banner. |
| `interval` | `number` | `6000` | How long each message is shown, in ms. |
| `tone` | `'neutral' \| 'blue' \| 'green' \| 'orange' \| 'red'` | — | One flat colour in place of the glass. |
| `side` | `'top' \| 'bottom'` | `'top'` | The edge it stands at and slides out by. |
| `sticky` | `boolean` | `true` | It stays at that edge of the window as the page scrolls. |
| `dismissible` | `boolean` | `false` | Gives it a button that closes it. |
| `storageKey` | `string` | — | Remembers under this name, in this browser, that it was closed. A new name shows it again; where `open` is yours, it is remembered once you have closed it. |
| `open / defaultOpen` | `boolean` | `true` | Whether it is there: yours to keep, or only what it starts with. |
| `onOpenChange` | `(open: boolean) => void` | — | Runs with `false` when it is closed with its button. |
| `closeLabel / pauseLabel / playLabel` | `string` | `'Close' / 'Pause' / 'Play'` | What a screen reader says for its buttons. Write them in the page's language. |
| `surface` | `'frosted' \| 'hybrid' \| 'liquid'` | `'frosted'` | Which glass, as on Card. Frosted keeps the line readable over any page. |
| `className` | `string` | — | Its place under a header of yours (`top-14`), its layer (`z-*`, 40 by default). |
| `GlassBannerAction asChild` | `boolean` | `false` | Puts the button's look on your own link instead of a `<button>`. Every other prop is the button's. |

## Accessibility

- A region named "Announcement": give it an `aria-label` in the page's language. For an outage that begins while the page is open, add `role="alert"`.
- Messages that take turns are a list, all of them there for a screen reader; Tab reaches the button of each, and that message comes forward.
- They can be stopped with a button, not only with the pointer.
- With reduced motion the banner and its messages only fade; without WebGL2 it is a plain frosted strip.

Source: https://liquidglass.onemorethink.dev/docs/banner

# GlassDateReel

> A date and time picker of wheels that turn like a drum. Flick one and it glides on and lands on an entry; drag one past its end and it stretches and comes back. Every wheel is a segment of UI SDK's Date Input, so the keyboard, typing and the form work as in any date field.

```tsx
import { createDateInputController } from '@ui-sdk/react/date-input'
import { useId, useState } from 'react'

import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassDateReel } from '@/components/liquid-glass/glass-date-reel'

const pad = (n: number) => String(n).padStart(2, '0')
const iso = (d: Date) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}T${pad(d.getHours())}:${pad(d.getMinutes())}`

/** Tomorrow at nine, and the next Monday at nine. */
const at = (days: number) => {
  const d = new Date()
  d.setDate(d.getDate() + days)
  d.setHours(9, 0, 0, 0)
  return iso(d)
}
const lang = () => document.documentElement.lang || undefined
const nextMonday = () => (8 - new Date().getDay()) % 7 || 7

/** Words in the page's language (its `lang`), chosen by CSS so the first paint is already right. */
const Say = ({ en, tr }: { en: string; tr: string }) => (
  <>
    <span className="[&:lang(tr)]:hidden">{en}</span>
    <span className="hidden [&:lang(tr)]:inline">{tr}</span>
  </>
)

// Flick a reel: it glides on and lands on an entry. Drag the year past its end and it stretches
// back. The buttons set the value through UI SDK's controller and the reels turn to it, one after
// another; the orange and the green are tinted glass, the middle one clear all through (`surface="liquid"`). The band across the
// reels is a flat fill, not glass, and nothing is drawn behind them. The reels, the buttons and the
// line under them speak the page's language.
export default function Demo() {
  const label = useId()
  const [send] = useState(createDateInputController)
  const [value, setValue] = useState<string | null>(null)
  // Set once a reel has come to rest, so only in the browser.
  const when = value ? new Date(value) : null
  return (
    <div className="flex h-[26rem] w-full max-w-xl flex-col items-center justify-center gap-5">
      <span id={label} className="sr-only">
        <Say en="Send at" tr="Gönderim zamanı" />
      </span>
      <GlassDateReel aria-labelledby={label} controller={send} defaultValue={at(1)} minuteStep={5} onValueChange={setValue} />
      <div className="flex flex-wrap justify-center gap-2">
        <GlassButton size="sm" material="tinted" className="bg-orange-500 text-white" onClick={() => send.setValue(at(0).slice(0, 11) + pad(Math.min(23, new Date().getHours() + 1)) + ':00')}>
          <Say en="In an hour" tr="Bir saat sonra" />
        </GlassButton>
        <GlassButton size="sm" surface="liquid" onClick={() => send.setValue(at(1))}>
          <Say en="Tomorrow, 9:00" tr="Yarın, 09:00" />
        </GlassButton>
        <GlassButton size="sm" material="tinted" className="bg-purple-600 text-white" onClick={() => send.setValue(at(nextMonday()))}>
          <Say en="Monday, 9:00" tr="Pazartesi, 09:00" />
        </GlassButton>
      </div>
      <p aria-live="polite" className="h-5 text-sm text-neutral-500 tabular-nums dark:text-neutral-400">
        {when ? when.toLocaleString(lang(), { weekday: 'long', month: 'long', day: 'numeric', hour: lang() === 'tr' ? '2-digit' : 'numeric', minute: '2-digit' }) : ''}
      </p>
    </div>
  )
}
```

**Use it for**

- A time that is near and roughly known: sending later, a reminder, a booking in the next weeks.
- A time alone (`mode="time"`), with a minute step that matches what can be booked (`minuteStep`).
- A touch screen, where turning a wheel is quicker than typing digits.

**Not for**

- A date people know by heart (a birthday) or one far off: typing it is quicker. Use UI SDK's Date Input.
- Choosing a day by where it falls in the week or month: a calendar shows that, a wheel does not.

```bash
npx shadcn@4.24.1 add https://liquidglass.onemorethink.dev/r/date-reel.json
```

> The behaviour (the segments in the locale's order, the arrow keys, typing digits, AM and PM, min and max, unavailable dates, the hidden input the form submits, the Field it is in) comes from UI SDK's Date Input (Time Input with `mode="time"`), so Date Reel needs `@ui-sdk/core` and `@ui-sdk/react`. The install command adds them at the exact version this was built on: UI SDK is in beta and its API may still change.

## Usage

```tsx
import { GlassDateReel } from '@/components/liquid-glass/glass-date-reel'

<GlassDateReel aria-label="Send at" defaultValue="2026-12-10T09:00" minuteStep={5} onValueChange={(value) => schedule(value)} />
```

The value is UI SDK's: an ISO string, `"2026-12-10T09:00"` (`"2026-12-10"` with `mode="date"`, `"09:00"` with `mode="time"`), and `onValueChange` runs once a wheel has come to rest, not while it turns. The month, the day, the hour and the minute go round; the year ends. The clock is the page language's: 24 hours in Turkish, with no AM/PM wheel; in a 12 hour language (English) that wheel ends too. A tap on an entry above or below the band turns it in, and the mouse wheel turns a wheel too. To set the value from elsewhere (a button for tomorrow at nine), pass UI SDK's controller (`createDateInputController()`): the wheels turn to it one after another.

The motion was measured frame by frame on Arc UI's Date reel and rebuilt on the kit's own code (`DATE_REEL`): a row turns the drum 20° and narrows as it turns away, under the finger the drum's face moves with it, a flick slows by friction and is reshaped a little so that it lands on an entry exactly, and a wheel let go settles on a spring that does not bounce. The band across the wheels is a flat fill, not glass, and a sharp copy of the wheels above it shows what it holds.

## API reference

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `mode` | `'datetime' \| 'date' \| 'time'` | `'datetime'` | Which wheels: the date and the time, the date alone, or the time alone (on UI SDK's Time Input). |
| `value / defaultValue / onValueChange` | `string \| null` | — | As on UI SDK's Date Input, with the reason for each change. Left out, the wheels start at now. |
| `min / max` | `string` | — | The earliest and latest value (ISO); outside them the value is invalid and the text on the band turns red. They also bound the year wheel (100 years back and 20 ahead by default). |
| `minuteStep` | `1 \| 5 \| 10 \| 15 \| 30` | `1` | Minutes between two entries of the minute wheel. The arrow keys go from entry to entry, and a typed minute between two is taken to the nearer one. |
| `hourCycle` | `12 \| 24` | — | A 12 or 24 hour clock. Defaults to the locale's: 12 in American English, 24 in Turkish. |
| `locale` | `string` | — | The order of the wheels, the month names and the clock (AM/PM only where the language uses a 12 hour clock). Defaults to the page's language. |
| `unavailable` | `DateMatchers` | — | Dates that can't be chosen, as in UI SDK's Calendar. |
| `intro` | `boolean` | `true` | The wheels turn in one after another the first time the picker is seen. |
| `controller` | `DateInputController` | — | UI SDK's controller, to set, clear or focus it from elsewhere: the wheels turn to a value set this way. |
| `name / form / required / disabled / readOnly` | `UI SDK Date Input` | — | As on UI SDK's Date Input: the form submits the ISO value under `name`. |

## Accessibility

- It is UI SDK's group of spinbuttons, named by its Field's label or `aria-label`: each wheel is the input of its segment, named by its unit and read with its value.
- Tab moves from wheel to wheel; the arrow keys, Page Up and Page Down, Home and End and digits change the focused one, and the wheel turns to what they set.
- On a phone a press turns the wheel and brings up no keyboard.
- With reduced motion the wheels go to their entry at once and only fade in.

Source: https://liquidglass.onemorethink.dev/docs/date-reel

# GlassCalendar

> A month of days on a pane of glass. Choose one, several, or a range from one day to another: what is chosen lies under a blue disc that travels to the next day, and a range is a band that stretches between two of them.

```tsx
import { addDays } from '@ui-sdk/react/date'
import { useState } from 'react'

import { GlassCalendar } from '@/components/liquid-glass/glass-calendar'
import { useToday } from '@/components/liquid-glass/glass-dates'

const COLS = 13
const ROWS = 11

/** 1 around the middle of the grid, falling to 0 at its edge. */
const fade = (col: number, row: number) => {
  const distance = Math.hypot((col - (COLS - 1) / 2) / (COLS / 2), (row - (ROWS - 1) / 2) / (ROWS / 2))
  return Math.min(1, Math.max(0, (1 - distance) / 0.45))
}

// Press a day: the disc travels to it and settles. Go on a month and it slides by the way time goes;
// press the title for the months, and again for the years. Today has a dot. The day it starts on is
// three days from now, which only the browser knows (`useToday`).
// Behind it, only the Press demo's fine grid on the page's own colour: plain DOM, every cell draws its
// own top and left line, fainter towards the edge.
export default function Demo() {
  const today = useToday()
  const [day, setDay] = useState<string | null>(null)
  return (
    <div className="relative isolate flex min-h-[26rem] w-full max-w-xl items-center justify-center">
      <div aria-hidden className="absolute top-1/2 left-1/2 -z-10 grid -translate-x-1/2 -translate-y-1/2 grid-cols-[repeat(13,40px)]">
        {Array.from({ length: COLS * ROWS }, (_, i) => (
          <span key={i} className="relative size-10" style={{ opacity: fade(i % COLS, Math.floor(i / COLS)) }}>
            <span className="absolute inset-x-0 top-0 h-px bg-black/10 dark:bg-white/10" />
            <span className="absolute inset-y-0 left-0 w-px bg-black/10 dark:bg-white/10" />
          </span>
        ))}
      </div>
      <GlassCalendar aria-label="Delivery day" value={day ?? (today && addDays(today, 3))} onValueChange={setDay} />
    </div>
  )
}
```

**Use it for**

- Choosing a day by where it falls: which week, which weekday, how close to another.
- Several days, or a range over one or more months, always in view (`mode`, `months`).
- Showing what is on which day, with dots under the days (`marks`).

**Not for**

- A date in a form: use Date Picker, or Date Range Picker for two. They open this calendar and can be typed in.
- A near day and a time, roughly known: use Date Reel.

```bash
npx shadcn@4.24.1 add https://liquidglass.onemorethink.dev/r/calendar.json
```

> The behaviour (what a press and a key do, the focus that moves from day to day and month to month, ranges and their rules, the days that cannot be chosen and the ARIA) comes from UI SDK's Calendar, so Calendar needs `@ui-sdk/core` and `@ui-sdk/react`. The install command adds them at the exact version this was built on: UI SDK is in beta and its API may still change.

## Usage

```tsx
import { GlassCalendar } from '@/components/liquid-glass/glass-calendar'

const [day, setDay] = useState<string | null>('2026-10-16')

<GlassCalendar value={day} onValueChange={setDay} aria-label="Delivery day" />
```

A day is a plain string, `"2026-10-16"`, and never a `Date`: nothing in it can move by a day between a server and a browser, or on the night the clocks change. `addDays`, `addMonths`, `daysBetween`, `formatDate` and the rest of `@ui-sdk/react/date` take and give such strings, and `glass-dates.ts` adds the day it is (`useToday`) and the number of a week.

Press the title for the months of the year, and again for the years. It always shows six weeks, so it keeps its size from month to month. The names, the order of the week and its first day are those of the page's language.

## Examples

### A range over two months

```tsx
import { useState } from 'react'

import { GlassCalendar } from '@/components/liquid-glass/glass-calendar'

// Press the first day, then the last: a band stretches from the one to the pointer, over the end of a
// week and of a month, and its two ends are discs. Two nights at least (`minDays={3}` counts both ends),
// and never over a night that is taken. On a phone the months stand one under the other.
export default function Demo() {
  const [stay, setStay] = useState<[string, string] | null>(['2027-05-27', '2027-06-02'])
  return <GlassCalendar mode="range" months={2} aria-label="Your stay" value={stay} onValueChange={setStay} minDays={3} unavailable={[{ from: '2027-05-11', to: '2027-05-14' }, '2027-06-19']} />
}
```

The band is the whole range as it would be, on every move of the pointer or the arrow keys; it goes back to the first day where `minDays`, `maxDays` or a day that is taken does not allow it. Escape drops a range that has only begun.

### Several days, marks and week numbers

```tsx
import { GlassCalendar, type GlassCalendarMark } from '@/components/liquid-glass/glass-calendar'

const marks: GlassCalendarMark[] = [
  { date: '2026-10-05', label: 'Rent' },
  { date: '2026-10-14', tone: 'blue', label: 'Dentist, 10:30' },
  { date: '2026-10-22', tone: 'green', label: 'Mei lands' },
  { date: '2026-10-22', tone: 'red', label: 'Tax return is due' },
]

// Any number of days (`mode="multiple"`): press one to choose it, and again to let it go. The dots are what
// is on a day (`marks`), and a screen reader hears their words after the date. The numbers before the weeks
// are their ISO numbers, and the days of the weekend cannot be chosen.
export default function Demo() {
  return <GlassCalendar mode="multiple" aria-label="Days at the office" defaultValue={['2026-10-13', '2026-10-15', '2026-10-20']} today="2026-10-12" marks={marks} weekNumbers weekStartsOn={1} unavailable={{ weekday: [0, 6] }} />
}
```

Inside a popover, a sheet or a panel of yours, `variant="plain"` leaves the glass out: glass never lies on glass. `GlassCalendarMonths` is the same calendar without a root, for a picker of your own on UI SDK's Calendar or Date Picker.

## API reference

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `mode` | `'single' \| 'multiple' \| 'range'` | `'single'` | How many days are chosen: one, any number, or from one to another. |
| `value` | `string \| string[] \| [string, string] \| null` | — | What is chosen, by `mode`: a day, a list of days, or the first and the last. |
| `defaultValue` | `as value` | — | What it starts with, when it keeps its own value. |
| `onValueChange` | `(value, details) => void` | — | Called with the new value; a range changes once both its ends are chosen. `details.cancel()` keeps the old one. |
| `months` | `number` | `1` | How many months stand side by side. On a phone they stand one under the other. |
| `month / defaultMonth / onMonthChange` | `string` | — | The first month shown, `"2026-10"`. By default the chosen day's, else today's. |
| `min / max` | `string` | — | The first and the last day that can be chosen. The months stop there. |
| `unavailable` | `DateMatchers` | — | Days that cannot be chosen: a day, `{ from, to }`, `{ weekday: [0, 6] }`, a function of the day, or a list of these. |
| `minDays / maxDays` | `number` | — | How long a range may be, both ends counted. |
| `marks` | `{ date, tone?, label? }[]` | — | Dots under days, three to a day at most. `label` is read out after the date. |
| `weekNumbers` | `boolean` | `false` | The ISO number of each week, before it. |
| `locale` | `string` | — | The language of the names and the order of the week. By default the page's. Where its short day names are whole words (Arabic, Persian, Thai), the days stand as letters. |
| `weekStartsOn` | `number` | — | The first day of the week, 0 for Sunday. By default the language's. |
| `showOutsideDays` | `boolean` | `true` | The days of the months before and after, at the edges. |
| `today / timeZone` | `string` | — | The day with the dot, or the time zone that says which it is. By default the visitor's own. |
| `disabled / readOnly` | `boolean` | `false` | Nothing can be chosen; read-only, the days can still be walked with the keys. |
| `variant` | `'glass' \| 'plain'` | `'glass'` | On a pane of glass, or with nothing under it, for a surface of your own. |
| `previousLabel` | `string` | `'Previous'` | The accessible name of the arrow that goes back, by a month, a year or twelve years. |
| `nextLabel` | `string` | `'Next'` | The accessible name of the arrow that goes on. |
| `weekLabel` | `(week: number) => string` | `Week 42` | The accessible name of a week's number. |
| `controller` | `CalendarController` | — | From `createCalendarController()`: sets the value, turns the months and moves the focus from anywhere. |
| `className` | `string` | — | On the pane: its place, and its corners if you bring a `rounded-*`. |
| `…` | `UI SDK Calendar` | — | `allowUnavailable`, `deselectable`, `pageBy`, `weekdayFormat`, `onFocusedChange`, `onAnchorChange`, and the props of a `div`. |

## Accessibility

- Each month is a grid with one stop of the Tab key. The arrow keys move by a day or a week, Home and End to the ends of the week, Page Up and Page Down by a month and with Shift by a year; Enter or Space chooses.
- The months and the years behind the title are grids too, with the same keys. Escape goes back to the days.
- A day is read with its weekday, month and year, then what its marks say; a day that cannot be chosen is said to be so and can still be reached.
- With reduced motion the disc jumps and the months only fade. Without WebGL2 it is a plain frosted panel.

Source: https://liquidglass.onemorethink.dev/docs/calendar

# GlassDatePicker

> A date in a form. Type it part by part, in the order of the page's language, or press the button at the field's end and the calendar swells out of the field.

```tsx
import { addDays, startOfWeek } from '@ui-sdk/react/date'

import { GlassDatePicker } from '@/components/liquid-glass/glass-date-picker'
import { GlassField, GlassFieldLabel } from '@/components/liquid-glass/glass-field'

const presets = [
  { label: 'Tomorrow', value: (today: string) => addDays(today, 1) },
  { label: 'Next Monday', value: (today: string) => addDays(startOfWeek(today, 1), 7) },
]

const COLS = 13
const ROWS = 7

/** 1 around the middle of the grid, falling to 0 at its edge. */
const fade = (col: number, row: number) => {
  const distance = Math.hypot((col - (COLS - 1) / 2) / (COLS / 2), (row - (ROWS - 1) / 2) / (ROWS / 2))
  return Math.min(1, Math.max(0, (1 - distance) / 0.45))
}

// Type a date: a part that is full goes on to the next, and ↑ and ↓ step it. Or press the calendar: it
// swells out of the field, on a neck that stretches and snaps; choose a day and it goes back in.
// Behind it, only the Press demo's fine grid on the page's own colour, centred on the field: plain DOM,
// every cell draws its own top and left line, fainter towards the edge.
export default function Demo() {
  return (
    <div className="flex h-[36rem] w-full max-w-xl justify-center pt-20">
      <div className="relative isolate h-fit w-72 max-w-full">
        <div aria-hidden className="absolute top-[calc(50%+14px)] left-1/2 -z-10 grid -translate-x-1/2 -translate-y-1/2 grid-cols-[repeat(13,40px)]">
          {Array.from({ length: COLS * ROWS }, (_, i) => (
            <span key={i} className="relative size-10" style={{ opacity: fade(i % COLS, Math.floor(i / COLS)) }}>
              <span className="absolute inset-x-0 top-0 h-px bg-black/10 dark:bg-white/10" />
              <span className="absolute inset-y-0 left-0 w-px bg-black/10 dark:bg-white/10" />
            </span>
          ))}
        </div>
        <GlassField name="due">
          <GlassFieldLabel>Due</GlassFieldLabel>
          <GlassDatePicker presets={presets} size="lg" className="w-full" />
        </GlassField>
      </div>
    </div>
  )
}
```

**Use it for**

- Any date in a form: a deadline, an appointment, a birthday that is quicker to type than to look for.
- A date and a time together (`withTime`).
- A date most people choose from the same few (`presets`: Tomorrow, Next Monday).

**Not for**

- A near day and time on a phone, roughly known: use Date Reel.
- From one day to another: use Date Range Picker.
- A month that is always in view: use Calendar.

```bash
npx shadcn@4.24.1 add https://liquidglass.onemorethink.dev/r/date-picker.json
```

> The behaviour (the parts that are typed and stepped, pasting, the checks, the value the form gets, the popup and its focus, and the ARIA) comes from UI SDK's Date Input and Date Picker, so Date Picker needs `@ui-sdk/core` and `@ui-sdk/react`. The install command adds them at the exact version this was built on: UI SDK is in beta and its API may still change.

## Usage

```tsx
import { addDays } from '@ui-sdk/react/date'
import { GlassDatePicker } from '@/components/liquid-glass/glass-date-picker'
import { GlassField, GlassFieldError, GlassFieldLabel } from '@/components/liquid-glass/glass-field'

<GlassField name="due">
  <GlassFieldLabel>Due</GlassFieldLabel>
  <GlassDatePicker required presets={[{ label: 'Tomorrow', value: (today) => addDays(today, 1) }]} />
  <GlassFieldError match="valueMissing">Choose a date.</GlassFieldError>
</GlassField>
```

The value is a plain string, `"2026-10-16"`, or `"2026-10-16T09:00"` with `withTime`: the day and the time as the visitor reads them, with no time zone. The form gets it under `name`. While a date is only half typed the value is `null`.

## Examples

### With a time, and what is wrong

```tsx
import { useState } from 'react'

import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassDatePicker } from '@/components/liquid-glass/glass-date-picker'
import { GlassField, GlassFieldError, GlassFieldHint, GlassFieldLabel } from '@/components/liquid-glass/glass-field'

// With `withTime` a time is typed after the date, and on a row under the calendar, which stays open for it.
// Press Book with nothing in it, or with a date in September: the field shakes and says what is wrong. A
// Sunday cannot be chosen, and one that is typed is refused.
export default function Demo() {
  const [booked, setBooked] = useState('')
  return (
    <form
      className="flex h-[36rem] w-80 max-w-full flex-col gap-4"
      onSubmit={(event) => {
        event.preventDefault()
        setBooked(String(new FormData(event.currentTarget).get('visit')))
      }}
    >
      <GlassField name="visit">
        <GlassFieldLabel>Visit to the studio</GlassFieldLabel>
        <GlassDatePicker required withTime defaultTime="10:30" today="2026-10-12" min="2026-10-12T09:00" max="2026-12-18T18:00" unavailable={{ weekday: [0] }} onValueChange={() => setBooked('')} className="w-full" />
        <GlassFieldHint>Monday to Saturday, until December 18.</GlassFieldHint>
        <GlassFieldError match="valueMissing">Choose a day and a time.</GlassFieldError>
        <GlassFieldError match="badInput">Finish the date and the time.</GlassFieldError>
        <GlassFieldError match="rangeUnderflow">We open on October 12.</GlassFieldError>
        <GlassFieldError match="rangeOverflow">We close on December 18.</GlassFieldError>
        <GlassFieldError match="customError">We are shut on Sundays.</GlassFieldError>
      </GlassField>
      <div className="flex justify-end">
        <GlassButton type="submit" material="tinted" className="bg-[#007AFF] text-white dark:bg-[#0A84FF]">
          {booked ? 'Booked' : 'Book'}
        </GlassButton>
      </div>
    </form>
  )
}
```

A date that fails its check shakes the field, as in Input, and a `GlassFieldError` says why: `valueMissing`, `badInput` (half typed), `rangeUnderflow` and `rangeOverflow` (before `min`, after `max`), and `customError` for a day in `unavailable`.

## API reference

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value` | `string \| null` | — | The date, `"2026-10-16"`, or `"2026-10-16T09:00"` with `withTime`. `null` is none. |
| `defaultValue` | `string \| null` | `null` | What it starts with when it keeps its own value, and goes back to when its form resets. |
| `onValueChange` | `(value: string \| null) => void` | — | Called with a whole date, or `null` when there is none. |
| `withTime` | `boolean` | `false` | Also a time, after the date and on a row under the calendar, which then stays open. |
| `defaultTime` | `string` | `'09:00'` | The time a day chosen in the calendar has until another is typed. |
| `hourCycle` | `12 \| 24` | — | A 12 or 24 hour clock. By default the language's. |
| `presets` | `{ label, value }[]` | — | Buttons over the calendar that choose at once. `value` is a day, or a function that is given today and returns one. |
| `min / max` | `string` | — | The earliest and the latest date, with a time or without. A day chosen in the calendar gets a time within them. |
| `unavailable` | `DateMatchers` | — | Days that cannot be chosen, as on Calendar. One that is typed is refused. |
| `name` | `string` | — | The form gets the value under this name. By default the name of the Field around it. |
| `required / disabled / readOnly / form` | `boolean / string` | — | As on a native input. |
| `size` | `'sm' \| 'md' \| 'lg'` | `'md'` | Input's sizes: 32, 40 or 48 px tall. |
| `open / defaultOpen / onOpenChange` | `boolean` | — | Whether the calendar is open. |
| `marks / weekNumbers / weekStartsOn / showOutsideDays` | `as Calendar` | — | Calendar's, for the months inside. |
| `locale` | `string` | — | The language of the names and the order of the parts. By default the page's. |
| `today / timeZone` | `string` | — | Today, or the time zone that says which day it is. By default the visitor's own. |
| `chooseLabel` | `string` | `'Choose a date'` | The accessible name of the calendar and, with the chosen date after it, of its button. |
| `todayLabel / clearLabel / timeLabel` | `string` | `'Today' / 'Clear' / 'Time'` | The words under the calendar. `previousLabel`, `nextLabel` and `weekLabel` are Calendar's. |
| `surface` | `'hybrid' \| 'liquid' \| 'frosted'` | `'hybrid'` | Which glass the field is, as on Input. Without it, the nearest `GlassSurfaceProvider` decides. |
| `tempo` | `'default' \| 'quick'` | — | `quick` opens in 250 ms and shuts in 200. By default the page's (`setGlassTempo`). |
| `className` | `string` | — | Its width (`w-full`; 18rem by default) and its place. |

## Accessibility

- The field is a group named by its label, and each part a spin button named by its unit: digits fill it and go on to the next, the up and down arrows step it, left and right move along. Backspace empties it.
- Alt and the down arrow open the calendar with the focus on the chosen day, or on today; Escape shuts it, and the focus goes back to its button.
- A whole written date can be pasted, in the page's language too ("16 October 2026").
- With reduced motion, or opened with a key, the calendar is there at once. Without WebGL2 the field and the pane are plain and frosted.

Source: https://liquidglass.onemorethink.dev/docs/date-picker

# GlassDateRangePicker

> From one day to another, in one field. Type both dates, or open two months side by side: press the first day and a band stretches from it to the pointer until the last one is pressed.

```tsx
import { useState } from 'react'

import { GlassDateRangePicker, type GlassDateRange } from '@/components/liquid-glass/glass-date-range-picker'
import { GlassField, GlassFieldLabel } from '@/components/liquid-glass/glass-field'

const COLS = 15
const ROWS = 7

/** 1 around the middle of the grid, falling to 0 at its edge. */
const fade = (col: number, row: number) => {
  const distance = Math.hypot((col - (COLS - 1) / 2) / (COLS / 2), (row - (ROWS - 1) / 2) / (ROWS / 2))
  return Math.min(1, Math.max(0, (1 - distance) / 0.45))
}

// Press the calendar, then the first day, and move: a band stretches from it to the pointer, and the field
// and the count of nights say how far. Press the last day and it is chosen. Or type both dates.
// On a phone there is one month, and it comes up in a sheet.
// Behind it, only the Press demo's fine grid on the page's own colour, centred on the field: plain DOM,
// every cell draws its own top and left line, fainter towards the edge.
export default function Demo() {
  const [stay, setStay] = useState<GlassDateRange | null>(null)
  return (
    <div className="flex h-[34rem] w-full max-w-[38rem] justify-center pt-20">
      <div className="relative isolate h-fit w-[22rem] max-w-full">
        <div aria-hidden className="absolute top-[calc(50%+14px)] left-1/2 -z-10 grid -translate-x-1/2 -translate-y-1/2 grid-cols-[repeat(15,40px)]">
          {Array.from({ length: COLS * ROWS }, (_, i) => (
            <span key={i} className="relative size-10" style={{ opacity: fade(i % COLS, Math.floor(i / COLS)) }}>
              <span className="absolute inset-x-0 top-0 h-px bg-black/10 dark:bg-white/10" />
              <span className="absolute inset-y-0 left-0 w-px bg-black/10 dark:bg-white/10" />
            </span>
          ))}
        </div>
        <GlassField name="stay">
          <GlassFieldLabel>Your stay</GlassFieldLabel>
          <GlassDateRangePicker value={stay} onValueChange={setStay} nights size="lg" className="w-full" />
        </GlassField>
      </div>
    </div>
  )
}
```

**Use it for**

- A stay, a trip, a leave: the first day and the last belong together, and what lies between them matters.
- The period of a report, with the ranges people ask for as `presets` (Last 7 days, This month).

**Not for**

- One date: use Date Picker.
- Two dates that have nothing to do with each other: use two Date Pickers.
- A range that is always in view: use Calendar with `mode="range"`.

```bash
npx shadcn@4.24.1 add https://liquidglass.onemorethink.dev/r/date-range-picker.json
```

> The behaviour (the parts that are typed, the range and its rules, what the form gets, the popup and its focus, and the ARIA) comes from UI SDK's Date Input and Date Picker, so Date Range Picker needs `@ui-sdk/core` and `@ui-sdk/react`. The install command adds them at the exact version this was built on: UI SDK is in beta and its API may still change.

## Usage

```tsx
import { GlassDateRangePicker, type GlassDateRange } from '@/components/liquid-glass/glass-date-range-picker'
import { GlassField, GlassFieldLabel } from '@/components/liquid-glass/glass-field'

const [stay, setStay] = useState<GlassDateRange | null>(null)

<GlassField name="stay">
  <GlassFieldLabel>Your stay</GlassFieldLabel>
  <GlassDateRangePicker value={stay} onValueChange={setStay} minDays={2} nights />
</GlassField>
```

The value is `["2026-10-16", "2026-10-20"]`, both days in it, or `null`: a range is whole or it is not, and with one date typed there is none yet. While it is being chosen the field and the count of nights say how far it goes. Shut half way, it is the range it was.

## Examples

### For a report

```tsx
import { addDays, addMonths, startOfMonth } from '@ui-sdk/react/date'

import { GlassDateRangePicker, type GlassDateRangePreset } from '@/components/liquid-glass/glass-date-range-picker'

const presets: GlassDateRangePreset[] = [
  { label: 'Last 7 days', value: (today) => [addDays(today, -6), today] },
  { label: 'Last 30 days', value: (today) => [addDays(today, -29), today] },
  { label: 'This month', value: (today) => [startOfMonth(today), today] },
  { label: 'Last month', value: (today) => [addMonths(startOfMonth(today), -1), addDays(startOfMonth(today), -1)] },
]

// For a report: the ranges people ask for stand over the months, and nothing after today can be chosen.
// `today` is given here; left out, it is the visitor's own.
export default function Demo() {
  return (
    <div className="flex h-[32rem] w-full max-w-[38rem] items-start justify-center">
      <GlassDateRangePicker aria-label="Period of the report" defaultValue={['2026-10-06', '2026-10-12']} today="2026-10-12" max="2026-10-12" presets={presets} />
    </div>
  )
}
```

A preset says its range from the day it is, so it is right tomorrow too; one that breaks a rule (`min`, `max`, `minDays`, `maxDays`, a day that is taken) is turned off. Where `max` is today, its month is the last of those shown.

The form gets both days: under `startName` and `endName`, or one after the other under `name`. Under 640 px there is one month, and on a phone it comes up in a Sheet.

## API reference

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value` | `[string, string] \| null` | — | The first day and the last, both in the range. `null` is none. |
| `defaultValue` | `[string, string] \| null` | `null` | What it starts with when it keeps its own value, and goes back to when its form resets. |
| `onValueChange` | `(value: [string, string] \| null) => void` | — | Called once the range is whole, and with `null` when it no longer is. |
| `presets` | `{ label, value }[]` | — | Buttons over the calendar that choose at once. `value` is a range, or a function that is given today and returns one. |
| `minDays / maxDays` | `number` | — | The fewest and the most days, both ends counted: two nights are 3. |
| `min / max` | `string` | — | The earliest and the latest day. |
| `unavailable` | `DateMatchers` | — | Days that are taken, as on Calendar. No range goes over them. |
| `allowUnavailable` | `boolean` | `false` | Lets a range go over such days; its ends still cannot be on one. |
| `nights` | `boolean \| (nights: number) => string` | `false` | Counts the nights under the calendar: `4 nights`, or what your function says. |
| `months` | `number` | `2` | How many months stand side by side from 640 px on. |
| `name` | `string` | — | The form gets both days under this name. By default the name of the Field around it. |
| `startName / endName` | `string` | — | A name for each of the two instead. |
| `required / disabled / readOnly / form` | `boolean / string` | — | As on a native input. |
| `size` | `'sm' \| 'md' \| 'lg'` | `'md'` | Input's sizes: 32, 40 or 48 px tall. |
| `open / defaultOpen / onOpenChange` | `boolean` | — | Whether the calendar is open. |
| `startLabel / endLabel` | `string` | `'First day' / 'Last day'` | The accessible names of the two dates. |
| `chooseLabel` | `string` | `'Choose the dates'` | The name of the calendar, the title of the sheet on a phone and, with the range after it, the name of the button. |
| `clearLabel` | `string` | `'Clear'` | The button that takes the range away. The calendar stays open for the next. |
| `className` | `string` | — | Its width (`w-full`; 20rem by default) and its place. |
| `…` | `as Date Picker` | — | `marks`, `weekNumbers`, `weekStartsOn`, `showOutsideDays`, `locale`, `today`, `timeZone`, `surface`, `tempo`, `previousLabel`, `nextLabel`, `weekLabel`. |

## Accessibility

- The field is a group with the label's name and holds two more, First day and Last day, whose parts are typed and stepped as in Date Picker.
- In the calendar Enter begins the range, the arrow keys stretch it over the months, and Enter ends it. Escape drops one that has only begun, and pressed again shuts the calendar.
- The range under the calendar is read out as it changes. A last day that breaks a rule is marked invalid, with `rangeUnderflow` before the first day and `customError` for the rest.
- With reduced motion the band and its ends are where they belong at once. Without WebGL2 the field and the pane are plain and frosted.

Source: https://liquidglass.onemorethink.dev/docs/date-range-picker

# GlassTimePicker

> A time in a form. Type it part by part, or press the clock at the field's end and a list of times swells out of the field, open at the one you have or the next to come.

```tsx
import { GlassField, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { GlassTimePicker } from '@/components/liquid-glass/glass-time-picker'

const COLS = 13
const ROWS = 7

/** 1 around the middle of the grid, falling to 0 at its edge. */
const fade = (col: number, row: number) => {
  const distance = Math.hypot((col - (COLS - 1) / 2) / (COLS / 2), (row - (ROWS - 1) / 2) / (ROWS / 2))
  return Math.min(1, Math.max(0, (1 - distance) / 0.45))
}

// Type a time: a part that is full goes on to the next, and ↑ and ↓ step it. Or press the clock: the
// list swells out of the field, open at the next half hour that is still to come.
// Behind it, only the Press demo's fine grid on the page's own colour, centred on the field: plain DOM,
// every cell draws its own top and left line, fainter towards the edge.
export default function Demo() {
  return (
    <div className="flex h-[29rem] w-full max-w-xl justify-center pt-20">
      <div className="relative isolate h-fit w-52 max-w-full">
        <div aria-hidden className="absolute top-[calc(50%+14px)] left-1/2 -z-10 grid -translate-x-1/2 -translate-y-1/2 grid-cols-[repeat(13,40px)]">
          {Array.from({ length: COLS * ROWS }, (_, i) => (
            <span key={i} className="relative size-10" style={{ opacity: fade(i % COLS, Math.floor(i / COLS)) }}>
              <span className="absolute inset-x-0 top-0 h-px bg-black/10 dark:bg-white/10" />
              <span className="absolute inset-y-0 left-0 w-px bg-black/10 dark:bg-white/10" />
            </span>
          ))}
        </div>
        <GlassField name="pickup">
          <GlassFieldLabel>Pick-up</GlassFieldLabel>
          <GlassTimePicker size="lg" className="w-full" />
        </GlassField>
      </div>
    </div>
  )
}
```

**Use it for**

- A time from the hours you offer: a pick-up, a visit, a meeting on the half hour.
- Any time, to the minute or the second (`variant="columns"`, `withSeconds`).

**Not for**

- A time that belongs to a day: use Date Picker with `withTime`.
- A near time on a phone, roughly known: use Date Reel with `mode="time"`.
- How long something takes: use Number Input.

```bash
npx shadcn@4.24.1 add https://liquidglass.onemorethink.dev/r/time-picker.json
```

> The behaviour (the parts that are typed and stepped, pasting, the checks, the value the form gets, the list and its focus, and the ARIA) comes from UI SDK's Time Input, Popover and Listbox, so Time Picker needs `@ui-sdk/core` and `@ui-sdk/react`. The install command adds them at the exact version this was built on: UI SDK is in beta and its API may still change.

## Usage

```tsx
import { GlassField, GlassFieldError, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { GlassTimePicker } from '@/components/liquid-glass/glass-time-picker'

<GlassField name="pickup">
  <GlassFieldLabel>Pick-up</GlassFieldLabel>
  <GlassTimePicker required min="09:00" max="18:00" step={15} />
  <GlassFieldError match="valueMissing">Choose a time.</GlassFieldError>
</GlassField>
```

The value is a plain string on a 24 hour clock, `"14:30"`, or `"14:30:15"` with `withSeconds`, whichever clock the field shows. That one is the language's: 12 or 24 hours, and its own words for AM and PM. The list has a time every `step` minutes, but any time can be typed. While a time is only half typed the value is `null`.

## Examples

### Columns

```tsx
import { GlassField, GlassFieldHint, GlassFieldLabel, GlassFieldRow } from '@/components/liquid-glass/glass-field'
import { GlassTimePicker } from '@/components/liquid-glass/glass-time-picker'

const presets = [
  { label: 'Now', value: (now: string) => now },
  { label: 'Noon', value: '12:00' },
]

// `variant="columns"` is for any time, part by part. Press a clock and use the keys: ↑ and ↓ choose as they
// go, ← and → change column, Enter is done. The second field keeps a 24 hour clock, with its seconds.
export default function Demo() {
  return (
    <div className="h-[27rem] w-full max-w-lg">
      <GlassFieldRow>
        <GlassField name="wake">
          <GlassFieldLabel>Wake me at</GlassFieldLabel>
          <GlassTimePicker variant="columns" hourCycle={12} defaultValue="06:45" presets={presets} className="w-full" />
        </GlassField>
        <GlassField name="split">
          <GlassFieldLabel>First runner passes</GlassFieldLabel>
          <GlassTimePicker variant="columns" hourCycle={24} withSeconds defaultValue="14:07:30" className="w-full" />
          <GlassFieldHint>To five seconds; type any other.</GlassFieldHint>
        </GlassField>
      </GlassFieldRow>
    </div>
  )
}
```

With `variant="columns"` the hours, the minutes and the two halves of the day stand side by side, and each press or arrow key is in the field at once. The columns come to rest on whole rows, open with what is chosen in sight, and stay open until a press outside, Enter or Escape. `presets` stand over them, or over the list, and choose and shut in one press.

### Opening hours

```tsx
import { useState } from 'react'

import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassField, GlassFieldError, GlassFieldHint, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { GlassTimePicker } from '@/components/liquid-glass/glass-time-picker'

const presets = [
  { label: 'First', value: '10:00' },
  { label: 'Lunch', value: '12:30' },
  { label: 'Last', value: '17:45' },
]

// Opening hours: the list has every quarter of an hour from `min` to `max`, and a time that is typed outside
// them is refused. Press Book with nothing in it, or after typing 8:00 in the morning.
export default function Demo() {
  const [booked, setBooked] = useState('')
  return (
    <form
      className="flex h-[30rem] w-72 max-w-full flex-col gap-4"
      onSubmit={(event) => {
        event.preventDefault()
        setBooked(String(new FormData(event.currentTarget).get('visit')))
      }}
    >
      <GlassField name="visit">
        <GlassFieldLabel>Haircut with Amara</GlassFieldLabel>
        <GlassTimePicker required min="10:00" max="17:45" step={15} presets={presets} onValueChange={() => setBooked('')} className="w-full" />
        <GlassFieldHint>From ten to a quarter to six.</GlassFieldHint>
        <GlassFieldError match="valueMissing">Choose a time.</GlassFieldError>
        <GlassFieldError match="badInput">Finish the time.</GlassFieldError>
        <GlassFieldError match="rangeUnderflow">We open at ten.</GlassFieldError>
        <GlassFieldError match="rangeOverflow">The last visit is at a quarter to six.</GlassFieldError>
      </GlassField>
      <div className="flex justify-end">
        <GlassButton type="submit" material="tinted" className="bg-[#007AFF] text-white dark:bg-[#0A84FF]">
          {booked ? `Booked for ${booked}` : 'Book'}
        </GlassButton>
      </div>
    </form>
  )
}
```

The list goes from `min` to `max`, and in columns what lies outside them is off. A time that is typed and fails its check shakes the field, as in Input, and a `GlassFieldError` says why: `valueMissing`, `badInput` (half typed), `rangeUnderflow` and `rangeOverflow`.

## API reference

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value` | `string \| null` | — | The time, `"14:30"`, or `"14:30:15"` with `withSeconds`. `null` is none. |
| `defaultValue` | `string \| null` | `null` | What it starts with when it keeps its own value, and goes back to when its form resets. |
| `onValueChange` | `(value: string \| null) => void` | — | Called with a whole time, or `null` when there is none. |
| `variant` | `'list' \| 'columns'` | `'list'` | What opens: a list of times, or columns of hours and minutes. |
| `step` | `number` | `30, 5 in columns` | The minutes from one row to the next, counted from `min` in a list. |
| `min / max` | `string` | — | The earliest and the latest time, on the same day. |
| `withSeconds` | `boolean` | `false` | Also seconds: typed, and in a column of their own, five apart. |
| `hourCycle` | `12 \| 24` | — | A 12 or 24 hour clock. By default the language's. |
| `presets` | `{ label, value }[]` | — | Buttons over the list that choose at once. `value` is a time, or a function that is given the time it is and returns one. |
| `name` | `string` | — | The form gets the value under this name. By default the name of the Field around it. |
| `required / disabled / readOnly / form` | `boolean / string` | — | As on a native input. |
| `size` | `'sm' \| 'md' \| 'lg'` | `'md'` | Input's sizes: 32, 40 or 48 px tall. |
| `open / defaultOpen / onOpenChange` | `boolean` | — | Whether the list is open. |
| `locale` | `string` | — | The language whose clock it shows. By default the page's. |
| `chooseLabel` | `string` | `'Choose a time'` | The accessible name of what opens and, with the chosen time after it, of its button. |
| `hourLabel / minuteLabel / secondLabel / periodLabel` | `string` | `'Hour' / 'Minute' / 'Second' / 'AM/PM'` | The accessible names of the columns. |
| `surface` | `'hybrid' \| 'liquid' \| 'frosted'` | `'hybrid'` | Which glass the field is, as on Input. Without it, the nearest `GlassSurfaceProvider` decides. |
| `tempo` | `'default' \| 'quick'` | — | `quick` opens in 250 ms and shuts in 200. By default the page's (`setGlassTempo`). |
| `className` | `string` | — | Its width (`w-full`; by default 11rem, 13rem at `lg` or with seconds) and its place. |

## Accessibility

- The field is a group named by its label, and each part a spin button named by its unit: digits fill it and go on to the next, the up and down arrows step it, left and right move along. Backspace empties it.
- Alt and the down arrow open the list with the focus on the chosen time, or the next to come. There the arrows, Home, End and typing move, Enter chooses, and Escape shuts it with nothing changed; the focus goes back to the button.
- Each column is a listbox of its own: up and down choose as they go, left and right change column, Enter is done.
- With reduced motion the list is there at once. Without WebGL2 the field and the list are plain and frosted.

Source: https://liquidglass.onemorethink.dev/docs/time-picker

# sweepPage

> A page that turns behind a wave of colour: when the work is done the page is drawn a little towards where the wave will leave from, the wave crosses the screen, bending and blurring the page as it passes and leaving its colour on the edges, and the next page is there behind it. You choose where it comes from and what it is coloured with.

```tsx
import { HugeiconsIcon } from '@hugeicons/react'
import { ArrowUp02Icon } from '@hugeicons/core-free-icons'
import { useState } from 'react'

import { GlassActionButton } from '@/components/liquid-glass'

// The wave's four colours, from the back of it to its front: deep, vivid, light, pale.
const GREEN = ['#009646', '#35ba00', '#8ceb5a', '#c4ff78']

const COLS = 13
const ROWS = 7

/** 1 around the middle of the grid, falling to 0 at its edge. */
const fade = (col: number, row: number) => {
  const distance = Math.hypot((col - (COLS - 1) / 2) / (COLS / 2), (row - (ROWS - 1) / 2) / (ROWS / 2))
  return Math.min(1, Math.max(0, (1 - distance) / 0.45))
}

// Press it: the page waits as it is while the payment runs; when it is done the button lands its
// success (the glass swells and turns green, a check draws itself in), the page is drawn a little
// towards it and a wave of colour opens from under it over the whole screen, with the next page
// behind it.
// The button is a GlassActionButton with `sweep`: its own action is the work the page waits on (a
// timer stands in for the request here) and `change` is what turns the page. It runs inside a
// view transition, so the new page has to be there when it returns: the button flushes the update.
// `from: 'center'` is a ring out of the button; leave it out for a wave from the top of the screen.
// `colors` makes the wave green, as the button turns: that green is the button's own class, read
// from its `data-state`. `icon` is the droplet's arrow, pointing up here.
// The button takes no second press until the turn is over: the sweep sees to that. Where nothing
// can play (reduced motion, no WebGL, no view transitions) the page just turns.
// Behind the button, only the Press demo's fine grid on the page's own colour, centred on it:
// plain DOM, every cell draws its own top and left line, fainter towards the edge.
export default function Demo() {
  const [paid, setPaid] = useState(false)
  // Changed to hand the button back: its droplet splits off again and the label morphs back.
  const [order, setOrder] = useState(0)
  return (
    <div className="relative isolate flex h-[22rem] w-full max-w-xl flex-col items-center justify-center gap-6 text-center">
      <div aria-hidden className="absolute top-1/2 left-1/2 -z-10 grid -translate-x-1/2 -translate-y-1/2 grid-cols-[repeat(13,40px)]">
        {Array.from({ length: COLS * ROWS }, (_, i) => (
          <span key={i} className="relative size-10" style={{ opacity: fade(i % COLS, Math.floor(i / COLS)) }}>
            <span className="absolute inset-x-0 top-0 h-px bg-black/10 dark:bg-white/10" />
            <span className="absolute inset-y-0 left-0 w-px bg-black/10 dark:bg-white/10" />
          </span>
        ))}
      </div>
      {/* As tall above the button as below it, so the button stays in the middle of the grid. */}
      <p className="flex h-10 items-end text-4xl font-semibold tracking-tight text-neutral-900 tabular-nums dark:text-white">{paid ? 'Paid' : '$48.00'}</p>
      <GlassActionButton
        resetKey={order}
        size="lg"
        material="tinted"
        className="bg-neutral-900 text-white transition-colors duration-300 data-[state=success]:bg-[#30d158] data-[state=success]:text-neutral-950 dark:bg-white dark:text-neutral-900 dark:data-[state=success]:bg-[#30d158] dark:data-[state=success]:text-neutral-950"
        pendingLabel="Paying"
        successLabel="Paid"
        onAction={() => new Promise((done) => setTimeout(done, 600))}
        icon={<HugeiconsIcon icon={ArrowUp02Icon} strokeWidth={2} />}
        sweep={{ from: 'center', colors: GREEN, change: () => setPaid(true) }}
      >
        Pay now
      </GlassActionButton>
      <p className="h-10 text-sm text-neutral-600 dark:text-neutral-400">
        {paid ? (
          <button
            type="button"
            onClick={() => {
              setPaid(false)
              setOrder((n) => n + 1)
            }}
            className="cursor-pointer underline underline-offset-4 hover:text-neutral-900 dark:hover:text-white"
          >
            Back to the order
          </button>
        ) : (
          'Two tickets, Friday at 20:00'
        )}
      </p>
    </div>
  )
}
```

**Use it for**

- The one step that changes everything on the screen: signing in, paying, opening the product from its landing page.
- A page that has to wait for something first (a route that loads, a request): the lean is the wait, and the wave leaves when it is over.
- The end of a Slide to Confirm: the page starts leaning in while the thumb is still being pulled (`pullPage`).

**Not for**

- Every link and every tab: it takes the whole screen for two seconds. Ordinary navigation just navigates.
- Something that changes a part of the page: a Dialog, a Popover or an Accordion opens where it is.
- News nobody asked for: that is Toast. Its page leans in the same way, and stays the same page.

```bash
npx shadcn@4.24.1 add https://liquidglass.onemorethink.dev/r/sweep.json
```

> Sweep needs no package and is not a React component: it is a function you call. The turn is a view transition (the View Transitions API), and the wave and the lean are drawn with WebGL. Where one of them is missing, or with reduced motion on, `sweepPage` plays nothing and returns `false`: turn the page yourself, as the examples do. It brings its own CSS, added to the page on the first sweep.

## Usage

```tsx
import { GlassButton } from '@/components/liquid-glass'
import { sweepFrom, sweepPage } from '@/components/liquid-glass/glass-sweep'

function open(button: Element) {
  const work = router.preloadRoute({ to: '/app' })      // what the page waits on
  const change = () => router.navigate({ to: '/app' })  // what turns it
  // false: nothing plays here (reduced motion, no WebGL, no view transitions).
  if (!sweepPage({ ...sweepFrom(button), work, change })) work.then(change)
}

<GlassButton onClick={(event) => open(event.currentTarget)}>Open the app</GlassButton>
```

`sweepFrom(control)` gives the sweep what it needs from the control that was pressed: the point the wave will come from (the place on that side of the screen in line with the control, or the control itself for a ring), and the control itself, which is left as it is, live. `work` is a promise the page waits on, as it is: nothing moves until it settles. Then `change` runs, inside a view transition: whatever it does (a navigation, a state update flushed with `flushSync`), the new page has to be there when it returns or resolves. The wave gathers for a moment, drawing the page a little towards where it leaves from, and crosses, with the old page still ahead of it and the new one behind. The new page takes presses as soon as the wave's front has left the screen, and a press, a scroll or a key ends the turn at once. One sweep plays at a time, and what was pressed takes no second press until the turn is over (it is `inert` for that long). A `work` that fails lets the page go without turning it.

## Where it comes from, and its colours

`from` is where the wave comes from: `top` (the default), `bottom`, `left` or `right` send a front across the screen from that side; `center` opens a ring from under the control instead: the wave goes around the control, never over it, and the control stays in front until the ring has left it behind. Before it leaves, the wave draws the page a little towards that same place. `colors` is four colours of your own, as hex; `null` is the kit's own palette (cyan, blue, indigo, purple). The wave runs through the four, read from its back to its front: deep, vivid, light, pale. The pale one rides ahead of the front, and the deep one trails it. Give them to one call, or set them once for the whole app on `SWEEP`, the object every sweep reads its defaults from. Choose below and play it: a set fills the four colours, and each of the four can be changed. What you see is what the call under the button gives you.

### Choose a side and four colours, then play it

```tsx
import { useRef, useState } from 'react'
import { flushSync } from 'react-dom'

import { GlassButton, GlassTabs } from '@/components/liquid-glass'
import { sweepFrom, sweepPage, type SweepFrom } from '@/components/liquid-glass/glass-sweep'

// Sets of four to start from, each read from the back of the wave to its front.
// `null` is the kit's own palette.
const SETS: { name: string; colors: string[] | null }[] = [
  { name: 'Kit', colors: null },
  { name: 'Green', colors: ['#0d4d1e', '#3fae2a', '#86d44a', '#e4f5dc'] },
  { name: 'Ocean', colors: ['#18c8ff', '#2f6bff', '#5b3dff', '#19e0c4'] },
  { name: 'Sunset', colors: ['#ffc233', '#ff7a2f', '#ff3d6e', '#b45cff'] },
  { name: 'Candy', colors: ['#ff5ac8', '#ffc233', '#30d5ff', '#8a5cff'] },
  { name: 'Mono', colors: ['#f0f0f5', '#b9bcc8', '#f0f0f5', '#8f93a3'] },
]
/** What the four fields show while the kit's palette is on: its own colours, near enough. */
const KIT = ['#35d6f2', '#2f7dff', '#5a4bff', '#9a4dff']
const same = (a: string[] | null, b: string[] | null) => (a && b ? a.join() === b.join() : a === b)

const COLS = 13
const ROWS = 9

/** 1 around the middle of the grid, falling to 0 at its edge. */
const fade = (col: number, row: number) => {
  const distance = Math.hypot((col - (COLS - 1) / 2) / (COLS / 2), (row - (ROWS - 1) / 2) / (ROWS / 2))
  return Math.min(1, Math.max(0, (1 - distance) / 0.45))
}

// Choose where the wave comes from and what it is coloured with, then play it: what you see is
// what `from` and `colors` give you. The wave bends and blurs the page as it passes and leaves its
// colour on the edges. A side of the screen sends a front across it; Button (`center`) opens a
// ring from under the button. Before it leaves, the wave draws the page a little towards that place.
// A set fills the four colours, and each of the four can be changed: they are read from the back
// of the wave to its front (deep, vivid, light, pale). Kit is the kit's own palette
// (`colors: null`).
// The line under the button is the call as it stands, ready to copy.
// Behind the button, only the Press demo's fine grid on the page's own colour, centred on it:
// plain DOM, every cell draws its own top and left line, fainter towards the edge.
export default function Demo() {
  const [from, setFrom] = useState<SweepFrom>('top')
  const [colors, setColors] = useState(SETS[2].colors)
  const [turned, setTurned] = useState(false)
  const turning = useRef(false)

  const play = (button: Element) => {
    if (turning.current) return
    turning.current = true
    const work = new Promise((done) => setTimeout(done, 300))
    const change = () => {
      turning.current = false
      flushSync(() => setTurned((was) => !was))
    }
    if (!sweepPage({ ...sweepFrom(button, from), colors, work, change })) work.then(change)
  }

  return (
    // Three rows, the outer two as tall as each other: the button stays in the middle of the grid.
    <div className="relative isolate grid h-[27rem] w-full max-w-xl grid-rows-[1fr_auto_1fr] justify-items-center text-neutral-900 dark:text-white">
      <div aria-hidden className="absolute top-1/2 left-1/2 -z-10 grid -translate-x-1/2 -translate-y-1/2 grid-cols-[repeat(13,40px)]">
        {Array.from({ length: COLS * ROWS }, (_, i) => (
          <span key={i} className="relative size-10" style={{ opacity: fade(i % COLS, Math.floor(i / COLS)) }}>
            <span className="absolute inset-x-0 top-0 h-px bg-black/10 dark:bg-white/10" />
            <span className="absolute inset-y-0 left-0 w-px bg-black/10 dark:bg-white/10" />
          </span>
        ))}
      </div>
      <div className="flex flex-col items-center justify-end gap-3 pb-6">
        <GlassTabs
          aria-label="Where the wave comes from"
          size="sm"
          value={from}
          onValueChange={setFrom}
          options={[
            { value: 'top', label: 'Top' },
            { value: 'bottom', label: 'Bottom' },
            { value: 'left', label: 'Left' },
            { value: 'right', label: 'Right' },
            { value: 'center', label: 'Button' },
          ]}
        />
        <div role="group" aria-label="Colours" className="flex max-w-[13rem] flex-wrap justify-center gap-1 sm:max-w-none">
          {SETS.map((set) => {
            const on = same(colors, set.colors)
            return (
              <button
                key={set.name}
                type="button"
                aria-pressed={on}
                onClick={() => setColors(set.colors)}
                className={`h-7 rounded-full px-3 text-xs font-medium transition-colors ${on ? 'bg-neutral-900 text-white dark:bg-white dark:text-neutral-900' : 'bg-black/[0.05] text-neutral-600 hover:text-neutral-900 dark:bg-white/[0.08] dark:text-neutral-400 dark:hover:text-white'}`}
              >
                {set.name}
              </button>
            )
          })}
        </div>
        {/* The four colours of the wave, from its back to its front. Each can be changed. */}
        <div className="flex h-9 items-center gap-2">
          {(colors ?? KIT).map((color, i) => (
            <input
              key={i}
              type="color"
              aria-label={`Colour ${i + 1}`}
              value={color}
              onChange={(event) => setColors((colors ?? KIT).map((was, j) => (j === i ? event.target.value : was)))}
              className="size-9 cursor-pointer rounded-full border-0 bg-transparent p-0 [&::-moz-color-swatch]:rounded-full [&::-moz-color-swatch]:border-0 [&::-webkit-color-swatch]:rounded-full [&::-webkit-color-swatch]:border-0 [&::-webkit-color-swatch-wrapper]:p-0"
            />
          ))}
        </div>
      </div>
      <GlassButton size="lg" onClick={(event) => play(event.currentTarget)}>
        {turned ? 'Play it back' : 'Play'}
      </GlassButton>
      <div className="flex flex-col items-center gap-3 px-4 pt-6 text-center">
        <p className="text-sm font-medium">{turned ? 'Page two' : 'Page one'}</p>
        <code className="max-w-full font-mono text-xs break-words text-neutral-600 dark:text-neutral-400">
          sweepPage({'{'} ...sweepFrom(button, '{from}'), colors: {colors ? `['${colors.join("', '")}']` : 'null'}, work, change {'}'})
        </code>
      </div>
    </div>
  )
}
```

```tsx
import { SWEEP, sweepFrom, sweepPage } from '@/components/liquid-glass/glass-sweep'

// From the back of the wake to its front: deep, vivid, light, pale.
const GREEN = ['#0d4d1e', '#3fae2a', '#86d44a', '#e4f5dc']

// For one call:
sweepPage({ ...sweepFrom(button, 'left'), colors: GREEN, work, change })

// Or once, for every sweep in the app:
SWEEP.from = 'left'
SWEEP.colors = GREEN
```

## After a slide

A Slide to Confirm is pulled before it is confirmed, and the page can lean in with the pull: `pullPage(slider)` draws the page in a little as the thumb goes, and takes it back with the thumb when it is let go early. The `sweepPage` that the slide's `onConfirm` calls carries on from where the slide left the page. Give it the slide itself, the element with `data-glass-value`. A box around the slide marked `data-sweep-keep` is what the page leans in around, instead of the track alone: a held thumb's shadow falls outside the track, and the picture of the page would cut it off there. The picture fades out over the box's padding, from its edge inwards (over the narrowest of the four), so what the glass casts into that room, the light of a thumb that ended in success too, fades with it and is never cut on a line. Something above the control that moves by itself (a marquee) is marked `data-sweep-above`, and the lean stops short of it.

```tsx
import { useEffect, useRef } from 'react'

import { GlassSlideToConfirm } from '@/components/liquid-glass'
import { pullPage, sweepFrom, sweepPage } from '@/components/liquid-glass/glass-sweep'

const slide = useRef<HTMLDivElement>(null)
const slider = () => slide.current?.querySelector('[data-glass-value]')

// The page leans in as the thumb is pulled. What it returns stops it.
useEffect(() => {
  const control = slider()
  if (control) return pullPage(control)
}, [])

const open = () => {
  const work = router.preloadRoute({ to: '/app' })
  const change = () => router.navigate({ to: '/app' })
  const control = slider()
  if (!control || !sweepPage({ ...sweepFrom(control), work, change })) work.then(change)
  return work  // the slide shows its spinner until then
}

// Room for the thumb's shadow: the page leans in around this box.
<div ref={slide} data-sweep-keep="" className="rounded-[80px] px-8 pt-3 pb-16">
  <GlassSlideToConfirm onConfirm={open}>Slide to open</GlassSlideToConfirm>
</div>
```

## The numbers

What crosses the screen is a wave (`SWEEP.look`, `'wave'`): it bends and blurs the page along its front, throws particles ahead and leaves its colour on the edges of the screen, and the new page is the page itself right behind it. It is Jakub Antalik's Distortion Waves (libraries.dev/waves, MIT), its two files taken whole into the kit (`glass-wave-model.ts`, `glass-wave-renderer.ts`); its own numbers go in `SWEEP.wave`, over the defaults of its type, and `SWEEP.letGo` is how long the page takes to let go as it leaves. On a light page it takes the package's look for a light surface (fainter colour, a lighter blur, a near-black line and particles), decided by the page's own colour as the wave leaves. A wave from an edge of the screen gathers on that edge first (the page drawn towards it, light and particles running in) and the page is not leaned in before it; a ring from under a control keeps the lean and the blow and leaves at once. Where there is no WebGL2 the band that came before it plays in its place. Everything else about the turn is a number on `SWEEP`, read as each sweep begins: how long the page leans in (`gather`), how far in it waits and how far the blow takes it (`hold`, `strike`), the ripple that leaves the control (`ripple`, `rippleRun`), how long the page takes to let go and the band to cross (`release`, `run`), how narrow and how curved the band is (`tight`, `curve`), its brightness on a light page and on a dark one (`brightness`, `dim`), the wake a band with colours of its own leaves, the line at its front and the specks of light in it (`wake`, `line`, `dots`; with `wake` at 0 that band is a crest like the palette's, its four colours run into one another), and how far a slide draws the page in (`drag`). Each is described in `glass-sweep.ts`. They are tuned together: change one at a time, and leave them alone if the turn already looks right. The motion is ported from glimm (glimm.dev, MIT); what was taken and what is different is written at the top of the file.

## A turn of its own

One turn in an app can differ from the rest without touching `SWEEP`: `tune` takes any of its numbers for that call alone. This site's theme switch is such a turn. It is glimm's "Toggle the theme" (glimm.dev/demos/theme, MIT), with that demo's numbers: the page leans in all the way in 620 ms with nothing to wait on, the theme changes, and a narrower band takes 2.7 s to come down, with the new theme behind it. A `hold` that is no less than `strike` leaves nothing for a blow: the page then softens and the band comes up to strength with the lean itself. Two numbers exist for a turn like this one, and are off by default. `soft` lets the old page run into the new one under the band (in half-widths of the band, either side of its crest; 0 cuts the old page along the crest), which a turn between a light page and a dark one needs: a cut shows as a line there. `dusk` darkens the rest of the page a little while it leans in. `palette` is the cosine palette the band reads when `colors` is `null`.

```tsx
import { sweepFrom, sweepPage } from '@/components/liquid-glass/glass-sweep'

// glimm's theme demo: a quick lean with no blow, a narrow band, a soft edge.
const TURN = { gather: 620, hold: 1, strike: 1, snap: 440, release: 220, run: 2700, tight: 28, curve: 0.12, alpha: 1.1, brightness: 1.15, dim: 1.15, swell: 0.15, tones: 0, soft: 1.2, dusk: 0.09 }

function turnTheme(next: 'light' | 'dark', button: Element) {
  const change = () => document.documentElement.setAttribute('data-theme', next)
  if (!sweepPage({ ...sweepFrom(button, 'top'), tune: TURN, work: Promise.resolve(), change })) change()
}
```

## API reference

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `sweepPage(options)` | `(options) => boolean` | — | Turns the page behind a wave. Returns `false` when nothing plays (reduced motion, no WebGL, no view transitions, a hidden page, or a sweep already on the screen): `change` is not called then. |
| `work` | `Promise<unknown>` | — | What the page waits on. The page stays as it is for as long as this takes, and the wave gathers and leaves when it settles. If it rejects, the page is let go and nothing turns. |
| `change` | `() => unknown` | — | Turns the page. It runs inside the view transition, so what it returns is waited for, 200 ms at most: a page that takes longer is not held under a still picture, and the wave runs over it once it is there. |
| `from` | `'top' \| 'bottom' \| 'left' \| 'right' \| 'center'` | `SWEEP.from (top)` | Where the wave comes from: a side of the screen, or `center`, a ring that opens from `at`, from under the control. |
| `colors` | `string[] \| null` | `SWEEP.colors (null)` | Four colours of your own (hex), read from the back of the wave to its front: deep, vivid, light, pale. `null` is the kit's palette. |
| `at` | `{ x: number; y: number }` | — | The point of the viewport the page leans in towards, in CSS px. `sweepFrom` gives where the wave comes from: the place on that side of the screen in line with the control, or the control's middle for `center`. |
| `keep` | `Element` | — | The element that was pressed: it is left as it is, live, while the page leans in around it, and takes no press until the turn is over. `sweepFrom` gives the control, or the box around it marked `data-sweep-keep`. |
| `under` | `Element \| null` | `keep` | What a ring (`center`) comes out from under: the wave goes around it, and it stays in front until the ring has left it behind. `sweepFrom` gives the control itself. `null`: nothing is kept clear, and the ring crosses what was pressed too (for clear glass, which would otherwise be a hole in the wave). |
| `span` | `number` | — | How far the lean reaches, in CSS px. Default: the shorter side of the screen. `sweepFrom` stops it short of anything above the control marked `data-sweep-above`. |
| `above` | `number` | — | A line of the viewport the lean does not reach above, in CSS px from its top: what runs by itself up there (a marquee) is left alone. `sweepFrom` gives the bottom of anything above the control marked `data-sweep-above`. |
| `tune` | `Partial<typeof SWEEP>` | — | Numbers of `SWEEP` for this turn alone (see "A turn of its own"). `from` and `colors` win over it. |
| `sweepFrom(control, from?)` | `(Element, from?) => { at, keep, under, span, above, from }` | — | What a sweep from a control is given, ready to spread into `sweepPage`. The point is where the wave comes from: on a side, the place of that side in line with the control; with `center`, the control's middle, or for a slide the far end of its track, where the slide ended. |
| `pullPage(slider, from?)` | `(Element, from?) => () => void` | — | The page leans in as a slide is pulled, before its sweep; `slider` is the element with `data-glass-value`. Returns what stops it. |
| `warmSweep(control?, from?)` | `(Element?, from?) => () => void` | — | Makes what the first sweep needs ahead of it, while the page is idle: the lean's picture of the page and the shaders of the lean and of the wave. Made as they are first needed, they are made in the middle of the gesture, and the first turn drops frames a repeat does not. `pullPage` calls it by itself, `SWEEP.warm` ms after it is called (0: never); call it yourself for a sweep that starts from a button. Returns what stops it. |
| `SWEEP` | `object` | — | The defaults every sweep reads as it begins: `from`, `colors`, and the numbers of the turn (see above). |

Source: https://liquidglass.onemorethink.dev/docs/sweep
