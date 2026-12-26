<!-- Generated from src/docs/content.ts by scripts/ai-files.ts. Do not edit by hand. -->

# GlassEmojiPicker

> Every emoji, in a pane that swells out of a button: write what you look for, or turn the pages. And six of them in one pill of glass, to answer a message with.

```tsx
'use client'

import { useState } from 'react'

import { GlassEmojiPicker } from '@/components/liquid-glass/glass-emoji-picker'

const COLS = 13
const ROWS = 13

/** 1 around the middle of the grid, falling to 0 at its edge. */
const fade = (col: number, row: number) => {
  const distance = Math.hypot((col - (COLS - 1) / 2) / (COLS / 2), (row - (ROWS - 1) / 2) / (ROWS / 2))
  return Math.min(1, Math.max(0, (1 - distance) / 0.45))
}

// Press the plant: the pane swells out of its button. Write a word (`party`, `cat`, `+1`) and go down with the
// arrow keys, or scroll: the kinds at the foot follow. The hand beside the search is the skin tone. What you
// take stands first the next time. Behind it, only the Press demo's fine grid on the page's own colour:
// plain DOM, every cell draws its own top and left line, fainter towards the edge.
export default function Demo() {
  const [emoji, setEmoji] = useState('🌱')
  return (
    <div className="relative isolate flex h-[33rem] w-full max-w-xl justify-center pt-10">
      <div aria-hidden className="absolute top-1/2 left-1/2 -z-10 grid -translate-x-1/2 -translate-y-1/2 grid-cols-[repeat(13,40px)]">
        {Array.from({ length: COLS * ROWS }, (_, i) => (
          <span key={i} className="relative size-10" style={{ opacity: fade(i % COLS, Math.floor(i / COLS)) }}>
            <span className="absolute inset-x-0 top-0 h-px bg-black/10 dark:bg-white/10" />
            <span className="absolute inset-y-0 left-0 w-px bg-black/10 dark:bg-white/10" />
          </span>
        ))}
      </div>
      <div className="flex h-fit w-78 max-w-full items-center gap-3">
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
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/emoji-picker.json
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
'use client'

import { useState } from 'react'

import { GlassReactionBar } from '@/components/liquid-glass/glass-emoji-picker'
import { GlassMessage } from '@/components/liquid-glass/glass-message'

const COLS = 13
const ROWS = 13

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
      <div aria-hidden className="absolute top-1/2 left-1/2 -z-10 grid -translate-x-1/2 -translate-y-1/2 grid-cols-[repeat(13,40px)]">
        {Array.from({ length: COLS * ROWS }, (_, i) => (
          <span key={i} className="relative size-10" style={{ opacity: fade(i % COLS, Math.floor(i / COLS)) }}>
            <span className="absolute inset-x-0 top-0 h-px bg-black/10 dark:bg-white/10" />
            <span className="absolute inset-y-0 left-0 w-px bg-black/10 dark:bg-white/10" />
          </span>
        ))}
      </div>
      <div className="flex h-fit w-80 max-w-full flex-col items-start gap-3">
        <GlassReactionBar value={mine} onValueChange={setMine} />
        <GlassMessage reactions={mine ? [{ emoji: mine, mine: true }] : []}>We got the flat by the harbour. Keys on Friday, and there is room for all of you.</GlassMessage>
      </div>
    </div>
  )
}
```

This example also uses Message:

```bash
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/message.json
```

The six together are as long as at rest: the one under the pointer grows, the others make room, and the glass holds still. Under a finger, slide along them and lift it over the one you want. One from the + takes the last place.

### The pane alone

```tsx
'use client'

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
| `skinTone / defaultSkinTone / onSkinToneChange` | `0 \| 1 \| 2 \| 3 \| 4 \| 5` | `0` | The skin tone: 0 is yellow, 1 to 5 from the lightest to the darkest. Yours to control, or only at first. |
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
| `className` | `string` | — | On the button, or on the pane of GlassEmojiPanel: its size, its corners, its place. The panel takes `onEmojiSelect`, the skin tone, `frequent` and `labels`, as the picker does. |
| `GlassReactionBar value / defaultValue / onValueChange` | `string \| null` | — | The emoji that is chosen; the same one pressed again gives `null`. |
| `GlassReactionBar emojis` | `string[]` | `👍 ❤️ 😂 😮 😢 🙏` | The ones it offers. |
| `GlassReactionBar more` | `boolean` | `true` | The + at the end, which opens the picker. |
| `GlassReactionBar size` | `'sm' \| 'md' \| 'lg'` | `'lg'` | 32, 40 or 48 px tall, as Button Group. |
| `GlassReactionBar labels` | `Partial<GlassEmojiLabels>` | — | The words of the bar and its picker, in your language. |

## Accessibility

- The focus stays in the search field, a `combobox` with a grid. Down goes into the emoji; from there the arrow keys move through them, Home and End to the ends of a row (with ⌘ or Ctrl to the first and the last), Page Up and Page Down by what is in sight, and Enter takes one.
- Each is read by its name, and how many a search has found is announced. The first Escape empties the search, the second shuts the pane and the focus returns to the button.
- Only the rows in sight are on the page; the grid says how many there are and which one you are on.
- The reactions are one toolbar with one tab stop, each a button that says whether it is pressed. The one with the focus swells as the one under the pointer does.
- On a touch screen the pane opens without the keyboard: press the search for it.
- With reduced motion nothing swells or slides. Without WebGL2 the pane is frosted.

Source: https://liquidglasskit.vercel.app/docs/emoji-picker
