---
slug: hotspot
title: Hotspot
name: GlassHotspot
file: glass-hotspot.tsx
kind: overlays
after: hover-card
sdk: Popover
---
## decided
It says what is where on a picture. Popover's button becomes its card, and would cover the very thing it is about; so here the button stays a point, and the card stands beside it.

| Piece | Part |
| --- | --- |
| the point | GlassButton `sm`, square, that does not leave its place |
| the plus that turns to a cross | Glyph, with the kit's `TURNS` |
| the card, how it comes and goes | GlassCard with `SURFACE_CARD`, and `POP`, as Popconfirm's |
| its title, words, close | Popover's own parts |
| a long story | scrolls, with GlassScrollBar |

Left open and decided: `x` and `y` are per cent of the box from its left, also on a page from right to left, since a picture is not turned round. A point at the edge keeps itself whole inside. The ring goes out until it was opened once, not at all where it is off, and not in step with the others. Without children it is a plain button. The points of one picture are a named group; one card at a time is what UI SDK does by itself. No numbers of its own: `mark` takes them.
## page
```ts
{
    slug: 'hotspot',
    group: 'components',
    title: 'Hotspot',
    name: 'GlassHotspot',
    description: 'A point on a picture that says more: a small button of glass right on the thing it is about, and a card beside it when it is pressed.',
    verb: 'Pinpoint',
    signature: 'A small bead of glass on the picture, a ring going out from it, and a card at its side.',
    hero: 'glass-hotspot-basic',
    blocks: [
      {
        type: 'when',
        use: [
          'The parts of a product, a room or a machine, right where they are.',
          'A plan or a drawing with a few places worth a word.',
          'A picture with things in it that can be bought.',
        ],
        avoid: [
          'Leading somebody through a page step by step: use Tour.',
          'A look at what is behind a link: use Hover Card.',
          'More than a dozen points on a small picture: use a list beside it, or two pictures.',
        ],
      },
      { type: 'install', item: 'hotspot' },
      {
        type: 'note',
        text: 'The place of the card, the top layer, the focus, Escape and the ARIA are UI SDK\'s Popover, so it needs `@ui-sdk/core` and `@ui-sdk/react`. The install command adds them at the exact version this was built on: UI SDK is in beta and its API may still change.',
      },
      h('Usage'),
      {
        type: 'code',
        title: 'app.tsx',
        code: `import { GlassHotspot, GlassHotspots } from '@/components/liquid-glass/glass-hotspot'
import { GlassPopoverDescription, GlassPopoverTitle } from '@/components/liquid-glass/glass-popover'

<GlassHotspots aria-label="Parts of the boat">
  <img src="/boat.jpg" width={1200} height={800} alt="A sailing boat by the shore" className="h-auto w-full" />
  <GlassHotspot x={59} y={42} label="Sail">
    <GlassPopoverTitle>Sail</GlassPopoverTitle>
    <GlassPopoverDescription>Cotton, sewn by hand in Batumi.</GlassPopoverDescription>
  </GlassHotspot>
</GlassHotspots>`,
      },
      {
        type: 'p',
        text: '`x` and `y` are the place in the box, in per cent from its left and its top. So let the picture fill the box whole: with `object-cover` a part of it is cut away, and the points stand beside what they mean. Give it its `width` and `height`, so that its room is there before it is.',
      },
      h('Examples'),
      { type: 'demo', id: 'glass-hotspot-list', title: 'With the same places in a list' },
      {
        type: 'p',
        text: '`mark` puts a number, a letter or an icon in the point. `open` is yours to keep where something else opens it too. Without children the point is a button of its own, with your `onClick`: a way into the next room.',
      },
      h('API reference'),
      {
        type: 'props',
        rows: [
          { name: 'x / y', type: 'number / number', description: 'Where it is, in per cent from the left and the top of the box, on a page of either way.' },
          { name: 'label', type: 'string', description: 'What is there: the name of the point and of its card.' },
          { name: 'children', type: 'ReactNode', description: 'On the card. Without it the point is a plain button.' },
          { name: 'mark', type: 'ReactNode', default: 'a plus', description: 'In the point: a number, a letter, an icon.' },
          { name: 'side', type: '\'top\' | \'right\' | \'bottom\' | \'left\'', default: '\'bottom\'', description: 'Which side of the point the card stands on. It changes over where there is no room.' },
          { name: 'align', type: '\'start\' | \'center\' | \'end\'', default: '\'center\'', description: 'How the card lines up with the point.' },
          { name: 'pulse', type: 'boolean', default: 'true', description: 'A ring goes out from it until it was opened once.' },
          { name: 'onOpenChange / defaultOpen / open', type: '(open: boolean, details) => void / boolean / boolean', description: 'As on Popover.' },
          { name: 'controller', type: 'PopoverController', description: 'UI SDK\'s: opens it from anywhere.' },
          { name: 'cardClassName', type: 'string', default: '16rem wide', description: 'On the card: its width. It is never wider than the window.' },
          { name: 'material / surface / tint / disabled / className', type: 'as on Button', description: 'On the point, with all that a button takes.' },
          { name: 'GlassHotspots className', type: 'string', default: 'as wide as its place', description: 'The box of the picture and its points. Give it an `aria-label`.' },
        ],
      },
      h('Accessibility'),
      {
        type: 'list',
        items: [
          'Each point is a button with its `label`, in the order they are written; the card is a `dialog` of that name, and the focus goes into it and back.',
          'Enter or the space bar opens it, Escape or a press beside it closes it.',
          'The point is 32 px and takes a finger on 44.',
          'What is on the cards is not in the picture\'s `alt`: say there what is seen.',
          'With reduced motion the ring stands still and the card fades. Without WebGL2 both are plain and frosted.',
        ],
      },
    ],
  },
```
## item
```ts
{
    name: 'hotspot',
    title: 'GlassHotspot',
    description: 'Pinpoint: points on a picture that say more. A small button of glass on each thing, a card beside it when it is pressed, placed in per cent. Needs @ui-sdk/core and @ui-sdk/react.',
    entries: [liquid('glass-hotspot.tsx')],
    dependencies: ['@ui-sdk/core', '@ui-sdk/react'],
  },
```
## change
```ts
{ kind: 'new', page: 'hotspot', text: 'Hotspot: points on a picture that say more, each with a card beside it.' },
```
## task
Put three points on the photo of the boat, and show what each part is when I press one.
## also
hotspots|image hotspot|image map|annotation|annotations|shoppable image|point of interest|marker on a picture|pin
## skill
| Pinpoint | Points on a picture that say more when pressed | `GlassHotspot` | `hotspot` |
## imports
| `GlassHotspots`, `GlassHotspot` | `glass-hotspot` | `x`, `y`, `label`, `mark`, `pulse`, `children` (Popover's parts) |
## agents
- `glass-hotspot.tsx` (pinpoint): GlassButton as the trigger of UI SDK's Popover, and GlassCard beside it (`SURFACE_CARD`, `POP`), not Popover's own way of growing out of its button, which would cover what the point is about. `at` keeps the whole button inside the box. `left` and not `start`: a picture is not turned round. Without WebGL2 the point is as dark as a field on a dark page, since the picture behind it can be bright.
## index
export { GlassHotspot, GlassHotspots, type GlassHotspotProps, type GlassHotspotsProps } from './glass-hotspot'
## shared
Nothing.
## edges
- The place: at 0, 100, 140, -20, NaN, none; moved while its card is open; right to left; the page scrolled while it is open.
- Data: no points, 40 of them with glass; a name of 41 letters in one word, thirty lines.
- The value: left alone, open at first, opened from a list, a parent that refuses, one that answers 80 ms late.
- Off, without children, with a ref, an id and data of yours, a width and a side of yours.
- In a form: no press sends it. In a Dialog: Escape closes it alone.
- Pointer and finger: a second press, a press beside it, a finger beside the button.
- Keyboard: Tab, Enter, the space bar, Escape, where the focus goes back to.
- Where it stands: by machine in nine places; a long card at 320 × 568 and 700 × 320.
- Glass and theme: light, dark, phone, no WebGL2 by picture, open. Without glass, on white, black and yellow, light and dark: the mark reads (4.5:1). Motion: the ring, that it stands still, and that it is gone once it was opened, from outside too.
- React and the server: by machine.
## results
check: PASS. consistent: CONSISTENT. tsc: the known errors only. hooks: PASS. shoot: ALL PASS (light, dark, phone, no WebGL), looked at open too. edges: ALL PASS. scenes: ALL PASS; three parts broken on purpose failed their own cases.
Not tried: Safari, Firefox, a real phone, a screen reader.
Unsure: nothing.
