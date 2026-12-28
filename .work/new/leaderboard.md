---
slug: leaderboard
title: Leaderboard
name: GlassLeaderboard
file: glass-leaderboard.tsx
kind: lists
after: stat
sdk: none
---
## decided
A list that puts itself in order. What it alone does: the places (shared ones too), you beyond the first ones, the steps, and the moving past each other.

| Piece | Part |
| --- | --- |
| the rows and their pane | `GlassItem` in a `GlassItemGroup` (`panel` or `bare`) |
| the face, the score, the word You | `GlassAvatar`, `GlassCounter`, `GlassChip` |
| the steps | the kit's `PLATE`: small plates that look like glass and draw none |
| the way to another place | the kit's `SLIDE` |

Left open and decided: `goodWhen` is GlassStat's word and means the same. The places won and lost are the app's to say (`change`): since when is its business. No gold, silver and bronze: the kit has no such colours, and the height of the steps says it. Onto a step and off it one fades: a row is wider than a step and would lie across the others. Your own row has a ground, but is not `selected`: nothing was chosen.
## page
```ts
{
    slug: 'leaderboard',
    group: 'components',
    title: 'Leaderboard',
    name: 'GlassLeaderboard',
    description: 'Names in the order of their scores, with the first three on steps if you like. When a score changes, the number rolls and whoever is ahead now moves past the others.',
    verb: 'Outrun',
    signature: 'Give it another score, and the rows change places before your eyes.',
    hero: 'glass-leaderboard-basic',
    blocks: [
      {
        type: 'when',
        use: [
          'Points in a game, a course or a team, and who is ahead.',
          'Times and strokes, where the least is best.',
        ],
        avoid: [
          'Many columns that one sorts and filters: use Data Table.',
          'One figure and how it has changed: use Stat.',
          'A list one puts in order by hand: use Sortable List.',
        ],
      },
      { type: 'install', item: 'leaderboard' },
      {
        type: 'note',
        text: 'Its rows are GlassItem\'s, whose menu comes from UI SDK, so Leaderboard needs `@ui-sdk/core` and `@ui-sdk/react`. The install command adds them at the exact version this was built on: UI SDK is in beta and its API may still change.',
      },
      h('Usage'),
      {
        type: 'code',
        title: 'app.tsx',
        code: `import { GlassLeaderboard } from '@/components/liquid-glass/glass-leaderboard'

<GlassLeaderboard
  aria-label="This week"
  podium
  max={5}
  items={[
    { id: 'ana', name: 'Ana Beridze', src: '/people/ana.jpg', score: 980, change: 2 },
    { id: 'mina', name: 'Mina Sato', score: 402, me: true },
  ]}
/>`,
      },
      {
        type: 'p',
        text: 'Give everybody in any order: it sorts them by `score`. The same score is the same place, and the next place is left out: 1, 2, 2, 4. Who has no score yet (`null`) stands last, without a place.',
      },
      {
        type: 'p',
        text: 'With `max` only the first ones are there. Who is `me` stands under them all the same, with the place they have among everybody. `change` is how many places somebody has won or lost since a time you choose.',
      },
      h('Examples'),
      { type: 'demo', id: 'glass-leaderboard-times', title: 'The shortest time is first' },
      {
        type: 'p',
        text: '`goodWhen="down"` puts the lowest first. `format` writes the score: the options of Intl.NumberFormat, or a function of yours. On a step there is room for nine digits on a phone; for more, `format={{ notation: \'compact\' }}` writes 1.2B. `variant="bare"` has no pane, for a GlassCard.',
      },
      h('Languages'),
      {
        type: 'code',
        title: 'app.tsx',
        code: `<GlassLeaderboard
  items={items}
  labels={{
    me: 'Du', place: (n) => \`Platz \${n}\`, up: (n) => \`\${n} gewonnen\`, down: (n) => \`\${n} verloren\`,
    same: 'Gleicher Platz', noScore: 'Noch keine Punkte', empty: 'Noch niemand hat Punkte.',
  }}
/>`,
      },
      h('API reference'),
      {
        type: 'props',
        rows: [
          { name: 'items', type: 'GlassLeaderboardEntry[]', description: 'Everybody. Of each: `id`, `name` and `score` (a number or `null`); `src`, `description`, `change`, `me`; `href` or `onSelect`, and the row can be pressed.' },
          { name: 'podium', type: 'boolean', default: 'false', description: 'The first three stand on steps over the list.' },
          { name: 'max', type: 'number', description: 'Only so many of the first ones, and `me`. Default everybody.' },
          { name: 'goodWhen', type: "'up' | 'down'", default: "'up'", description: 'Which way is ahead: `down` for times and strokes.' },
          { name: 'format', type: 'Intl.NumberFormatOptions | (score) => string', description: 'How a score is written.' },
          { name: 'variant', type: "'panel' | 'bare'", default: "'panel'", description: 'On a GlassPanel of its own, or with nothing under it.' },
          { name: 'size', type: "'sm' | 'md' | 'lg'", default: "'md'", description: 'Rows of 40, 48 or 56 px.' },
          { name: 'labels', type: 'Partial<GlassLeaderboardLabels>', description: 'The words it brings itself.' },
          { name: 'locale', type: 'string', description: 'The language of the numbers. Default the page\'s (`<html lang>`).' },
          { name: 'className', type: 'string', description: 'Its width and margins. By default it is as wide as what it stands in.' },
          { name: '…', type: 'section props', description: 'Every other native prop goes to the `<section>`: `aria-label`, `id`…' },
        ],
      },
      h('Accessibility'),
      {
        type: 'list',
        items: [
          'A list in the order of the places; each says its place, won and lost places are said in words, and so is a score that is not there.',
          'The focus goes along with whoever has it, also onto a step.',
          'With reduced motion nobody travels: who has another place fades in there. Without WebGL2 the panel is a plain frosted one.',
        ],
      },
    ],
  },
```
## item
```ts
{
    name: 'leaderboard',
    title: 'GlassLeaderboard',
    description: 'Outrun: names in the order of their scores, which it puts them in itself, the first three on steps if you like. A new score rolls in and whoever is ahead moves past the others. Needs @ui-sdk/core and @ui-sdk/react.',
    entries: [liquid('glass-leaderboard.tsx')],
    dependencies: ['@ui-sdk/core', '@ui-sdk/react'],
  },
```
## change
```ts
{ kind: 'new', page: 'leaderboard', text: 'Leaderboard: names in the order of their scores, with the first three on steps. A new score rolls in, and whoever is ahead moves past the others.' },
```
## task
Show this week's top five players with a podium, and my own place under them.
## also
ranking|high scores|scoreboard|podium|standings|top players
## skill
| Outrun | Names ranked by their scores, moving past each other | `GlassLeaderboard` | `leaderboard` |
## imports
| `GlassLeaderboard` | `glass-leaderboard` | `items` (`{ id, name, score, src, description, change, me, href, onSelect }`), `podium`, `max`, `goodWhen`, `format`, `variant`, `size`, `labels` |
## agents
- `glass-leaderboard.tsx` (outrun): GlassItem's rows, put in order by `placeAll`. `useOvertaking` remembers where each stood (`Spot`) and sends them from there with `SLIDE`, by their `id`; what is left of a way is reckoned from the animation's progress, since after a change of place the element may be another. Between a step and the list one fades. `held` gives the focus back where a row became a step.
## index
export { GlassLeaderboard, type GlassLeaderboardEntry, type GlassLeaderboardLabels, type GlassLeaderboardProps, type GlassLeaderboardSize } from './glass-leaderboard'
## shared
None. It gives GlassItem a `data-selected` of its own, which that passes on: beside a row with a ground the hairlines go.
## edges
- Data: nobody, one, two, 120, no score, no number, 0 and below, the same score, scores of 9 digits, the longest names, ids with spaces, several who are `me`.
- `max`: none, fewer than three, you among the first, you after them, you gone.
- Moving: a score that changes no place, from the list onto a step, passing, another passing halfway, a list that is wider; the focus along with it; reduced motion.
- Pointer, finger, keyboard; right to left, 320 px, themes, no WebGL2, forced colours, StrictMode: by machine.
- The server: nine scenes, server against browser.
## results
check: PASS (on the joined files). props: PASS. consistent: CONSISTENT. tsc: the known errors of dialog-lab. hooks: PASS. shoot: both demos, 8 of 8. edges: ALL PASS. scenes: ALL PASS; five things taken out one at a time, each failed its own case.
Not tried: Safari, Firefox, a real phone, a screen reader.
