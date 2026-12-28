---
slug: card-stack
title: Card Stack
name: GlassCardStack
file: glass-card-stack.tsx
kind: content
after: card
sdk: none
---
## decided
Cards in a pile, one read at a time, flicked away by hand. Carousel shows a row side by side; Toast's pile is messages that come by themselves.

| Piece | Part |
| --- | --- |
| a card | `GlassCard`, with its own room and corners |
| the pile: 10 px lower, 5% smaller, two behind the top one | Toast |
| the hand: 8 px before it drags, 120 ms further, 35% and it leaves | Item |
| how far it gives at the end: 24 px | Sortable's band |
| the motion | the engine's `SPRINGS.slide`, on Sortable's `drive` |
| the buttons | `GlassSoftButton` with the chevrons of `Glyph` |
| none | `GlassEmptyState`, small |

Glass on glass: the cards behind are other cards, and their words are out of sight until they come up, so no text is read through another card.
Open, and decided: dragged to either side it goes ON, for a pile is gone through; back is a button or a key, and the card comes in from the side it left by. Which card is on top is remembered by its `key`, not its number. A button that has nothing to do keeps the focus and says so (`aria-disabled`). Before the glass is drawn, and without WebGL2, a card has a line round it, or white ones on each other would look like one.
## page
```ts
{
    slug: 'card-stack',
    group: 'components',
    title: 'Card Stack',
    name: 'GlassCardStack',
    description: 'Cards in a pile, one on top of the other. Flick the top one away to either side and the next comes up from under it.',
    verb: 'Flick',
    signature: 'The top card goes with your hand, and the pile rises as it leaves.',
    hero: 'glass-card-stack-basic',
    blocks: [
      {
        type: 'when',
        use: [
          'A few things that are read one at a time: tips, questions, requests to answer.',
          'Pictures that are leafed through in little room.',
        ],
        avoid: [
          'Things that are compared, or looked for: use a List or a Table, where all are seen.',
          'A row where the next one shows at the side: use Carousel.',
          'Messages that come by themselves: use Toast.',
        ],
      },
      { type: 'install', item: 'card-stack' },
      {
        type: 'note',
        text: 'The empty state stands on the kit\'s button, so Card Stack needs `@ui-sdk/core` and `@ui-sdk/react`. The install command adds them at the exact version this was built on: UI SDK is in beta and its API may still change.',
      },
      h('Usage'),
      {
        type: 'code',
        title: 'app.tsx',
        code: `import { GlassCardStack } from '@/components/liquid-glass/glass-card-stack'

<GlassCardStack aria-label="Tips" className="max-w-72">
  {tips.map((tip) => (
    <article key={tip.id}>
      <h3>{tip.title}</h3>
      <p>{tip.text}</p>
    </article>
  ))}
</GlassCardStack>`,
      },
      {
        type: 'p',
        text: 'Each child is a card. All are as large as the largest of the three that show, so give the pile a height where they differ much. Only those three are in the page, so there may be hundreds: what a visitor writes in a card is yours to keep.',
      },
      h('Examples'),
      { type: 'demo', id: 'glass-card-stack-photos', title: 'Pictures that go round' },
      {
        type: 'p',
        text: 'With `variant="bare"` a child is the whole card, without glass: a picture with corners of its own. With `loop` the first one comes again after the last.',
      },
      { type: 'demo', id: 'glass-card-stack-review', title: 'Answered, and gone' },
      {
        type: 'p',
        text: 'Take a card out of your list and the next one comes up in its place. Give each a `key`: the card on top is remembered by it, also when others come before it.',
      },
      h('API reference'),
      {
        type: 'props',
        rows: [
          { name: 'children', type: 'ReactNode', description: 'The cards, the first one on top. Give each a `key` where they come and go.' },
          { name: 'value', type: 'number', description: 'The card on top, by its place among them, from 0 (yours to keep, with `onValueChange`).' },
          { name: 'defaultValue', type: 'number', default: '0', description: 'The card on top at first.' },
          { name: 'onValueChange', type: '(value: number) => void', description: 'Runs with the place of the card that comes on top. Not when your own list changes.' },
          { name: 'loop', type: 'boolean', default: 'false', description: 'After the last card the first one comes again.' },
          { name: 'variant', type: "'glass' | 'bare'", default: "'glass'", description: '`glass` lays each child on a GlassCard; `bare` takes it as it is.' },
          { name: 'controls', type: 'boolean', default: 'true', description: 'The two buttons and how far one is. Without them the pile itself is the stop for Tab.' },
          { name: 'previousLabel', type: 'string', default: "'Previous card'", description: 'The name of the button back.' },
          { name: 'nextLabel', type: 'string', default: "'Next card'", description: 'The name of the button on.' },
          { name: 'countLabel', type: '(card, count) => string', description: 'How far one is, for the eye and for a screen reader. "2 of 5" by default.' },
          { name: 'empty', type: 'ReactNode', default: "'Nothing here'", description: 'What stands there when there are no cards.' },
          { name: 'cardClassName', type: 'string', description: 'On each GlassCard: its room at the edges, its corners.' },
          { name: 'className', type: 'string', description: 'On the pile: its size.' },
        ],
      },
      h('Accessibility'),
      {
        type: 'list',
        items: [
          'Everything the hand does the buttons and the keys do too: the arrow keys, Home and End. In a right-to-left page the arrows turn round.',
          'Only the top card can be reached. If the focus is in a card that goes, it moves to the one that comes.',
          'How far one is ("2 of 5") is announced when it changes. Give the pile an `aria-label`.',
          'Escape in the middle of a drag lays the card back.',
          'With reduced motion the cards fade and nothing travels.',
        ],
      },
    ],
  },
```
## item
```ts
{ name: 'card-stack', title: 'GlassCardStack', description: 'Flick: cards in a pile, one on top of the other, flicked away to either side by hand, by buttons or by the arrow keys.', entries: [liquid('glass-card-stack.tsx')], dependencies: ['@ui-sdk/core'] },
```
## change
```ts
{ kind: 'new', page: 'card-stack', text: 'Card Stack: cards in a pile. Flick the top one away and the next comes up from under it.' },
```
## task
Show today's tips as a pile of cards that people flick through.
## also
swipe cards|swipeable cards|card deck|pile of cards|stacked cards|flashcards
## skill
| Flick | things read one at a time, flicked away | `GlassCardStack` | `card-stack` |
## imports
| `GlassCardStack` | `glass-card-stack` | `value`, `defaultValue`, `onValueChange`, `loop`, `variant`, `controls`, `cardClassName` |
## agents
- `glass-card-stack.tsx` (flick): its pile is Toast's, its hand Item's, its band Sortable's: change them there first. The card on top is kept by its key; a list that changes is no `onValueChange`. Only three cards and those on their way out are in the page. The styles `translate`, `scale`, `opacity` and `z-index` of a card are written by its `paint`, never by a class. It is drawn past its place by padding with a negative margin and `overflow-x: clip`, so the page gets no wider.
## index
export { GlassCardStack, type GlassCardStackProps } from './glass-card-stack'
## shared
`layerOf` of `glass-sortable.ts` is exported: what an element stands in that lies over the page.
## edges
- Pointer: dragged to both sides, slowly and not far, a flick, up and down, past the end, Escape in the middle, taken away while held, the click that ends a drag, Enter right after one: tested. A finger, also right to left, and the page that scrolls under it (the browser's own pointercancel).
- Keyboard: arrows, Home, End, at both ends, right to left, in a field (left to it), without the buttons; the focus goes along to the card that comes, also when the one it was in is taken out (from the last one to the whole), also from a button that goes, and stays on a button that is off.
- Values: past both ends, a fraction, NaN; a parent that refuses and one that is 80 ms late: a drag, five quick keys, four quick clicks, two back, refused and asked again.
- What opens out of a card: a dialog and a popover keep their arrow keys, their drags and their text.
- The page: the pile moved beside something without a new size, a neighbour on its right, the second slide of a scroller; the room for the flight is there only while something moves.
- Data: none, one, two, three, five, a thousand; round and not; one more before, one taken away on top, all taken, and back; long words, a long text and Arabic.
- In a form: its buttons send nothing, text in a field can be marked.
- Where it stands: the nine places and eight looks of `edges.cjs`; a dialog (Escape gives up the drag first); a light panel at 500 and 320 px, measured on every frame; a phone.
- Glass and theme: light, dark, no WebGL2, `bare`; looked at in the middle of its way.
- Motion: three on and one back in a breath, with glass and without, reduced motion (nothing travels).
- React and the server: `edges.cjs`; id, style, data and class arrive.
## results
CHECK PASS, CONSISTENT, HOOKS PASS, tsc clean. scenes: ALL PASS (84 lines). edges: ALL PASS. shoot: ALL PASS for the three demos, pictures looked at, also with a card on its way in both themes.
Failed first and then repaired: no drag began at all, for the pile's own "no drag" for a drawer counted as its content's; white cards on each other were one white block before the glass is drawn; the caption of a picture was too pale.
Broken on purpose, and caught: the focus that goes along, Escape in a drag, the room beside the pile, Enter after a drag.
Broken on purpose, and not caught: the guard on the click that ends a drag. Chromium already gives that click to the pile and not to the button under it; the guard stays for browsers that do not.
Not tried, for it cannot be here: Safari, Firefox, a real phone, a real screen reader, smoothness on a real screen.
