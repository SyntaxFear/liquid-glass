---
slug: flip-card
title: Flip Card
name: GlassFlipCard
file: glass-flip-card.tsx
kind: content
after: card
sdk: none
---
## decided
A card with something on its back. Card shows all it has; Collapsible opens below; Flip Card shows one of two sides in the same place.

| Piece | Part |
| --- | --- |
| the card | one `GlassCard`: its room and corners are the visitor's `className` |
| the button | `GlassSoftButton`, `iconOnly`, with `rotate` of `Glyph` |
| the motion | the engine's `SPRINGS.slide`, on Sortable's `drive` |
| the glass at rest | `followGlass` of the glass layer |
| the focus ring of the unseen button | the kit's ring, round the card |

Open, and decided: one pane of glass and not two, with what lies on it changed at the edge, where nothing can be seen. It turns away from the eye and never towards it, so it is never larger than its place and widens no page. A press anywhere turns it, but not on what has a press of its own, nor when words are marked. One button for both sides, so the focus stays; it comes before the sides, so a screen reader reads on into the one that came up. Both sides are in the page, so a form sends both; a field that is missing on the side that is away turns the card to it.
## page
```ts
{
    slug: 'flip-card',
    group: 'components',
    title: 'Flip Card',
    name: 'GlassFlipCard',
    description: 'A card with two sides. Press it and it turns over, in the place it has.',
    verb: 'Turn over',
    signature: 'The whole pane turns to its edge, and comes round with the other side on it.',
    hero: 'glass-flip-card-basic',
    blocks: [
      {
        type: 'when',
        use: [
          'A question and its answer, a word and its meaning.',
          'A widget with its settings on the back.',
          'A picture with what there is to say about it.',
        ],
        avoid: [
          'What everybody has to read: put it on a Card, where it is seen at once.',
          'Two views that are compared or changed often: use Tabs.',
          'More than two sides: use Card Stack.',
        ],
      },
      { type: 'install', item: 'flip-card' },
      h('Usage'),
      {
        type: 'code',
        title: 'app.tsx',
        code: `import { GlassFlipCard } from '@/components/liquid-glass/glass-flip-card'

<GlassFlipCard
  aria-label="Porto"
  className="h-56 w-72 p-5"
  front={<h3 className="pe-8">Porto</h3>}
  back={<p className="pe-8">Three nights, two trains, one long lunch.</p>}
/>`,
      },
      {
        type: 'p',
        text: 'Both sides lie in the same box, which is as large as the larger one, so nothing around the card moves. `className` is the card\'s: its size, its room at the edges, its corners. Leave room for the button in the corner: `pe-8` on a title. A `transform` of yours is lost, for the card writes its own: use `translate`, `rotate` and `scale`, which are left alone.',
      },
      h('Examples'),
      { type: 'demo', id: 'glass-flip-card-actions', title: 'Settings on the back' },
      {
        type: 'p',
        text: 'Links, buttons and fields on a card keep their own press. Where a side is full of them, take the press off the card with `pressable={false}` and let the button turn it.',
      },
      { type: 'demo', id: 'glass-flip-card-pictures', title: 'Pictures' },
      {
        type: 'p',
        text: 'With `variant="bare"` each side is a whole card of its own, without glass. With `controls={false}` the button is out of sight; Tab still reaches it, and the ring is then round the card.',
      },
      h('API reference'),
      {
        type: 'props',
        rows: [
          { name: 'front', type: 'ReactNode', description: 'What is on the side one sees first.' },
          { name: 'back', type: 'ReactNode', description: 'What is on the other side.' },
          { name: 'flipped', type: 'boolean', description: 'Whether the back is up (yours to keep, with `onFlippedChange`).' },
          { name: 'defaultFlipped', type: 'boolean', default: 'false', description: 'Whether the back is up at first.' },
          { name: 'onFlippedChange', type: '(flipped: boolean) => void', description: 'Runs with the side that comes up: `true` for the back.' },
          { name: 'pressable', type: 'boolean', default: 'true', description: 'A press anywhere on the card turns it. Without it only the button does.' },
          { name: 'controls', type: 'boolean', default: 'true', description: 'The button in the corner. Without it there is one for the keys and a screen reader, out of sight, as long as the card is `pressable`.' },
          { name: 'variant', type: "'glass' | 'bare'", default: "'glass'", description: '`glass` lays both sides on one GlassCard; `bare` takes each as it is.' },
          { name: 'toggleLabel', type: 'string', default: "'Turn over'", description: 'The name of the button.' },
          { name: 'className', type: 'string', description: 'On the card: its size, its room at the edges, its corners.' },
        ],
      },
      h('Accessibility'),
      {
        type: 'list',
        items: [
          'The button does all that a press on the card does, with Enter or Space, and says whether the card is turned. The focus stays on it.',
          'The side that is away can be neither reached with Tab nor read. If the focus was in it, it moves to the button.',
          'In a form both sides are sent. If a field that must be filled in is on the side that is away, the card turns to it.',
          'Give the card an `aria-label`.',
          'With reduced motion nothing turns: the other side fades in.',
        ],
      },
    ],
  },
```
## item
```ts
{ name: 'flip-card', title: 'GlassFlipCard', description: 'Flip Card: a card with two sides that turns over in its place, by a press, a button or the keys.', entries: [liquid('glass-flip-card.tsx')] },
```
## change
```ts
{ kind: 'new', page: 'flip-card', text: 'Flip Card: a card with two sides. Press it and it turns over in its place.' },
```
## task
Show the word of the day on a card that turns over to its meaning.
## also
flip cards|flashcard|flash card|two-sided card|double-sided card|card flip|turn over card
## skill
| Flip Card | a card with something on its back | `GlassFlipCard` | `flip-card` |
## imports
| `GlassFlipCard` | `glass-flip-card` | `front`, `back`, `flipped`, `defaultFlipped`, `onFlippedChange`, `pressable`, `controls`, `variant` |
## agents
- `glass-flip-card.tsx` (flip-card): one pane of glass, and never one for each side. The `transform` of the card and the `visibility` of its sides are written by its `paint`, never by a class. It is pushed back by as much as its near edge would come forward, so it is never larger than its place. A press on something with a press of its own, or one that marks words, does not turn it.
## index
export { GlassFlipCard, type GlassFlipCardProps } from './glass-flip-card'
## shared
none
## edges
- Pointer: a press on the card, on a link, a field and a button in it, a slider let go over it, words marked, a finger at 320 px, a click that no pointer made (voice control).
- Keyboard: Enter, Space, Tab past the side that is away; the focus stays on the button, and comes to it from a side that goes.
- Values: controlled, uncontrolled, the back at first, turned from outside (nothing is told); a parent that refuses, and one that is 80 ms late, pressed twice and five times in a breath.
- Data: nothing on either side, one very long word, Arabic, a long text; twelve on one page.
- In a form: the button sends nothing, both sides are sent, a missing field on the side that is away, a fieldset that is off.
- Where it stands: the nine places and eight looks of `edges.cjs`; a dialog that is closed in the middle of a turn.
- Glass and theme: light, dark, no WebGL2, `bare`; one canvas for both sides; looked at in the middle of its way.
- Motion: the width of card and page on every frame, turned back on its way without a jump, seven presses in a breath, right to left, reduced motion (nothing turns).
- React and the server: `edges.cjs`; id, style, data and class arrive.
## results
CHECK PASS, CONSISTENT, HOOKS PASS, tsc clean. scenes: ALL PASS (33 lines). edges: ALL PASS. shoot: ALL PASS for the three demos, pictures looked at, also with a card on its way in both themes and with the back up.
Failed first and then repaired: a click that no pointer made was taken for a part of the last press on a field; the names on the pictures had too little contrast.
Broken on purpose, and caught: the focus that goes to the button, the push back that keeps it in its place, two presses before a late parent answers, marked words, the missing field, the fieldset that is off, `inert`.
Broken on purpose, and not caught: the guard on a slider that is let go over the card. Chromium gives that click to the slider; the guard stays for browsers that do not.
Not tried, for it cannot be here: Safari, Firefox, a real phone, a real screen reader, smoothness on a real screen.
