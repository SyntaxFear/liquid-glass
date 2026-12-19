<!-- Generated from src/docs/content.ts by scripts/ai-files.ts. Do not edit by hand. -->

# GlassContextMenu

> The menu of the thing under the pointer. Press it with the right button, or press and hold, and the glass grows out of that very point into Menu's own list.

```tsx
import { HugeiconsIcon } from '@hugeicons/react'
import { Copy01Icon, Delete02Icon, FolderInputIcon, PencilEdit01Icon, Share08Icon } from '@hugeicons/core-free-icons'

import { GlassContextMenu, GlassContextMenuContent, GlassContextMenuTrigger } from '@/components/liquid-glass/glass-context-menu'
import { GlassMenuItem, GlassMenuSeparator, GlassMenuSub, GlassMenuSubContent, GlassMenuSubTrigger } from '@/components/liquid-glass/glass-menu'

// Press the right button anywhere on the card (on a touch screen, press and hold): the glass grows out
// of that very point, down, or up where there is no room, and the card is washed while its menu is out.
// Press another point and it comes again from there. With the keyboard: Tab, then Shift+F10.
export default function Demo() {
  return (
    <div className="flex h-[26rem] w-full items-center justify-center">
      <GlassContextMenu>
        <GlassContextMenuTrigger role="group" tabIndex={0} aria-label="Kazbegi, day 3" className="h-60 w-full max-w-md overflow-hidden rounded-[28px] bg-sky-200 dark:bg-sky-950">
          {/* A picture in flat shapes: the sky, two mountains, the hut on the hill. */}
          <svg aria-hidden viewBox="0 0 448 240" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 size-full">
            <circle cx="350" cy="62" r="24" className="fill-amber-300 dark:fill-amber-100" />
            <path d="M-20 240 130 66l64 72 42-40 150 142z" className="fill-slate-500 dark:fill-slate-600" />
            <path d="m130 66 38 43-22 14-16-12-20 16-13-10z" className="fill-white dark:fill-slate-200" />
            <path d="M-20 196c100-34 200-36 300-2s150 20 190 8v60H-20z" className="fill-emerald-700 dark:fill-emerald-900" />
            <path d="M300 176h28v26h-28zm-5 0 19-17 19 17z" className="fill-orange-700 dark:fill-orange-400" />
          </svg>
          <p className="absolute bottom-4 left-5 bg-emerald-700 text-[15px] font-medium text-white dark:bg-emerald-900">Kazbegi, day 3</p>
        </GlassContextMenuTrigger>
        <GlassContextMenuContent>
          <GlassMenuItem>
            <HugeiconsIcon icon={PencilEdit01Icon} />
            Rename
          </GlassMenuItem>
          <GlassMenuItem>
            <HugeiconsIcon icon={Copy01Icon} />
            Copy
          </GlassMenuItem>
          <GlassMenuItem>
            <HugeiconsIcon icon={Share08Icon} />
            Share
          </GlassMenuItem>
          <GlassMenuSub>
            <GlassMenuSubTrigger>
              <HugeiconsIcon icon={FolderInputIcon} />
              Move to
            </GlassMenuSubTrigger>
            <GlassMenuSubContent>
              <GlassMenuItem>Georgia</GlassMenuItem>
              <GlassMenuItem>Favourites</GlassMenuItem>
              <GlassMenuItem>New album…</GlassMenuItem>
            </GlassMenuSubContent>
          </GlassMenuSub>
          <GlassMenuSeparator />
          <GlassMenuItem destructive>
            <HugeiconsIcon icon={Delete02Icon} />
            Delete
          </GlassMenuItem>
        </GlassContextMenuContent>
      </GlassContextMenu>
    </div>
  )
}
```

**Use it for**

- A second way to what a thing can do, for people who know it is there: a file, a row, a card, a point on a map.
- Dense lists, where a button with three dots on every row would be noise.

**Not for**

- The only way to an action: nobody sees that it is there. Give the row a Menu as well.
- The browser's own menu is the better one: links, images to save, text to copy.
- Everything the app can do, wherever the pointer is: use Command or Menubar.

```bash
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/context-menu.json
```

The code on this page also uses Hugeicons:

```bash
npm install @hugeicons/core-free-icons @hugeicons/react
```

> The behaviour (the right button, the long press, Shift+F10, the place, the keys, focus, ARIA) comes from UI SDK's Menu, so Context Menu needs `@ui-sdk/core` and `@ui-sdk/react`. The install command adds them at the exact version this was built on: UI SDK is in beta and its API may still change.

## Usage

```tsx
import { GlassContextMenu, GlassContextMenuContent, GlassContextMenuTrigger } from '@/components/liquid-glass/glass-context-menu'
import { GlassMenuItem, GlassMenuSeparator } from '@/components/liquid-glass/glass-menu'

<GlassContextMenu>
  <GlassContextMenuTrigger asChild>
    <button onClick={openFile}>Itinerary.pdf</button>
  </GlassContextMenuTrigger>
  <GlassContextMenuContent aria-label="Itinerary.pdf">
    <GlassMenuItem onSelect={openFile}>Open</GlassMenuItem>
    <GlassMenuItem onSelect={rename}>Rename</GlassMenuItem>
    <GlassMenuSeparator />
    <GlassMenuItem destructive onSelect={remove}>Delete</GlassMenuItem>
  </GlassContextMenuContent>
</GlassContextMenu>
```

It is Menu, asked for somewhere else. The glass starts as nothing at the point that was pressed, is thrown down (or up, where there is no room below) and swells into the menu on the same spring that takes Menu out of its button; closing, it shrinks back into the point. Press another point while it is out and it comes again from there. What stands in it are Menu's own parts: items, checkboxes, radios, groups, submenus and shortcuts. While the menu is out a soft wash lies on what it is about.

## Examples

### A menu for every row

```tsx
'use client'

import { useState } from 'react'

import { GlassContextMenu, GlassContextMenuContent, GlassContextMenuTrigger } from '@/components/liquid-glass/glass-context-menu'
import { GlassMenuCheckboxItem, GlassMenuGroup, GlassMenuItem, GlassMenuLabel, GlassMenuRadioGroup, GlassMenuRadioItem, GlassMenuSeparator } from '@/components/liquid-glass/glass-menu'
import { GlassPanel } from '@/components/liquid-glass/glass-panel'
import { Glyph } from '@/components/liquid-glass/glass-parts'
import { GlassItem, GlassItemGroup } from '@/components/liquid-glass/glass-item'

const days = [
  { id: 'mon', name: 'Fly to Tbilisi', note: 'Lands at 16:40', by: 'Plane' },
  { id: 'tue', name: 'Old town, sulphur baths', note: 'Booked for 18:00', by: 'On foot' },
  { id: 'wed', name: 'Up to Kazbegi', note: 'Three hours', by: 'Car' },
]

// Every row has its own menu: `asChild` puts the trigger on the row, and a press marks the day done.
// Mark a day done and the menu stays, as an option in it does; the row under it keeps its wash until the
// menu has gone. On the last row there is no room below, and the glass grows upwards.
export default function Demo() {
  const [done, setDone] = useState<string[]>(['tue'])
  const [by, setBy] = useState<Record<string, string>>(Object.fromEntries(days.map((day) => [day.id, day.by])))
  const mark = (id: string, on: boolean) => setDone((last) => (on ? [...last, id] : last.filter((one) => one !== id)))
  return (
    <GlassPanel className="w-full max-w-md overflow-clip">
      <GlassItemGroup variant="bare" aria-label="Days">
        {days.map(({ id, name, note }) => (
          <GlassContextMenu key={id}>
            <GlassContextMenuTrigger asChild>
              <GlassItem title={name} description={`${note}, ${by[id].toLowerCase()}`} meta={done.includes(id) && <Glyph name="check" />} onClick={() => mark(id, !done.includes(id))} />
            </GlassContextMenuTrigger>
            <GlassContextMenuContent aria-label={name}>
              <GlassMenuCheckboxItem value="done" checked={done.includes(id)} onCheckedChange={(on) => mark(id, on)}>
                Done
              </GlassMenuCheckboxItem>
              <GlassMenuSeparator />
              <GlassMenuGroup>
                <GlassMenuLabel>Getting there</GlassMenuLabel>
                <GlassMenuRadioGroup value={by[id]} onValueChange={(way) => setBy((last) => ({ ...last, [id]: way }))}>
                  <GlassMenuRadioItem value="Plane">Plane</GlassMenuRadioItem>
                  <GlassMenuRadioItem value="Car">Car</GlassMenuRadioItem>
                  <GlassMenuRadioItem value="On foot">On foot</GlassMenuRadioItem>
                </GlassMenuRadioGroup>
              </GlassMenuGroup>
              <GlassMenuSeparator />
              <GlassMenuItem>Move to another day</GlassMenuItem>
            </GlassContextMenuContent>
          </GlassContextMenu>
        ))}
      </GlassItemGroup>
    </GlassPanel>
  )
}
```

This example also uses Item:

```bash
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/item.json
```

With `asChild` the trigger is your own element, here the row itself, so the keyboard finds the menu from the button in it that has the focus. A menu for each of them is fine: closed, it has no glass and no list on the page. An option in it keeps the menu open; an action closes it.

## API reference

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `GlassContextMenu tempo` | `'default' \| 'quick'` | `'default'` | `quick`: it opens in 250 ms and closes in 200, the same motion played faster. Left out: the page's tempo. |
| `GlassContextMenu …` | `UI SDK Menu` | — | `open`, `onOpenChange`, `onAction`, `loop`, `delay`, `modal`, `controller`… |
| `GlassContextMenuTrigger asChild` | `boolean` | `false` | Puts it on your own element (a row, a card, a link) instead of a `div` around it. |
| `GlassContextMenuTrigger disabled` | `boolean` | `false` | The browser's own menu shows there instead. |
| `GlassContextMenuTrigger className` | `string` | — | On the area. Its corners are the wash's too. |
| `GlassContextMenuContent aria-label` | `string` | `'Context menu'` | Names the menu for a screen reader: the name of what it is about is the best one. |
| `GlassContextMenuContent sideOffset` | `number` | `4` | The gap between the point and the menu, in px. |
| `GlassContextMenuContent className` | `string` | — | On the menu: its width (at least 11rem by default; `min-w-56` for more). |
| `GlassMenuItem …` | `Menu` | — | Everything that stands in it is Menu's: see its page. |

## Accessibility

- Shift+F10 or the menu key opens it on what has the focus, with the first item focused. Put it on something that takes the focus (`asChild` on a button or a link), or give the area a `tabIndex={0}` and a name. A Mac has no such key: what the menu holds must be somewhere else too.
- Inside, the keys are Menu's: arrows, Home and End, typing to an item, Enter or Space, Escape. Focus goes back to where it was.
- A finger presses and holds. While it does, the text under it is not selected.
- Opened with the keyboard, and with reduced motion, it is there and gone at once. Without WebGL2 it is a plain frosted list.

Source: https://liquidglasskit.vercel.app/docs/context-menu
