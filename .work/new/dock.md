---
slug: dock
title: Dock
name: GlassDock
file: glass-dock.tsx
kind: navigation
after: tab-bar
sdk: Toolbar
---
## decided
One row of icons that a person goes back to all day (apps, rooms, tools), whose icons grow under the mouse. Tab Bar is the 2 to 5 sections of one app with their words; Toolbar is the tools for what is on the page, and folds; Floating Action Button is one meant action.

| Piece | Part |
| --- | --- |
| the row's glass | one GlassLayer that holds still, as Toolbar's one body |
| one tab stop, arrows, Home, End | UI SDK Toolbar |
| a tile | `softButton` (32, 40, 48 px) with an app icon's corners |
| the name | GlassTooltipShared, one for the row |
| the count | `PICKED_RED` and GlassCounter |
| the line | UI SDK's ToolbarSeparator with `LINE` |
| too little room | useSideFade, `NO_BARS` |

Open and decided: no vertical dock (Sidebar is that), no hiding by itself (the place is the user's), no tiles that shrink (a finger needs 48 px): it scrolls. A finger, reduced motion and a machine without WebGL2 get tiles of one size.
## page
```ts
{
  slug: 'dock',
  group: 'components',
  title: 'Dock',
  name: 'GlassDock',
  description: 'A row of icons at the foot of a window for what one goes back to all day. They grow under the pointer, and nothing around them moves.',
  verb: 'Launch',
  signature: 'The icon under the pointer grows, its neighbours with it, and the glass makes room at its two ends.',
  hero: 'glass-dock-basic',
  blocks: [
    { type: 'when', use: ['The apps of a desktop, the rooms of a house, the tools of a studio: five to ten things one goes back to all day', 'Each is known by its icon, and some are open or have news'], avoid: ['The main sections of an app on a phone: GlassTabBar, which has room for their words', 'Tools for what is on the page: GlassToolbar'] },
    { type: 'install', item: 'dock' },
    { type: 'note', text: 'The behaviour (one tab stop, the arrow keys, disabled items that stay reachable, the names, ARIA) comes from UI SDK\'s Toolbar and Tooltip, so Dock needs `@ui-sdk/core` and `@ui-sdk/react`. The install command adds them at the exact version this was built on: UI SDK is in beta and its API may still change.' },
    h('Usage'),
    { type: 'code', title: 'app.tsx', code: `import { GlassDock, GlassDockItem, GlassDockSeparator } from '@/components/liquid-glass/glass-dock'

<GlassDock aria-label="Apps" className="fixed inset-x-0 bottom-4 mx-auto max-w-[calc(100%-2rem)]">
  <GlassDockItem label="Mail" icon={<MailIcon />} badge={3} running onSelect={() => open('mail')} />
  <GlassDockItem label="Notes" icon={<NoteIcon />} onSelect={() => start('notes')} />
  <GlassDockSeparator />
  <GlassDockItem label="Help" icon={<HelpIcon />} asChild>
    <a href="/help" />
  </GlassDockItem>
</GlassDock>` },
    h('Behaviour'),
    { type: 'p', text: 'Under a mouse the icon grows by half and its neighbours less and less. The icon stays under the pointer, and the box of the dock in your page keeps its size, so nothing beside it moves. With the arrow keys the focused icon grows in the same way. A finger changes no sizes, nor does a browser without WebGL2. With little room beside the row the icons grow less, or not at all, so that the page never gets wider. In a box that cuts what stands out of it, leave about 24 px above the dock.' },
    { type: 'p', text: 'Return a promise from `onSelect` and the icon hops until it settles; a second press does nothing meanwhile. If it fails, the icon comes down and the failure is yours to show. Set `running` once the app is open: it puts a dot under the icon.' },
    { type: 'p', text: 'Where the row has no room it scrolls sideways and fades at the side where there is more. Place it with your own classes. A dock with nothing in it is not shown.' },
    h('Examples'),
    { type: 'demo', id: 'glass-dock-apps', title: 'Tiles with colours of their own' },
    { type: 'p', text: '`color` makes the tile that colour under a white icon. For an app\'s own picture, put an `<img alt="">` in the item instead: it fills the tile.' },
    h('API reference'),
    { type: 'props', rows: [
      { name: 'children', type: 'ReactNode', description: 'Its GlassDockItems and GlassDockSeparators, in order.' },
      { name: 'aria-label', type: 'string', description: 'What the row is, for a screen reader ("Apps").' },
      { name: 'size', type: "'sm' | 'md' | 'lg'", default: "'lg'", description: 'How large a tile is at rest: 32, 40 or 48 px.' },
      { name: 'magnify', type: 'boolean', default: 'true', description: 'The icons grow under a mouse and as the arrow keys go along them.' },
      { name: 'surface', type: "'hybrid' | 'liquid' | 'frosted'", default: "'hybrid'", description: 'What the glass is made of. Default: the nearest GlassSurfaceProvider\'s.' },
      { name: 'tempo', type: "'default' | 'quick'", default: "'default'", description: 'How fast its glass moves.' },
      { name: 'className', type: 'string', description: 'Its place in your page. Other attributes go to the same element.' },
      { name: 'GlassDockItem label', type: 'string', description: 'Its name: in the tooltip, and read out.' },
      { name: 'GlassDockItem icon', type: 'ReactNode', description: 'The icon, half as large as the tile.' },
      { name: 'GlassDockItem color', type: 'string', description: 'Any CSS colour for the tile. The icon on it is white.' },
      { name: 'GlassDockItem children', type: 'ReactNode', description: 'A face of your own in place of the icon, as large as the tile. With `asChild`: your link, empty.' },
      { name: 'GlassDockItem badge', type: 'number | string | null', description: 'A count, or a short word, on its corner; a word wants `md` or `lg`. Nothing for 0; `99+` over 99.' },
      { name: 'GlassDockItem badgeLabel', type: 'string | ((count: number) => string)', default: "'n new'", description: 'The badge in words, for a screen reader.' },
      { name: 'GlassDockItem running', type: 'boolean', default: 'false', description: 'The app is open: a dot under the icon.' },
      { name: 'GlassDockItem runningLabel', type: 'string', default: "'open'", description: 'The dot in words.' },
      { name: 'GlassDockItem onSelect', type: '() => unknown', description: 'What a press does. Return a promise, and the icon hops until it settles.' },
      { name: 'GlassDockItem disabled', type: 'boolean', default: 'false', description: 'It cannot be pressed, and can still be reached with the arrow keys.' },
      { name: 'GlassDockItem asChild', type: 'boolean', default: 'false', description: 'Renders on the one child, a link of yours, which gets the icon.' },
      { name: 'GlassDockItem className', type: 'string', description: 'On the tile. Other attributes go to the same element.' },
    ] },
    { type: 'p', text: 'GlassDockSeparator takes only `className`: a hairline between two groups.' },
    h('Accessibility'),
    { type: 'list', items: ['The row is a toolbar with one tab stop: arrow keys, Home and End go along it, and turn round in right-to-left pages.', 'Each icon is read by its label, then `open` and the badge in words. The tooltip repeats the label and is not read twice.', 'With reduced motion no icon grows, and one at work fades in and out instead of hopping.', 'In forced colours the tiles have a line round them and the dot stays.'] },
  ],
},
```
## item
```ts
{ name: 'dock', title: 'GlassDock', description: 'Launch: a row of app icons that grow under the pointer, with badges, dots for what is open and a hop while something starts. Needs @ui-sdk/core and @ui-sdk/react.', entries: [liquid('glass-dock.tsx')], dependencies: ['@ui-sdk/core'] },
```
## change
```ts
{ kind: 'new', page: 'dock', text: 'Dock: a row of icons that grow under the pointer, with counts, dots for what is open and a hop while something starts.' },
```
## task
Add a dock with our five main tools at the foot of the window; show which are open and how many messages wait.
## also
launcher|app bar|taskbar|macos dock|magnify icons|app launcher|quick launch
## skill
| Launch | icons one goes back to all day, at the foot of a window | `GlassDock` | `dock` |
## imports
| `GlassDock` | `glass-dock` | `size`, `magnify`; `GlassDockItem` (`label`, `icon`, `color`, `badge`, `running`, `onSelect`, `asChild`), `GlassDockSeparator` |
## agents
- `glass-dock.tsx` (launch): UI SDK's Toolbar in one glass that holds still. The growing (`useMagnify`) is a stretch of rubber held at the pointer: the place under it stays and all others are pushed away by what has grown between (`pushed`, the integral of the bump), so the tiles only get a `transform` and an icon never slips from under the mouse; do not write it as a scale by distance alone. The glass is made longer by padding at both ends with a negative margin that takes it back, so the root's box never changes: keep the two equal. The tiles have a frost of their own while they are grown (`data-glass-dock-grown`), or the glass's rim shows through one that stands out over it. `roomBeside` is what is free at each end up to the window or the box that cuts it, and no more than that is pushed there (`between`), or the page would get wider. `useRoom` says whether all of the row is seen; only then may a tile grow out of it, and until it is measured (and without a script) it scrolls. The badge has `contain-layout`, because the counter's unseen words, far along a row that scrolls, made the page wider. The hop ends on the ground (`updateTiming`), not where the promise settled.
## index
export { GlassDock, GlassDockItem, GlassDockSeparator, type GlassDockItemProps, type GlassDockProps, type GlassDockSize } from './glass-dock'
## shared
none
## edges
- The value: does not apply, it keeps none. `badge` and `running` from outside, also while it is grown (Changing); 0, negative, NaN, 1.7, 99, 100, empty text, null, undefined (Odd).
- Data: none (not shown), one, sixty (Many), a very long name, Arabic, an emoji, a word as a badge (Long).
- In a form: no press sends it (InForm).
- Pointer and finger: in and out quickly, icons that come and go under the pointer, every place along the row, a tap once and nothing grown; second press while it works.
- Keyboard and screen reader: one tab stop, arrows, Home, End, round, Enter, Space, right to left; off but reached; names with state and count.
- Open and close: only the tooltip opens; Escape closes it before the dialog around it.
- Little room beside it: grows less, the page never wider (Beside).
- Where it stands: nine places and eight looks by machine; `w-full`, own classes and style (Own), fixed on a phone (Fixed), 320 px.
- Glass and theme: light, dark, over colour, no WebGL2, forced colours.
- Motion: interrupted growing, at rest nothing is left on any element; reduced motion.
- React and the server: StrictMode throughout, server and browser the same, twenty mounts, taken away in the middle of a promise, a promise that fails.
- A face of its own beside an icon and a colour, tops and heights alike at three sizes (Faces).
- Icons that come and go while the row is grown, filmed frame by frame, and grown again afterwards; the ring of the keys beside the dot of an open app.
## results
After the second judging: check.cjs PASS, consistent.cjs CONSISTENT, hooks PASS, tsc only the 2 known errors, shoot ALL PASS (2 demos), edges.cjs ALL PASS (all parts), scenes.cjs ALL PASS (14 scenes). The new cases failed on the version before (all icons fell from 72 to 48 px as one came, and nothing grew again). Not tried: Safari, Firefox, a real phone, a real screen reader, real smoothness (this machine draws WebGL in software).
