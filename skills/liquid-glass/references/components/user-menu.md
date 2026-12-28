<!-- Generated from src/docs/content.ts by scripts/ai-files.ts. Do not edit by hand. -->

# GlassUserMenu

> Who is signed in, on a round button of glass that grows into a menu: the name and the email at its head, your own items under it, and other accounts to go over to. With the name beside the picture, or plain for a bar that is glass already.

```tsx
'use client'

import { HugeiconsIcon } from '@hugeicons/react'
import { CreditCardIcon, HelpCircleIcon, Logout01Icon, Settings01Icon } from '@hugeicons/core-free-icons'

import { GlassMenuItem, GlassMenuSeparator, GlassMenuShortcut } from '@/components/liquid-glass/glass-menu'
import { GlassUserMenu } from '@/components/liquid-glass/glass-user-menu'

/** A flat portrait: hair, skin and shirt on one colour. Yours is a photo. */
const portrait = `data:image/svg+xml,${encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 80 80"><path fill="#f2c14e" d="M0 0h80v80H0z"/><path fill="#3b2417" d="M22 36c0-16 8-23 18-23s18 7 18 23v24H22z"/><path fill="#f1c9a5" d="M33 46h14v14H33z"/><ellipse cx="40" cy="36" rx="13" ry="15.5" fill="#f1c9a5"/><path fill="#3b2417" d="M26 34c0-12 6-18 14-18s14 6 14 18c-4-2-6-6-7-9-5 4-14 5-21 9z"/><path fill="#2f6f8f" d="M12 80c1-14 11-22 21-23 3 4 11 4 14 0 10 1 20 9 21 23z"/></svg>',
)}`

const COLS = 13
const ROWS = 9

/** 1 around the middle of the grid, falling to 0 at its edge. */
const fade = (col: number, row: number) => {
  const distance = Math.hypot((col - (COLS - 1) / 2) / (COLS / 2), (row - (ROWS - 1) / 2) / (ROWS / 2))
  return Math.min(1, Math.max(0, (1 - distance) / 0.45))
}

// Press the picture: the rim of glass around it swells into the menu, with who is signed in at its head.
// In the corner of an app it would lie along the button's end (`align`, its default). Behind it is Menu's
// grid: plain DOM, fainter towards the edge.
export default function Demo() {
  return (
    <div className="relative isolate flex h-[26rem] w-full max-w-xl items-start justify-center pt-12">
      <div aria-hidden className="absolute top-1/2 left-1/2 -z-10 grid -translate-x-1/2 -translate-y-1/2 grid-cols-[repeat(13,40px)]">
        {Array.from({ length: COLS * ROWS }, (_, i) => (
          <span key={i} className="relative size-10" style={{ opacity: fade(i % COLS, Math.floor(i / COLS)) }}>
            <span className="absolute inset-x-0 top-0 h-px bg-black/10 dark:bg-white/10" />
            <span className="absolute inset-y-0 left-0 w-px bg-black/10 dark:bg-white/10" />
          </span>
        ))}
      </div>
      <GlassUserMenu size="lg" align="center" user={{ name: 'Ana Beridze', email: 'ana@example.com', src: portrait, status: 'online' }}>
        <GlassMenuItem shortcut="Mod+,">
          <HugeiconsIcon icon={Settings01Icon} strokeWidth={2} />
          Settings
          <GlassMenuShortcut />
        </GlassMenuItem>
        <GlassMenuItem>
          <HugeiconsIcon icon={CreditCardIcon} strokeWidth={2} />
          Billing
        </GlassMenuItem>
        <GlassMenuItem>
          <HugeiconsIcon icon={HelpCircleIcon} strokeWidth={2} />
          Help
        </GlassMenuItem>
        <GlassMenuSeparator />
        <GlassMenuItem>
          <HugeiconsIcon icon={Logout01Icon} strokeWidth={2} />
          Sign out
        </GlassMenuItem>
      </GlassUserMenu>
    </div>
  )
}
```

**Use it for**

- An app one signs in to: settings, billing and signing out behind one's own picture.
- People with several accounts, who go from one to another.
- The end of a Navbar, or the foot of a Sidebar.

**Not for**

- Actions that are not about the account: use Menu, with a button that says what they are.
- A person in a text or a list: use Avatar, or Hover Card to say more about them.
- Only signing out: use a Button.

```bash
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/user-menu.json
```

The code on this page also uses Hugeicons:

```bash
npm install @hugeicons/core-free-icons @hugeicons/react
```

> It is Menu inside, which is built on UI SDK, so User Menu needs `@ui-sdk/core` and `@ui-sdk/react`. The install command adds them at the exact version this was built on: UI SDK is in beta and its API may still change.

## Usage

```tsx
import { GlassMenuItem, GlassMenuSeparator } from '@/components/liquid-glass/glass-menu'
import { GlassUserMenu } from '@/components/liquid-glass/glass-user-menu'

<GlassUserMenu user={{ name: 'Ana Beridze', email: 'ana@example.com', src: '/ana.jpg' }}>
  <GlassMenuItem onSelect={openSettings}>Settings</GlassMenuItem>
  <GlassMenuSeparator />
  <GlassMenuItem onSelect={signOut}>Sign out</GlassMenuItem>
</GlassUserMenu>
```

What stands in it is any part of Menu: items, groups, submenus, shortcuts. Without a picture the avatar shows the initials. With `user={null}`, signed out or not known yet, it is a figure of the same size, and the menu has no head.

## Examples

### Several accounts

```tsx
'use client'

import { useState } from 'react'

import { GlassMenuItem, GlassMenuSeparator } from '@/components/liquid-glass/glass-menu'
import { GlassUserMenu, GlassUserMenuAccounts } from '@/components/liquid-glass/glass-user-menu'

const accounts = [
  { value: 'studio', name: 'Mateo Silva', email: 'mateo@studio.example' },
  { value: 'home', name: 'Mateo Silva', email: 'mateo@home.example' },
  { value: 'club', name: 'Rowing Club', email: 'boats@club.example' },
]

// The name beside the picture (`details`), and three accounts to go over to. The head is left out: who is
// signed in is on the button already, and marked in the list. Two have the same name, so the email tells them apart.
export default function Demo() {
  const [account, setAccount] = useState('studio')
  return (
    <div className="flex h-[24rem] w-full items-start justify-center pt-6">
      <GlassUserMenu details head={false} size="lg" align="center" user={accounts.find(({ value }) => value === account)}>
        <GlassUserMenuAccounts accounts={accounts} value={account} onValueChange={setAccount} />
        <GlassMenuSeparator />
        <GlassMenuItem>Add an account</GlassMenuItem>
        <GlassMenuItem>Sign out</GlassMenuItem>
      </GlassUserMenu>
    </div>
  )
}
```

`GlassUserMenuAccounts` lists them and marks the one that is signed in. Choosing another closes the menu and runs `onValueChange`; the mark moves once your `value` does. `details` writes the name and the email on the button.

### In a bar

```tsx
import { HugeiconsIcon } from '@hugeicons/react'
import { Compass01Icon } from '@hugeicons/core-free-icons'

import { GlassMenuItem, GlassMenuSeparator } from '@/components/liquid-glass/glass-menu'
import { GlassNavbar, GlassNavbarActions, GlassNavbarBrand } from '@/components/liquid-glass/glass-navbar'
import { GlassUserMenu } from '@/components/liquid-glass/glass-user-menu'

// At the end of a bar. The bar is glass, so the picture has none of its own (`variant="plain"`), and the
// menu grows out of where it is. The window is a page, and white as one.
export default function Demo() {
  return (
    // kit-ok: a page
    <div className="relative h-[24rem] w-full max-w-xl overflow-hidden rounded-[20px] border border-black/10 bg-white dark:border-white/12 dark:bg-[#1c1d20]">
      <GlassNavbar>
        <GlassNavbarBrand href="#top">
          <HugeiconsIcon icon={Compass01Icon} strokeWidth={2} />
          Wayfare
        </GlassNavbarBrand>
        <GlassNavbarActions>
          <GlassUserMenu variant="plain" user={{ name: 'Yuki Tanaka', email: 'yuki@example.com' }}>
            <GlassMenuItem>Your trips</GlassMenuItem>
            <GlassMenuItem>Settings</GlassMenuItem>
            <GlassMenuSeparator />
            <GlassMenuItem>Sign out</GlassMenuItem>
          </GlassUserMenu>
        </GlassNavbarActions>
      </GlassNavbar>
      <div className="grid grid-cols-3 gap-3 p-5">
        {['#0f766e', '#0a5fd6', '#b45309', '#be123c', '#7e22ce', '#15803d'].map((colour) => (
          <span key={colour} className="h-32 rounded-2xl" style={{ background: colour }} />
        ))}
      </div>
    </div>
  )
}
```

This example also uses Navbar:

```bash
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/navbar.json
```

On glass, use `variant="plain"`: the picture alone is the button. For a row of a Sidebar, give the row as `trigger`.

## API reference

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `user` | `{ name?, email?, src?, status?, statusLabel? } \| null` | — | Who is signed in. `null`: nobody, or not known yet. |
| `children` | `ReactNode` | — | What stands under the head: any part of Menu, and GlassUserMenuAccounts. |
| `details` | `boolean` | `false` | The name and the email beside the picture. At `sm`, the name alone. |
| `size` | `'sm' \| 'md' \| 'lg'` | `'md'` | 32, 40 or 48 px. |
| `variant` | `'glass' \| 'plain'` | `'glass'` | `plain` has no glass of its own, for a bar or a panel that is glass already. |
| `trigger` | `ReactElement` | — | A control of yours in place of the button. It names itself: `className`, `label` and `ref` go on it, not here. |
| `head` | `boolean` | `true` | Who it is, at the head of the menu. |
| `label` | `string` | `'Account'` | What a screen reader says of the button before the name. |
| `side / align` | `'top' \| 'right' \| 'bottom' \| 'left' / 'start' \| 'center' \| 'end'` | `'bottom' / 'end'` | Where the menu lies. |
| `open / defaultOpen / onOpenChange` | `boolean / boolean / (open: boolean) => void` | — | Whether it is open, when that is yours to say. `controller`, `tempo` and `surface` are Menu's too. |
| `disabled` | `boolean` | `false` | It does not open. |
| `className` | `string` | — | On the button. |
| `GlassUserMenuAccounts accounts` | `{ value, name?, email?, src?, status?, statusLabel?, disabled? }[]` | — | The accounts, in order. With none, nothing is shown. |
| `GlassUserMenuAccounts value / onValueChange` | `string / (value: string) => void` | — | The one that is signed in. It is yours to keep, as `user` is. |
| `GlassUserMenuAccounts label` | `ReactNode` | `'Accounts'` | The quiet heading over them. `null` leaves it out. |

## Accessibility

- The button says whose account it is, and the status in words; the picture is not read a second time. In the menu the status is said in words too.
- The keys and the focus are Menu's: Enter or an arrow opens, letters go to an item, Escape closes and the focus goes back to the button.
- The head is no stop for the arrow keys. It names the items under it.
- The accounts are radio items, so the one that is signed in is read as chosen.

Source: https://liquidglasskit.vercel.app/docs/user-menu
