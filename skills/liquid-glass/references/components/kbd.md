<!-- Generated from src/docs/content.ts by scripts/ai-files.ts. Do not edit by hand. -->

# GlassKbd

> The keys to press, drawn as the caps they are on, with the signs of the visitor's own keyboard. A cap can go down while the real key is held.

```tsx
import { GlassKbd } from '@/components/liquid-glass/glass-kbd'
import { GlassPanel } from '@/components/liquid-glass/glass-panel'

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
    <GlassPanel className="w-full max-w-72 px-4 text-sm">
      <ul>
        {shortcuts.map(({ does, keys }) => (
          <li key={keys} className="flex h-11 items-center justify-between border-b border-current/15 last:border-0">
            {does}
            <GlassKbd keys={keys} listen />
          </li>
        ))}
      </ul>
    </GlassPanel>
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

The code on this page also uses Card:

```bash
npx shadcn@4.24.1 add https://liquidglass.onemorethink.dev/r/card.json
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

With `listen`, as in the list above, each cap goes down by 1 px while its key is held, and darkens. It works while you type in a field too, and takes nothing from it.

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
