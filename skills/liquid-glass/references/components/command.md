<!-- Generated from src/docs/content.ts by scripts/ai-files.ts. Do not edit by hand. -->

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

The code on this page also uses Hugeicons:

```bash
npm install @hugeicons/core-free-icons @hugeicons/react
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
'use client'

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
'use client'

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
      resolve(people.filter((name) => name.toLowerCase().includes(query.toLowerCase())).map((name) => ({ value: name, label: name, icon: <GlassAvatar name={name} size="xs" aria-hidden /> })))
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

This example also uses Avatar:

```bash
npx shadcn@4.24.1 add https://liquidglass.onemorethink.dev/r/avatar.json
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
| `GlassCommandItem onSelect` | `() => unknown` | — | Runs it. A Promise keeps it busy until it settles; if it fails, the palette stays. To ask in a dialog, return none: `() => void ask()`. |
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
| `announcement` | `(change) => string \| null` | — | What a screen reader hears as the list changes, in your language; UI SDK's own option. Default its English words (`3 results`). |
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
