---
slug: spotlight-card
title: Spotlight Card
name: GlassSpotlightCard
file: glass-spotlight-card.tsx
kind: content
after: tilt-card
sdk: none
---
## decided
A card, and a group of them, with a soft light where the pointer is. Card lies still and answers nothing.

| Piece | Part |
| --- | --- |
| the card, plain | `GlassPanel` |
| the card over a picture | `GlassCard` with `SURFACE_CARD`; the names of the two variants are Choice Card's |
| the light | the hover fill of a row, `bg-current/10`, through a round mask |
| its coming and going | `EASE`'s 250 ms on `opacity` |

Open, and decided: AGENTS.md says that a component never draws a light of its own. This is none of the glass's: it is the kit's hover fill gathered round the pointer, in the colour of the words, so on a light page it is a shade. The glass keeps the engine's light. The mask is a radial gradient (`kit-ok`), for a round fill with a hard edge would be a disc. In a group there is one light: it shows on every card within reach, also from the gap between two. The card under the pointer has no spring and no lag: what lags behind the pointer reads as slow.
## page
```ts
{
    slug: 'spotlight-card',
    group: 'components',
    title: 'Spotlight Card',
    name: 'GlassSpotlightCard',
    description: 'A card with a soft light where the pointer is. In a group one light goes over all of them.',
    verb: 'Spotlight',
    signature: 'The light goes from card to card with the pointer, and the edges near it show first.',
    hero: 'glass-spotlight-card-basic',
    blocks: [
      {
        type: 'when',
        use: [
          'A few cards side by side that say what a thing can do.',
          'One card that is meant before the others: a price, an offer.',
        ],
        avoid: [
          'Cards one chooses from: use Choice Card, which says what is chosen.',
          'Rows of a list or a table: they have a fill of their own under the pointer.',
          'To say something: on a phone and with the keys the light is not seen.',
        ],
      },
      { type: 'install', item: 'spotlight-card' },
      h('Usage'),
      {
        type: 'code',
        title: 'app.tsx',
        code: `import { GlassSpotlightCard, GlassSpotlightGroup } from '@/components/liquid-glass/glass-spotlight-card'

<GlassSpotlightGroup className="grid grid-cols-2 gap-3">
  <GlassSpotlightCard className="p-5">Everywhere</GlassSpotlightCard>
  <GlassSpotlightCard className="p-5">Locked</GlassSpotlightCard>
</GlassSpotlightGroup>`,
      },
      {
        type: 'p',
        text: 'The group is a plain element: how the cards stand is yours, and there may be anything between them. A card needs no group, and then has a light of its own. The light is in the colour of the words, a shade on a light page and a shine on a dark one.',
      },
      h('Examples'),
      { type: 'demo', id: 'glass-spotlight-card-glass', title: 'One card over a picture' },
      {
        type: 'p',
        text: 'With `variant="glass"` the card is a GlassCard. `reach` says how far the light goes from the pointer.',
      },
      h('API reference'),
      {
        type: 'props',
        rows: [
          { name: 'GlassSpotlightCard variant', type: "'plain' | 'glass'", default: "'plain'", description: '`plain` is a GlassPanel; `glass` is a GlassCard, for a card over a picture.' },
          { name: 'GlassSpotlightCard reach', type: 'number', default: '240', description: 'How far the light reaches from the pointer, in px. By default the group\'s.' },
          { name: 'GlassSpotlightCard className', type: 'string', description: 'On the card: its size, its room at the edges, its corners.' },
          { name: 'GlassSpotlightGroup reach', type: 'number', default: '240', description: 'The same for all cards in it.' },
          { name: 'GlassSpotlightGroup className', type: 'string', description: 'On the group: how the cards stand.' },
        ],
      },
      h('Accessibility'),
      {
        type: 'list',
        items: [
          'The light says nothing, so nobody misses anything without it, and a screen reader does not hear of it.',
          'A finger has it as long as it touches.',
          'With reduced motion nothing goes along with the pointer: the card under it has a fill, evenly.',
          'In forced colours there is none.',
        ],
      },
    ],
  },
```
## item
```ts
{ name: 'spotlight-card', title: 'GlassSpotlightCard', description: 'Spotlight Card: a card, or a group of them, with a soft light where the pointer is.', entries: [liquid('glass-spotlight-card.tsx')] },
```
## change
```ts
{ kind: 'new', page: 'spotlight-card', text: 'Spotlight Card: a soft light where the pointer is, one for a whole group of cards.' },
```
## task
Show four features side by side, with one soft light that follows the pointer across the cards.
## also
glow card|hover glow|cursor light|mouse follow card|magic card|feature cards
## skill
| Spotlight Card | a few feature cards with one light under the pointer | `GlassSpotlightCard` in a `GlassSpotlightGroup` | `spotlight-card` |
## imports
| `GlassSpotlightCard`, `GlassSpotlightGroup` | `glass-spotlight-card` | `variant`, `reach` |
## agents
- `glass-spotlight-card.tsx` (spotlight-card): not a light of the glass but the hover fill (`bg-current/10`) through a round mask, so it keeps the rule that no component draws a light. Its place is written on its two panes and never on the card, or everything in the card is styled anew at each move. All cards are read first and written after.
## index
export { GlassSpotlightCard, GlassSpotlightGroup, type GlassSpotlightCardProps, type GlassSpotlightGroupProps } from './glass-spotlight-card'
## shared
`AGENTS.md`, the rule on the light of a press. From: `A new component says what it is and never draws a light of its own.` To: `A new component says what it is and never draws a light of its own (Spotlight Card draws none either: its fill is the hover of a row, gathered round the pointer).` Why: both judges hold it to be within the rule, and whoever reads the rule next would ask again. Not made here; it changes no code.
## edges
- Value: `reach` NaN, below 0, changed; it has no value and stands in no form. A field and a button on it work, and the light is in nobody's way.
- Data: empty card and empty group, a long word, Arabic, a long text; twelve in a group; cards that go and come; 300 cards, a move measured.
- Pointer: in the middle, near the edge, in the gap, left, scrolled a little and away under a mouse at rest, the window losing the focus; a finger, as long as it touches.
- Keyboard and screen reader: nothing to reach, nothing said.
- Open and close: does not apply, nothing opens.
- Where it stands: the nine places and eight looks of `edges.cjs`; at half its size.
- Glass and theme: light, dark, both variants, no WebGL2, forced colours; looked at while it is lit.
- Motion: it fades in and out; reduced motion: evenly, and on the card under the pointer alone.
- React and the server: `edges.cjs`; drawn anew while it is lit, another variant, taken away and put back; id, style, data, class, ref and handlers arrive.
## results
CHECK PASS, CONSISTENT, HOOKS PASS, tsc clean. scenes: ALL PASS (23 lines). edges: ALL PASS. shoot: ALL PASS for both demos, pictures looked at, also lit in both themes. 300 cards in a group: 1.8 to 2.9 ms a move on this machine, layout and styles included.
Failed first and then repaired: written on the card its place was inherited by all that is in it (7.5 ms a move with 300 cards); a card made of glass while it is on the page had no light any more.
Broken on purpose, and caught: another variant, the scale, the scroll, the window's focus, reduced motion, the panes in the way of a press.
Broken on purpose, and not caught: `pointerup` of a finger (Chromium sends `pointerleave` right after it), and a card that goes staying in the group's map, which nobody would see.
Not tried, for it cannot be here: Safari, Firefox, a real phone or pen, smoothness on a real screen.
