---
slug: tilt-card
title: Tilt Card
name: GlassTiltCard
file: glass-tilt-card.tsx
kind: content
after: flip-card
sdk: none
---
## decided
A card that leans under the pointer. Card lies still; Tilt Card is for the one or the few on a page that may show off.

| Piece | Part |
| --- | --- |
| the card | `GlassCard`: its room and corners are the visitor's `className` |
| the motion, there and back | the engine's `SPRINGS.slide`, on Sortable's `drive` |
| the eye, 4 × the longer side | Flip Card's |
| the glass at rest | `followGlass` of the glass layer |

Open, and decided: the side under the pointer goes down and none comes up, so the card is never larger than its place and widens no page. It is held by its place and not by its leaning edge, which has drawn back and would let go and take hold in turns. No light is drawn: `surface` `hybrid` has the kit's own. The layers that float are moved by a sum in CSS and not by `preserve-3d`, which a glass card's own layers flatten. 10 degrees, at most 20: more and the words on it cannot be read.
## page
```ts
{
    slug: 'tilt-card',
    group: 'components',
    title: 'Tilt Card',
    name: 'GlassTiltCard',
    description: 'A card that leans under the pointer, with layers that float above it.',
    verb: 'Lean',
    signature: 'The side under your hand goes down, and what floats above the card goes along by more.',
    hero: 'glass-tilt-card-basic',
    blocks: [
      {
        type: 'when',
        use: [
          'One card that may show off: a ticket, a cover, a member\'s card.',
          'A few pictures in a row, each a card.',
        ],
        avoid: [
          'Cards that are read or filled in one after the other: a Card that lies still is calmer.',
          'A long list or a table of cards.',
          'To say that something can be pressed: give it a button or a link.',
        ],
      },
      { type: 'install', item: 'tilt-card' },
      h('Usage'),
      {
        type: 'code',
        title: 'app.tsx',
        code: `import { GlassTiltCard, GlassTiltLayer } from '@/components/liquid-glass/glass-tilt-card'

<GlassTiltCard className="w-72 p-5">
  <GlassTiltLayer depth={40}>
    <h3>Night at the opera</h3>
  </GlassTiltLayer>
  <p>Row 4, seat 12</p>
</GlassTiltCard>`,
      },
      {
        type: 'p',
        text: 'It is a GlassCard, and `className` is that card\'s: its size, its room at the edges, its corners. It never stands out of its place as it leans, so it may lie at the edge of the page. A `transform` of yours is lost, for the card writes its own: use `translate`, `rotate` and `scale`, which are left alone.',
      },
      {
        type: 'p',
        text: 'A card that is a link as a whole: put the link round it. The leaning card draws back from the edge of its place, and a link inside it would miss a press there.',
      },
      h('Examples'),
      { type: 'demo', id: 'glass-tilt-card-picture', title: 'Pictures with depth' },
      {
        type: 'p',
        text: 'With `variant="bare"` what you bring is the card, without glass. A layer with a `depth` below 0 lies under the card. Let layers that fill a picture reach a little past its edge, and cut the picture with `overflow-hidden`.',
      },
      h('API reference'),
      {
        type: 'props',
        rows: [
          { name: 'GlassTiltCard tilt', type: 'number', default: '10', description: 'How far it leans at its edge, in degrees, up to 20. `0` holds it still.' },
          { name: 'GlassTiltCard variant', type: "'glass' | 'bare'", default: "'glass'", description: '`glass` is a GlassCard; `bare` takes what you bring as the card.' },
          { name: 'GlassTiltCard className', type: 'string', description: 'On the card: its size, its room at the edges, its corners.' },
          { name: 'GlassTiltLayer depth', type: 'number', default: '24', description: 'How far above the card it floats, in px. Below 0 it lies under it.' },
        ],
      },
      h('Accessibility'),
      {
        type: 'list',
        items: [
          'The lean says nothing and does nothing, so nobody misses anything without it. Buttons, links and fields on the card work as on any other.',
          'A finger that touches the card leans it, and the page still scrolls under it.',
          'With reduced motion the card lies still.',
        ],
      },
    ],
  },
```
## item
```ts
{ name: 'tilt-card', title: 'GlassTiltCard', description: 'Tilt Card: a card that leans under the pointer, with layers that float above it.', entries: [liquid('glass-tilt-card.tsx')] },
```
## change
```ts
{ kind: 'new', page: 'tilt-card', text: 'Tilt Card: a card that leans under the pointer, with layers that float above it.' },
```
## task
Show a concert ticket on a card that leans under the pointer, with its title floating above it.
## also
3d card|tilting card|parallax card|hover tilt|perspective card|holographic card
## skill
| Tilt Card | one card that may show off, leaning under the pointer | `GlassTiltCard` | `tilt-card` |
## imports
| `GlassTiltCard`, `GlassTiltLayer` | `glass-tilt-card` | `tilt`, `variant`; `depth` |
## agents
- `glass-tilt-card.tsx` (tilt-card): the `transform` of the card and `--glass-tilt-x` and `-y` (the sines its layers go by) are written by its `paint`. The pointer is held against the card's place, measured without its transform, never against the card as it leans. It is pushed back and made smaller by as much as its corners would stand out.
## index
export { GlassTiltCard, GlassTiltLayer, type GlassTiltCardProps, type GlassTiltLayerProps } from './glass-tilt-card'
## shared
none
## edges
- Value: `tilt` NaN, below 0, 900, changed while it leans. It has no value and stands in no form; a field and a button on it work.
- Data: empty, a long word, Arabic, a long text, twelve on one page (only the one under the pointer leans).
- Pointer: the corner, the hair between its place and its leaning edge, a pane laid over it, scrolled away from under a mouse at rest, the window losing the focus; a link round the card, pressed at the very corner; a finger that rests, is lifted, and that scrolls the page.
- Keyboard and screen reader: nothing to reach, nothing said; what is on it is as on any card.
- Open and close: does not apply, nothing opens.
- Where it stands: the nine places and eight looks of `edges.cjs`; as wide as the page at 500 and 320 px with 20 degrees, measured on every frame.
- Glass and theme: light, dark, no WebGL2, `bare`; looked at while it leans, in both themes.
- Motion: no jump, reduced motion, also turned on while it leans.
- React and the server: `edges.cjs`; taken away while it leans; id, style, data, class, ref and handlers arrive.
## results
CHECK PASS, CONSISTENT, HOOKS PASS, tsc clean. scenes: ALL PASS (28 lines). edges: ALL PASS. shoot: ALL PASS for both demos, pictures looked at, also leaning to two sides in both themes.
Failed first and then repaired: leaning both ways a wide card stood 15 px above its own height; scrolled away from under a mouse at rest it stayed leaning.
Broken on purpose, and caught: the smaller size of a wide card, its place measured without the lean, the pane over it, scrolled away, the window's focus, `tilt` changed while it leans, reduced motion turned on.
Broken on purpose, and not caught: `pointercancel`. Chromium sends a `pointerleave` right after it, which lets go too.
Not tried, for it cannot be here: Safari, Firefox, a real phone or pen, smoothness on a real screen.
