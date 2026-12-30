<!-- Generated from src/docs/content.ts by scripts/ai-files.ts. Do not edit by hand. -->

# GlassLikeButton

> A heart and how many have pressed it. A press fills the heart from its middle, and the number turns to one more, at once; if it cannot be saved, both go back.

```tsx
'use client'

import { GlassLikeButton } from '@/components/liquid-glass/glass-like-button'

const COLS = 13
const ROWS = 7

/** 1 around the middle of the grid, falling to 0 at its edge. */
const fade = (col: number, row: number) => {
  const distance = Math.hypot((col - (COLS - 1) / 2) / (COLS / 2), (row - (ROWS - 1) / 2) / (ROWS / 2))
  return Math.min(1, Math.max(0, (1 - distance) / 0.45))
}

// Press one: the heart fills from its middle and swells, and the number turns to one more. Press it
// again, and both go back. The button keeps its width all the while.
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
      <GlassLikeButton size="lg" count={128} />
      <GlassLikeButton size="lg" count={43} defaultPressed />
      <GlassLikeButton size="lg" />
    </div>
  )
}
```

**Use it for**

- Liking a post, a picture or a comment, with the number of everybody who did.
- Saving, starring or marking something as helpful, with an icon and a colour of your own.
- Lists of comments and cards, with `variant="soft"`.

**Not for**

- A score from one to five: use Rating.
- A setting that is on or off, such as Bold or Mute: use Toggle, or Switch in a form.
- Following a person: use Follow Button, which says so in words.

```bash
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/like-button.json
```

> Its behaviour is UI SDK's Toggle, so it needs `@ui-sdk/core` and `@ui-sdk/react`. The install command adds them at the exact version this was built on: UI SDK is in beta and its API may still change.

## Usage

```tsx
import { GlassLikeButton } from '@/components/liquid-glass/glass-like-button'

<GlassLikeButton
  count={post.likes}
  defaultPressed={post.liked}
  onPressedChange={(liked) => saveLike(post.id, liked)}
/>
```

`count` is everybody, the visitor among them if they have pressed it. A press adds one or takes it away until you give a new `count`. It is shown at once: return a promise from `onPressedChange`, and if it fails the heart and the number go back and the button shakes.

## Examples

### In a list

```tsx
'use client'

import { GlassAvatar } from '@/components/liquid-glass/glass-avatar'
import { GlassLikeButton } from '@/components/liquid-glass/glass-like-button'
import { GlassPanel } from '@/components/liquid-glass/glass-panel'

const COMMENTS = [
  { name: 'Nino Kapanadze', text: 'We took the early ferry. The whole island to ourselves until ten.', likes: 24, liked: true, fails: false },
  { name: 'Tomás Rivera', text: 'Is the path along the cliffs open again?', likes: 3, liked: false, fails: false },
  { name: 'Aiko Mori', text: 'This one cannot be saved: press it, and see it taken back.', likes: 9, liked: false, fails: true },
]

/** A request of yours. The last comment's fails, as one does on a train. */
const save = (fails: boolean) => new Promise<void>((done, fail) => setTimeout(() => (fails ? fail(new Error('Offline')) : done()), 700))

// On a panel the button is `soft`. A press is shown at once, before the answer has come. Where the
// answer is no, as for the last one, the heart and the number go back and the button shakes.
export default function Demo() {
  return (
    <GlassPanel className="w-full max-w-md p-2">
      <ul>
        {COMMENTS.map(({ name, text, likes, liked, fails }) => (
          <li key={name} className="flex gap-3 p-3">
            <GlassAvatar name={name} size="sm" />
            <div className="min-w-0 flex-1 text-sm leading-5">
              <p className="font-semibold">{name}</p>
              <p className="opacity-70">{text}</p>
            </div>
            <GlassLikeButton variant="soft" size="sm" label={`Like the comment by ${name}`} count={likes} defaultPressed={liked} onPressedChange={() => save(fails)} />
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

On a panel or a card, and in long lists, use `variant="soft"`: it has no glass of its own. Give each one a `label` that says what is liked. The last comment here cannot be saved, so its press is taken back.

### Icons and tones

```tsx
'use client'

import { HugeiconsIcon } from '@hugeicons/react'
import { Bookmark02Icon, StarIcon, ThumbsUpIcon } from '@hugeicons/core-free-icons'

import { GlassLikeButton } from '@/components/liquid-glass/glass-like-button'

// Any outline will do: it is filled with the tone when it is pressed. `label` says what the press
// means, and `showLabel` writes it before the number.
export default function Demo() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-3">
      <GlassLikeButton icon={<HugeiconsIcon icon={ThumbsUpIcon} />} tone="blue" label="Helpful" showLabel count={48} defaultPressed countLabel={(n) => `${n} found this helpful`} />
      <GlassLikeButton icon={<HugeiconsIcon icon={StarIcon} />} tone="yellow" label="Star" showLabel count={12_438} defaultPressed countLabel={(n) => `${n} stars`} />
      <GlassLikeButton icon={<HugeiconsIcon icon={Bookmark02Icon} />} tone="neutral" label="Save" showLabel />
    </div>
  )
}
```

This example also uses Hugeicons:

```bash
npm install @hugeicons/core-free-icons @hugeicons/react
```

`icon` takes any outline drawn in the text's colour, and `tone` is what it fills with. `showLabel` writes the label, and `countLabel` names the number for a screen reader.

## API reference

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `count` | `number \| null` | — | How many there are, the visitor's own among them. Without it the button is a square for its icon. |
| `pressed / defaultPressed` | `boolean` | `false` | Whether it is pressed. With `pressed` that is yours to keep. Give it together with `count`: one that comes later counts as a press. |
| `onPressedChange` | `(pressed: boolean, details) => void \| Promise<unknown>` | — | Runs with the new state. `details.cancel()` leaves it as it was. A promise that fails takes the press back. |
| `onPressError` | `(error: unknown) => void` | — | Runs with the reason when that promise fails. |
| `label` | `string` | `'Like'` | What it does, for a screen reader. It stays the same when it is pressed. |
| `showLabel` | `boolean` | `false` | Writes the label between the icon and the number. |
| `countLabel` | `(count: number) => string` | — | What the number is called. Without it, `1,283 likes`. |
| `errorLabel` | `string` | `'Not saved'` | What a screen reader hears when a press is taken back. |
| `icon` | `ReactNode` | — | An outline of your own in place of the heart. |
| `tone` | `'neutral' \| 'blue' \| 'green' \| 'orange' \| 'red' \| 'yellow'` | `'red'` | The colour it fills with. |
| `variant` | `'glass' \| 'soft'` | `'glass'` | `soft` stands on a panel or in a list and has no glass of its own. |
| `size` | `'sm' \| 'md' \| 'lg'` | `'md'` | 32, 40 or 48 px tall; `soft` is 28, 32 or 40. |
| `format / locale` | `Intl.NumberFormatOptions / string` | — | How the number is written. From a thousand on it is short, 1.2K, in the page's language. |
| `disabled` | `boolean` | `false` | Dimmed, and it keeps its state. |
| `controller` | `ToggleController` | — | Presses it from anywhere. Made with `createToggleController()`. |
| `surface / tint / pull` | `GlassSurfaceOptions / number / boolean` | — | Button's own, for the `glass` variant. |
| `className` | `string` | — | On the button. |

## Accessibility

- It is a button with `aria-pressed`: its name stays the same, and a screen reader says whether it is pressed.
- The whole number is read, 1,283 likes, also where it is written short.
- Enter and Space press it. A press that is taken back is said aloud, and shaken.
- With reduced motion the colour fades in; nothing swells, turns or shakes.

Source: https://liquidglasskit.vercel.app/docs/like-button
