---
slug: radial-menu
title: Radial Menu
name: GlassRadialMenu
file: glass-radial-menu.tsx
kind: buttons
after: floating-action-button
sdk: none
---
## decided
Actions that are known by their direction. Floating Action Button lets out a column of actions with their words at the foot of a screen; Menu and Dropdown Menu are lists of words; Radial Menu stands anywhere, and after a few times the hand finds an action by pulling towards it, without looking.

| Piece | Part |
| --- | --- |
| the button, the droplets | GlassButton; that they hang together as they leave is the engine's COHESION |
| the way out and back | Floating Action Button's: `BUD`, `SPRINGS.budOut`, `budIn`, `engine.drive` |
| the name of the one that is pointed at | GlassTooltip, opened by the menu itself |
| the plus that becomes a cross | Floating Action Button's face |

Open and decided: one level, no rings of rings that open further. Where they stand is a sum of the room there is, and not an angle to be set: `spread` is a side, `radius` a distance. A pull never opens a submenu and never selects before it is let go.
## page
```ts
{
  slug: 'radial-menu',
  group: 'components',
  title: 'Radial Menu',
  name: 'GlassRadialMenu',
  description: 'A round button whose actions come out around it. Press and choose, or pull towards one and let go.',
  verb: 'Fan out',
  signature: 'The actions bud off the button on all sides, and the one you pull towards swells and says its name.',
  hero: 'glass-radial-menu-basic',
  blocks: [
    { type: 'when', use: ['Three to eight actions that are used again and again, each known by its icon', 'A canvas, a map or a picture, where the hand should not travel far'], avoid: ['The one main action of a screen, with others in words: GlassFloatingActionButton', 'More than about eight, or names that no icon tells: GlassMenu', 'A choice that should stay in sight: GlassToggleGroup'] },
    { type: 'install', item: 'radial-menu' },
    { type: 'note', text: 'The button comes from GlassButton, which stands on UI SDK\'s, so Radial Menu needs `@ui-sdk/core` and `@ui-sdk/react`. The install command adds them at the exact version this was built on: UI SDK is in beta and its API may still change. The menu itself is written here, UI SDK has no such part.' },
    h('Usage'),
    { type: 'code', title: 'app.tsx', code: `import { GlassRadialMenu } from '@/components/liquid-glass/glass-radial-menu'

<GlassRadialMenu
  label="Add"
  items={[
    { label: 'Photo', icon: <CameraIcon />, onSelect: addPhoto },
    { label: 'Note', icon: <NoteIcon />, onSelect: addNote },
    { label: 'Place', icon: <PinIcon />, onSelect: addPlace },
  ]}
/>` },
    h('Behaviour'),
    { type: 'p', text: 'A press lets the actions out and a second press chooses one. Or all in one move: press, pull towards one, let go. Only the direction counts, not how far. Pull back to the button and let go, and nothing is chosen. Held without a pull, the button lets them out too.' },
    { type: 'p', text: 'Keep the order the same: it is what the hand learns. They stand clockwise from the top, and in a right-to-left page the other way round.' },
    { type: 'p', text: 'The ring makes do with the room there is, up to the edges of the window and of any box that cuts it: at an edge it is half a ring, in a corner a quarter. With more actions it grows wider, and then a second ring goes round it. `spread` keeps it to one side where something beside it should stay in sight.' },
    { type: 'p', text: 'It lies over what is beside it, so give it some room: another glass button that it covers melts into it. Where a small box cuts more actions than it can hold, let the box show what stands out of it (`overflow-visible`), or take a GlassMenu. Scrolled along with the page they stay out until the button is out of sight.' },
    h('Examples'),
    { type: 'demo', id: 'glass-radial-menu-corner', title: 'In the corner of a canvas' },
    { type: 'p', text: 'Give the button the icon of the tool that is in use, and say its name in `label`.' },
    h('API reference'),
    { type: 'props', rows: [
      { name: 'label', type: 'string', description: 'What the button is for: its name, and that of the menu.' },
      { name: 'items', type: 'readonly GlassRadialMenuItem[]', description: 'The actions, clockwise from the top.' },
      { name: 'GlassRadialMenuItem label', type: 'string', description: 'Its name: read out, and shown beside it while it is pointed at.' },
      { name: 'GlassRadialMenuItem icon', type: 'ReactNode', description: 'Its icon.' },
      { name: 'GlassRadialMenuItem onSelect', type: '() => void', description: 'Runs when it is chosen. The actions go back in.' },
      { name: 'GlassRadialMenuItem disabled', type: 'boolean', default: 'false', description: 'It cannot be chosen, and can still be reached with the arrow keys.' },
      { name: 'icon', type: 'ReactNode', default: 'a plus', description: 'The button\'s icon. It turns into a cross while the actions are out.' },
      { name: 'spread', type: "'around' | 'top' | 'bottom' | 'start' | 'end'", default: "'around'", description: 'All round, or half round on one side. Less where there is no room.' },
      { name: 'radius', type: 'number', description: 'From the button\'s middle to an action\'s, in px. Without one: as near as they fit.' },
      { name: 'size', type: "'sm' | 'md' | 'lg'", default: "'lg'", description: 'The button and its actions: 32, 40 or 48 px. Keep `lg` for a finger.' },
      { name: 'open', type: 'boolean', description: 'Whether the actions are out. Yours to keep, with `onOpenChange`.' },
      { name: 'defaultOpen', type: 'boolean', default: 'false', description: 'Whether they are out at first.' },
      { name: 'onOpenChange', type: '(open: boolean) => void', description: 'Runs as they come out and go back in.' },
      { name: 'disabled', type: 'boolean', default: 'false', description: 'It cannot be pressed.' },
      { name: 'material', type: "'clear' | 'tinted'", default: "'clear'", description: '`tinted` with a `bg-*` class in `buttonClassName` colours the button and its actions.' },
      { name: 'surface', type: "'hybrid' | 'liquid' | 'frosted'", default: "'hybrid'", description: 'What the glass is made of. Default: the nearest GlassSurfaceProvider\'s.' },
      { name: 'tint', type: 'number', description: 'How much tint covers what is behind clear glass (0 to 1).' },
      { name: 'tempo', type: "'default' | 'quick'", default: "'default'", description: 'How fast an icon of yours gives way to the cross.' },
      { name: 'className', type: 'string', description: 'On its place: `absolute right-4 bottom-4`.' },
      { name: 'buttonClassName', type: 'string', description: 'On the glass of the button and of its actions. Other attributes and `ref` go to the button.' },
    ] },
    h('Accessibility'),
    { type: 'list', items: ['A menu button. Enter, Space or the down arrow opens it at the first action, the up arrow at the last.', 'The arrow keys go round the ring, Home and End to its ends, a letter to the action that begins with it. Enter chooses, Escape and Tab close.', 'Nothing needs a pull: every action can be reached with a press or a key.', 'With reduced motion the actions fade in where they stand.'] },
  ],
},
```
## item
```ts
{ name: 'radial-menu', title: 'GlassRadialMenu', description: 'Fan out: a round button whose actions bud off it on all sides, chosen with a press or by pulling towards one. Needs @ui-sdk/core and @ui-sdk/react.', entries: [liquid('glass-radial-menu.tsx')], dependencies: ['@ui-sdk/core'] },
```
## change
```ts
{ kind: 'new', page: 'radial-menu', text: 'Radial Menu: a round button whose actions come out around it, chosen with a press or by pulling towards one.' },
```
## task
Put a round button in the corner of the canvas whose tools come out in an arc around it, so that one can also press, drag towards a tool and let go.
## also
pie menu|marking menu|circular menu|circle menu|radial|action ring|tool wheel
## skill
| Fan out | a few actions by direction, on a canvas or a map | `GlassRadialMenu` | `radial-menu` |
## imports
| `GlassRadialMenu` | `glass-radial-menu` | `label`, `items` (`label`, `icon`, `onSelect`, `disabled`), `icon`, `spread`, `radius`, `size`, `buttonClassName` |
## agents
- `glass-radial-menu.tsx` (fan out): hand-written, on GlassButton: every droplet is one, and Floating Action Button's budding (`BUD`, `SPRINGS.budOut`, `engine.drive`) in all directions. `placed` is where they stand, a sum of the room `roomOf` finds (the window and every box that cuts): one ring as near as they fit, up to `RING.wide`, then rings round it; on a ring the longest free arc. Its numbers are rounded, or the server's HTML differs. A pull is the button's own pointer capture; what is nearest in direction is aimed at, and the click at its end is dropped (`pulled`). Under a mouse the engine swells a button by itself, so `SWELL` is only for the pull and the keys. The tooltip has no trigger: it is opened by `aim` and anchored to the item by a query. The ring is in the page and not in the top layer, so that it stays one body with the button.
## index
export { GlassRadialMenu, type GlassRadialMenuItem, type GlassRadialMenuProps } from './glass-radial-menu'
## shared
none
## edges
- The value: `open` yours, its own, refused, 80 ms late, shut by you.
- Data: none, one, five, 24, very long and Arabic names; the number changes while they are out, down to none and back.
- In a form: no press sends it.
- Pointer and finger: pulled towards one, far past it, to one that is off, and back; held; a pull while they are out; a finger that pulls, and one that taps twice; five quick presses; a press outside.
- Keyboard and screen reader: all keys, right to left, the focus after.
- Open and close: in a dialog Escape shuts the ring alone.
- Where it stands: four corners, four edges, a box that cuts, 320 px, the window made narrow while they are out.
- Glass and theme: light, dark, tinted, no WebGL2.
- Motion: the way out measured, turned round twice half way, reduced motion.
- React and the server: StrictMode, hydration while out at first, `ref` once, taken away on the way out.
## results
check.cjs PASS, consistent.cjs CONSISTENT, hooks PASS, tsc only the 2 known errors, shoot ALL PASS (2 demos), edges.cjs ALL PASS (all parts), scenes.cjs ALL PASS (13 scenes). Not tried: Safari, Firefox, a real phone, a real screen reader, real smoothness (this machine draws WebGL in software).
