<!-- Generated from src/docs/content.ts by scripts/ai-files.ts. Do not edit by hand. -->

# GlassItem

> One row of anything: a setting, a file, a person. What it is, a line about it, and what can be done with it, under a swipe or in a menu.

```tsx
'use client'

import { useState } from 'react'
import { HugeiconsIcon } from '@hugeicons/react'
import { Archive02Icon, Delete02Icon, Mail01Icon, MailOpenIcon } from '@hugeicons/core-free-icons'

import { GlassAvatar } from '@/components/liquid-glass/glass-avatar'
import { GlassEmptyState, GlassEmptyStateAction } from '@/components/liquid-glass/glass-empty-state'
import { GlassItem, GlassItemGroup } from '@/components/liquid-glass/glass-item'
import { GlassStatusDot } from '@/components/liquid-glass/glass-status-dot'

const all = [
  { id: 'ana', name: 'Ana Beridze', text: 'The jeep leaves at six', at: '9:41', unread: true },
  { id: 'kwame', name: 'Kwame Mensah', text: 'Two beds in the hut are ours', at: '8:12', unread: true },
  { id: 'yuki', name: 'Yuki Tanaka', text: 'I have the map and a torch', at: 'Tue', unread: false },
  { id: 'mateo', name: 'Mateo Silva', text: 'Who is bringing the stove?', at: 'Mon', unread: false },
]

// Press a row to read it. The three dots hold what can be done with it: delete one from there with the
// keyboard, and the next row has the focus. On a phone the dots are not there: draw a row aside for
// the same things as buttons, or all the way to archive it.
export default function Demo() {
  const [messages, setMessages] = useState(all)
  const [open, setOpen] = useState<string>()
  const mark = (id: string, unread: boolean) => setMessages((rows) => rows.map((row) => (row.id === id ? { ...row, unread } : row)))
  const take = (id: string) => setMessages((rows) => rows.filter((row) => row.id !== id))
  return (
    <div className="flex min-h-[19rem] w-full max-w-md items-center">
      {messages.length ? (
        <GlassItemGroup aria-label="Messages">
          {messages.map(({ id, name, text, at, unread }) => (
            <GlassItem
              key={id}
              media={<GlassAvatar name={name} size="lg" aria-hidden />}
              title={name}
              description={<span className="block truncate">{text}</span>}
              meta={
                <>
                  {unread && <GlassStatusDot tone="blue" label="Unread" showLabel={false} />}
                  {at}
                </>
              }
              selected={id === open}
              onClick={() => {
                setOpen(id)
                mark(id, false)
              }}
              swipeActions={[
                { label: 'Archive', icon: <HugeiconsIcon icon={Archive02Icon} />, tone: 'blue', removes: true, onSelect: () => take(id) },
                { label: 'Delete', icon: <HugeiconsIcon icon={Delete02Icon} />, tone: 'red', onSelect: () => take(id) },
                { label: unread ? 'Mark as read' : 'Mark as unread', icon: <HugeiconsIcon icon={unread ? MailOpenIcon : Mail01Icon} />, onSelect: () => mark(id, !unread) },
              ]}
            />
          ))}
        </GlassItemGroup>
      ) : (
        <GlassEmptyState size="sm" kind="done" title="All read" className="w-full text-neutral-900 dark:text-white" actions={<GlassEmptyStateAction onClick={() => setMessages(all)}>Bring them back</GlassEmptyStateAction>} />
      )}
    </div>
  )
}
```

**Use it for**

- Lists of things one opens or acts on: messages, files, people.
- Rows of settings that lead somewhere, with their value at the end.
- One thing in a card: who sent it, what was attached.

**Not for**

- The same facts about many things, to compare: use Table.
- A setting that is changed in the row: use Field with `orientation="horizontal"`.
- Choosing from a list: use Listbox. Putting it in order: use Sortable List.

```bash
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/item.json
```

The code on this page also uses Avatar, Status Dot and Hugeicons:

```bash
npm install @hugeicons/core-free-icons @hugeicons/react
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/avatar.json https://liquidglasskit.vercel.app/r/status-dot.json
```

> The menu behind the three dots is a GlassMenu, so Item needs `@ui-sdk/core` and `@ui-sdk/react`; UI SDK has no such row, and the rest is the kit's own. The install command adds them at the exact version this was built on: UI SDK is in beta and its API may still change.

## Usage

```tsx
import { GlassAvatar } from '@/components/liquid-glass/glass-avatar'
import { GlassItem, GlassItemAction, GlassItemGroup } from '@/components/liquid-glass/glass-item'

<GlassItemGroup aria-label="Messages">
  {messages.map((m) => (
    <GlassItem
      key={m.id}
      media={<GlassAvatar name={m.from} size="lg" />}
      title={m.from}
      description={m.text}
      meta={m.time}
      href={`/messages/${m.id}`}
      swipeActions={[
        { label: 'Delete', icon: <TrashIcon />, tone: 'red', onSelect: () => remove(m.id) },
        { label: 'Pin', icon: <PinIcon />, onSelect: () => pin(m.id) },
      ]}
    />
  ))}
</GlassItemGroup>

<GlassItem title="Offline maps" actions={<GlassItemAction onClick={get}>Download</GlassItemAction>} />
```

With `href` the row is a link, with `onClick` a button, with neither it is only read. For a router, put `asChild` and give it the empty link: `<GlassItem asChild title="Ana"><Link to="/ana" /></GlassItem>`. The title is what is pressed, spread under the whole row, so what stands in `actions` keeps a press of its own.

`swipeActions` are uncovered by a finger as soft buttons; everyone else has the same ones behind three dots. The first is what a full swipe runs. Take a row out of your list in `onSelect`, or later: the row stays as it is while you ask or a server answers, and folds as your list loses it, if that is within two or three seconds, or of the Promise you returned. Under a finger one that is `red`, or `removes`, takes the row along: it goes off to the side, its place folds, and then `onSelect` runs. A row that is still in your list after that comes back; where a server has to answer, return the Promise, and it stays away until that settles; one that fails brings the row back, and the error is still yours to catch. Where you ask first, write `removes: false`, and the row waits for the answer.

Words wrap. For rows of one height give the text one line: `description={<span className="block truncate">…</span>}`.

## Examples

### On a card of glass

```tsx
'use client'

import { HugeiconsIcon } from '@hugeicons/react'
import { ArrowRight01Icon, CreditCardIcon, LanguageCircleIcon, MapsIcon, Notification02Icon } from '@hugeicons/core-free-icons'

import { GlassCard } from '@/components/liquid-glass/glass-card'
import { GlassItem, GlassItemAction, GlassItemGroup } from '@/components/liquid-glass/glass-item'

const More = () => <HugeiconsIcon icon={ArrowRight01Icon} className="opacity-60 rtl:-scale-x-100" />

// Settings on a card of glass over a picture: `variant="bare"` puts nothing under the rows, and they
// take the card's corners. Three rows are links. The last is only read: its button has a press of its
// own, and lights the glass where it is pressed, as the rows do.
export default function Demo() {
  return (
    <div className="relative isolate flex h-[24rem] w-full max-w-xl items-center justify-center overflow-clip rounded-[28px] bg-[#cfe6f5] px-4 dark:bg-[#12324a]">
      <span aria-hidden className="absolute -bottom-24 -left-10 -z-10 size-72 rounded-full bg-[#3f8f7a] dark:bg-[#184b3f]" />
      <span aria-hidden className="absolute -right-16 -bottom-28 -z-10 size-96 rounded-full bg-[#2f7468] dark:bg-[#174438]" />
      <span aria-hidden className="absolute top-10 right-20 -z-10 size-16 rounded-full bg-[#ffb03a]" />
      <GlassCard className="w-full max-w-sm">
        <GlassItemGroup variant="bare" aria-label="Settings">
          <GlassItem href="#language" media={<HugeiconsIcon icon={LanguageCircleIcon} />} title="Language" meta={<>Português<More /></>} />
          <GlassItem href="#news" media={<HugeiconsIcon icon={Notification02Icon} />} title="News" description="Ferries, weather, gate changes" meta={<More />} />
          <GlassItem href="#card" media={<HugeiconsIcon icon={CreditCardIcon} />} title="Paid with" meta={<>Visa 4821<More /></>} />
          <GlassItem media={<HugeiconsIcon icon={MapsIcon} />} title="Offline map" description="All nine islands" actions={<GlassItemAction>Download</GlassItemAction>} />
        </GlassItemGroup>
      </GlassCard>
    </div>
  )
}
```

`variant="bare"` puts nothing under the rows: they lie on the card around them. The rows have no glass of their own: a press lights the card where it lands.

### Sizes, and rows that are only read

```tsx
import { GlassCopyButton } from '@/components/liquid-glass/glass-copy-button'
import { GlassFileThumb } from '@/components/liquid-glass/glass-file'
import { GlassItem, GlassItemGroup } from '@/components/liquid-glass/glass-item'
import { Progress } from '@/components/liquid-glass/controls/Progress'

// The three sizes, from the top: `sm`, `md`, `lg`. The rows are read here, not pressed: a file that is
// shared has a button to copy its link, one on its way a bar under its words, and one that nobody may
// open is `disabled`.
export default function Demo() {
  return (
    <div className="flex w-full max-w-md flex-col gap-4">
      <GlassItemGroup size="sm" aria-label="Codes">
        <GlassItem title="Gate" meta="B14" />
        <GlassItem title="Booking" meta="NX-4821" actions={<GlassCopyButton variant="soft" size="sm" iconOnly value="NX-4821" label="Copy the booking" />} />
      </GlassItemGroup>
      <GlassItemGroup aria-label="Files">
        <GlassItem media={<GlassFileThumb file={{ name: 'Tickets.pdf' }} />} title="Tickets.pdf" description="2 pages, 340 KB" actions={<GlassCopyButton variant="soft" size="md" value="https://tide.app/f/7QK2" label="Copy link" />} />
        <GlassItem media={<GlassFileThumb file={{ name: 'Harbour at night.mov' }} />} title="Harbour at night.mov" meta="64%">
          <Progress size="sm" value={64} label="" ariaLabel="Harbour at night.mov" showValue={false} />
        </GlassItem>
        <GlassItem disabled media={<GlassFileThumb file={{ name: 'Passport.jpg' }} />} title="Passport.jpg" description="Only Lucía can open it" meta="1.2 MB" />
      </GlassItemGroup>
      <GlassItemGroup size="lg" aria-label="Next">
        <GlassItem href="#ferry" title="Ferry to Cacilhas" description="Every twenty minutes, from pier two" meta="14:20" />
      </GlassItemGroup>
    </div>
  )
}
```

This example also uses Copy Button, Progress and Storage Meter:

```bash
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/copy-button.json https://liquidglasskit.vercel.app/r/progress.json https://liquidglasskit.vercel.app/r/storage-meter.json
```

A size on the group is that of its rows. `children` stand under the words, as the bar of an upload does, and `disabled` dims the words and takes the press and the swipe away.

## API reference

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title` | `ReactNode` | — | What it is: the name of the row. |
| `description` | `ReactNode` | — | A quieter line under the title. |
| `media` | `ReactNode` | — | Before the words: an icon, a GlassAvatar, a GlassFileThumb. |
| `meta` | `ReactNode` | — | At the end, quiet: a time, a size, the value of a setting. |
| `actions` | `ReactNode` | — | Controls at the end with a press of their own. |
| `href` | `string` | — | Where the row leads: it is a link. `target` and `rel` go with it. |
| `onClick` | `(event) => void` | — | Runs when the row is pressed; without `href` it is a button. |
| `asChild` | `boolean` | `false` | Puts the press on the single child element, empty (a router's link). |
| `children` | `ReactNode` | — | Under the words: a bar, a row of chips. With `asChild`, the element that is pressed. |
| `size` | `'sm' \| 'md' \| 'lg'` | `'md'` | Rows of 40, 48 or 56 px, and 8 more with a description. In a group, the group's. |
| `selected` | `boolean` | — | It is the one chosen: a soft fill, and a screen reader says so of a link or a button. |
| `disabled` | `boolean` | `false` | It cannot be pressed or drawn aside, and its words dim. What is in `actions` is yours to disable. |
| `swipeActions` | `{ label, icon, onSelect, tone?, removes?, disabled? }[]` | — | What one does with it. `tone` is a kit colour (`red` is red in the menu too, and last there, under a line); `removes` takes the row away first under a finger, by default when it is red. `onSelect` may return a Promise. |
| `menu` | `boolean` | `true` | Whether there is that menu. Turn it off where the row has buttons of its own that do the same (`useGlassItemAction`). |
| `moreLabel` | `string` | `'More'` | What a screen reader says for the menu's button, before the title. |
| `className` | `string` | — | On the row: its room (`px-*`), its ground (`bg-*`), its corners. |
| `GlassItemGroup variant` | `'panel' \| 'bare'` | `'panel'` | On a GlassPanel of its own, or with nothing under it, for a card or a panel of yours. |
| `GlassItemGroup size` | `'sm' \| 'md' \| 'lg'` | `'md'` | The size of its rows, where they give none. |
| `GlassItemAction` | `button props` | — | A small button for `actions`: a soft pill, or your own element with `asChild`. |
| `…` | `div / ul props` | — | Every other native prop goes to the row, or to the list. |

## Accessibility

- A group is a list: give it an `aria-label`, or `aria-labelledby` with the heading over it.
- The link or the button is named by the title alone, and described by the description and the meta. Actions are stops of their own.
- Nothing is only under a swipe: the menu has it all. On a touch screen its button is out of sight, and there for a screen reader and a keyboard.
- When a row goes with the focus in it, the row that takes its place has it. Escape, or a press anywhere else, closes a row that was drawn aside.
- With reduced motion the row follows the finger and is then simply where it goes; without WebGL2 the panel and the menu are plain frosted ones.

Source: https://liquidglasskit.vercel.app/docs/item
