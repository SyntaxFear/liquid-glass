---
slug: user-menu
title: User Menu
name: GlassUserMenu
file: glass-user-menu.tsx
kind: navigation
after: sidebar
sdk: Menu
---
## decided
Who is signed in, on a button that says so, and what one does with one's account under it. Menu is any list of actions; here the button, its name for a screen reader, the head and the list of accounts are made.

| Piece | Part |
| --- | --- |
| the button, the glass that grows, the keys, the focus, ARIA | GlassMenu, unchanged |
| the picture, the initials, the status | GlassAvatar |
| the head | UI SDK's `MenuGroup` and `MenuGroupLabel`: the name and the email name the group of items |
| the accounts | GlassMenuRadioGroup and GlassMenuRadioItem (`closeOnSelect`) |
| `variant="plain"` | the avatar as the trigger (`asChild`), with `PRESS` and `FOCUS`; glass does not lie on glass |

Left open and decided: `user` may be `null` (a figure, no head). `details` cuts a long name and is never wider than its place. At 32 px it writes the name alone. Accounts are told apart by their email; one chosen by its value, so two may have the same name. A parent that refuses an account keeps the old one marked. The menu is no wider than 20rem or the window. Loading is not a state of its own: `user={null}` until the user is known, and the button keeps its size.
## page
```ts
{
    slug: 'user-menu',
    group: 'components',
    title: 'User Menu',
    name: 'GlassUserMenu',
    description: 'Who is signed in, on a round button of glass that grows into a menu: the name and the email at its head, your own items under it, and other accounts to go over to. With the name beside the picture, or plain for a bar that is glass already.',
    verb: 'Greet',
    signature: 'Press the picture: its rim of glass swells into a menu that says whose it is.',
    hero: 'glass-user-menu-basic',
    blocks: [
      {
        type: 'when',
        use: [
          'An app one signs in to: settings, billing and signing out behind one\'s own picture.',
          'People with several accounts, who go from one to another.',
          'The end of a Navbar, or the foot of a Sidebar.',
        ],
        avoid: [
          'Actions that are not about the account: use Menu, with a button that says what they are.',
          'A person in a text or a list: use Avatar, or Hover Card to say more about them.',
          'Only signing out: use a Button.',
        ],
      },
      { type: 'install', item: 'user-menu' },
      {
        type: 'note',
        text: 'It is Menu inside, which is built on UI SDK, so User Menu needs `@ui-sdk/core` and `@ui-sdk/react`. The install command adds them at the exact version this was built on: UI SDK is in beta and its API may still change.',
      },
      h('Usage'),
      {
        type: 'code',
        title: 'app.tsx',
        code: `import { GlassMenuItem, GlassMenuSeparator } from '@/components/liquid-glass/glass-menu'
import { GlassUserMenu } from '@/components/liquid-glass/glass-user-menu'

<GlassUserMenu user={{ name: 'Ana Beridze', email: 'ana@example.com', src: '/ana.jpg' }}>
  <GlassMenuItem onSelect={openSettings}>Settings</GlassMenuItem>
  <GlassMenuSeparator />
  <GlassMenuItem onSelect={signOut}>Sign out</GlassMenuItem>
</GlassUserMenu>`,
      },
      {
        type: 'p',
        text: 'What stands in it is any part of Menu: items, groups, submenus, shortcuts. Without a picture the avatar shows the initials. With `user={null}`, signed out or not known yet, it is a figure of the same size, and the menu has no head.',
      },
      h('Examples'),
      { type: 'demo', id: 'glass-user-menu-accounts', title: 'Several accounts' },
      {
        type: 'p',
        text: '`GlassUserMenuAccounts` lists them and marks the one that is signed in. Choosing another closes the menu and runs `onValueChange`; the mark moves once your `value` does. `details` writes the name and the email on the button.',
      },
      { type: 'demo', id: 'glass-user-menu-navbar', title: 'In a bar' },
      {
        type: 'p',
        text: 'On glass, use `variant="plain"`: the picture alone is the button. For a row of a Sidebar, give the row as `trigger`.',
      },
      h('API reference'),
      {
        type: 'props',
        rows: [
          { name: 'user', type: '{ name?, email?, src?, status?, statusLabel? } | null', description: 'Who is signed in. `null`: nobody, or not known yet.' },
          { name: 'children', type: 'ReactNode', description: 'What stands under the head: any part of Menu, and GlassUserMenuAccounts.' },
          { name: 'details', type: 'boolean', default: 'false', description: 'The name and the email beside the picture. At `sm`, the name alone.' },
          { name: 'size', type: "'sm' | 'md' | 'lg'", default: "'md'", description: '32, 40 or 48 px.' },
          { name: 'variant', type: "'glass' | 'plain'", default: "'glass'", description: '`plain` has no glass of its own, for a bar or a panel that is glass already.' },
          { name: 'trigger', type: 'ReactElement', description: 'A control of yours in place of the button. It names itself: `className`, `label` and `ref` go on it, not here.' },
          { name: 'head', type: 'boolean', default: 'true', description: 'Who it is, at the head of the menu.' },
          { name: 'label', type: 'string', default: "'Account'", description: 'What a screen reader says of the button before the name.' },
          { name: 'side / align', type: "'top' | 'right' | 'bottom' | 'left' / 'start' | 'center' | 'end'", default: "'bottom' / 'end'", description: 'Where the menu lies.' },
          { name: 'open / defaultOpen / onOpenChange', type: 'boolean / boolean / (open: boolean) => void', description: 'Whether it is open, when that is yours to say. `controller`, `tempo` and `surface` are Menu\'s too.' },
          { name: 'disabled', type: 'boolean', default: 'false', description: 'It does not open.' },
          { name: 'className', type: 'string', description: 'On the button.' },
          { name: 'GlassUserMenuAccounts accounts', type: '{ value, name?, email?, src?, status?, statusLabel?, disabled? }[]', description: 'The accounts, in order. With none, nothing is shown.' },
          { name: 'GlassUserMenuAccounts value / onValueChange', type: 'string / (value: string) => void', description: 'The one that is signed in. It is yours to keep, as `user` is.' },
          { name: 'GlassUserMenuAccounts label', type: 'ReactNode', default: "'Accounts'", description: 'The quiet heading over them. `null` leaves it out.' },
        ],
      },
      h('Accessibility'),
      {
        type: 'list',
        items: [
          'The button says whose account it is, and the status in words; the picture is not read a second time. In the menu the status is said in words too.',
          'The keys and the focus are Menu\'s: Enter or an arrow opens, letters go to an item, Escape closes and the focus goes back to the button.',
          'The head is no stop for the arrow keys. It names the items under it.',
          'The accounts are radio items, so the one that is signed in is read as chosen.',
        ],
      },
    ],
  },
```
## item
```ts
{
    name: 'user-menu',
    title: 'GlassUserMenu',
    description: 'Greet: who is signed in, on a round button of glass that grows into a menu with the name and email at its head, items of your own and other accounts to go over to. Needs @ui-sdk/core and @ui-sdk/react.',
    entries: [liquid('glass-user-menu.tsx')],
    dependencies: ['@ui-sdk/core'],
  },
```
## change
```ts
{ kind: 'new', page: 'user-menu', text: 'User Menu: who is signed in, on a button of glass that grows into the account\'s menu, with other accounts to go over to.' },
```
## task
Put my users' picture at the end of the top bar, with settings, billing and sign out behind it.
## also
account menu|profile menu|avatar menu|account switcher|profile dropdown|user button
## skill
| Greet | Who is signed in, with settings, accounts and signing out behind their picture | `GlassUserMenu` | `user-menu` |
## imports
| `GlassUserMenu`, `GlassUserMenuAccounts` | `glass-user-menu` | `user`, `details`, `size`, `variant`, `trigger`, `head`; `accounts` with `value` / `onValueChange`; the items are GlassMenu's |
## agents
- `glass-user-menu.tsx` (greet): GlassMenu with GlassAvatar on its button; it has no motion, glass or keys of its own, so repair those in `glass-menu.tsx`. The picture is `aria-hidden` everywhere, since the button's `aria-label` and the group's label say who it is, and so letters find an account by its name and not by its initials. The head is a `MenuGroupLabel`, never an item. On glass it is `variant="plain"`.
## index
export { GlassUserMenu, GlassUserMenuAccounts, type GlassUser, type GlassUserMenuAccount, type GlassUserMenuAccountsProps, type GlassUserMenuProps } from './glass-user-menu'
## shared
none
## edges
- The value: another user, and none, while it is open; an account refused.
- Data: a name alone, an email alone, neither, a picture that fails, very long, Georgian, two of one name; no accounts, three, sixty, emptied while open.
- In a form: it sends nothing.
- Pointer and finger: a press, a tap, outside, five quick presses, off.
- Keyboard: Enter, arrows, letters, Home, End, Escape; the head is stepped over.
- Open and close: the focus goes back, also to a control of yours and after signing out; gone while open; in a Dialog the first Escape closes the menu alone.
- Where it stands: by machine in nine places; 320 px, cut and inside the window.
- Glass and theme: with and without WebGL2, light and dark, in a Navbar without glass of its own.
- Motion: Menu's; reduced motion.
- React and the server: by machine.
## results
check: PASS. consistent: CONSISTENT. tsc: the known error only. hooks: PASS. shoot: ALL PASS (light, dark, phone, no WebGL). edges: ALL PASS. scenes: 47 of 47; five parts taken out one at a time, each failed its own case.
Not tried: Safari, Firefox, a real phone, a screen reader.
Unsure: with `details` the head says the same again, so the demo leaves it out; it stays by default, since on a phone the button may be cut.
