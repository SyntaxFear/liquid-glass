---
slug: dynamic-island
title: Dynamic Island
name: GlassDynamicIsland
file: glass-dynamic-island.tsx
kind: overlays
after: popover
sdk: Popover
---
## decided
What is going on right now, for as long as it goes on, in one pill that is as wide as what it says. Toast says that something has happened and leaves; Banner is a sentence over the page; Popover is a button that is always there. This one comes and goes with its data and holds two things at once.

| Piece | Part |
| --- | --- |
| the pill, the droplet, the opening | GlassPopover, its trigger and its content, `over="edge"` |
| the pill's width, the droplet's way | `SETTLE`, `SPRINGS.budOut` / `budIn` and `BUD` on the engine's frame |
| other words | `data-glass-in`, GlassSwap's |

Open and decided: data and not children, because an activity comes and goes by being in the list; the third and later ones wait and are not shown; the open one keeps its place; it is centred in a place as wide as it is given, so nothing beside it moves.
## page
```ts
{
  slug: 'dynamic-island',
  tempo: true,
  group: 'components',
  title: 'Dynamic Island',
  name: 'GlassDynamicIsland',
  description: 'What is going on right now (a timer, a call, a delivery), in a pill at the top of a window that opens into its whole story.',
  verb: 'Swell',
  signature: 'The pill is as wide as what it says; a second activity buds off its end as a droplet.',
  hero: 'glass-dynamic-island-basic',
  blocks: [
    { type: 'when', use: ['Something that goes on for a while and is good to see at a glance: a timer, a call, an upload, a ride on its way', 'It matters on every page, and there is one short thing to say about it'], avoid: ['Something that has just happened: GlassToast', 'News that everyone must read: GlassBanner', 'A control that is always there: GlassPopover'] },
    { type: 'install', item: 'dynamic-island' },
    { type: 'note', text: 'An activity opens as a Popover, whose behaviour comes from UI SDK, so Dynamic Island needs `@ui-sdk/core` and `@ui-sdk/react`. The install command adds them at the exact version this was built on: UI SDK is in beta and its API may still change.' },
    h('Usage'),
    { type: 'code', title: 'app.tsx', code: `import { GlassDynamicIsland } from '@/components/liquid-glass/glass-dynamic-island'

<GlassDynamicIsland
  className="fixed inset-x-0 top-4 z-40"
  activities={[
    { id: 'timer', label: 'Pasta timer', leading: <ClockIcon />, trailing: '4:32', content: <Timer /> },
    { id: 'song', label: 'Now playing', leading: <MusicIcon />, content: <Player /> },
  ]}
/>` },
    h('Behaviour'),
    { type: 'p', text: 'The first activity is the pill and the second the droplet beside it. Put the one that matters most first; any after these two wait, and are read out once they are shown. An activity comes when it is in the list and goes when it is not, and with none there is no island. While one is open it keeps its place, whatever comes before it in the list.' },
    { type: 'p', text: 'Press the pill or the droplet and it opens into its `content`, right where it is. For news that cannot wait, open it yourself with `expanded`: the focus then stays where it was, so nobody loses the word they are typing.' },
    { type: 'p', text: 'The island takes the whole width of its place, stands in the middle of it and lets presses beside it through. Its `trailing` can change every second: the pill follows its width.' },
    h('Examples'),
    { type: 'demo', id: 'glass-dynamic-island-call', title: 'A call that opens by itself' },
    { type: 'p', text: 'While it rings the call is open. Once it is answered it folds into the pill, where the time runs.' },
    h('API reference'),
    { type: 'props', rows: [
      { name: 'activities', type: 'readonly GlassActivity[]', description: 'What is going on, the most important first.' },
      { name: 'expanded', type: 'string | null', description: 'The `id` of the one that is open; `null` for none.' },
      { name: 'defaultExpanded', type: 'string | null', default: 'null', description: 'The one that is open at first.' },
      { name: 'onExpandedChange', type: '(id: string | null) => void', description: 'Runs when one opens or shuts, also when the open one is no longer in the list.' },
      { name: 'size', type: "'sm' | 'md' | 'lg'", default: "'md'", description: 'How tall it is: 32, 40 or 48 px.' },
      { name: 'aria-label', type: 'string', default: "'Live activities'", description: 'Its name, for a screen reader.' },
      { name: 'surface', type: "'hybrid' | 'liquid' | 'frosted'", default: "'hybrid'", description: 'What the glass is made of. Default: the nearest GlassSurfaceProvider\'s.' },
      { name: 'tempo', type: "'default' | 'quick'", default: "'default'", description: 'How fast it opens and shuts.' },
      { name: 'className', type: 'string', description: 'Its place in your page. Other attributes go to the same element.' },
      { name: 'contentClassName', type: 'string', default: "'w-80'", description: 'For the pane an activity opens into: its width, its padding.' },
      { name: 'GlassActivity id', type: 'string', description: 'Its own, for as long as it goes on.' },
      { name: 'GlassActivity label', type: 'string', description: 'What it is, in a few words: read out as it comes, and the name of its button.' },
      { name: 'GlassActivity leading', type: 'ReactNode', description: 'An icon at the start of the pill.' },
      { name: 'GlassActivity trailing', type: 'ReactNode', description: 'The one thing worth knowing at a glance, at the end of the pill.' },
      { name: 'GlassActivity minimal', type: 'ReactNode', default: '`leading`', description: 'What the droplet shows.' },
      { name: 'GlassActivity content', type: 'ReactNode', description: 'The whole story: what it opens into.' },
    ] },
    h('Accessibility'),
    { type: 'list', items: ['A new activity is read out politely by its `label` as it is shown. What changes in it is not.', 'Pill and droplet are buttons that open a dialog with the same name. Escape and a press outside shut it, and the focus goes back.', 'When the droplet goes while it has the focus, the focus goes to the pill.', 'With reduced motion, and without WebGL2, everything is at its place at once and only fades.'] },
  ],
},
```
## item
```ts
{ name: 'dynamic-island', title: 'GlassDynamicIsland', description: 'Swell: what is going on right now in a pill as wide as its words, a second activity as a droplet beside it, and each opens into its whole story. Needs @ui-sdk/core and @ui-sdk/react.', entries: [liquid('glass-dynamic-island.tsx')], dependencies: ['@ui-sdk/core'] },
```
## change
```ts
{ kind: 'new', page: 'dynamic-island', text: 'Dynamic Island: what is going on right now in a pill that is as wide as its words, with a second activity as a droplet beside it.' },
```
## task
Show the running timer and the current song in a Dynamic Island at the top of the app, and let each open into its controls.
## also
live activity|live activities|now playing pill|status pill|ongoing call|notch
## skill
| Swell | what is going on right now, at the top of every page | `GlassDynamicIsland` | `dynamic-island` |
## imports
| `GlassDynamicIsland` | `glass-dynamic-island` | `activities` (`id`, `label`, `leading`, `trailing`, `minimal`, `content`), `expanded`, `onExpandedChange`, `size` |
## agents
- `glass-dynamic-island.tsx` (swell): two GlassPopovers (`from="top"`, `over="edge"`), the pill and the droplet, each a slot that an activity moves into, so the button keeps its focus and its pane while the data changes; the open one keeps its slot (`places`, `held`) until its pane has closed, also when it is a droplet and all else has ended: the pill then steps aside and holds nothing. `useMotion` writes the pill's width (`SETTLE`, never past it, or words would be cut) and the droplet's box, size and light (`SPRINGS.budOut`, `budIn`, `BUD`) on the engine's frame: the box is what pushes the pill aside, and at its beginning it is nothing wide and the droplet reaches back into the pill, unseen until it is past the words. The width it goes to is that of `inside`, one element whatever it holds. The root is a size container as wide as its place and carries `data-glass-skip`: the pane that opens over the island would picture the droplet through itself. While one is open the other steps aside (`inert`, 150 ms). `initialFocus` is `none` unless the visitor's own press opened it. What goes keeps its words (`useAsOpen`).
## index
export { GlassDynamicIsland, type GlassActivity, type GlassDynamicIslandProps, type GlassDynamicIslandSize } from './glass-dynamic-island'
## shared
none
## edges
- The value (`expanded`): refusing, 80 ms late, open from the start, an id that is waiting, an id that goes while it is open (told once), opened by you without taking the focus.
- Data: none, one, two hundred (Many), two of one id and an empty id (Twice), the same one twice, two at once, very long words, Arabic, words that change while shown, all of them changed six times in a moment.
- In a form: sends nothing (InForm).
- What is open while the rest changes: text and focus stay in the droplet's pane when the first ends, and in the pill's when another comes before it; come and opened in one update (AtOnce).
- Focus: opened by you after an earlier press, after a refused one, and 600 ms after a press.
- Sizes: computed type sizes, an icon alone, words with room and without (Sizes, Fits).
- Pointer and finger: press, tap, five quick presses, a press outside.
- Keyboard and screen reader: Tab, Enter, Escape, focus into the pane and back, focus of a droplet and of an island that goes; read out once.
- Open and close: see the value; in a dialog Escape shuts the story alone; taken away while it opens.
- Where it stands: nine places and eight looks by machine, own width and pane width (Own), 320 px.
- Glass and theme: light, dark, over colour, no WebGL2, forced colours.
- Motion: the pill's width sampled over time (never past its goal), interrupted coming and going, reduced motion at once.
- React and the server: StrictMode, server and browser the same, twenty mounts.
- After the second judging: the pane filmed as it opens at the top of a window, a `ref` through many renders (Refs), the ring under an open pane.
## results
After the second judging (97 and 96): the pane opens downwards and is not thrown out of the window (it went 34 px above the pill), a `ref` is called once, no ring looks out over the open pane, the demo's grid stays in the stage, and the tests wait for a state and not for a time. check, consistent, hooks, tsc, shoot, edges and scenes (15 scenes) pass. After the first judging (87 and 88): all seven A and the B points repaired, each with a case that failed before (13 of them on the old file). check.cjs PASS, consistent.cjs CONSISTENT, hooks PASS, tsc only the 2 known errors, shoot ALL PASS (2 demos, looked at in light and dark), edges.cjs ALL PASS (all parts), scenes.cjs ALL PASS (14 scenes). The red mark of the call demo over the gold circle, measured: 4.3:1 light, 5:1 dark. Not tried: Safari, Firefox, a real phone, a real screen reader, real smoothness. Unsure: pill and droplet do not melt into one body on the way, because the engine joins only glass that says `button: true` and a popup's anchor does not; the droplet fades in past the words instead.
