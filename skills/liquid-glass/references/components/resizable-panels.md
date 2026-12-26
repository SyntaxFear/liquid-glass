<!-- Generated from src/docs/content.ts by scripts/ai-files.ts. Do not edit by hand. -->

# GlassResizablePanels

> Panels side by side, or one over the other, with a line between them. Drag it by its small capsule of glass to give one more room; go past the least a panel can be, and it snaps shut.

```tsx
'use client'

import { useState } from 'react'

import { GlassListbox } from '@/components/liquid-glass/glass-listbox'
import { GlassPanel } from '@/components/liquid-glass/glass-panel'
import { GlassResizableHandle, GlassResizablePanel, GlassResizablePanels } from '@/components/liquid-glass/glass-resizable-panels'
import { GlassScrollArea } from '@/components/liquid-glass/glass-scroll-area'

const mail = [
  { from: 'Lena Fischer', about: 'Two more beds', at: '09:12', text: ['There will be six of us now, not four. Is there room for two more beds in the big room, or shall we take the one next to it as well?', 'We land at 14:20 and need no transfer.', 'Lena'] },
  { from: 'Tariq Aziz', about: 'The invoice for May', at: '08:40', text: ['Could you send the invoice once more, with the name of the company on it? The address is the same.', 'Thank you, Tariq'] },
  { from: 'Mei Chen', about: 'A late breakfast', at: 'Yesterday', text: ['Our train is only in at ten. Would there still be something to eat at eleven?', 'Mei'] },
  { from: 'Mateo Rojas', about: 'Bicycles', at: 'Yesterday', text: ['Do you have bicycles, or is there somebody near the harbour who does?', 'Mateo'] },
  { from: 'Nino Beridze', about: 'The key', at: 'Monday', text: ['I found the key of room 1 in my coat. It is in the post.', 'Sorry, Nino'] },
]

// (On a phone the list has no room for the time beside the name.)
// Drag the line, or press Tab until it has the focus and use the arrow keys. The list stops at 160 px;
// go on past half of that and it snaps shut, and opens again on the way back. A double press puts the
// line back where it began. The whole lies on one GlassPanel; the list in it is a quiet fill on that.
export default function Demo() {
  const [about, setAbout] = useState<string | null>(mail[0].about)
  const letter = mail.find((one) => one.about === about) ?? mail[0]
  return (
    <GlassPanel className="h-80 w-full max-w-2xl text-sm leading-5">
      <GlassResizablePanels>
        <GlassResizablePanel defaultSize={40} minSize="160px" maxSize={60} collapsible>
          <GlassListbox
            aria-label="Mail"
            options={mail.map(({ from, about, at }) => ({ value: about, label: from, description: about, trailing: <span className="max-sm:hidden">{at}</span> }))}
            value={about}
            onValueChange={setAbout}
            className="h-full rounded-s-[20px]"
          />
        </GlassResizablePanel>
        <GlassResizableHandle label="Resize the list" />
        <GlassResizablePanel minSize={30}>
          <GlassScrollArea aria-label="Letter" className="h-full rounded-e-[20px]" contentClassName="px-5 py-4">
            <h3 className="text-[17px] leading-6 font-semibold">{letter.about}</h3>
            <p className="mt-0.5 opacity-70">{letter.from}</p>
            <div className="mt-4 flex max-w-prose flex-col gap-3">
              {letter.text.map((line) => (
                <p key={line}>{line}</p>
              ))}
            </div>
          </GlassScrollArea>
        </GlassResizablePanel>
      </GlassResizablePanels>
    </GlassPanel>
  )
}
```

**Use it for**

- A list beside what is picked in it: mail, files, notes.
- A tool where everybody wants another share of the screen: an editor, a map with its places.

**Not for**

- The navigation of an app: use Sidebar, which folds to its icons and is a sheet on a phone.
- Two versions of one picture: use Compare Slider.
- A phone: there is rarely room for two panels. Show one at a time.

```bash
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/resizable-panels.json
```

The code on this page also uses Listbox and Scroll Area:

```bash
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/listbox.json https://liquidglasskit.vercel.app/r/scroll-area.json
```

> The behaviour (the drag, over iframes and text too, the limits, the keys and the ARIA) comes from UI SDK's Resizable, so Resizable Panels needs `@ui-sdk/core` and `@ui-sdk/react`. The install command adds them at the exact version this was built on: UI SDK is in beta and its API may still change.

## Usage

```tsx
import { GlassResizableHandle, GlassResizablePanel, GlassResizablePanels } from '@/components/liquid-glass/glass-resizable-panels'
import { GlassScrollArea } from '@/components/liquid-glass/glass-scroll-area'

<GlassResizablePanels storageKey="mail" className="h-96">
  <GlassResizablePanel defaultSize="240px" minSize="180px" maxSize={40} collapsible>
    <GlassScrollArea aria-label="Mail" className="h-full">…</GlassScrollArea>
  </GlassResizablePanel>
  <GlassResizableHandle label="Resize the list" />
  <GlassResizablePanel minSize={30}>…</GlassResizablePanel>
</GlassResizablePanels>
```

A size is a share of the whole (`30` is 30%) or has a unit (`"240px"`, `"16rem"`), which holds while the window changes. A panel without one takes what is left. The three parts are written one after another: a panel, a line, a panel. A `collapsible` panel dragged past half of its least size snaps shut in 250 ms, and opens again on the way back; what is in it keeps its width meanwhile, so nothing wraps anew. A double press puts a line back where it began. Each panel is a plain box: what is longer than it goes in a Scroll Area.

## Examples

### Panels in a panel, remembered

```tsx
import { GlassPanel } from '@/components/liquid-glass/glass-panel'
import { GlassResizableHandle, GlassResizablePanel, GlassResizablePanels } from '@/components/liquid-glass/glass-resizable-panels'
import { GlassScrollArea } from '@/components/liquid-glass/glass-scroll-area'

const days = [
  { day: 'Friday', plan: 'Ferry at 09:10, lunch on the island' },
  { day: 'Saturday', plan: 'Market, then the old harbour' },
  { day: 'Sunday', plan: 'Nothing before eleven' },
  { day: 'Monday', plan: 'Bus to the airport at 14:30' },
]
const notes = ['Bring cash: the small boats take no cards.', 'The bakery behind the mosque opens at six.', 'Ask Elif for the key of the boathouse.', 'Umbrella. It rained every June so far.']

const heading = 'text-[13px] font-medium opacity-70'

// Panels in a panel: a column beside two that lie one over the other. Take hold where the two lines meet,
// and both move. The sizes are remembered (`storageKey`): move the lines and load the page again.
export default function Demo() {
  return (
    <GlassPanel className="h-96 w-full max-w-2xl text-sm leading-5">
      <GlassResizablePanels storageKey="trip-panels">
        <GlassResizablePanel defaultSize={34} minSize={24} maxSize={60}>
          <GlassScrollArea aria-label="Days" className="h-full rounded-s-[20px]" contentClassName="flex flex-col gap-4 p-4">
            <h3 className={heading}>Days</h3>
            {days.map(({ day, plan }) => (
              <div key={day}>
                <p className="font-medium">{day}</p>
                <p className="opacity-70">{plan}</p>
              </div>
            ))}
          </GlassScrollArea>
        </GlassResizablePanel>
        <GlassResizableHandle label="Resize the days" />
        <GlassResizablePanel>
          <GlassResizablePanels orientation="vertical" storageKey="trip-panels-side">
            <GlassResizablePanel defaultSize={56} minSize={30} className="relative rounded-se-[20px] bg-[#bfe0ea] dark:bg-[#23414d]">
              {/* (Flat shapes where you would have a map.) */}
              <svg role="img" aria-label="A map of the islands" viewBox="0 0 120 80" preserveAspectRatio="xMidYMid slice" className="size-full rounded-[inherit]">
                <path className="fill-[#e9e2c8] dark:fill-[#4a4a3a]" d="M0 0h52c4 8-6 13-16 14S14 26 0 24zM70 34c8-6 24-4 26 4s-10 13-20 12-14-10-6-16zM24 52c6-4 16-2 17 4s-8 9-14 8-9-8-3-12z" />
                <path className="fill-[#a9c48f] dark:fill-[#3c5a3a]" d="M6 4h22c2 5-4 8-10 8S5 10 6 4zm72 32c5-2 11 0 11 4s-7 6-11 5-5-7 0-9z" />
                <path className="fill-none stroke-[#1e6ef4] dark:stroke-[#7fb0ff]" strokeWidth="1.200" strokeDasharray="3 2.500" d="M34 13c8 12 24 14 36 24M34 13c-6 14-8 26-2 38" />
                <g className="fill-[#1e6ef4] dark:fill-[#7fb0ff]">
                  <circle cx="34" cy="13" r="2" />
                  <circle cx="71" cy="38" r="2" />
                  <circle cx="32" cy="51" r="2" />
                </g>
              </svg>
            </GlassResizablePanel>
            <GlassResizableHandle label="Resize the map" />
            <GlassResizablePanel minSize={20}>
              <GlassScrollArea aria-label="Notes" className="h-full rounded-ee-[20px]" contentClassName="flex flex-col gap-2 p-4">
                <h3 className={heading}>Notes</h3>
                {notes.map((note) => (
                  <p key={note}>{note}</p>
                ))}
              </GlassScrollArea>
            </GlassResizablePanel>
          </GlassResizablePanels>
        </GlassResizablePanel>
      </GlassResizablePanels>
    </GlassPanel>
  )
}
```

A panel can hold panels of its own, with `orientation="vertical"` for one over the other. Where two lines meet, both are taken hold of. With `storageKey` the sizes are kept in the browser, and on the next visit they are there from the first paint.

### Shut to a rail

```tsx
'use client'

import { useState } from 'react'
import { HugeiconsIcon } from '@hugeicons/react'
import { Calendar03Icon, InboxIcon, Invoice01Icon, SidebarLeftIcon, UserGroupIcon } from '@hugeicons/core-free-icons'

import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassPanel } from '@/components/liquid-glass/glass-panel'
import { GlassResizableHandle, GlassResizablePanel, GlassResizablePanels, createResizableController } from '@/components/liquid-glass/glass-resizable-panels'

const pages = [
  { name: 'Inbox', icon: InboxIcon },
  { name: 'Calendar', icon: Calendar03Icon },
  { name: 'Guests', icon: UserGroupIcon },
  { name: 'Invoices', icon: Invoice01Icon },
]

// Shut, this panel keeps 56 px (`collapsedSize`), and what is in it follows `data-collapsed`: the names
// go and the icons stay. The button does it from elsewhere, through a controller. The line itself has no
// capsule here (`grabber={false}`), and is taken hold of just the same.
export default function Demo() {
  const [panels] = useState(createResizableController)
  return (
    <GlassPanel className="h-72 w-full max-w-xl text-sm leading-5">
      <GlassResizablePanels controller={panels}>
        <GlassResizablePanel id="harbour-pages" defaultSize="184px" minSize="144px" maxSize={50} collapsible collapsedSize="56px" className="p-1.5">
          <nav aria-label="Pages">
            {pages.map(({ name, icon }, i) => (
              <a key={name} data-glass-item="" href="#harbour" aria-current={i === 0 ? 'page' : undefined} onClick={(event) => event.preventDefault()} className="flex h-10 items-center gap-3 rounded-[14px] ps-[13px] font-medium transition-[background-color] duration-150 outline-none hover:bg-current/10 focus-visible:outline-2 focus-visible:outline-solid focus-visible:-outline-offset-2 focus-visible:outline-[#3291FF] aria-[current]:bg-current/10">
                <HugeiconsIcon icon={icon} size={18} className="shrink-0" />
                <span className="truncate transition-opacity duration-150 in-data-collapsed:opacity-0">{name}</span>
              </a>
            ))}
          </nav>
        </GlassResizablePanel>
        <GlassResizableHandle label="Resize the pages" grabber={false} />
        <GlassResizablePanel className="flex flex-col items-start gap-4 p-4">
          <GlassButton size="sm" className="w-8 px-0!" aria-label="Fold the pages" onClick={() => panels.collapse('harbour-pages') || panels.expand('harbour-pages')}>
            <HugeiconsIcon icon={SidebarLeftIcon} />
          </GlassButton>
          <div>
            <h3 className="text-[17px] leading-6 font-semibold">Inbox</h3>
            <p className="mt-1 opacity-70">Four letters since this morning.</p>
          </div>
        </GlassResizablePanel>
      </GlassResizablePanels>
    </GlassPanel>
  )
}
```

This example also uses Hugeicons:

```bash
npm install @hugeicons/core-free-icons @hugeicons/react
```

`collapsedSize` leaves something of a panel that is shut. It has `data-collapsed` then, so its names can go and its icons stay (`in-data-collapsed:opacity-0`). A controller from `createResizableController()` shuts and opens it from a button anywhere: give the panel an `id`, and call `collapse(id)`, `expand(id)` or `resize(id, 25)`. Each returns `false` when it changed nothing.

## API reference

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `GlassResizablePanels orientation` | `'horizontal' \| 'vertical'` | `'horizontal'` | Side by side, or one over the other. The second needs a height. |
| `GlassResizablePanels storageKey` | `string` | — | Keeps the sizes in the browser under this name, as they are left. Another key has sizes of its own. |
| `GlassResizablePanels layout / defaultLayout` | `number[]` | — | The sizes in percent, in order: yours to keep, or those it begins with. |
| `GlassResizablePanels onLayoutChange / onLayoutCommit` | `(layout: number[], details) => void` | — | Runs all the while the sizes change; and once, when they are left. |
| `GlassResizablePanels …` | `UI SDK Resizable` | — | `disabled`, `step` and `largeStep` for the arrow keys (1% and 10%), `controller`. |
| `GlassResizablePanels className` | `string` | — | On the whole of it: its size (`h-96`). It fills its place by default. |
| `GlassResizablePanel defaultSize / minSize / maxSize` | `number \| '240px' \| '16rem'` | — | Where it begins, its least and its most. |
| `GlassResizablePanel collapsible` | `boolean` | `false` | It can be shut: dragged past half of its least size, or with Enter on its line. |
| `GlassResizablePanel collapsedSize` | `number \| '56px'` | `0` | What is left of it when it is shut. |
| `GlassResizablePanel className` | `string` | — | On the box inside a panel: its room (`p-4`), its colour. |
| `GlassResizableHandle label` | `string` | `'Resize'` | What a screen reader says for the line. Write it in the page's language. |
| `GlassResizableHandle grabber` | `boolean` | `true` | The capsule of glass on the line. Without it the line is taken hold of just the same. |
| `GlassResizableHandle disabled` | `boolean` | `false` | This line stays where it is. |

## Accessibility

- Each line is a `separator` with a value, its least and its most, and a stop for Tab. Give each a `label` that says which panel it is about.
- The arrow keys move it, with Shift ten times as far; Home and End go to its ends, and Enter shuts and opens a panel that can be shut.
- It can be taken hold of 10 px wide with a mouse and 24 with a finger. Escape during a drag puts it back.
- Nothing in a panel that is shut to nothing can be reached.
- With reduced motion a panel is shut or open at once. Without WebGL2 the capsule is a plain one.

Source: https://liquidglasskit.vercel.app/docs/resizable-panels
