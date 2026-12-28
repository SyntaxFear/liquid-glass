---
slug: org-chart
title: Org Chart
name: GlassOrgChart
file: glass-org-chart.tsx
kind: lists
after: flow-diagram
sdk: Tree
---
## decided
Who works with whom. Tree View is a list of things inside things; here each stands under the one above, with a line to them, and one sees at a glance how wide and how deep a house is.

| Piece | Part |
| --- | --- |
| keys, typing to a name, open and shut, chosen, ARIA | UI SDK's Tree, as Tree View has it, with Tree View's names for the props |
| a plate | `PLATE`, brighter under the pointer as Kanban's cards |
| a face | `GlassAvatar`; for a team or a free post `rounded` with your icon |
| the disc that folds | `DISC` with the kit's chevron; it says how many are folded in |
| the glass over the chosen one | Chart's `ReadingGlass`, without a pane; `useRide` keeps it on a plate that moves |
| going to other places | Chart's `useMoves`: plates, lines and glass on one spring |
| the empty state | `GlassEmptyState` |

Glass: only over the one who is chosen. The plates are plain, for there are many.
Open, and decided: a press chooses and only the disc folds, for one who looks somebody up does not want their team gone. How many levels stand side by side goes by the width of its place and by all people, folded in or not: so nothing changes sides when a branch opens, nothing scrolls sideways, and a phone has an outline. Those who lead nobody are always a list, or one team of nine would take a whole screen. Everybody is in sight until you say otherwise.
## page
```ts
{
    slug: 'org-chart',
    group: 'components',
    title: 'Org Chart',
    name: 'GlassOrgChart',
    description: 'Who works with whom: people on small plates, each under the one they report to. Clear glass lies over the one you choose, and the line up to the top turns blue.',
    verb: 'Report',
    signature: 'Fold a team in, and its people go up under the one who leads them; everybody else closes ranks.',
    hero: 'glass-org-chart-basic',
    blocks: [
      {
        type: 'when',
        use: [
          'A house, a firm, a club: who leads whom.',
          'Up to a hundred people or so, with teams folded in at first where there are more.',
        ],
        avoid: [
          'Files, chapters, things inside things: use Tree View.',
          'Steps and questions: use Flow Diagram.',
          'People with several bosses: this is a tree, and each has one place in it.',
        ],
      },
      { type: 'install', item: 'org-chart' },
      h('Usage'),
      {
        type: 'code',
        title: 'app.tsx',
        code: `import { GlassOrgChart } from '@/components/liquid-glass/glass-org-chart'

<GlassOrgChart
  aria-label="The house"
  items={[{ value: 'ana', label: 'Ana Beridze', description: 'Owner', children: [
    { value: 'mateo', label: 'Mateo Silva', description: 'Kitchen' },
    { value: 'lena', label: 'Lena Vogt', description: 'Garden' },
  ] }]}
/>`,
      },
      {
        type: 'p',
        text: 'It fits its place: as many levels stand side by side as there is width for, and the rest under each other. On a phone all of it is an outline, and nothing scrolls sideways. Keys and roles come from UI SDK\'s Tree. Needs UI SDK\'s packages (`@ui-sdk/core` and `@ui-sdk/react`).',
      },
      h('Examples'),
      { type: 'demo', id: 'glass-org-chart-folded', title: 'Teams folded in' },
      {
        type: 'p',
        text: 'The disc under a plate folds in who stands below it, and says how many they are. `defaultExpanded` says who is open at first, `expanded` keeps it outside. With an `icon` an item is a team, or a post that is free.',
      },
      h('API reference'),
      {
        type: 'props',
        rows: [
          { name: 'items', type: 'GlassOrgItem[]', description: 'The people: `value` (their own in the whole chart), `label`, `description`, `src` for a picture, `icon` for what is no person, `children` who report to them, `disabled`.' },
          { name: 'value', type: 'string | null', description: 'Who is chosen. `defaultValue` for the first one, `onValueChange` to know.' },
          { name: 'expanded', type: 'string[]', description: 'Whose people are in sight. `defaultExpanded` at first (everybody\'s by default), `onExpandedChange` to know.' },
          { name: 'disabled', type: 'boolean', default: 'false', description: 'Nobody can be chosen, and no team folded.' },
          { name: 'empty', type: 'ReactNode', default: "'Nobody here'", description: 'What is said when there is nobody.' },
          { name: 'locale', type: 'string', default: '<html lang>', description: 'The language of the numbers on the discs.' },
          { name: 'className', type: 'string', description: 'On the whole: its width.' },
        ],
      },
      h('Accessibility'),
      {
        type: 'list',
        items: [
          'It is a tree for screen readers: each person with their level, their place among their own, and whether their team is open. Give it an `aria-label`.',
          'It is one stop for Tab. The up and down arrow keys go from one to the next in sight, right opens a team and goes into it, left folds it in and goes up, and a letter goes to a name.',
          'On a page that is read from right to left it is turned round, with the left and right keys.',
          'With reduced motion nobody travels: who comes into sight fades in where they stand. Without WebGL2 the glass is a plain ring.',
        ],
      },
    ],
  },
```
## item
```ts
{ name: 'org-chart', title: 'GlassOrgChart', description: 'Report: people on small plates, each under the one they report to, with teams that fold in. Needs @ui-sdk/core and @ui-sdk/react.', entries: [liquid('glass-org-chart.tsx')], dependencies: ['@ui-sdk/core'] },
```
## change
```ts
{ kind: 'new', page: 'org-chart', text: 'Org Chart: people on plates, each under the one they report to, with teams that fold in, and an outline on a phone.' },
```
## task
Show our company as an org chart, with the teams folded in at first and a photo for each person.
## also
organization chart|organigram|company chart|team tree|hierarchy
## skill
| Report | who leads whom | `GlassOrgChart` | `org-chart` |
## imports
| `GlassOrgChart` | `glass-org-chart` | `items` (`value`, `label`, `description`, `src`, `icon`, `children`), `value`, `expanded`, `defaultExpanded` |
## agents
- `glass-org-chart.tsx` (report): UI SDK's Tree in nested flex boxes, so all stands without a script; the lines are one SVG in each group and are drawn from where the plates are seen, on every frame. `fit` says how many levels stand side by side, by all people and not by those in sight: do not make it go by what is open, or the chart changes sides under the pointer. Who is folded in takes no room at once (`absolute`) and goes up under the plate above while it fades. The glass is Chart's and rides on a plate (`useRide`).
## index
export { GlassOrgChart, type GlassOrgChartProps, type GlassOrgItem } from './glass-org-chart'
## shared
- `glass-chart.tsx`: a new `useRide`, which keeps a lens on a thing that is itself on its way. Nothing else changes.
## edges
- The value: refused, 80 ms late, nobody, who is not there, folded in while chosen, `expanded` refused and late: tested.
- Data: nobody, one, a chain of eight, nine under one, three at the top, an empty team, uneven branches, names of the language's own (`__proto__`), a thousand, others that come and go while one is chosen, long German and Arabic names, an emoji: tested, each for nobody on anybody and every line from plate to plate.
- In a form: does not apply.
- Pointer and finger: a press, a tap, the disc: tested. No drag.
- Keyboard and screen reader: every key of a tree, the focus, the roles: tested.
- Open and close: folding in and out, turned round half way: tested.
- Where it stands: `edges.cjs`; 1200 to 320 px, right to left: tested.
- Glass and theme: light, dark, no WebGL2: pictures.
- Motion: the line and the glass stay on their plate in every frame; at once with reduced motion.
- React and the server: `edges.cjs`.
## results
CHECK PASS, CONSISTENT, HOOKS PASS, tsc clean but for dialog-lab. scenes, edges and shoot of both demos: ALL PASS, pictures looked at.
Ten breaks put in on purpose, nine made lines fail; the tenth (glass while somebody is being folded in) changes nothing but how soon the glass fades.
In a narrow place a long name goes on in a second line and is then cut; a screen reader has all of it.
Not tried, for it cannot be here: Safari, Firefox, a real phone, a real screen reader, smoothness on a real screen.
