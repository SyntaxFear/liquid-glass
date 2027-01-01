<!-- Generated from src/docs/content.ts by scripts/ai-files.ts. Do not edit by hand. -->

# GlassThemeSwitcher

> Light, dark, or as the system has it. It turns the page, remembers what was chosen, and follows the system while the page is open.

```tsx
'use client'

import { GlassThemeSwitcher } from '@/components/liquid-glass/glass-theme-switcher'

const COLS = 13
const ROWS = 9

/** 1 around the middle of the grid, falling to 0 at its edge. */
const fade = (col: number, row: number) => {
  const distance = Math.hypot((col - (COLS - 1) / 2) / (COLS / 2), (row - (ROWS - 1) / 2) / (ROWS / 2))
  return Math.min(1, Math.max(0, (1 - distance) / 0.45))
}

// The three, and the one: they say the same, since they switch the same thing. Here that is the picture
// alone (`target`), and nothing is remembered; leave both out, and it is your whole page. Choose the
// first sign, then turn your system dark: the picture goes along. Behind it is Popover's grid.
export default function Demo() {
  return (
    <div className="relative isolate flex h-[24rem] w-full max-w-xl flex-col items-center justify-center gap-8">
      <div aria-hidden className="absolute inset-x-0 top-1/2 -z-10 flex -translate-y-1/2 justify-center overflow-clip">
        <div className="grid shrink-0 grid-cols-[repeat(13,40px)]">
          {Array.from({ length: COLS * ROWS }, (_, i) => (
            <span key={i} className="relative size-10" style={{ opacity: fade(i % COLS, Math.floor(i / COLS)) }}>
              <span className="absolute inset-x-0 top-0 h-px bg-black/10 dark:bg-white/10" />
              <span className="absolute inset-y-0 left-0 w-px bg-black/10 dark:bg-white/10" />
            </span>
          ))}
        </div>
      </div>
      <div id="bay" aria-hidden className="group/bay relative h-52 w-full max-w-xs overflow-clip rounded-[28px] bg-[#bfe3ff] data-[theme=dark]:bg-[#141c3a]">
        <span className="absolute top-8 right-12 size-14 rounded-full bg-[#ffc53d] group-data-[theme=dark]/bay:bg-[#f4efe0]" />
        <span className="absolute top-6 right-8 hidden size-14 rounded-full bg-[#141c3a] group-data-[theme=dark]/bay:block" />
        <span className="absolute -bottom-20 -left-10 size-56 rounded-full bg-[#5fbf8a] group-data-[theme=dark]/bay:bg-[#1f4a4d]" />
        <span className="absolute -right-12 -bottom-28 size-60 rounded-full bg-[#3a9d74] group-data-[theme=dark]/bay:bg-[#17383f]" />
        <span className="absolute inset-x-0 bottom-0 h-10 bg-[#3b82f6] group-data-[theme=dark]/bay:bg-[#0f2f6b]" />
        <span className="absolute bottom-10 left-16 h-9 w-11 rounded-t-lg bg-[#fbf7ee] group-data-[theme=dark]/bay:bg-[#0e1a2b]" />
        <span className="absolute bottom-13 left-20 size-3 rounded-[3px] bg-[#8fb4d9] group-data-[theme=dark]/bay:bg-[#ffd25c]" />
      </div>
      <div className="flex items-center gap-3">
        <GlassThemeSwitcher target="#bay" storageKey={null} />
        <GlassThemeSwitcher compact target="#bay" storageKey={null} />
      </div>
    </div>
  )
}
```

**Use it for**

- A page or an app that has a light and a dark look
- A row in the settings
- One small button in the bar at the top (`compact`)

**Not for**

- Views of the same page: GlassTabs
- Modes of a tool: GlassToggleGroup
- Any other setting that is on or off: Switch
- A choice of many colours: GlassColorPicker

```bash
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/theme-switcher.json
```

The code on this page also uses Sweep:

```bash
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/sweep.json
```

> The arrow keys and ARIA come from UI SDK, so Theme Switcher needs `@ui-sdk/core` and `@ui-sdk/react`. The install command adds them at the exact version this was built on: UI SDK is in beta and its API may still change.

## Usage

```tsx
import { GlassThemeSwitcher } from '@/components/liquid-glass/glass-theme-switcher'

<GlassThemeSwitcher />
```

It writes `data-theme` and the class `dark` or `light` on `<html>`. Tell Tailwind once to go by that, and not by the system:

```css
@import 'tailwindcss';
@custom-variant dark (&:where([data-theme=dark], [data-theme=dark] *));
```

And put its script in the `<head>`, so that the page has its theme before the first paint and never flashes. The server cannot know the theme, which is what `suppressHydrationWarning` is for.

```tsx
import { GlassThemeScript } from '@/components/liquid-glass/glass-theme-switcher'

<html lang="en" suppressHydrationWarning>
  <head>
    <GlassThemeScript />
  </head>
  <body>{children}</body>
</html>
```

## Behaviour

What was chosen is kept in this browser under `storageKey`, and the other tabs of the page turn with it. `system` follows the system while the page is open. Several switchers on one page always say the same.

`compact` is one button: a press goes to the other theme. Where that is what the system has anyway, it follows the system again, so nobody is stuck in a choice they only tried.

The colours turn at once, without a smear of everything that has a transition. For a way over of your own give `turn` a function and call `change` in it, once, when the page is to be the new one:

```tsx
import { sweepFrom, sweepPage } from '@/components/liquid-glass/glass-sweep'
import { GlassThemeSwitcher } from '@/components/liquid-glass/glass-theme-switcher'

<GlassThemeSwitcher
  compact
  turn={(change, control) => {
    const played = sweepPage({ ...sweepFrom(control, 'center'), work: Promise.resolve(), change })
    if (!played) change()
  }}
/>
```

## Examples

### In a list of settings

```tsx
'use client'

import { useState } from 'react'

import { GlassItem, GlassItemGroup } from '@/components/liquid-glass/glass-item'
import { GlassThemeSwitcher, type GlassTheme } from '@/components/liquid-glass/glass-theme-switcher'

const SAYS = { system: 'As your system has it', light: 'Always light', dark: 'Always dark' }

// In a list of settings, with its words. The list is glass already, so the switcher has none of its own
// (`plain`). With a `value` of yours it only tells what was chosen: here a line, in an app your theme.
export default function Demo() {
  const [theme, setTheme] = useState<GlassTheme>('system')
  return (
    <div className="flex min-h-64 w-full max-w-lg items-center">
      <GlassItemGroup aria-label="Settings">
        <GlassItem title="Appearance" description={SAYS[theme]} actions={<GlassThemeSwitcher variant="plain" size="sm" showLabel label="Appearance" className="max-sm:mb-2" value={theme} onValueChange={setTheme} />} />
        <GlassItem title="Language" description="Of the whole app" meta="English" />
      </GlassItemGroup>
    </div>
  )
}
```

This example also uses Item:

```bash
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/item.json
```

With a `value` it writes nothing and keeps nothing: it only tells. That is the way with a library that has the theme already, such as next-themes. While the library does not know it yet, none of the three is marked.

```tsx
const { theme, setTheme } = useTheme()

<GlassThemeSwitcher value={theme} onValueChange={setTheme} />
```

`target` themes a part of the page. A part can be dark in a light page; a light part in a dark page needs a `dark:` that stops at it, which the line above does not.

## API reference

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value` | `'system' \| 'light' \| 'dark' \| null` | — | What is chosen, when that is yours to keep, with `onValueChange`. It then writes nothing on the page. `undefined` or `null`: none is marked. |
| `defaultValue` | `'system' \| 'light' \| 'dark'` | `'system'` | What is chosen at first, where this browser remembers nothing. |
| `onValueChange` | `(value: GlassTheme) => void` | — | Runs with what was chosen. |
| `options` | `readonly GlassTheme[]` | `['system', 'light', 'dark']` | What can be chosen, in order. |
| `compact` | `boolean` | `false` | One round button that goes to the other theme. |
| `showLabel` | `boolean` | `false` | The words beside the signs. Not with `compact`. |
| `labels` | `{ system?, light?, dark?, toLight?, toDark? }` | `'System', 'Light', 'Dark', 'Switch to light', 'Switch to dark'` | Its words. The last two are what the button of `compact` does. |
| `label` | `string` | `'Theme'` | The three together, for a screen reader. |
| `size` | `'sm' \| 'md' \| 'lg'` | `'md'` | The three are 36, 40 or 48 px tall, the one button is 32, 40 or 48 px. |
| `variant` | `'glass' \| 'plain'` | `'glass'` | `plain`: no glass of its own, for a bar or a panel that is glass already. |
| `storageKey` | `string \| null` | `'theme'` | The name it is remembered by in this browser. `null`: not at all. With a `target` it has a name of its own. |
| `target` | `string` | `'html'` | CSS selector of what is themed. |
| `turn` | `(change: () => void, control: Element) => void` | — | Your own way from one theme to the other. `control` is what was pressed. |
| `disabled` | `boolean` | `false` | It cannot be changed. |
| `surface` | `'hybrid' \| 'liquid' \| 'frosted'` | `'hybrid'` | What the glass is made of. Default: the nearest GlassSurfaceProvider's. |
| `className` | `string` | — | On its element, as `id` and `ref`. |
| `GlassThemeScript storageKey` | `string` | `'theme'` | The same as the switcher's. |
| `GlassThemeScript defaultValue` | `'system' \| 'light' \| 'dark'` | `'system'` | The same as the switcher's. |
| `GlassThemeScript nonce` | `string` | — | For a page whose content security policy asks for one. |

## Accessibility

- The three are a radio group with a name: one tab stop, and the arrow keys choose.
- The signs have their words for a screen reader. The button of `compact` says what a press does: "Switch to dark".
- `color-scheme` is written with the theme, so scroll bars and the browser's own fields go along.
- With reduced motion the sun fades into the moon.

Source: https://liquidglasskit.vercel.app/docs/theme-switcher
