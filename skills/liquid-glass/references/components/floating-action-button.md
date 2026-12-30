<!-- Generated from src/docs/content.ts by scripts/ai-files.ts. Do not edit by hand. -->

# GlassFloatingActionButton

> The one main action of a screen, floating over it at a corner. With several, they bud off the button as droplets, one after another, and open into their words.

```tsx
'use client'

import { HugeiconsIcon } from '@hugeicons/react'
import { Camera01Icon, Location01Icon, Note01Icon, Wallet01Icon } from '@hugeicons/core-free-icons'
import { useState } from 'react'

import { GlassFloatingActionButton } from '@/components/liquid-glass/glass-floating-action-button'
import { GlassPanel } from '@/components/liquid-glass/glass-panel'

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
    <GlassPanel className="h-[27rem] w-full max-w-sm overflow-clip">
      <div className="px-5 pt-5 pb-3">
        <h3 className="text-[17px] leading-6 font-semibold">Saturday</h3>
        <p className="text-sm opacity-70">{added ? `${added} added` : 'Four things planned'}</p>
      </div>
      <ul>
        {plan.map((item) => (
          <li key={item.time} className="flex gap-4 px-5 py-3">
            <span className="w-11 shrink-0 text-sm leading-6 tabular-nums opacity-70">{item.time}</span>
            <span>
              <span className="block leading-6 font-medium">{item.what}</span>
              <span className="block text-sm opacity-70">{item.where}</span>
            </span>
          </li>
        ))}
      </ul>
      <GlassFloatingActionButton
        label="Add"
        className="absolute"
        material="tinted"
        buttonClassName="bg-[#0088ff] text-white dark:bg-[#0091ff]"
        actions={[
          { label: 'Photo', icon: <HugeiconsIcon icon={Camera01Icon} />, onSelect: add('Photo') },
          { label: 'Note', icon: <HugeiconsIcon icon={Note01Icon} />, onSelect: add('Note') },
          { label: 'Place', icon: <HugeiconsIcon icon={Location01Icon} />, onSelect: add('Place') },
          { label: 'Expense', icon: <HugeiconsIcon icon={Wallet01Icon} />, onSelect: add('Expense') },
        ]}
      />
    </GlassPanel>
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
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/floating-action-button.json
```

The code on this page also uses Card and Hugeicons:

```bash
npm install @hugeicons/core-free-icons @hugeicons/react
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/card.json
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

It stands 16 px from the end and the bottom of the screen, or further where a phone's home bar asks for it. The droplets are made of the button's glass: they leave it on the engine's spring for a droplet, melted to it and to each other for as long as they touch, and each opens into its word near its place. The furthest goes first, so none passes another. Where the window is too low for all of them in one column, they stand in two or more. The page is not dimmed and can be used; a press on it takes them back in and does what it does.

## Examples

### With its word

```tsx
'use client'

import { HugeiconsIcon } from '@hugeicons/react'
import { PencilEdit02Icon } from '@hugeicons/core-free-icons'

import { GlassFloatingActionButton } from '@/components/liquid-glass/glass-floating-action-button'
import { GlassPanel } from '@/components/liquid-glass/glass-panel'
import { GlassScrollBar, NO_BARS } from '@/components/liquid-glass/glass-scroll-bar'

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
    <GlassPanel className="w-full max-w-sm overflow-clip">
      <ul tabIndex={0} aria-label="Inbox" className={`h-[24rem] overflow-y-auto py-2 outline-none focus-visible:outline-2 focus-visible:outline-solid focus-visible:-outline-offset-2 focus-visible:outline-[#3291FF] ${NO_BARS}`}>
        {mail.map(([from, subject, text]) => (
          <li key={from} className="px-5 py-3 text-sm leading-5">
            <span className="block text-base leading-6 font-semibold">{from}</span>
            <span className="block">{subject}</span>
            <span className="block truncate opacity-70">{text}</span>
          </li>
        ))}
      </ul>
      <GlassScrollBar />
      <GlassFloatingActionButton extended label="Write" icon={<HugeiconsIcon icon={PencilEdit02Icon} />} className="absolute" material="tinted" buttonClassName="bg-[#0088ff] text-white dark:bg-[#0091ff]" />
    </GlassPanel>
  )
}
```

This example also uses Seat Picker:

```bash
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/seat-picker.json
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
| `size` | `'sm' \| 'md'` | `'md'` | 48 or 56 px. The actions are 40 or 48 px tall. |
| `position` | `'bottom-end' \| 'bottom-center' \| 'bottom-start'` | `'bottom-end'` | Where it stands along the bottom edge. |
| `material` | `'clear' \| 'tinted'` | `'clear'` | `tinted` takes the colour of the `bg-*` class in `buttonClassName`. |
| `surface` | `'hybrid' \| 'liquid' \| 'frosted'` | `'hybrid'` | Which glass it is. Without it, the nearest `GlassSurfaceProvider` decides. |
| `tint` | `number` | — | How much tint covers what lies behind (0–1). Giving it makes the glass `liquid`; `hybrid` and `frosted` do not take it. |
| `pull` | `boolean` | `true` | Held and dragged, it follows the pointer a little way, as Button does. |
| `tempo` | `'default' \| 'quick'` | `'default'` | `quick`: an icon of yours changes in 250 ms. Left out: the page's tempo. |
| `disabled` | `boolean` | `false` | It cannot be pressed. |
| `className` | `string` | — | On its place: `bottom-24`, `absolute`, a margin. A `style` goes there too. |
| `buttonClassName` | `string` | — | On the glass, and that of the actions: its colour. |
| `…` | `button props` | — | Every other native prop goes to the button. |

## Accessibility

- With `actions` it is a menu button: Enter, Space and ↑ let them out with the focus on the nearest, ↓ on the furthest. ↑ and ↓ move, Home and End go to the ends, a letter goes to the action that begins with it, Escape takes them in and gives the focus back.
- Pressed with a pointer, the focus stays on the button. Tab leaves and shuts them.
- The label is its name whether it shows or not.
- With reduced motion, and without WebGL2, the actions fade in where they stand.

Source: https://liquidglasskit.vercel.app/docs/floating-action-button
