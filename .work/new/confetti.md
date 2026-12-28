---
slug: confetti
title: Confetti
name: GlassConfetti
file: glass-confetti.tsx
kind: news
after: toast
sdk: none
---
## decided
A handful of bright paper for something rare that went well.

| Piece | Part |
| --- | --- |
| the colours | Progress Circle's four, and Chart's purple and pink, written out so that neither is installed with it |
| reduced motion, "is it seen", a width of the user's | `still`, `isShown`, `givesWay` |
| what lies over a dialog | the browser's top layer (`popover="manual"`), as the kit's popups do |

Glass: none. Paper is read plain, and nothing here is touched.
Open, and decided: it is thrown each time `active` turns true, so it hangs on what happened and not on a press; `throwConfetti` is the same for your own code. One canvas for the whole page, only while something is in the air, with a loop of its own (`raf-ok`: no glass moves). 300 pieces a throw and 900 in the air at most. Taken away in the middle, what is thrown still falls, and `onEnd` is not called. From something that is not to be seen it comes from the corners. Reduced motion: fewer pieces, there at once, they fade and never move.
## page
```ts
{
    slug: 'confetti',
    group: 'components',
    title: 'Confetti',
    name: 'GlassConfetti',
    description: 'A handful of bright paper, thrown out of whatever went well. It flutters down over everything, is in nobody\'s way, and is gone.',
    verb: 'Celebrate',
    signature: 'It flies up out of what is in it, is caught by the air and flutters down, each piece turning over.',
    hero: 'glass-confetti-basic',
    blocks: [
      {
        type: 'when',
        use: [
          'What is rare and good: a goal reached, a first sale, the last step of a long one.',
          'A win in a game or a quiz.',
        ],
        avoid: [
          'What happens every day, such as saving: use Toast.',
          'Telling that something is done, by itself: say it in words too.',
          'Work that is not over yet: use Progress.',
        ],
      },
      { type: 'install', item: 'confetti' },
      h('Usage'),
      {
        type: 'code',
        title: 'app.tsx',
        code: `import { GlassConfetti } from '@/components/liquid-glass/glass-confetti'

<GlassConfetti active={reached}>
  <GlassProgressCircle value={saved} label="For the bicycle" />
</GlassConfetti>`,
      },
      {
        type: 'p',
        text: 'It is thrown once each time `active` turns true, out of the first element in it. With nothing in it, it comes from both lower corners of the window.',
      },
      h('Examples'),
      { type: 'demo', id: 'glass-confetti-throw', title: 'From your own code' },
      {
        type: 'p',
        text: '`throwConfetti(from, { count, spread, colors })` takes an element or a point of the window, `{ x, y }`; without either it comes from the corners. It returns a promise that settles when the last piece is gone. In the `onClick` of a button put `void` before it, or the button waits for it.',
      },
      h('API reference'),
      {
        type: 'props',
        rows: [
          { name: 'active', type: 'boolean', required: true, description: 'Throws once each time it turns true. True from the start, it throws as it comes.' },
          { name: 'count', type: 'number', default: '80', description: 'How many pieces, up to 300.' },
          { name: 'spread', type: 'number', default: '70', description: 'How wide they are thrown, in degrees: 0 is one stream upwards, 180 goes to both sides.' },
          { name: 'colors', type: 'string[]', description: 'Their colours, in any CSS colour but a variable. By default six of the kit.' },
          { name: 'onEnd', type: '() => void', description: 'Runs when the last piece is gone.' },
          { name: 'children', type: 'ReactNode', description: 'What they fly out of.' },
          { name: 'className', type: 'string', description: 'On the box around `children`: its place, its width.' },
          { name: '…', type: 'span props', description: 'Every other native prop goes to that box: `id`, `data-*`…' },
        ],
      },
      h('Accessibility'),
      {
        type: 'list',
        items: [
          'A screen reader hears nothing of it: say in words what went well.',
          'It takes no press and no focus, over a dialog too.',
          'With reduced motion a few pieces are there around it, do not move, and fade.',
        ],
      },
    ],
  },
```
## item
```ts
{ name: 'confetti', title: 'GlassConfetti', description: 'Celebrate: a handful of bright paper thrown out of whatever went well, over everything and in nobody\'s way.', entries: [liquid('glass-confetti.tsx')] },
```
## change
```ts
{ kind: 'new', page: 'confetti', text: 'Confetti: a handful of bright paper out of whatever went well, by a prop or from your own code.' },
```
## task
Throw confetti out of the ring when the savings goal is reached.
## also
celebration|party|fireworks|success animation|particles
## skill
| Celebrate | something rare that went well | `GlassConfetti` | `confetti` |
## imports
| `GlassConfetti`, `throwConfetti` | `glass-confetti` | `active`, `count`, `spread`, `colors`, `onEnd` |
## agents
- `glass-confetti.tsx` (celebrate): no glass, no engine. One canvas for the page in the top layer, made by the first throw and taken away after the last piece; its loop is its own because no glass moves in it. It throws on `active` turning true, never again as it renders. `THROW`, `CORNER` and `LIFE` are tuned.
## index
export { GlassConfetti, throwConfetti, type GlassConfettiOptions, type GlassConfettiProps } from './glass-confetti'
## shared
Nothing changed.
## edges
- The value: a count of nothing, less than nothing, no number, a million; a spread and colours that are none; true from the start, off and on again, a parent that renders again.
- Data, forms: do not apply.
- Pointer, keyboard: a button that throws can be pressed again while it flies; a press goes through it; focus stays where it was; Escape closes the dialog alone.
- Where it stands: by machine in nine places; in a dialog, over it; out of something hidden; the window made smaller while it flies; the page gets no larger.
- Glass and theme: no glass; seen on light and dark.
- Motion: thirty throws at once; reduced: nothing moves; it rests after the last piece.
- React and the server: StrictMode throws once; its owner goes in the middle; the canvas is taken out of the page.
## results
check: PASS. consistent: CONSISTENT. tsc: the 2 known errors. hooks: PASS. shoot: ALL PASS (2 demos). edges: ALL PASS. scenes: ALL PASS; broken in five places, it failed in each.
Not tried: Safari, Firefox, a real phone, a screen reader.
Unsure: nothing.
