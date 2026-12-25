---
slug: xy-pad
title: XY Pad
name: GlassXYPad
file: glass-xy-pad.tsx
kind: choosing
after: joystick
sdk: slider
---
## decided
Two values that stay where they are put, set in one move. Joystick is the one that springs back; Slider and Knob set one.

| Piece | Part |
| --- | --- |
| the drop: 26 px white at rest, 44 px clear glass held | Color Picker's drop, RangeSlider's lens, on the `controls/` renderer |
| following, pressing, drawn out by its speed | RangeSlider |
| the field and the coloured lines | the slider's `well`, `track` and `accent`; 20 px corners, Color Picker's area |
| names and values over it | `INK`, `QUIET`, Counter with `follow` |
| the inputs a screen reader and a form read | UI SDK's Slider, one for each axis, in a Field of its own |
| one stop for Tab | `useRoving` |
| late, refusing, rounding parents; one commit; the form | `useAsked` in `glass-asked.ts`, which is new, on `useAnswers`, `useReset` and `tellForm` |

Glass: the drop alone. Reduced motion: it is there at once. No WebGL2 and forced colours: the same in CSS.
Open, and decided: y up is more; right is more in right to left too, as on a map. Taken by the drop it stays under the finger where it was taken, beside it it comes to the pointer. A range that goes through zero has its line begin there. Escape and a system that calls the finger off put the old values back; turned off while held keeps what stands. Home and End go across; Page Up and Down go up.
## page
```ts
{
    slug: 'xy-pad',
    group: 'components',
    title: 'XY Pad',
    name: 'GlassXYPad',
    description: 'A field that sets two values in one move: one across, one up. Press anywhere and the drop comes there; held, it turns to clear glass over the two lines.',
    verb: 'Place',
    signature: 'The held drop bends the two coloured lines that meet in its middle.',
    hero: 'glass-xy-pad-basic',
    blocks: [
      {
        type: 'when',
        use: [
          'Two values that belong together: cutoff and resonance, balance and fade, the place of a light.',
          'Finding a good pair by feel, with one finger.',
          'A place on a surface, as two numbers.',
        ],
        avoid: [
          'A push that is over when it is let go: use Joystick.',
          'One value: use Slider or Knob.',
          'Saturation and lightness: use Color Picker.',
        ],
      },
      { type: 'install', item: 'xy-pad' },
      {
        type: 'note',
        text: 'XY Pad is drawn by the renderer of Slider, Switch and Checkbox, in plain WebGL2. Its two inputs come from UI SDK\'s Slider, so it needs `@ui-sdk/core` and `@ui-sdk/react`. The install command adds them at the exact version this was built on: UI SDK is in beta and its API may still change.',
      },
      h('Usage'),
      {
        type: 'code',
        title: 'app.tsx',
        code: `import { GlassXYPad } from '@/components/liquid-glass/glass-xy-pad'

<GlassXYPad
  aria-label="Filter"
  x={{ label: 'Cutoff' }}
  y={{ label: 'Resonance' }}
  onValueChange={({ x, y }) => filter.set(x, y)}
/>`,
      },
      {
        type: 'p',
        text: '`x` and `y` describe the two axes: `label`, `min`, `max`, `step`, `format`, and `name` for a form. Right and up are more. `onValueChange` runs all the while the drop moves, `onValueCommit` once it is let go.',
      },
      h('Examples'),
      { type: 'demo', id: 'glass-xy-pad-zero', title: 'Through zero' },
      {
        type: 'p',
        text: 'Where a range goes through zero, its line begins there. `format` says a value in words, over the field and to a screen reader.',
      },
      { type: 'demo', id: 'glass-xy-pad-shadow', title: 'Without figures' },
      {
        type: 'p',
        text: '`showValue={false}` leaves the names and figures out. With a height of its own, such as `h-40`, the field takes that height.',
      },
      h('API reference'),
      {
        type: 'props',
        rows: [
          { name: 'value', type: '{ x: number; y: number }', description: 'The two values, when they are yours to keep.' },
          { name: 'defaultValue', type: '{ x: number; y: number }', description: 'The values at first, and what a double press and a form\'s reset go back to. By default the middle of each.' },
          { name: 'onValueChange', type: '(value: { x, y }) => void', description: 'Called all the while the drop moves.' },
          { name: 'onValueCommit', type: '(value: { x, y }) => void', description: 'Called once the drop is let go or a key comes up: for saving.' },
          { name: 'x', type: '{ label, min, max, step, format, name }', default: "'X', 0 to 100 by 1", description: 'What goes across. `format` takes `Intl.NumberFormat` options or a function of the value; `name` sends the value with a form.' },
          { name: 'y', type: '{ label, min, max, step, format, name }', default: "'Y', 0 to 100 by 1", description: 'What goes up, the same.' },
          { name: 'showValue', type: 'boolean', default: 'true', description: 'The names and values over the field.' },
          { name: 'color', type: 'string', default: "'#3291FF'", description: 'The two lines: a hex, `rgb()` or named colour, not a CSS variable.' },
          { name: 'locale', type: 'string', description: 'The language of the figures. By default the page\'s.' },
          { name: 'disabled', type: 'boolean', default: 'false', description: 'It cannot be moved, and is dimmed. A disabled Field or fieldset does the same.' },
          { name: 'readOnly', type: 'boolean', default: 'false', description: 'It can be read and focused, and not moved.' },
          { name: 'form', type: 'string', description: 'The id of a form elsewhere on the page.' },
          { name: 'className', type: 'string', description: 'On the whole of it: its width (18rem by default), its height (two thirds of that) and its place.' },
          { name: '…', type: 'div props', description: 'Every other native prop goes to the whole of it: `id`, `ref`, `title`, `data-*`…' },
        ],
      },
      h('Accessibility'),
      {
        type: 'list',
        items: [
          'With the keyboard ← and → change the value across, ↑ and ↓ the one up. With Shift they go a tenth of the way at once, as Page Up and Page Down do upwards, Home and End go to the two ends across.',
          'For a screen reader it is a group of two sliders, each with its own name. The one that changes has the focus, so that its new value is said. Tab stops once.',
          'Escape while the drop is held puts both values back, and closes nothing around it.',
          'Name the whole with an `aria-label` or a GlassField. On a touch screen the page does not scroll under a finger that moves the drop.',
          'With reduced motion the drop follows at once. Without WebGL2 it is a plain white disc on the same field.',
        ],
      },
    ],
  },
```
## item
```ts
{ name: 'xy-pad', title: 'GlassXYPad', description: 'Place: a field that sets two values in one move, one across and one up, with a drop that turns to clear glass while it is held.', entries: [liquid('glass-xy-pad.tsx')], dependencies: ['@ui-sdk/core'] },
```
## change
```ts
{ kind: 'new', page: 'xy-pad', text: 'XY Pad: two values set in one move, by hand or with the arrow keys. Ranges through zero, steps, formats, and a form name for each.' },
```
## task
Let people set the balance and the fade of the sound in one move on an XY pad.
## also
xy controller|2d slider|two-axis slider|touchpad|kaoss pad|position picker
## skill
| Place | two values set in one move | `GlassXYPad` | `xy-pad` |
## imports
| `GlassXYPad` | `glass-xy-pad` | `value`, `defaultValue`, `onValueChange`, `onValueCommit`, `x`, `y`, `showValue`, `color`, `readOnly` |
## agents
- `glass-xy-pad.tsx` (place): hand-written, on the `controls/` renderer: Color Picker's drop with RangeSlider's lens and springs over two lines. Each axis is a UI SDK Slider in a Field of its own (or both would take the name and id of the one around the pad); the hand and the arrow keys are the kit's, and the keys are heard in the capture phase, because each slider would take all four arrows for itself. Values go through `useAsked` (`glass-asked.ts`): what was asked for is kept beside a parent that is late, rounds or refuses, the inputs that changed tell the form once the value stands, and `onValueCommit` runs once for a gesture with what it came to.
## index
export { GlassXYPad, type GlassXYPadAxis, type GlassXYPadProps, type GlassXYPadValue } from './glass-xy-pad'
## shared
none. (`glass-asked.ts` is a new helper of these pads, installed with them; Equalizer and Gradient Picker use it too.)
## edges
- The value: late, in a transition, refusing, rounding, taken away, moved from the outside; ends swapped, no steps, NaN, Infinity, past the ends; steps of 0.1 without a tail.
- Data: very long names, a billion as currency in a narrow pad, another language's figures.
- In a form: a name for each, sent, reset in silence, `input` and `change` only from the input that changed; label, hint, `disabled` of a Field; a fieldset that goes off while it is held and on again.
- Pointer and finger: other button, far outside, taken by the drop and beside it, double press, a second finger, called off, page does not scroll, Escape in the middle.
- Keyboard: every key, Shift, at the end, held (one commit), Control, one Tab stop, back to the axis it was on.
- Open and close: does not apply. In a Dialog Escape is first for the pad.
- Where it stands: the nine places and eight looks of `edges.cjs`.
- Glass and theme: light, dark, plain; the drop's place read from the drawn picture, clear while held.
- Motion: reduced motion at once.
- React and the server: twenty times on and off, server against browser, ref, id, style, class, data and handlers of the user's.
- After the judges: the field and grid in the ink of the glass they lie on; figures and steps from the end where a value is past it; an `aspect-` of your own; the cursor in a disabled fieldset; the words about Shift. `glass-ink.ts` is new for the first.
## results
CHECK PASS, CONSISTENT, HOOKS PASS, tsc clean but for the two known. scenes: ALL PASS. edges: ALL PASS (Basic, Many, Long). shoot: ALL PASS for the three demos, pictures looked at beside Color Picker and Joystick, in both themes, at rest and held.
Not tried, for it cannot be here: Safari, Firefox, a real phone, a real screen reader, smoothness on a real screen.
