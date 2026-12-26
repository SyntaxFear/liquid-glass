<!-- Generated from src/docs/content.ts by scripts/ai-files.ts. Do not edit by hand. -->

# GlassToggle

> A button that stays down: Pin, Mute, Favourite. Coloured glass floods it from where the press landed, and runs back out where you press it again.

```tsx
'use client'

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
- An answer in a form: use Switch or Checkbox. A form sends nothing for a Toggle.
- Several that belong together, such as bold and italic: use Toggle Group.
- Something that happens and is over: use Button.

```bash
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/toggle.json
```

The code on this page also uses Hugeicons:

```bash
npm install @hugeicons/core-free-icons @hugeicons/react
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

It is a Button, with its sizes, its swell and its light. Pressed, a second glass in the colour of `tone` spreads over it in a circle from the point of the press, in 250 ms, and goes back into the point of the next press in 150; a key starts it from the middle. `pressedIcon` takes the place of `icon` as anything does that changes inside glass. With no word the button is a square for its icon.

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
| `tint` | `number` | — | While it is up: how much tint covers what lies behind (0–1). Giving it makes the glass `liquid`; `hybrid` and `frosted` do not take it. |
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

Source: https://liquidglasskit.vercel.app/docs/toggle
