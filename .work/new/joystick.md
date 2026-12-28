---
slug: joystick
title: Joystick
name: GlassJoystick
file: glass-joystick.tsx
kind: choosing
after: knob
sdk: none
---
## decided
A push in any direction that is over when it is let go. Knob and Slider keep a value; this one has none to keep, so it has no `value`, no `name` and nothing in a form: it tells how far and where to while somebody holds it, and 0, 0 the moment nobody does. `onHold` is the clock most uses need (a thing that keeps moving under a still hand), so that no one writes a frame loop of their own.

| Piece | Part |
| --- | --- |
| ring, its three widths, its track and colour | Knob |
| the stick: a flat white thumb at rest, clear glass while held | RangeSlider's thumb, on the `controls/` renderer |
| the rim that gathers the ring's colour, the swell of 1.09 | Knob |
| following the hand / springing back | RangeSlider's 30 / Dialog's spring (`SPRING`) |
| label, its field, its hint | UI SDK's Field, `INK` |
| the four marks | Glyph's chevron, drawn on the canvas since the glass bends them |

Glass: the stick alone. Reduced motion: no swing, it is there and back at once. No WebGL2 and forced colours: the same in SVG.
Open, and decided: y up is more, as in a graph and not as on a screen. A slant is 1 long, never 1.41. The value counts from 0 at the edge of the dead zone. Pressed beside the disc it comes to the pointer; taken by the disc it stays under the finger where it was taken. Right is right in right to left. A native button carries it, with the role of a slider (as Color Picker's area): named by a label and turned off by a fieldset without a script, and a screen reader hands it the arrow keys.
## page
```ts
{
    slug: 'joystick',
    group: 'components',
    title: 'Joystick',
    name: 'GlassJoystick',
    description: 'A stick that is pushed in any direction and springs back when it is let go. Held, it turns from white to clear glass, and the ring takes colour on the side it leans to.',
    verb: 'Steer',
    signature: 'The rim of the held stick gathers the colour of the ring, and let go it swings back through the middle.',
    hero: 'glass-joystick-basic',
    blocks: [
      {
        type: 'when',
        use: [
          'Something that moves for as long as it is held: a camera, a crane, a figure in a game.',
          'Speed and direction in one move, under a thumb.',
          'Two hands at once: two sticks work side by side on a touch screen.',
        ],
        avoid: [
          'Two values that stay where they are put: use XY Pad.',
          'One value that stays: use Slider or Knob.',
          'A single step to one side: use a Button Group with arrows.',
        ],
      },
      { type: 'install', item: 'joystick' },
      {
        type: 'note',
        text: 'Joystick is drawn by the renderer of Slider, Switch and Checkbox, in plain WebGL2. Its label comes from UI SDK\'s Field, so it needs `@ui-sdk/core` and `@ui-sdk/react`. The install command adds them at the exact version this was built on: UI SDK is in beta and its API may still change.',
      },
      h('Usage'),
      {
        type: 'code',
        title: 'app.tsx',
        code: `import { GlassJoystick } from '@/components/liquid-glass/glass-joystick'

<GlassJoystick
  label="Camera"
  onHold={({ x, y }, seconds) => camera.move(x * 200 * seconds, y * 200 * seconds)}
/>`,
      },
      {
        type: 'p',
        text: '`x` and `y` go from −1 to 1. Right and up are more, and a slant is never longer than 1. `onHold` runs on every frame while the stick is out of the middle, with the seconds since the last one: multiply by them and the speed is the same on every screen. `onValueChange` runs only when the stick moves, and with 0 and 0 as it is let go.',
      },
      h('Examples'),
      { type: 'demo', id: 'glass-joystick-two', title: 'Two thumbs' },
      {
        type: 'p',
        text: 'Each stick has a finger of its own. With `axis="y"` one goes up and down alone, with `axis="x"` left and right.',
      },
      { type: 'demo', id: 'glass-joystick-directions', title: 'Four directions' },
      {
        type: 'p',
        text: '`directions` lets it lean only 4 or 8 ways. `deadZone` is how far out it still counts as the middle; from its edge on the value begins at 0, so nothing starts with a jump.',
      },
      h('API reference'),
      {
        type: 'props',
        rows: [
          { name: 'onValueChange', type: '(value: { x, y }) => void', description: 'Called when the stick leans another way or further, and with `{ x: 0, y: 0 }` as it is let go.' },
          { name: 'onHold', type: '(value: { x, y }, seconds: number) => void', description: 'Called on every frame while it is out of the middle, with the seconds since the last one.' },
          { name: 'axis', type: "'both' | 'x' | 'y'", default: "'both'", description: 'Which ways it goes.' },
          { name: 'directions', type: '4 | 8', description: 'It leans only that many ways. By default any.' },
          { name: 'deadZone', type: 'number', default: '0.1', description: 'How far out, from 0 to 1, it still counts as the middle.' },
          { name: 'size', type: "'sm' | 'md' | 'lg'", default: "'md'", description: '96, 132 or 176 px across, with a stick of 40, 56 or 80.' },
          { name: 'label', type: 'ReactNode', description: 'Its name, under it. Without one, name it with an `aria-label` or a GlassField.' },
          { name: 'format', type: '(value: { x, y }) => string', description: 'How a screen reader says where it is. By default both as a percentage.' },
          { name: 'locale', type: 'string', description: 'The language of those figures. By default the page\'s.' },
          { name: 'color', type: 'string', default: "'#3291FF'", description: 'The ring where it leans: a hex, `rgb()` or named colour, not a CSS variable.' },
          { name: 'disabled', type: 'boolean', default: 'false', description: 'It cannot be pushed, and is dimmed. A disabled Field or fieldset does the same. Turned off while it is held, it lets go.' },
          { name: 'className', type: 'string', description: 'On the whole of it: its place.' },
          { name: '…', type: 'div props', description: 'Every other native prop goes to the whole of it: `id`, `ref`, `title`, `data-*`…' },
        ],
      },
      h('Accessibility'),
      {
        type: 'list',
        items: [
          'With the keyboard an arrow key pushes it all the way for as long as it is held, two arrows push it at a slant, and Shift makes it half the way. Escape lets go, and closes nothing around it.',
          'It lets go by itself when the focus or the window is left, when it is turned off and when it is taken away: nothing runs on that nobody holds.',
          'It is a slider for a screen reader, whose value is how far out it is and whose words say where to. A push needs a held key or finger, so give whatever it steers buttons as well where someone has to be able to do it without.',
          'On a touch screen the page does not scroll under a finger that pushes it.',
          'With reduced motion it follows at once and is back at once. Without WebGL2 it is a plain white disc in the same ring.',
        ],
      },
    ],
  },
```
## item
```ts
{ name: 'joystick', title: 'GlassJoystick', description: 'Steer: a stick that is pushed in any direction and springs back when it is let go, clear glass while it is held, with a ring that takes colour on the side it leans to.', entries: [liquid('glass-joystick.tsx')], dependencies: ['@ui-sdk/core'] },
```
## change
```ts
{ kind: 'new', page: 'joystick', text: 'Joystick: a stick that is pushed in any direction, by hand or with the arrow keys, and springs back. `onHold` moves things for as long as it is held.' },
```
## task
Let people move the camera with a joystick that springs back when they let go.
## also
thumbstick|analog stick|d-pad|direction pad|virtual stick|game controller|gamepad
## skill
| Steer | a push in any direction for as long as it is held | `GlassJoystick` | `joystick` |
## imports
| `GlassJoystick` | `glass-joystick` | `onValueChange`, `onHold`, `axis`, `directions`, `deadZone`, `size`, `label` |
## agents
- `glass-joystick.tsx` (steer): hand-written, on the `controls/` renderer: Knob's ring and the bend of its rim, RangeSlider's thumb (white at rest, clear while held) and following, Dialog's spring back. It keeps no value: everything that can take the hand away ends in `letGo`, which says 0, 0 once (the pointer, Escape, blur, a window that is left, `disabled`, a fieldset, unmounting), so whatever is added must end there too. The frame loop is the clock of `onHold` and not a motion; it is also what notices a fieldset that goes off, because a button that is off hears no `pointerup`. `leaning` is all the arithmetic: axis, directions, dead zone.
## index
export { GlassJoystick, type GlassJoystickProps, type GlassJoystickSize, type GlassJoystickValue } from './glass-joystick'
## shared
none
## edges
- The value: it has none to be given, so no refusing or late parent. What it says: rounded to 0.01, no minus zero, never past 1, 0,0 once at the end; dead zones of 0, NaN, 5 and −3.
- Data: a very long label; digits of another script.
- In a form: it sends nothing and is in no FormData; Enter and Space do not submit; label, hint and `disabled` of a Field, a fieldset that goes off while it is held: tested.
- Pointer and finger: other button, far past the ring, let go outside, two fingers on two sticks, called off, page does not scroll, Escape in the middle: tested.
- Keyboard: each arrow, two, two against each other, Shift, Escape, Tab away, window blur, Control: tested.
- Open and close: does not apply. In a Dialog Escape is first for the stick: tested.
- Where it stands: the nine places and eight looks of `edges.cjs`.
- Glass and theme: light, dark, plain; the ring's colour read from the drawn picture.
- Motion: the swing back sampled; reduced motion.
- React and the server: taken away while held, twenty times on and off, server against browser, ref, id, style, class, data and handlers of the user's.
- After the judges (each a case that failed before): no colour inside the dead zone; off with a disabled Field around its own label; only the half that can change is said; the marks in the ink of the glass, 4.3:1 and more on cards over green, red, white and black in both themes; arrows under a held stick; axis and directions changed while held.
## results
CHECK PASS, CONSISTENT, HOOKS PASS, tsc clean but for the two known. scenes: ALL PASS (75 lines). edges: ALL PASS (Basic, Many, Long). shoot: ALL PASS for the three demos, pictures looked at, also beside Knob in both themes, at rest, held, part of the way and all of it.
Broken on purpose, and caught: a window that is left, taken away while held, a fieldset that goes off while it is held, the axis.
Not tried, for it cannot be here: Safari, Firefox, a real phone, a real screen reader, smoothness on a real screen. Unsure: how each screen reader hands on a held arrow key.
