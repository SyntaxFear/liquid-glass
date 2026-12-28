---
slug: flow-diagram
title: Flow Diagram
name: GlassFlowDiagram
file: glass-flow-diagram.tsx
kind: lists
after: sankey-chart
sdk: ScrollArea
---
## decided
How something goes: steps, the ways between them, and the questions where they part. Stepper and Timeline are one line; here ways split, come together and lead back, and the drawing places itself. No amounts: that is Sankey Chart.

| Piece | Part |
| --- | --- |
| a step | `PLATE` with the page's `INK`, `TONE`'s wash for a colour |
| rows, the order with few crossings, places | `glass-graph.ts`, Sankey Chart's, with one more function (`align`) |
| the lens, the pane, pointer, finger, keys | Chart's `ReadingGlass` and `useReading` |
| going over to other steps | Chart's `useMoves`; coming in: `DRAW`, from the first step on |
| the box that scrolls sideways | `GlassScrollArea` |
| the empty state, the table | `GlassEmptyState`, Chart's `Sheet` |

Glass: the lens and the pane, only while a step is read. The steps are plain, for there are many.
Open, and decided: the steps are found in `data`, as Sankey Chart finds its own, and `nodes` says more of them: the same two props. They stand in a CSS grid whose places are whole numbers, so the server sends them where they belong and nothing jumps; only the ways need a script, for they are measured. A question has a small diamond before its words and not the shape of one, for words fit in no diamond. Every way is a curve from row to row (two straight ones beside each other in one gap would look like one), and one that leads back is straight with round turns, round the outside. `description` is on the pane and in the table, so the steps stay short. Nothing can be dragged: it is a drawing and no editor.
## page
```ts
{
    slug: 'flow-diagram',
    group: 'components',
    title: 'Flow Diagram',
    name: 'GlassFlowDiagram',
    description: 'Steps, the ways between them and the questions where they part, in a drawing that places itself. Clear glass lies over the step you read, and its ways turn blue.',
    verb: 'Route',
    signature: 'The ways draw themselves from the first step on, and those of the step you read turn blue.',
    hero: 'glass-flow-diagram-basic',
    blocks: [
      {
        type: 'when',
        use: [
          'How something goes, with questions on the way: a booking, an order, a repair.',
          'Three to twenty steps, with short names.',
        ],
        avoid: [
          'One step after the other, and no question: use Stepper, or Timeline where they have dates.',
          'How much goes where: use Sankey Chart.',
          'Who reports to whom: use Org Chart.',
        ],
      },
      { type: 'install', item: 'flow-diagram' },
      h('Usage'),
      {
        type: 'code',
        title: 'app.tsx',
        code: `import { GlassFlowDiagram } from '@/components/liquid-glass/glass-flow-diagram'

<GlassFlowDiagram
  aria-label="An order"
  data={[
    { from: 'Order', to: 'In stock?' },
    { from: 'In stock?', to: 'Pack', label: 'Yes' },
    { from: 'In stock?', to: 'Reorder', label: 'No' },
    { from: 'Reorder', to: 'In stock?' },
  ]}
/>`,
      },
      {
        type: 'p',
        text: 'The steps are found in the ways by their names. Each stands after the last one that leads to it, and a way that leads back goes round the outside. What nothing leads to, and what leads nowhere, has round ends; a step with several named ways has the mark of a question. Needs UI SDK\'s packages (`@ui-sdk/core` and `@ui-sdk/react`).',
      },
      h('Examples'),
      { type: 'demo', id: 'glass-flow-diagram-horizontal', title: 'In the direction of reading' },
      {
        type: 'p',
        text: 'With `orientation="horizontal"` it runs across. Steps get narrower with their place; where they cannot any more it scrolls sideways, and the arrow keys take it along. Icons and colours go in `nodes`.',
      },
      h('API reference'),
      {
        type: 'props',
        rows: [
          { name: 'data', type: '{ from, to, label? }[]', description: 'The ways. `label` is the answer a way stands for. Several between the same two steps are one line with all their words.' },
          { name: 'nodes', type: '{ id, label?, description?, icon?, kind?, tone? }[]', description: 'More about the steps: another name to show, words for the pane, an icon, a colour (`neutral`, `blue`, `green`, `orange`, `red`). `kind` is `step`, `end` or `choice` where its ways do not say so. Their order here says which stands first where no other has fewer crossings.' },
          { name: 'orientation', type: "'vertical' | 'horizontal'", default: "'vertical'", description: 'Which way it runs. Horizontal is the direction of reading.' },
          { name: 'stepLabel', type: 'string', default: "'Step'", description: 'Over the steps in the table for screen readers. `leadsToLabel` (`Leads to`) and `descriptionLabel` (`Description`) are the other two.' },
          { name: 'empty', type: 'ReactNode', default: "'Nothing here'", description: 'What is said when there are no steps.' },
          { name: 'active', type: 'string | null', description: 'The step that is read, by its name (or `id`). `defaultActive` for the first one, `onActiveChange` to know.' },
          { name: 'className', type: 'string', description: 'On the whole: its width.' },
        ],
      },
      h('Accessibility'),
      {
        type: 'list',
        items: [
          'It brings every step with what it leads to as a table for screen readers. Give it an `aria-label`: it names the table and the drawing.',
          'It is one stop for Tab and is read as a slider: the arrow keys go from step to step, row by row, Home and End to the first and the last, and Escape puts the glass away.',
          'On a touch screen a tap reads and stays; a finger that goes up or down scrolls the page, and sideways the drawing where it is wider than its place.',
          'On a page that is read from right to left it is turned round.',
          'With reduced motion the ways fade in and the glass is on each step at once. Without WebGL2 the lens is a plain ring, and the pane beside it a frosted one.',
        ],
      },
    ],
  },
```
## item
```ts
{ name: 'flow-diagram', title: 'GlassFlowDiagram', description: 'Route: steps, the ways between them and the questions where they part, in a drawing that places itself, read with a pane of clear glass. Needs @ui-sdk/core and @ui-sdk/react.', entries: [liquid('glass-flow-diagram.tsx')], dependencies: ['@ui-sdk/core'] },
```
## change
```ts
{ kind: 'new', page: 'flow-diagram', text: 'Flow Diagram: steps, ways and questions in a drawing that places itself, downwards or across.' },
```
## task
Draw how an order goes from the click to the parcel, with the question whether it is in stock, as a flow diagram.
## also
flowchart|flow chart|process diagram|decision tree|workflow
## skill
| Route | steps with questions, and the ways between them | `GlassFlowDiagram` | `flow-diagram` |
## imports
| `GlassFlowDiagram` | `glass-flow-diagram` | `data`, `nodes`, `orientation`, `leadsToLabel`, `active`, `empty` |
## agents
- `glass-flow-diagram.tsx` (route): steps are plates in a CSS grid and are there without a script; the ways are SVG, measured from what the grid has made. Places are whole numbers from `align` in `glass-graph.ts` (a step is `SIZE` of them, a way that goes by is one). The lens is Chart's: change it there. It lies over the box that scrolls and not in it, or its pane would be cut; `where` adds how far the box has gone. `useMoves` moves steps and ways on one spring, so a way ends at its step in every frame: do not give the steps a transition of their own. `useRide` keeps the lens on a step that is itself on its way. Words cut the lines with a mask, and the heads are drawn past it.
## index
export { GlassFlowDiagram, type GlassFlowDiagramProps, type GlassFlowNode, type GlassFlowWay } from './glass-flow-diagram'
## shared
- `glass-chart.tsx`: `level?: boolean` of `ReadingGlass`, as in Sankey Chart's handoff. Nothing else of its own.
- `glass-chart.tsx`: a new `useRide`, which keeps a lens on a thing that is itself on its way. Nothing else changes.
## edges
- The value: `active` refused, 80 ms late, a name that is not there, given at first: tested.
- Data: none, one step alone, a circle, to itself, there and back, two circles, a leap over rows, many to one, all to all, two ways between the same two, no names, `__proto__`, a node said twice, a chain of a thousand, changed and emptied while it is read, long German, English and Arabic words, an emoji: tested, each for nothing lying on anything and no way through a step.
- In a form: does not apply, it sets nothing.
- Pointer and finger: mouse, tap, a touch elsewhere, a drawing that is scrolled while it is read: tested. A pen: not tried.
- Keyboard and screen reader: every key, Escape, Tab, what is said, the table, the drawing going along with the keys: tested.
- Open and close: the glass alone.
- Where it stands: `edges.cjs`; 700, 390 and 320 px, right to left: tested.
- Glass and theme: light, dark, no WebGL2, with the lens on a step: pictures.
- Motion: sampled on its way, turned round half way, at once with reduced motion.
- React and the server: `edges.cjs`.
## results
CHECK PASS, CONSISTENT, HOOKS PASS, tsc clean but for dialog-lab. scenes, edges and shoot of both demos: ALL PASS, pictures looked at.
Eleven breaks put in on purpose; ten made lines fail, and the one that was not seen (a step that leads to itself) has a line of its own now.
A drawing of many steps with many ways back is crossed by its own ways: they never run through a step, but may cross each other and a word.
Not tried, for it cannot be here: Safari, Firefox, a real phone, a real screen reader, smoothness on a real screen.
