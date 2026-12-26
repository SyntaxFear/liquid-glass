---
slug: browser-tabs
title: Browser Tabs
name: GlassBrowserTabs
file: glass-browser-tabs.tsx
kind: navigation
after: tabs
sdk: Tabs
---
## decided
The things that are open, which come and go and can be put in another order. Tabs is a fixed set of two to five views; Tab Bar the sections of an app; Editable rows and Sortable List are lists, not views.

| Piece | Part |
| --- | --- |
| the bar | Button Group's body (`GROUP_BODIES`), one GlassLayer that holds still |
| one tab stop, arrows, Home, End, panels | UI SDK Tabs |
| the order by hand | `useSortable` of glass-sortable-list.tsx (its hand, glass and words) |
| the chosen ground | `current/10`, slides with Listbox's `glide` |
| the plus, the cross | `softButton` |
| the wheel while loading | GlassSpinner |
| a cut or pinned name | GlassTooltipShared, one for the row |
| too little room | useSideFade, `NO_BARS` |

Open and decided: no tab torn off into a window (a page has none), no groups with colours, no vertical one (Sidebar is that). A mouse chooses as it goes down, as browsers do; a finger with a tap. With a finger only the chosen tab has a cross, so that a tap never closes what was not looked at.
## page
```ts
{
  slug: 'browser-tabs',
  group: 'components',
  title: 'Browser Tabs',
  name: 'GlassBrowserTabs',
  description: 'The pages or files that are open, side by side in one bar. Each can be closed or dragged to another place, and a new one opens at the end.',
  verb: 'Line up',
  signature: 'The tabs share the bar, make room for a new one, and one in your hand is a piece of glass of its own.',
  hero: 'glass-browser-tabs-basic',
  blocks: [
    { type: 'when', use: ['Pages, files, chats or queries that people open and close as they work', 'An editor, a browser, a terminal or a workspace with several things at once'], avoid: ['A fixed set of two to five views: GlassTabs', 'The main sections of an app: GlassTabBar or GlassSidebar'] },
    { type: 'install', item: 'browser-tabs' },
    { type: 'note', text: 'The behaviour (one tab stop, the arrow keys, Home and End, tabs tied to their panels) comes from UI SDK\'s Tabs, so Browser Tabs needs `@ui-sdk/core` and `@ui-sdk/react`. The install command adds them at the exact version this was built on: UI SDK is in beta and its API may still change.' },
    h('Usage'),
    { type: 'code', title: 'app.tsx', code: `import { GlassBrowserTabs, GlassBrowserTabsPanel, type GlassBrowserTab } from '@/components/liquid-glass/glass-browser-tabs'

const [tabs, setTabs] = useState<GlassBrowserTab[]>([
  { value: 'trip', label: 'Trip to Lisbon' },
  { value: 'map', label: 'Map' },
])
const [tab, setTab] = useState<string | null>('trip')

<GlassBrowserTabs
  aria-label="Open pages"
  items={tabs}
  onItemsChange={setTabs}
  value={tab}
  onValueChange={setTab}
  onAdd={() => {
    const value = crypto.randomUUID()
    setTabs((all) => [...all, { value, label: 'Untitled' }])
    setTab(value)
  }}
>
  {tabs.map((page) => (
    <GlassBrowserTabsPanel key={page.value} value={page.value}>{page.label}</GlassBrowserTabsPanel>
  ))}
</GlassBrowserTabs>` },
    h('Behaviour'),
    { type: 'p', text: 'The tabs share the bar: the more there are the narrower each is, until its name could no longer be read. From there on the row scrolls sideways, with the wheel of a mouse too. A name that is cut is whole in a tooltip.' },
    { type: 'p', text: 'When the tab that is seen is closed, the one that took its place is seen, or the one before it at the end of the row. Closed with the mouse, the others keep their width until the pointer has left the bar, so the next cross lies where the last one was. The middle mouse button closes too. With a finger only the tab that is seen has a cross.' },
    { type: 'p', text: '`onClose` runs before a tab goes. Return `false`, or a promise of it, to keep the tab: ask there about words that are not saved.' },
    { type: 'p', text: 'Without a `value` of yours the row sees to it that one tab is seen as long as there are any: the first of those that come late, and the one in its place when the one that was seen is taken away.' },
    h('Examples'),
    { type: 'demo', id: 'glass-browser-tabs-files', title: 'Pinned, unsaved, and asked before it closes' },
    { type: 'p', text: 'A `pinned` tab stands first and shows its icon alone. `unsaved` puts a dot after the name, and `loading` a turning mark in place of the icon.' },
    h('API reference'),
    { type: 'props', rows: [
      { name: 'items', type: 'GlassBrowserTab[]', description: 'The tabs in order, when they are yours to keep.' },
      { name: 'defaultItems', type: 'GlassBrowserTab[]', description: 'The tabs at first, when the row keeps them itself.' },
      { name: 'onItemsChange', type: '(items: GlassBrowserTab[]) => void', description: 'Runs with the tabs that are left once one was closed, and in their new order once one was moved.' },
      { name: 'value', type: 'string | null', description: 'The tab that is seen, `null` for none.' },
      { name: 'defaultValue', type: 'string | null', description: 'The tab that is seen at first. Default: the first one.' },
      { name: 'onValueChange', type: '(value: string | null) => void', description: 'Runs with the tab that is seen now, also when the last one was closed. `null` once none is left.' },
      { name: 'onAdd', type: '() => void', description: 'Puts a plus at the end of the row, and runs when it is pressed: put your new tab into `items`. Without a `value` of yours it is then the one that is seen.' },
      { name: 'onClose', type: '(item: GlassBrowserTab) => unknown', description: 'Runs before a tab closes. `false`, or a promise of it, keeps it.' },
      { name: 'sortable', type: 'boolean', default: 'true', description: 'Tabs can be moved, by hand and with Shift and the arrow keys.' },
      { name: 'size', type: "'sm' | 'md' | 'lg'", default: "'md'", description: 'The bar is 32, 40 or 48 px tall.' },
      { name: 'variant', type: "'glass' | 'plain'", default: "'glass'", description: '`plain` is a quiet ground without glass, for a panel or a window that is glass already.' },
      { name: 'surface', type: "'hybrid' | 'liquid' | 'frosted'", default: "'hybrid'", description: 'What the glass is made of. Default: the nearest GlassSurfaceProvider\'s.' },
      { name: 'tempo', type: "'default' | 'quick'", default: "'default'", description: 'How fast its glass moves.' },
      { name: 'aria-label', type: 'string', description: 'What the row is, for a screen reader ("Open files").' },
      { name: 'labels', type: 'Partial<GlassBrowserTabsLabels>', description: 'The words it brings itself: `add`, `close`, `unsaved`, `loading`, `closed` and `moved`.' },
      { name: 'announce', type: 'Partial<GlassSortableAnnounce>', description: 'What a screen reader is told while a tab is in the hand, as GlassSortableList\'s.' },
      { name: 'children', type: 'ReactNode', description: 'The panels. They stand after the bar in the page, with no box around both.' },
      { name: 'className', type: 'string', description: 'On the bar: its width. It is as wide as its place by default. Other attributes go to the same element.' },
      { name: 'GlassBrowserTab value', type: 'string', description: 'Its own in the row.' },
      { name: 'GlassBrowserTab label', type: 'string', description: 'Its name.' },
      { name: 'GlassBrowserTab icon', type: 'ReactNode', description: 'Before the name: the sign of a page, the icon of a file.' },
      { name: 'GlassBrowserTab pinned', type: 'boolean', default: 'false', description: 'It stands first, shows its icon alone (without one the first letter of its name) and has no cross.' },
      { name: 'GlassBrowserTab unsaved', type: 'boolean', default: 'false', description: 'A dot after its name, read out as "unsaved".' },
      { name: 'GlassBrowserTab loading', type: 'boolean', default: 'false', description: 'A turning mark in place of the icon.' },
      { name: 'GlassBrowserTab closable', type: 'boolean', default: 'true', description: 'Whether it can be closed. A pinned one cannot, unless you say so.' },
      { name: 'GlassBrowserTabsPanel value', type: 'string', description: 'The tab it belongs to.' },
      { name: 'GlassBrowserTabsPanel keepMounted', type: 'boolean', default: 'false', description: 'It stays in the page, unseen, while another tab is seen, and keeps what was done in it.' },
      { name: 'GlassBrowserTabsPanel className', type: 'string', description: 'Your own classes. Other attributes go to the same element.' },
    ] },
    h('Accessibility'),
    { type: 'list', items: ['The row is one tab stop: arrow keys, Home and End go along it and show the tab, turned round in right-to-left pages.', 'Delete or Backspace closes the tab with the focus, and the focus goes to the one that took its place, or to the plus once none is left.', 'Shift and an arrow key move the tab, and its new place is read out.', 'The crosses are for the pointer alone. A screen reader finds one button after the row that closes the tab that is seen.', 'With reduced motion nothing slides.'] },
  ],
},
```
## item
```ts
{ name: 'browser-tabs', title: 'GlassBrowserTabs', description: 'Line up: the pages or files that are open, in one bar; close them, drag them to another place, open a new one. Needs @ui-sdk/core and @ui-sdk/react.', entries: [liquid('glass-browser-tabs.tsx')], dependencies: ['@ui-sdk/core'] },
```
## change
```ts
{ kind: 'new', page: 'browser-tabs', text: 'Browser Tabs: the pages or files that are open, in one bar, to close, to drag to another place and to add to.' },
```
## task
Add a bar of tabs for the open documents: they can be closed, dragged into another order and added to, and one that is not saved is asked about first.
## also
closable tabs|document tabs|editor tabs|file tabs|draggable tabs|open pages|chrome tabs|dynamic tabs|tab strip
## skill
| Line up | pages or files people open and close as they work | `GlassBrowserTabs` | `browser-tabs` |
## imports
| `GlassBrowserTabs` | `glass-browser-tabs` | `items`, `value`, `onAdd`, `onClose`, `size`, `variant`; `GlassBrowserTabsPanel` (`value`, `keepMounted`) |
## agents
- `glass-browser-tabs.tsx` (line up): UI SDK's Tabs in Button Group's body, whose rows are GlassSortableList's (`useSortable`: the hand, its glass, its keys' words), one host at rest. How wide a tab is, is `--glass-tab` on the list (`useShares`), written before the paint; it eases (`data-eases`) only as a tab comes or goes, never as the bar changes its width, and not while `held`: closed with the mouse, the widths stay until the pointer has left the bar, which is what puts the next cross under the pointer. `least` is what a name of about seven letters needs beside the cross. A tab is a `div`, not a `button`: the hand does not take a button by its whole face. A mouse chooses on pointer down, a finger on the tap. The value is told before the items, so a parent never has a value that is gone. A tab list may hold nothing but tabs: the crosses are `aria-hidden`, Delete closes, and one `sr-only` button after the row says it. The ground of the chosen one is one per tab and slides from where the last one was, which is read as that one goes, in the cleanup of its ref: later it is out of the page (`useMark`). Where the value is the row's own, `useSeen` sees to it that one is seen. A pinned tab's width is a number of `SIZES` and is not measured: it may be on its way. Whether a name is cut is known before the pointer comes, because UI SDK takes a tooltip's payload as it enters.
## index
export { GlassBrowserTabs, GlassBrowserTabsPanel, type GlassBrowserTab, type GlassBrowserTabsLabels, type GlassBrowserTabsPanelProps, type GlassBrowserTabsProps, type GlassBrowserTabsSize } from './glass-browser-tabs'
## shared
Commit "Shared: a value held against a late parent (useHeld) …": `useHeld` in glass-parts.tsx (what Notification Center has as `useItems`), and glass-sortable-list.tsx exports its hook as `useSortable`. Both only add.
## edges
- The value: yours, its own, `null`, one that is not in the row; a parent that refuses or answers 120 ms late, two closed before the first answer (Held).
- Data: none, one, thirty (Many), very long, Arabic and an emoji (Long, Looks), all taken away from outside.
- In a form: no press sends it.
- Pointer and finger: chosen on pointer down, once; closed again and again at one place; the middle button; a drag along the bar, Escape puts it back; taken away in the middle of a drag; a tap where the cross of another tab would lie only chooses.
- Keyboard and screen reader: one tab stop, arrows, Home, End, Delete, Shift and arrows, right to left; the focus after every closing; only tabs in the tab list; what happened is said.
- Open and close: only the tooltip opens.
- Where it stands: all places and looks by machine; `w-full`, own width, 320 px; in a panel (`variant="plain"`).
- Glass and theme: light, dark, no WebGL2, forced colours.
- Motion: a new tab makes room on the way and not at once; reduced motion.
- React and the server: StrictMode, `ref` once, mounted and taken away six times.
- Found by the judges, each with a case: the slide of the ground, pinned from outside, letters at 200%, the focus after the unseen button, the cross under a finger (36 px) and a mouse (24), the value while the row keeps it, the wheel, the tooltip under the keys.
## results
check.cjs PASS, consistent.cjs CONSISTENT, hooks PASS, tsc only the 2 known errors, shoot ALL PASS (2 demos), edges.cjs ALL PASS (all parts), scenes.cjs ALL PASS (11 scenes). Not tried: Safari, Firefox, a real phone, a real screen reader, real smoothness (this machine draws WebGL in software).
