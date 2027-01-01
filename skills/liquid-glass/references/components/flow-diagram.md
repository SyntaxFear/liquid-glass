<!-- Generated from src/docs/content.ts by scripts/ai-files.ts. Do not edit by hand. -->

# GlassFlowDiagram

> Steps, the ways between them and the questions where they part, in a drawing that places itself. Clear glass lies over the step you read, and its ways turn blue.

```tsx
import { GlassFlowDiagram, type GlassFlowNode } from '@/components/liquid-glass/glass-flow-diagram'

const steps: GlassFlowNode[] = [
  { id: 'ask', label: 'A guest asks', description: 'By letter, by phone or on the site.' },
  { id: 'free', label: 'Room free?', description: 'The calendar knows.' },
  { id: 'offer', label: 'Send an offer', description: 'With the price of every night, good for two days.' },
  { id: 'other', label: 'Offer other nights', description: 'The three nearest that are free.' },
  { id: 'answer', label: 'Accepted?', description: 'No answer in two days is a no.' },
  { id: 'booked', label: 'Booked', tone: 'green', description: 'The key is theirs from three o’clock on.' },
  { id: 'thanks', label: 'A kind goodbye', description: 'And a word on the next season.' },
]

const ways = [
  { from: 'ask', to: 'free' },
  { from: 'free', to: 'offer', label: 'Yes' },
  { from: 'free', to: 'other', label: 'No' },
  { from: 'other', to: 'free', label: 'Try these' },
  { from: 'offer', to: 'answer' },
  { from: 'answer', to: 'booked', label: 'Yes' },
  { from: 'answer', to: 'thanks', label: 'No' },
]

// Point at a step or tap it: clear glass lies over it, the ways to it and from it turn blue, and beside it
// stands what is said of it. Tab reaches the drawing, and the arrow keys go from step to step.
export default function Demo() {
  return (
    <div className="w-full max-w-lg">
      <GlassFlowDiagram aria-label="How a room is booked" nodes={steps} data={ways} />
    </div>
  )
}
```

**Use it for**

- How something goes, with questions on the way: a booking, an order, a repair.
- Three to twenty steps, with short names.

**Not for**

- One step after the other, and no question: use Stepper, or Timeline where they have dates.
- How much goes where: use Sankey Chart.
- Who reports to whom: use Org Chart.

```bash
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/flow-diagram.json
```

## Usage

```tsx
import { GlassFlowDiagram } from '@/components/liquid-glass/glass-flow-diagram'

<GlassFlowDiagram
  aria-label="An order"
  data={[
    { from: 'Order', to: 'In stock?' },
    { from: 'In stock?', to: 'Pack', label: 'Yes' },
    { from: 'In stock?', to: 'Reorder', label: 'No' },
    { from: 'Reorder', to: 'In stock?' },
  ]}
/>
```

The steps are found in the ways by their names. Each stands after the last one that leads to it, and a way that leads back goes round the outside. What nothing leads to, and what leads nowhere, has round ends; a step with several named ways has the mark of a question. Needs UI SDK's packages (`@ui-sdk/core` and `@ui-sdk/react`).

## Examples

### In the direction of reading

```tsx
import { GlassFlowDiagram } from '@/components/liquid-glass/glass-flow-diagram'
import { Glyph } from '@/components/liquid-glass/glass-parts'

const steps = [
  { id: 'Write', icon: <Glyph name="pencil" /> },
  { id: 'Read again', icon: <Glyph name="search" /> },
  { id: 'Print', icon: <Glyph name="file" /> },
  { id: 'Pictures', icon: <Glyph name="upload" /> },
  { id: 'Post', icon: <Glyph name="check" />, tone: 'green' as const },
]

// It runs in the direction of reading. Where that is too long for its place it scrolls sideways, and the
// arrow keys take it along.
export default function Demo() {
  return (
    <GlassFlowDiagram
      aria-label="How a letter goes out"
      orientation="horizontal"
      nodes={steps}
      data={[
        { from: 'Write', to: 'Read again' },
        { from: 'Pictures', to: 'Print' },
        { from: 'Read again', to: 'Write', label: 'A mistake' },
        { from: 'Read again', to: 'Print', label: 'Good' },
        { from: 'Print', to: 'Post' },
      ]}
    />
  )
}
```

With `orientation="horizontal"` it runs across. Steps get narrower with their place; where they cannot any more it scrolls sideways, and the arrow keys take it along. Icons and colours go in `nodes`.

## API reference

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `data` | `{ from, to, label? }[]` | — | The ways. `label` is the answer a way stands for. Several between the same two steps are one line with all their words. |
| `nodes` | `{ id, label?, description?, icon?, kind?, tone? }[]` | — | More about the steps: another name to show, words for the pane, an icon, a colour (`neutral`, `blue`, `green`, `orange`, `red`). `kind` is `step`, `end` or `choice` where its ways do not say so. Their order here says which stands first where no other has fewer crossings. |
| `orientation` | `'vertical' \| 'horizontal'` | `'vertical'` | Which way it runs. Horizontal is the direction of reading. |
| `stepLabel` | `string` | `'Step'` | Over the steps in the table for screen readers. `leadsToLabel` (`Leads to`) and `descriptionLabel` (`Description`) are the other two. |
| `empty` | `ReactNode` | `'Nothing here'` | What is said when there are no steps. |
| `active` | `string \| null` | — | The step that is read, by its name (or `id`). `defaultActive` for the first one, `onActiveChange` to know. What your page puts there stays until it says something else; what was read with the pointer or the keys is `null` again at a press elsewhere. |
| `className` | `string` | — | On the whole: its width. |

## Accessibility

- It brings every step with what it leads to as a table for screen readers. Give it an `aria-label`: it names the table and the drawing.
- It is one stop for Tab and is read as a slider: the arrow keys go from step to step, row by row, Home and End to the first and the last, and Escape puts the glass away.
- On a touch screen a tap reads and stays; a finger that goes up or down scrolls the page, and sideways the drawing where it is wider than its place.
- On a page that is read from right to left it is turned round.
- With reduced motion the ways fade in and the glass is on each step at once. Without WebGL2 the lens is a plain ring, and the pane beside it a frosted one.

Source: https://liquidglasskit.vercel.app/docs/flow-diagram
