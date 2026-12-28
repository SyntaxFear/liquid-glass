<!-- Generated from src/docs/content.ts by scripts/ai-files.ts. Do not edit by hand. -->

# GlassWorkspaceSwitcher

> The team, the company or the project one is in, on a button that opens into the list of all of them.

```tsx
'use client'

import { useState } from 'react'

import { GlassWorkspaceSwitcher } from '@/components/liquid-glass/glass-workspace-switcher'

const COLS = 13
const ROWS = 9

/** 1 around the middle of the grid, falling to 0 at its edge. */
const fade = (col: number, row: number) => {
  const distance = Math.hypot((col - (COLS - 1) / 2) / (COLS / 2), (row - (ROWS - 1) / 2) / (ROWS / 2))
  return Math.min(1, Math.max(0, (1 - distance) / 0.45))
}

const WORKSPACES = [
  { value: 'harbour', name: 'Harbour', detail: '24 members' },
  { value: 'studio', name: 'North Studio', detail: '6 members' },
  { value: 'home', name: 'Personal', detail: 'Just you' },
]

// Press the button and go over to another: here that takes a second, and a mark turns on the button
// until the promise has settled. The last row adds a workspace.
// Behind it is Popover's grid: plain DOM, fainter towards the edge.
export default function Demo() {
  const [workspaces, setWorkspaces] = useState(WORKSPACES)
  const add = () => setWorkspaces((all) => [...all, { value: `new-${all.length}`, name: `Workspace ${all.length + 1}`, detail: 'Just you' }])
  return (
    <div className="relative isolate flex h-[22rem] w-full max-w-xl items-start justify-center pt-12">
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
      <GlassWorkspaceSwitcher workspaces={workspaces} onValueChange={() => new Promise((done) => setTimeout(done, 1000))} onAdd={add} align="center" />
    </div>
  )
}
```

**Use it for**

- One person has several workspaces, teams or projects
- Everything on the page belongs to the one that is open

**Not for**

- Going to another app: GlassAppSwitcher
- Who is signed in: GlassUserMenu
- A value in a form: GlassSelect
- Hundreds of them: GlassCommand, which finds one by its name

```bash
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/workspace-switcher.json
```

> The behaviour (the top layer, the arrow keys, the letters typed, Escape, the focus, ARIA) comes from UI SDK's Menu, so Workspace Switcher needs `@ui-sdk/core` and `@ui-sdk/react`. The install command adds them at the exact version this was built on: UI SDK is in beta and its API may still change.

## Usage

```tsx
import { GlassWorkspaceSwitcher } from '@/components/liquid-glass/glass-workspace-switcher'

<GlassWorkspaceSwitcher
  workspaces={[
    { value: 'harbour', name: 'Harbour', detail: '24 members', src: '/harbour.png' },
    { value: 'home', name: 'Personal', detail: 'Just you' },
  ]}
  value={workspace}
  onValueChange={setWorkspace}
  onAdd={() => setCreating(true)}
/>
```

## Behaviour

The button says which one is open. Without `value` and `defaultValue` that is the first of them. When the open one is taken out of the list, or `value` is `null`, the button asks for a choice.

Return a promise from `onValueChange` where the change takes a moment: the button names the new one at once and has a turning mark until the promise settles. If it fails, the one before is back. With a `value` of yours, change it once the promise has come through, or there is nothing to go back to. Say why it failed with a Toast.

`onAdd` puts an item for a new workspace under the list. Whatever you put inside comes after it: GlassMenuItem, GlassMenuSeparator, any part of Menu's.

`compact` shows the logo alone. In a bar or a panel that is glass already, use `variant="plain"`, since glass never lies on glass.

## Examples

### At the head of a sidebar

```tsx
'use client'

import { useState } from 'react'
import { HugeiconsIcon } from '@hugeicons/react'
import { Calendar03Icon, InboxIcon, Settings01Icon, UnfoldMoreIcon, UserGroupIcon } from '@hugeicons/core-free-icons'

import { GlassAvatar } from '@/components/liquid-glass/glass-avatar'
import { GlassMenuItem } from '@/components/liquid-glass/glass-menu'
import { GlassSidebar, GlassSidebarContent, GlassSidebarHeader, GlassSidebarMenu, GlassSidebarMenuButton, GlassSidebarMenuItem, GlassSidebarProvider, GlassSidebarTrigger } from '@/components/liquid-glass/glass-sidebar'
import { GlassWorkspaceSwitcher } from '@/components/liquid-glass/glass-workspace-switcher'

const WORKSPACES = [
  { value: 'harbour', name: 'Harbour', detail: 'Business, 24 members' },
  { value: 'studio', name: 'North Studio', detail: 'Free, 6 members' },
]
const PAGES = [
  { name: 'Inbox', icon: InboxIcon },
  { name: 'Calendar', icon: Calendar03Icon },
  { name: 'People', icon: UserGroupIcon },
]

// The first row of a sidebar is the switch: `trigger` puts the list on a row of yours. Fold the
// sidebar and the logo stays, and still opens it.
export default function Demo() {
  const [workspace, setWorkspace] = useState('harbour')
  const { name, detail } = WORKSPACES.find((one) => one.value === workspace)!
  return (
    // kit-ok: a page
    <GlassSidebarProvider className="h-[24rem] max-w-2xl overflow-hidden rounded-[20px] border border-black/10 bg-white text-neutral-900 dark:border-white/12 dark:bg-[#1c1d20] dark:text-white">
      <GlassSidebar className="w-60">
        <GlassSidebarHeader>
          <GlassWorkspaceSwitcher
            workspaces={WORKSPACES}
            value={workspace}
            onValueChange={setWorkspace}
            trigger={
              <GlassSidebarMenuButton size="lg" aria-label={`Workspace: ${name}`}>
                <GlassAvatar aria-hidden name={name} shape="rounded" className="size-8" />
                <span className="min-w-0 flex-1 leading-[18px]">
                  <span className="block truncate font-semibold">{name}</span>
                  <span className="block truncate text-xs font-normal opacity-70">{detail}</span>
                </span>
                <HugeiconsIcon icon={UnfoldMoreIcon} size={18} className="opacity-60" />
              </GlassSidebarMenuButton>
            }
          >
            <GlassMenuItem>
              <HugeiconsIcon icon={Settings01Icon} />
              Manage workspaces
            </GlassMenuItem>
          </GlassWorkspaceSwitcher>
        </GlassSidebarHeader>
        <GlassSidebarContent aria-label={name}>
          <GlassSidebarMenu>
            {PAGES.map((page, i) => (
              <GlassSidebarMenuItem key={page.name}>
                <GlassSidebarMenuButton current={i === 0}>
                  <HugeiconsIcon icon={page.icon} />
                  {page.name}
                </GlassSidebarMenuButton>
              </GlassSidebarMenuItem>
            ))}
          </GlassSidebarMenu>
        </GlassSidebarContent>
      </GlassSidebar>
      <div className="min-w-0 flex-1 p-3">
        <GlassSidebarTrigger />
        <h3 className="truncate px-3 pt-4 text-[22px] leading-7 font-semibold">{name}</h3>
      </div>
    </GlassSidebarProvider>
  )
}
```

This example also uses Sidebar and Hugeicons:

```bash
npm install @hugeicons/core-free-icons @hugeicons/react
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/sidebar.json
```

`trigger` puts the list on a control of yours, here a row of GlassSidebar. What that row says is yours to write, also that the next one is on its way: the mark turns on the switcher's own button alone. When the sidebar folds, its logo is still the button.

## API reference

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `workspaces` | `readonly GlassWorkspace[]` | — | All of them, in order. |
| `value` | `string \| null` | — | The one that is open. Yours to keep, with `onValueChange`. |
| `defaultValue` | `string \| null` | — | The one that is open at first. Without one: the first of them. |
| `onValueChange` | `(value: string) => unknown` | — | Runs with the one that was chosen, unless it is the one that is open. It may return a promise. |
| `onAdd` | `() => void` | — | Puts an item for a new one under the list, and runs when it is chosen. |
| `addLabel` | `ReactNode` | `'New workspace'` | What that item says. |
| `children` | `ReactNode` | — | More items under the list. |
| `heading` | `ReactNode` | `'Workspaces'` | The quiet heading over the list. `null` for none. |
| `label` | `string` | `'Workspace'` | The button for a screen reader, before the name. |
| `placeholder` | `string` | `'Choose a workspace'` | What the button says while none is open. |
| `compact` | `boolean` | `false` | The logo alone. |
| `size` | `'sm' \| 'md' \| 'lg'` | `'md'` | The button: 32, 40 or 48 px. |
| `variant` | `'glass' \| 'plain'` | `'glass'` | `plain`: no glass of its own, for a bar or a panel that is glass already. |
| `trigger` | `ReactElement` | — | A control of yours in place of the button. |
| `side` | `'top' \| 'right' \| 'bottom' \| 'left' \| 'start' \| 'end'` | `'bottom'` | Where the list opens. |
| `align` | `'start' \| 'center' \| 'end'` | `'start'` | Which edge of the button it is in line with. |
| `open` | `boolean` | — | Whether it is open, when that is yours to keep. `defaultOpen` opens it at first. |
| `onOpenChange` | `(open: boolean, details) => void` | — | Runs when it opens or closes. |
| `disabled` | `boolean` | `false` | It cannot be opened. |
| `surface` | `'hybrid' \| 'liquid' \| 'frosted'` | `'hybrid'` | What the glass is made of. Default: the nearest GlassSurfaceProvider's. |
| `tempo` | `'default' \| 'quick'` | `'default'` | How fast it opens and closes. |
| `className` | `string` | — | On the button. Other attributes go to the same element. |
| `GlassWorkspace value` | `string` | — | Its own among them. |
| `GlassWorkspace name` | `string` | — | Its name, cut in one line. |
| `GlassWorkspace detail` | `string` | — | A word about it under the name, in the list. |
| `GlassWorkspace src` | `string` | — | Its logo. Without one: the first letter of its name. |
| `GlassWorkspace color` | `string` | — | The colour behind that letter, any that carries white. Without one it is chosen by the name. |
| `GlassWorkspace disabled` | `boolean` | `false` | It cannot be chosen. |

## Accessibility

- The button is read as "Workspace: Harbour", and as busy while the next one is on its way.
- The list is a menu of radio items: the open one is read as checked. Arrow keys, Home, End and the first letters of a name move in it.
- Enter or Space chooses and closes, Escape closes. The focus goes back to the button.
- With reduced motion the list fades.

Source: https://liquidglasskit.vercel.app/docs/workspace-switcher
