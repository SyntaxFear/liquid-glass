---
slug: app-switcher
title: App Switcher
name: GlassAppSwitcher
file: glass-app-switcher.tsx
kind: navigation
after: navigation-menu
sdk: Popover
---
## decided
The nine dots in the corner of each app of a family, and the grid they open into. Navigation Menu is the sections of one site; Dropdown Menu and Menu are lists of words; Dock is a row that is always there and needs no press to see it.

| Piece | Part |
| --- | --- |
| the button and the pane | GlassPopover, `over="edge"` |
| the button in a bar that is glass | `softButton`, with GlassPopup's `bare` anchor, as Notification Center's bell |
| one tab stop, left, right, Home, End | `useRoving` |
| an app that is chosen | `current/10` and semibold, as a Sidebar's row |
| late parents | `useHeld` |

Open and decided: a list of links in a pane, and not `role="menu"`: they lead to other places, and a screen reader's own keys for links work on them. No search and no groups: a family of apps is small (Command is for many). No counts on the icons: those are Dock's.
## page
```ts
{
  slug: 'app-switcher',
  group: 'components',
  title: 'App Switcher',
  name: 'GlassAppSwitcher',
  description: 'The way from one of your apps to another: a button of nine dots, which opens into a grid of their icons and names.',
  verb: 'Visit',
  signature: 'The round button swells into a grid of apps, and the one that is open is marked.',
  hero: 'glass-app-switcher-basic',
  blocks: [
    { type: 'when', use: ['Several apps of one company or suite: mail, calendar, documents', 'Each is known by its icon and leads to a place of its own'], avoid: ['The sections of one app or site: GlassNavbar, GlassNavigationMenu or GlassSidebar', 'Apps that should always be in sight: GlassDock', 'More than about twenty: GlassCommand, which finds them by name'] },
    { type: 'install', item: 'app-switcher' },
    { type: 'note', text: 'The behaviour (the top layer, its place, Escape, the outside press, the focus) comes from UI SDK\'s Popover, so App Switcher needs `@ui-sdk/core` and `@ui-sdk/react`. The install command adds them at the exact version this was built on: UI SDK is in beta and its API may still change.' },
    h('Usage'),
    { type: 'code', title: 'app.tsx', code: `import { GlassAppSwitcher } from '@/components/liquid-glass/glass-app-switcher'

<GlassAppSwitcher
  value="mail"
  apps={[
    { value: 'mail', label: 'Mail', icon: <MailIcon />, color: '#1e6ef4', href: 'https://mail.example.com' },
    { value: 'docs', label: 'Docs', icon: <img src="/docs.png" alt="" />, href: 'https://docs.example.com' },
  ]}
/>` },
    h('Behaviour'),
    { type: 'p', text: 'An app with an `href` is a real link: it can be opened in another tab, and the pane stays open then. Without one, `onValueChange` says which was chosen. Pressing the app that is open only closes the pane.' },
    { type: 'p', text: 'An icon stands on a tile, in white if you give it a `color`. An `<img alt="">` fills the tile. Without an icon the app has the first letter of its name.' },
    { type: 'p', text: 'Three apps stand side by side, or as many as `columns` says; in a narrow window there are fewer. When there are more than the window has room for, the pane scrolls and opens at the app that is open.' },
    h('Examples'),
    { type: 'demo', id: 'glass-app-switcher-navbar', title: 'In a bar that is glass already' },
    { type: 'p', text: 'There the button is `variant="plain"`, since glass never lies on glass. What you put inside stands under the grid.' },
    h('API reference'),
    { type: 'props', rows: [
      { name: 'apps', type: 'readonly GlassApp[]', description: 'The apps, in order.' },
      { name: 'value', type: 'string | null', description: 'The app that is open. Yours to keep, with `onValueChange`.' },
      { name: 'defaultValue', type: 'string | null', default: 'null', description: 'The app that is open at first.' },
      { name: 'onValueChange', type: '(value: string) => void', description: 'Runs with the app that was chosen, unless it is the one that is open.' },
      { name: 'columns', type: 'number', default: '3', description: 'How many stand side by side, where there is room.' },
      { name: 'children', type: 'ReactNode', description: 'What stands under the grid: a link to all of them.' },
      { name: 'empty', type: 'ReactNode', default: "'No apps'", description: 'Said in place of the grid while there are none.' },
      { name: 'label', type: 'string', default: "'Apps'", description: 'The button and its pane, for a screen reader.' },
      { name: 'size', type: "'sm' | 'md' | 'lg'", default: "'md'", description: 'The button: 32, 40 or 48 px.' },
      { name: 'variant', type: "'glass' | 'plain'", default: "'glass'", description: '`plain`: no glass of its own, for a bar or a panel that is glass already, such as GlassNavbar.' },
      { name: 'icon', type: 'ReactNode', default: 'nine dots', description: 'An icon of yours in their place.' },
      { name: 'align', type: "'start' | 'center' | 'end'", default: "'start'", description: 'Which edge of the button the pane is in line with.' },
      { name: 'open', type: 'boolean', description: 'Whether it is open, when that is yours to keep. `defaultOpen` opens it at first.' },
      { name: 'onOpenChange', type: '(open: boolean, details) => void', description: 'Runs when it opens or closes.' },
      { name: 'surface', type: "'hybrid' | 'liquid' | 'frosted'", default: "'hybrid'", description: 'What the glass is made of. Default: the nearest GlassSurfaceProvider\'s.' },
      { name: 'tempo', type: "'default' | 'quick'", default: "'default'", description: 'How fast it opens and closes.' },
      { name: 'className', type: 'string', description: 'On the button. Other attributes go to the same element.' },
      { name: 'GlassApp value', type: 'string', description: 'Its own among them.' },
      { name: 'GlassApp label', type: 'string', description: 'Its name, under the icon, in two lines at most.' },
      { name: 'GlassApp icon', type: 'ReactNode', description: 'Its sign on the tile, or an `<img alt="">` that fills it.' },
      { name: 'GlassApp color', type: 'string', description: 'Any CSS colour for the tile. The icon on it is white.' },
      { name: 'GlassApp href', type: 'string', description: 'Where it is.' },
      { name: 'GlassApp target', type: 'string', description: 'As a link\'s: `_blank` for a tab of its own. It then is not the one that is open here.' },
      { name: 'GlassApp disabled', type: 'boolean', default: 'false', description: 'It cannot be chosen, and can still be reached with the arrow keys.' },
    ] },
    h('Accessibility'),
    { type: 'list', items: ['The pane is a dialog with the button\'s name, and the apps are a list of links in it.', 'As it opens the focus is on the app that is open, which is read as the current one, or else on the first. It goes back to the button.', 'The grid is one tab stop: the arrow keys go in all four directions, Home and End to its ends, turned round in right-to-left pages.', 'With reduced motion the pane fades.'] },
  ],
},
```
## item
```ts
{ name: 'app-switcher', title: 'GlassAppSwitcher', description: 'Visit: a button of nine dots that opens into a grid of your apps, the open one marked. Needs @ui-sdk/core and @ui-sdk/react.', entries: [liquid('glass-app-switcher.tsx')], dependencies: ['@ui-sdk/core'] },
```
## change
```ts
{ kind: 'new', page: 'app-switcher', text: 'App Switcher: a button of nine dots that opens into a grid of your apps.' },
```
## task
Put a button with nine dots in the bar that opens a grid of our apps, each with its icon, and mark the one the visitor is in.
## also
waffle menu|app launcher|nine dots|apps grid|product switcher|app menu|suite navigation
## skill
| Visit | from one app of a suite to another | `GlassAppSwitcher` | `app-switcher` |
## imports
| `GlassAppSwitcher` | `glass-app-switcher` | `apps` (`value`, `label`, `icon`, `color`, `href`), `value`, `onValueChange`, `columns`, `variant`, `align` |
## agents
- `glass-app-switcher.tsx` (visit): GlassPopover over its button's edge round a list of links (`useRoving` for left and right, up and down by where the cells lie, so any number of columns is right). `plain` is `softButton` with a `bare` anchor, as the bell's. The pane's width is a sum (`CELL`, `GAP`, `ROOM`): with 2 px less the last column would wrap. Longer than the window it opens at the current app, scrolled in a ResizeObserver made after the popover's own, because the pane scrolls only once that one has marked it. A press that opens a link beside the page (a modifier key) neither closes nor tells.
## index
export { GlassAppSwitcher, type GlassApp, type GlassAppSwitcherProps } from './glass-app-switcher'
## shared
none (it stands on `useHeld` of commit 58483589)
## edges
- The value: yours, its own, none; a parent that refuses or is 200 ms late; the open one again.
- Data: none, one row, forty (Many), very long, Arabic, an emoji; the one with the focus and then all taken away while it is open.
- In a form: no press sends it.
- Pointer and finger: a press outside, a modifier on a link, off and pressed.
- Keyboard and screen reader: arrows in four directions, round, Home, End, Enter, Space, Escape, right to left; the focus at opening and after.
- Open and close: by you, in a dialog (Escape closes the pane alone).
- Where it stands: all places and looks by machine; a low window, 320 px; in a bar that is glass.
- Glass and theme: light, dark, no WebGL2, forced colours.
- Motion: reduced motion.
- React and the server: StrictMode, `ref` once, taken away while it opens.
## results
check.cjs PASS, consistent.cjs CONSISTENT, hooks PASS, tsc only the 2 known errors, shoot ALL PASS (2 demos), edges.cjs ALL PASS (all parts), scenes.cjs ALL PASS (12 scenes). Not tried: Safari, Firefox, a real phone, a real screen reader, real smoothness (this machine draws WebGL in software).
