<!-- Generated from src/docs/content.ts by scripts/ai-files.ts. Do not edit by hand. -->

# GlassSidebar

> The navigation of an app, down its side: links in groups, with counts and links under them. It folds to a strip of icons that keep their place, and on a phone it is a sheet.

```tsx
'use client'

import { useState } from 'react'
import { HugeiconsIcon } from '@hugeicons/react'
import { Calendar03Icon, CargoShipIcon, InboxIcon, Invoice01Icon, Route01Icon, Settings01Icon, UserGroupIcon } from '@hugeicons/core-free-icons'

import { GlassAvatar } from '@/components/liquid-glass/glass-avatar'
import { GlassSidebar, GlassSidebarContent, GlassSidebarFooter, GlassSidebarGroup, GlassSidebarGroupContent, GlassSidebarGroupLabel, GlassSidebarHeader, GlassSidebarMenu, GlassSidebarMenuBadge, GlassSidebarMenuButton, GlassSidebarMenuItem, GlassSidebarMenuSub, GlassSidebarMenuSubButton, GlassSidebarMenuSubItem, GlassSidebarProvider, GlassSidebarRail, GlassSidebarTrigger } from '@/components/liquid-glass/glass-sidebar'

const work = [
  { name: 'Inbox', icon: InboxIcon, count: 12 },
  { name: 'Calendar', icon: Calendar03Icon },
  { name: 'Routes', icon: Route01Icon, routes: ['Porto to Bergen', 'Batumi to Varna', 'Kobe to Busan'] },
]
const office = [
  { name: 'Crew', icon: UserGroupIcon },
  { name: 'Invoices', icon: Invoice01Icon, count: 3 },
  { name: 'Settings', icon: Settings01Icon },
]

// Press another page and the highlight slides there. Then fold it: with the button in the page, with
// ⌘B, or by its edge, which can be pressed and dragged. The icons keep their place, and each says its
// name when the pointer rests on it. On a phone the button brings it in from the side.
export default function Demo() {
  const [at, setAt] = useState('Inbox')
  const page = (name: string) => ({ href: '#harbour', current: name === at, onClick: (event: React.MouseEvent) => (event.preventDefault(), setAt(name)) })
  const links = (list: typeof work) =>
    list.map(({ name, icon, count, routes }) => (
      <GlassSidebarMenuItem key={name} collapsible={!!routes} defaultOpen>
        <GlassSidebarMenuButton {...page(name)}>
          <HugeiconsIcon icon={icon} />
          {name}
        </GlassSidebarMenuButton>
        {count && <GlassSidebarMenuBadge>{count}</GlassSidebarMenuBadge>}
        {routes && (
          <GlassSidebarMenuSub>
            {routes.map((route) => (
              <GlassSidebarMenuSubItem key={route}>
                <GlassSidebarMenuSubButton {...page(route)}>{route}</GlassSidebarMenuSubButton>
              </GlassSidebarMenuSubItem>
            ))}
          </GlassSidebarMenuSub>
        )}
      </GlassSidebarMenuItem>
    ))
  return (
    // A page
    <GlassSidebarProvider storageKey="harbour-sidebar" className="h-[34.5rem] max-w-2xl overflow-hidden rounded-[20px] border border-black/10 bg-white text-neutral-900 dark:border-white/12 dark:bg-[#1c1d20] dark:text-white">
      <GlassSidebar className="w-60">
        <GlassSidebarHeader>
          <GlassSidebarMenuButton size="lg" href="#harbour" onClick={(event) => event.preventDefault()} tooltip="Harbour">
            <span className="grid size-8 shrink-0 place-items-center rounded-[10px] bg-[#1e6ef4] text-white">
              <HugeiconsIcon icon={CargoShipIcon} size={18} />
            </span>
            <span className="font-semibold">Harbour</span>
          </GlassSidebarMenuButton>
        </GlassSidebarHeader>
        <GlassSidebarContent aria-label="Harbour">
          <GlassSidebarMenu>{links(work)}</GlassSidebarMenu>
          <GlassSidebarGroup collapsible>
            <GlassSidebarGroupLabel>Office</GlassSidebarGroupLabel>
            <GlassSidebarGroupContent>
              <GlassSidebarMenu>{links(office)}</GlassSidebarMenu>
            </GlassSidebarGroupContent>
          </GlassSidebarGroup>
        </GlassSidebarContent>
        <GlassSidebarFooter>
          <GlassSidebarMenuButton size="lg" tooltip="Ines Duarte">
            <GlassAvatar name="Ines Duarte" className="size-8" aria-hidden />
            <span className="min-w-0 leading-[18px]">
              <span className="block truncate">Ines Duarte</span>
              <span className="block truncate text-xs font-normal opacity-70">Porto, day shift</span>
            </span>
          </GlassSidebarMenuButton>
        </GlassSidebarFooter>
        <GlassSidebarRail />
      </GlassSidebar>
      <div id="harbour" className="min-w-0 flex-1 p-3">
        <GlassSidebarTrigger />
        <div className="px-3 pt-4">
          <h3 className="truncate text-[22px] leading-7 font-semibold">{at}</h3>
          <div aria-hidden className="mt-5 flex flex-col gap-3">
            {[72, 100, 88, 94].map((width) => (
              <span key={width} className="h-3 rounded-full bg-current/10" style={{ width: `${width}%` }} />
            ))}
          </div>
        </div>
      </div>
    </GlassSidebarProvider>
  )
}
```

**Use it for**

- An app one works in for hours, with more places to go than a bar has room for.
- Places that come in groups, or have places of their own under them.

**Not for**

- A site with a handful of pages: use Navbar.
- An app on a phone with three to five sections: use Tab Bar.
- Files in folders in folders: use Tree View.

```bash
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/sidebar.json
```

The code on this page also uses Avatar and Hugeicons:

```bash
npm install @hugeicons/core-free-icons @hugeicons/react
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/avatar.json
```

> The sheet on a phone, the names beside the icons and ⌘B are UI SDK's Drawer, Tooltip and Shortcuts, so Sidebar needs `@ui-sdk/core` and `@ui-sdk/react`. The install command adds them at the exact version this was built on: UI SDK is in beta and its API may still change.

## Usage

```tsx
import { GlassSidebar, GlassSidebarContent, GlassSidebarFooter, GlassSidebarGroup, GlassSidebarGroupContent, GlassSidebarGroupLabel, GlassSidebarInset, GlassSidebarMenu, GlassSidebarMenuBadge, GlassSidebarMenuButton, GlassSidebarMenuItem, GlassSidebarProvider, GlassSidebarRail, GlassSidebarTrigger } from '@/components/liquid-glass/glass-sidebar'

<GlassSidebarProvider>
  <GlassSidebar>
    <GlassSidebarContent>
      <GlassSidebarGroup collapsible>
        <GlassSidebarGroupLabel>Office</GlassSidebarGroupLabel>
        <GlassSidebarGroupContent>
          <GlassSidebarMenu>
            <GlassSidebarMenuItem>
              <GlassSidebarMenuButton asChild current={path === '/invoices'}>
                <Link href="/invoices"><InvoiceIcon /> Invoices</Link>
              </GlassSidebarMenuButton>
              <GlassSidebarMenuBadge>3</GlassSidebarMenuBadge>
            </GlassSidebarMenuItem>
          </GlassSidebarMenu>
        </GlassSidebarGroupContent>
      </GlassSidebarGroup>
    </GlassSidebarContent>
    <GlassSidebarFooter>…</GlassSidebarFooter>
    <GlassSidebarRail />
  </GlassSidebar>
  <GlassSidebarInset>
    <GlassSidebarTrigger />
    {children}
  </GlassSidebarInset>
</GlassSidebarProvider>
```

It goes from 256 to 64 px in 250 ms; in a window under 768 px it is a sheet, which the trigger opens. Begin each row with an icon or an avatar: that is what is left of it, exactly where it was, and it says its name when the pointer rests on it. A count becomes a dot on its icon. The trigger folds it, and so do ⌘B and the rail along its edge, which can be pressed or dragged. The provider remembers it in this browser; a page that comes from a server has it right before the first paint.

The parts have the names of shadcn/ui's Sidebar with `Glass` before them, so an app moves over by its imports. Two things are different: the page one is on is `current` and not `isActive`, and groups and items fold by themselves with `collapsible`.

## Examples

### Glass over a map

```tsx
'use client'

import { useState } from 'react'
import { HugeiconsIcon } from '@hugeicons/react'
import { Bicycle01Icon, Bus01Icon, Logout01Icon, Settings01Icon, Train01Icon, Tree06Icon, WalkingIcon } from '@hugeicons/core-free-icons'

import { GlassAvatar } from '@/components/liquid-glass/glass-avatar'
import { GlassMenu, GlassMenuContent, GlassMenuItem, GlassMenuTrigger } from '@/components/liquid-glass/glass-menu'
import { GlassSidebar, GlassSidebarContent, GlassSidebarFooter, GlassSidebarGroup, GlassSidebarGroupContent, GlassSidebarGroupLabel, GlassSidebarMenu, GlassSidebarMenuButton, GlassSidebarMenuItem, GlassSidebarProvider, GlassSidebarRail, GlassSidebarTrigger } from '@/components/liquid-glass/glass-sidebar'

const layers = [
  { name: 'Trams', icon: Train01Icon },
  { name: 'Buses', icon: Bus01Icon },
  { name: 'Bicycles', icon: Bicycle01Icon },
  { name: 'On foot', icon: WalkingIcon },
  { name: 'Parks', icon: Tree06Icon },
]

// Flat blocks for a town: `span` columns by `tall` rows each.
const blocks = [
  [2, 2, '#86c98f'], [1, 1, '#f1c27a'], [2, 1, '#e7e3da'], [3, 2, '#6fb1e4'], [1, 1, '#e98b75'], [2, 1, '#e7e3da'],
  [1, 2, '#e7e3da'], [2, 2, '#e98b75'], [1, 1, '#b69be0'], [2, 1, '#e7e3da'], [3, 1, '#6fb1e4'], [2, 2, '#f1c27a'],
  [1, 1, '#86c98f'], [2, 1, '#e7e3da'], [2, 2, '#86c98f'], [1, 1, '#e98b75'], [2, 2, '#e7e3da'], [1, 1, '#6fb1e4'],
  [3, 1, '#b69be0'], [2, 1, '#e7e3da'], [1, 1, '#f1c27a'], [2, 1, '#e98b75'], [1, 1, '#e7e3da'], [2, 1, '#86c98f'],
] as const

// Over a map the sidebar floats, 12 px from the edges, and the town goes on behind it. Fold it and it
// gives the town back. Press the name at its foot: the glass of a menu grows out of that row.
export default function Demo() {
  const [at, setAt] = useState('Trams')
  return (
    <GlassSidebarProvider storageKey={null} shortcut={null} className="relative isolate h-[30rem] max-w-2xl overflow-hidden rounded-[36px] bg-[#f7f4ec] dark:bg-[#26292e]">
      <div aria-hidden className="absolute inset-0 -z-10 grid auto-rows-[4.5rem] grid-flow-dense grid-cols-8 gap-2.5 overflow-hidden dark:opacity-40">
        {blocks.map(([span, tall, colour], i) => (
          <span key={i} style={{ gridColumn: `span ${span}`, gridRow: `span ${tall}`, background: colour }} />
        ))}
      </div>
      <GlassSidebar variant="glass" className="w-59">
        <GlassSidebarContent aria-label="The map" className="pt-3">
          <GlassSidebarGroup>
            <GlassSidebarGroupLabel>On the map</GlassSidebarGroupLabel>
            <GlassSidebarGroupContent>
              <GlassSidebarMenu>
                {layers.map(({ name, icon }) => (
                  <GlassSidebarMenuItem key={name}>
                    <GlassSidebarMenuButton current={name === at} onClick={() => setAt(name)}>
                      <HugeiconsIcon icon={icon} />
                      {name}
                    </GlassSidebarMenuButton>
                  </GlassSidebarMenuItem>
                ))}
              </GlassSidebarMenu>
            </GlassSidebarGroupContent>
          </GlassSidebarGroup>
        </GlassSidebarContent>
        <GlassSidebarFooter>
          <GlassMenu>
            <GlassMenuTrigger asChild>
              <GlassSidebarMenuButton size="lg" tooltip="Aiko Tanaka">
                <GlassAvatar name="Aiko Tanaka" className="size-8" aria-hidden />
                <span>Aiko Tanaka</span>
              </GlassSidebarMenuButton>
            </GlassMenuTrigger>
            <GlassMenuContent side="top">
              <GlassMenuItem>
                <HugeiconsIcon icon={Settings01Icon} />
                Settings
              </GlassMenuItem>
              <GlassMenuItem>
                <HugeiconsIcon icon={Logout01Icon} />
                Sign out
              </GlassMenuItem>
            </GlassMenuContent>
          </GlassMenu>
        </GlassSidebarFooter>
        <GlassSidebarRail />
      </GlassSidebar>
      <div className="min-w-0 flex-1 p-3">
        <GlassSidebarTrigger />
      </div>
    </GlassSidebarProvider>
  )
}
```

This example also uses Menu:

```bash
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/menu.json
```

By default it is a GlassPanel along the edge of the page, since it is read all day. `variant="glass"` floats 12 px from the edges, for an app whose picture goes on behind it. A row in a GlassMenu is that menu's trigger, as the name at its foot is here.

## From your own code

```tsx
import { useGlassSidebar } from '@/components/liquid-glass/glass-sidebar'

// Anywhere in the provider:
const { state, open, setOpen, openMobile, setOpenMobile, isMobile, toggleSidebar } = useGlassSidebar()
```

## API reference

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `GlassSidebarProvider open / defaultOpen` | `boolean` | `true` | Whether it is open: yours to keep, or what it starts with when this browser remembers nothing. |
| `GlassSidebarProvider onOpenChange` | `(open: boolean) => void` | — | Runs when it folds and unfolds. |
| `GlassSidebarProvider storageKey` | `string \| null` | `'glass-sidebar'` | The name it is remembered under in this browser. `null` remembers nothing, and where `open` is yours nothing is read. |
| `GlassSidebarProvider shortcut` | `string \| null` | `'mod+b'` | The keys that fold it. Not in a text that is being edited, where ⌘B is bold. |
| `side` | `'start' \| 'end'` | `'start'` | The side of the page it stands on, and its sheet comes from. Two sidebars on one page want a provider each. |
| `variant` | `'plain' \| 'glass'` | `'plain'` | A panel along the edge of the page, or a card that floats 12 px from the edges. |
| `label` | `string` | `'Sidebar'` | What a screen reader calls the sheet on a phone. |
| `className` | `string` | — | Its width open (`w-72`; 16rem by default). |
| `GlassSidebarHeader / Content / Footer` | `div props` | — | What stays at the top, the links that scroll (a `<nav>`: name it with `aria-label`), and what stays at the foot. |
| `GlassSidebarInset` | `main props` | — | The page beside it, a `<main>`. |
| `GlassSidebarGroup / MenuItem collapsible` | `boolean` | `false` | A group folds under its label, and an item under its row. |
| `GlassSidebarGroup / MenuItem open / defaultOpen / onOpenChange` | `boolean / boolean / (open: boolean) => void` | `true / false` | Whether it is open: at first a group is, and an item is not. |
| `GlassSidebarMenuButton href` | `string` | — | Where it goes. Without one it is a `<button>`, and in an item that folds, the button that folds it. |
| `GlassSidebarMenuButton current` | `boolean` | `false` | It is the page one is on: the highlight lies on it. Sub-links take it too; folded away, their item has it for them. A button without `href` that is a place says it too, `current={page === 'inbox'}`: a press then puts the phone's sheet away, as a link does. |
| `GlassSidebarMenuButton size` | `'md' \| 'lg'` | `'md'` | 40 px, or 48 for an avatar and two lines. In the sheet 44 and 48. |
| `GlassSidebarMenuButton disabled` | `boolean` | `false` | It cannot be pressed, and is dimmed. The sub-links' button takes it too. |
| `GlassSidebarMenuButton target / rel` | `string` | — | Of its link, as on an `<a>`. |
| `GlassSidebarMenuButton tooltip` | `string` | — | Its name beside the folded sidebar. Default: the text of the row. |
| `GlassSidebarMenuButton toggleLabel` | `string` | `'Toggle'` | Said before the row's name for the button that folds an item whose row is a link. |
| `GlassSidebarMenuButton / MenuSubButton asChild` | `boolean` | `false` | Puts it on your own element (a router's link). Its class and its handlers stay. |
| `GlassSidebarMenuBadge` | `span props` | — | A count at the end of the row, which rolls when it is given as a number; a dot on the icon when the sidebar is folded. |
| `GlassSidebarMenuSub / MenuSubItem / MenuSubButton` | `ul / li / a props` | — | The links under an item, in line with its name. |
| `GlassSidebarTrigger label / asChild` | `string / boolean` | `'Toggle sidebar' / false` | The GlassButton that folds it and brings the sheet; or your own, a GlassSoftButton where it stands on glass: its class and its `onClick` stay. In a GlassNavbar it goes in GlassNavbarActions, as a `size="lg" variant="bare" iconOnly` one with your icon. |
| `GlassSidebarRail label` | `string` | `'Toggle sidebar'` | The strip along its inner edge, to press or drag, and its name (aria-label). Put it last. |

## Accessibility

- A named `<nav>` of plain lists: Tab goes from link to link, and the current one is `aria-current="page"`.
- What folds has a button with `aria-expanded`. A link that has links under it has that button beside it, so the link still goes to its page. When the focus is in what folds, it goes to that button's row.
- Folded, the names are still read: they are only out of sight. The rail is for the pointer; the trigger and ⌘B do the same.
- On a phone it is a `dialog`, with rows of 44 px. With reduced motion nothing slides; without WebGL2 the glass is a plain frosted panel.

Source: https://liquidglasskit.vercel.app/docs/sidebar
