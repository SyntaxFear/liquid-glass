<!-- Generated from src/docs/content.ts by scripts/ai-files.ts. Do not edit by hand. -->

# GlassFollowButton

> Follow in blue glass. Pressed, the blue runs out and clear glass is left that says Following; come back to it, and it says Unfollow in red. It keeps its width, and goes back by itself if the press cannot be saved.

```tsx
'use client'

import { GlassFollowButton } from '@/components/liquid-glass/glass-follow-button'

const COLS = 13
const ROWS = 7

/** 1 around the middle of the grid, falling to 0 at its edge. */
const fade = (col: number, row: number) => {
  const distance = Math.hypot((col - (COLS - 1) / 2) / (COLS / 2), (row - (ROWS - 1) / 2) / (ROWS / 2))
  return Math.min(1, Math.max(0, (1 - distance) / 0.45))
}

// Press Follow: the blue runs out to where you pressed, and clear glass is left that says Following.
// Leave it and come back, and it says Unfollow. It keeps its width all the while.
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
      <GlassFollowButton size="lg" aria-label="Follow Ana Beridze" />
      <GlassFollowButton size="lg" defaultPressed aria-label="Follow Nino Kapanadze" />
      <GlassFollowButton size="lg" iconOnly aria-label="Follow Tomás Rivera" />
    </div>
  )
}
```

**Use it for**

- Following a person, a team or a topic.
- Join and Leave, Subscribe and Unsubscribe, Connect and Remove, with words of your own.
- Lists of people, with `variant="soft"`.

**Not for**

- A like, a star or a bookmark with a number: use Like Button.
- A setting that is on or off: use Toggle, or Switch in a form.
- One press that is done and over, such as Send: use Action Button.

```bash
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/follow-button.json
```

> Its behaviour is UI SDK's Toggle, so it needs `@ui-sdk/core` and `@ui-sdk/react`. The install command adds them at the exact version this was built on: UI SDK is in beta and its API may still change.

## Usage

```tsx
import { GlassFollowButton } from '@/components/liquid-glass/glass-follow-button'

<GlassFollowButton
  aria-label={`Follow ${person.name}`}
  defaultPressed={person.followed}
  onPressedChange={(followed) => saveFollow(person.id, followed)}
/>
```

The press is shown at once. Return a promise from `onPressedChange`, and if it fails the button goes back and shakes. Under the mouse it says Unfollow only once you have left it and come back, so a press is not answered with its opposite.

## Examples

### In a list

```tsx
'use client'

import { GlassAvatar } from '@/components/liquid-glass/glass-avatar'
import { GlassFollowButton } from '@/components/liquid-glass/glass-follow-button'
import { GlassPanel } from '@/components/liquid-glass/glass-panel'

const PEOPLE = [
  { name: 'Nino Kapanadze', does: 'Photographs lighthouses', followed: true, closed: false, fails: false },
  { name: 'Tomás Rivera', does: 'Paints ships, slowly', followed: false, closed: false, fails: false },
  { name: 'Aiko Mori', does: 'Lets in only people they know', followed: false, closed: true, fails: false },
  { name: 'Emre Demir', does: 'Not just now: press, and see', followed: false, closed: false, fails: true },
]

/** A request of yours. The last one's fails, as one does on a train. */
const save = (fails: boolean) => new Promise<void>((done, fail) => setTimeout(() => (fails ? fail(new Error('Offline')) : done()), 700))

// On a panel the button is `soft`. A press is shown at once, before the answer has come; where the
// answer is no, the button goes back and shakes. Somebody who lets people in one by one is Requested.
export default function Demo() {
  return (
    <GlassPanel className="w-full max-w-md p-2">
      <ul>
        {PEOPLE.map(({ name, does, followed, closed, fails }) => (
          <li key={name} className="flex items-center gap-3 p-3">
            <GlassAvatar name={name} size="sm" />
            <div className="min-w-0 flex-1 text-sm leading-5">
              <p className="font-semibold">{name}</p>
              <p className="opacity-70">{does}</p>
            </div>
            <GlassFollowButton
              variant="soft"
              icon={null}
              className="w-24"
              aria-label={`Follow ${name}`}
              defaultPressed={followed}
              pressedLabel={closed ? 'Requested' : 'Following'}
              undoLabel={closed ? 'Withdraw' : 'Unfollow'}
              onPressedChange={() => save(fails)}
            />
          </li>
        ))}
      </ul>
    </GlassPanel>
  )
}
```

This example also uses Avatar and Card:

```bash
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/avatar.json https://liquidglasskit.vercel.app/r/card.json
```

On a panel or a card, and in long lists, use `variant="soft"`: it has no glass of its own. Give each one an `aria-label` that says whom. For somebody who lets people in one by one, `pressedLabel` is Requested. The last one here cannot be saved, so its press is taken back.

### Words, icons and tones

```tsx
import { HugeiconsIcon } from '@hugeicons/react'
import { Notification03Icon, UserAdd01Icon, UserCheck01Icon } from '@hugeicons/core-free-icons'

import { GlassFollowButton } from '@/components/liquid-glass/glass-follow-button'

// The three words are yours, and so are the icons and the tone it has before it is pressed.
export default function Demo() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-3">
      <GlassFollowButton tone="neutral" icon={<HugeiconsIcon icon={UserAdd01Icon} />} pressedIcon={<HugeiconsIcon icon={UserCheck01Icon} />} label="Connect" pressedLabel="Connected" undoLabel="Remove" />
      <GlassFollowButton tone="red" icon={<HugeiconsIcon icon={Notification03Icon} />} label="Subscribe" pressedLabel="Subscribed" undoLabel="Unsubscribe" />
      <GlassFollowButton tone="green" icon={null} label="Join" pressedLabel="Joined" undoLabel="Leave" defaultPressed />
    </div>
  )
}
```

This example also uses Hugeicons:

```bash
npm install @hugeicons/core-free-icons @hugeicons/react
```

`label`, `pressedLabel` and `undoLabel` are the three words, and the button is as wide as the longest from the start. `icon={null}` leaves the icons out; `tone` is the glass it has before it is pressed.

## API reference

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `pressed / defaultPressed` | `boolean` | `false` | Whether it is followed. With `pressed` that is yours to keep. |
| `onPressedChange` | `(pressed: boolean, details) => void \| Promise<unknown>` | — | Runs with the new state. `details.cancel()` leaves it as it was. A promise that fails takes the press back. |
| `onPressError` | `(error: unknown) => void` | — | Runs with the reason when that promise fails. |
| `label` | `string` | `'Follow'` | What it says before, and its name for a screen reader. |
| `pressedLabel` | `string` | `'Following'` | What it says once pressed. |
| `undoLabel` | `string` | `'Unfollow'` | What it says then under the mouse or the keyboard's focus, in red. |
| `aria-label` | `string` | — | A fuller name, such as Follow Ana Beridze. Begin it with the label. |
| `errorLabel` | `string` | `'Not saved'` | What a screen reader hears when a press is taken back. |
| `icon / pressedIcon` | `ReactNode` | — | A plus and a check. `icon={null}` leaves both out. |
| `iconOnly` | `boolean` | `false` | The icon alone, in a circle. |
| `tone` | `'blue' \| 'neutral' \| 'green' \| 'orange' \| 'red'` | `'blue'` | The glass it is before it is pressed. |
| `variant` | `'glass' \| 'soft'` | `'glass'` | `soft` stands on a panel or in a list and has no glass of its own. |
| `size` | `'sm' \| 'md' \| 'lg'` | `'md'` | 32, 40 or 48 px tall; `soft` is 28, 32 or 40. |
| `disabled` | `boolean` | `false` | Dimmed, and it keeps its state. |
| `controller` | `ToggleController` | — | Presses it from anywhere. Made with `createToggleController()`. |
| `surface / tint / pull` | `GlassSurfaceOptions / number / boolean` | — | Button's own, for the `glass` variant. |
| `className` | `string` | — | On the button. |

## Accessibility

- It is a button with `aria-pressed`: its name stays the same, and a screen reader says whether it is pressed.
- Enter and Space press it. Coming to it by key shows Unfollow, as the mouse does.
- A finger sees Following: there is nothing it would have to hover for.
- A press that is taken back is said aloud, and shaken.
- With reduced motion the blue fades, and nothing shakes.

Source: https://liquidglasskit.vercel.app/docs/follow-button
