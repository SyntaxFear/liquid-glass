<!-- Generated from src/docs/content.ts by scripts/ai-files.ts. Do not edit by hand. -->

# GlassShortcutRecorder

> A field that takes a keyboard shortcut by hearing it pressed. While it listens no key reaches the page, and what it holds can be bound as it is.

```tsx
'use client'

import { useState } from 'react'
import { useShortcut } from '@ui-sdk/react/shortcuts'

import { GlassField, GlassFieldHint, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { GlassShortcutRecorder } from '@/components/liquid-glass/glass-shortcut-recorder'

// Press the field, then the keys. What it holds is bound at once: press the shortcut and the count goes up.
export default function Demo() {
  const [keys, setKeys] = useState('mod+shift+k')
  const [times, setTimes] = useState(0)
  useShortcut(keys, () => setTimes((n) => n + 1))
  return (
    <GlassField className="w-full max-w-72">
      <GlassFieldLabel>New note</GlassFieldLabel>
      <GlassShortcutRecorder value={keys} onValueChange={setKeys} className="w-full" />
      <GlassFieldHint>{!keys ? 'No shortcut.' : times ? `Pressed ${times} ${times === 1 ? 'time' : 'times'}.` : 'Press it to try it.'}</GlassFieldHint>
    </GlassField>
  )
}
```

**Use it for**

- Settings where people choose their own shortcuts.
- A player, an editor or a game with keys to assign.

**Not for**

- Showing a shortcut that is fixed: use Kbd.
- A page for phones alone: there is no key to press.
- A text of any kind: use Input.

```bash
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/shortcut-recorder.json
```

The code on this page also uses Field:

```bash
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/field.json
```

## Usage

```tsx
import { useShortcut } from '@ui-sdk/react/shortcuts'
import { GlassShortcutRecorder } from '@/components/liquid-glass/glass-shortcut-recorder'

const [keys, setKeys] = useState('mod+k')
useShortcut(keys, openSearch)

<GlassShortcutRecorder aria-label="Open search" value={keys} onValueChange={setKeys} />
```

The value is a text such as `mod+shift+k`, as `useShortcut`, GlassKbd and GlassTooltip take it. `mod` is ⌘ on a Mac and Ctrl elsewhere, so one that was recorded on one machine is right on the other. Empty is none.

## Examples

### A page of shortcuts

```tsx
'use client'

import { useState } from 'react'

import { GlassPanel } from '@/components/liquid-glass/glass-panel'
import { GlassShortcutRecorder } from '@/components/liquid-glass/glass-shortcut-recorder'

const ACTIONS = ['Search', 'New note', 'Share']

// A page of shortcuts. One that another action has is refused, and the field says whose it is.
export default function Demo() {
  const [bound, setBound] = useState<Record<string, string>>({ Search: 'mod+k', 'New note': 'alt+n', Share: '' })
  return (
    <GlassPanel className="w-full max-w-md p-5">
      <ul className="grid gap-3">
        {ACTIONS.map((action) => (
          <li key={action} className="flex items-center justify-between gap-4">
            <span className="min-w-0 text-[15px] font-medium">{action}</span>
            <GlassShortcutRecorder
              aria-label={action}
              className="w-44 shrink-0 sm:w-56"
              placeholder="None"
              value={bound[action]}
              onValueChange={(keys) => setBound((was) => ({ ...was, [action]: keys }))}
              refuse={(keys) => {
                const other = ACTIONS.find((one) => one !== action && bound[one] === keys)
                return other && `Used by ${other}`
              }}
            />
          </li>
        ))}
      </ul>
    </GlassPanel>
  )
}
```

This example also uses Card:

```bash
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/card.json
```

`refuse` is asked before a shortcut is taken. Return why it cannot be had, and the field says so and goes on listening. Some keys no page ever hears of, such as ⌘ Q or Ctrl W: they belong to the browser or the system.

### Single keys

```tsx
import { GlassField, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { GlassShortcutRecorder } from '@/components/liquid-glass/glass-shortcut-recorder'

// With `bare` a single key will do, as in a player or a game.
export default function Demo() {
  return (
    <div className="grid w-full max-w-72 gap-4">
      <GlassField>
        <GlassFieldLabel>Play and pause</GlassFieldLabel>
        <GlassShortcutRecorder bare defaultValue="space" className="w-full" />
      </GlassField>
      <GlassField>
        <GlassFieldLabel>Mute</GlassFieldLabel>
        <GlassShortcutRecorder bare defaultValue="m" className="w-full" />
      </GlassField>
    </div>
  )
}
```

A letter alone would run while somebody writes, so it is not taken, except F1 to F24. `bare` allows it. A bare Space also presses buttons: bind it with `when: () => !document.activeElement?.matches('button, [role=button], summary, input, select')`, and they keep it.

## API reference

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value / defaultValue` | `string` | — | The shortcut, when it is yours to keep, or at first: `mod+shift+k`. Empty: none. |
| `onValueChange` | `(keys: string) => void` | — | Runs as another one was recorded, and with an empty text as it was cleared. |
| `refuse` | `(keys: string) => string \| null` | — | Why a shortcut cannot be had, or nothing where it can. |
| `bare` | `boolean` | `false` | Takes a key without a modifier too. |
| `onRecordingChange` | `(recording: boolean) => void` | — | Runs as it begins and ends to listen. |
| `placeholder` | `string` | `'Record a shortcut'` | What stands in it while it is empty. |
| `size` | `'sm' \| 'md' \| 'lg'` | `'md'` | 32, 40 or 48 px tall, as Input. |
| `name, form, required` | `string, string, boolean` | — | In a form it is a control of its own. A GlassField brings its name, label and errors. |
| `disabled` | `boolean` | `false` | Nothing can be recorded, and nothing is sent. |
| `labels` | `{ press, modifier, cannot, clear }` | — | Its words: while it listens, to a letter alone, to a key that no shortcut can have, and the name of the cross. |
| `className` | `string` | — | On the glass: its width (18rem by default; from 12rem five keys can still be read), its corners. |
| `ref` | `Ref<HTMLButtonElement>` | — | The button in it, to give it the focus. |
| `…` | `GlassInputGroup props` | — | Its glass (`material`, `surface`), its `shake`, and every other native prop. |

## Accessibility

- It is a button by its label and by what it holds: "Open search, Command K". Enter and Space begin to listen.
- While it listens Escape leaves it as it was, Tab goes on to the next field, Backspace empties it. A press elsewhere ends it too.
- That it listens, what it took and why it did not are read out.
- A shortcut never is the only way: whoever cannot press several keys at once needs a button for the same thing.

Source: https://liquidglasskit.vercel.app/docs/shortcut-recorder
