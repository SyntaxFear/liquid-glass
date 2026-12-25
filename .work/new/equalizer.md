---
slug: equalizer
title: Equalizer
name: GlassEqualizer
file: glass-equalizer.tsx
kind: media
after: audio-player
sdk: slider
---
## decided
Several values that are read together, as one line. Slider and Knob set one, XY Pad two in one move. It sets numbers and never makes a sound.

| Piece | Part |
| --- | --- |
| the drop: 20 px white at rest, 40 px clear glass held | XY Pad's drop, RangeSlider's lens, on the `controls/` renderer |
| the other drops | what that lens is at rest, drawn on the same canvas |
| following, pressing, drawn out by its speed | RangeSlider |
| the field, the tracks, the blue | the slider's `well`, `track` and `accent`; 20 px corners, as XY Pad |
| values and names | Counter with `follow`, `INK`, `QUIET` |
| the inputs a screen reader and a form read | UI SDK's Slider, one for each band, in a Field of its own |
| one stop for Tab | `useRoving` |
| late, refusing, rounding parents; one commit; the form | `useAsked` in `glass-asked.ts` |
| the ink of the glass it lies on | `useGlassInk` in `glass-ink.ts` |

Glass: one drop, that of the band touched last. Reduced motion: it is there at once. No WebGL2 and forced colours: the same in CSS.
Open, and decided: one hand moves the one band it took, however far to the side it goes. Low is on the left in right to left too. The curve is level at every band, so it never says more than they do. No list of presets of its own: a preset is a `value`, and a select beside it chooses one, as in the demo.
## page
```ts
{
    slug: 'equalizer',
    group: 'components',
    title: 'Equalizer',
    name: 'GlassEqualizer',
    description: 'How loud each part of a sound is: one upright slider for each band, and the curve they make together.',
    verb: 'Tune',
    signature: 'One curve runs through all the drops, and the one you hold turns to clear glass over it.',
    hero: 'glass-equalizer-basic',
    blocks: [
      {
        type: 'when',
        use: [
          'Bass, middle and treble in a player or in its settings.',
          'Several levels that are read together: a small mixer, weights, shares.',
          'When the shape of all the values says more than each of them.',
        ],
        avoid: [
          'One value: use Slider or Knob.',
          'Two values that belong to one move: use XY Pad.',
          'Numbers nobody changes: use Bar Chart.',
        ],
      },
      { type: 'install', item: 'equalizer' },
      {
        type: 'note',
        text: 'Equalizer only sets numbers: it makes no sound and listens to none. It is drawn by the renderer of Slider, Switch and Checkbox, in plain WebGL2. Its inputs come from UI SDK\'s Slider, so it needs `@ui-sdk/core` and `@ui-sdk/react`. The install command adds them at the exact version this was built on: UI SDK is in beta and its API may still change.',
      },
      h('Usage'),
      {
        type: 'code',
        title: 'app.tsx',
        code: `import { GlassEqualizer } from '@/components/liquid-glass/glass-equalizer'

<GlassEqualizer
  aria-label="Equalizer"
  onValueChange={(gains) => gains.forEach((gain, i) => (filters[i].gain.value = gain))}
/>`,
      },
      {
        type: 'p',
        text: 'The value is a list of numbers, one for each band, in the same order. In the browser each goes to the `gain` of a `BiquadFilterNode` of yours. `onValueChange` runs all the while a drop moves, `onValueCommit` once it is let go.',
      },
      h('Examples'),
      { type: 'demo', id: 'glass-equalizer-presets', title: 'Presets' },
      {
        type: 'p',
        text: 'A preset is a list of numbers, so any select can choose one. `bands` gives the names, and `detail` says what a screen reader adds to them.',
      },
      { type: 'demo', id: 'glass-equalizer-three', title: 'A small mixer' },
      {
        type: 'p',
        text: '`min`, `max`, `step` and `format` make it a set of levels. Where 0 is the least the bands are filled from the bottom. `curve={false}` leaves the curve out.',
      },
      h('API reference'),
      {
        type: 'props',
        rows: [
          { name: 'bands', type: '(string | { label, detail })[]', default: 'six, 60 Hz to 15 kHz', description: 'The bands from left to right: what stands under each.' },
          { name: 'value', type: 'number[]', description: 'One number for each band, when they are yours to keep. One that is missing is 0.' },
          { name: 'defaultValue', type: 'number[]', default: 'all 0', description: 'The numbers at first, and what a double press and a form\'s reset go back to.' },
          { name: 'onValueChange', type: '(value: number[]) => void', description: 'Called with all of them, all the while a drop moves.' },
          { name: 'onValueCommit', type: '(value: number[]) => void', description: 'Called once the drop is let go or a key comes up: for saving.' },
          { name: 'min, max', type: 'number', default: '-12, 12', description: 'The least and the most a band can have.' },
          { name: 'step', type: 'number', default: '1', description: 'From one value to the next.' },
          { name: 'showValue', type: 'boolean', default: 'true', description: 'The values over the bands and the names under them. Where there is no room for all, every second or third one stands, and always the value of the band you hold.' },
          { name: 'curve', type: 'boolean', default: 'true', description: 'The curve through the bands.' },
          { name: 'format', type: 'Intl.NumberFormatOptions | (value: number) => string', description: 'How a value is written. By default with its sign: `+3`.' },
          { name: 'unit', type: 'string', default: "'dB', '' with a format", description: 'Said by a screen reader after each value.' },
          { name: 'color', type: 'string', default: "'#3291FF'", description: 'The bands and the curve: a hex, `rgb()` or named colour, not a CSS variable.' },
          { name: 'locale', type: 'string', description: 'The language of the figures. By default the page\'s.' },
          { name: 'name', type: 'string', description: 'Sends each value with a form under this name, in the order of the bands.' },
          { name: 'form', type: 'string', description: 'The id of a form elsewhere on the page.' },
          { name: 'disabled', type: 'boolean', default: 'false', description: 'It cannot be moved, and is dimmed. A disabled Field or fieldset does the same.' },
          { name: 'readOnly', type: 'boolean', default: 'false', description: 'It can be read and focused, and not moved.' },
          { name: 'className', type: 'string', description: 'On the whole of it: its width (20rem by default), its height and its place.' },
          { name: '…', type: 'div props', description: 'Every other native prop goes to the whole of it: `id`, `ref`, `title`, `data-*`…' },
        ],
      },
      h('Accessibility'),
      {
        type: 'list',
        items: [
          'Tab stops once. ← and → go from band to band, ↑ and ↓ change it. With Shift, and with Page Up and Page Down, a tenth of the way at once; Home and End to the least and the most.',
          'For a screen reader it is a group of sliders, each with its band\'s name: “60 Hz, +5 dB”.',
          'Escape while a drop is held puts it back, and closes nothing around it.',
          'Name the whole with an `aria-label` or a GlassField. On a touch screen the page does not scroll under a finger that moves a drop.',
          'With reduced motion the drop follows at once. Without WebGL2 the drops are plain white discs on the same bands.',
        ],
      },
    ],
  },
```
## item
```ts
{ name: 'equalizer', title: 'GlassEqualizer', description: 'Tune: one upright slider for each band of a sound, with the curve they make and a drop that turns to clear glass while it is held.', entries: [liquid('glass-equalizer.tsx')], dependencies: ['@ui-sdk/core'] },
```
## change
```ts
{ kind: 'new', page: 'equalizer', text: 'Equalizer: a slider for each band and one curve through them all, with bands, a range and a format of your own.' },
```
## task
Add an equalizer with presets to the sound settings.
## also
eq|graphic equalizer|audio equalizer|band sliders|vertical sliders|mixer|tone control
## skill
| Tune | several levels read together, as bass to treble | `GlassEqualizer` | `equalizer` |
## imports
| `GlassEqualizer` | `glass-equalizer` | `bands`, `value`, `defaultValue`, `onValueChange`, `onValueCommit`, `min`, `max`, `step`, `curve`, `format`, `unit`, `showValue`, `color`, `readOnly` |
## agents
- `glass-equalizer.tsx` (tune): hand-written, on the `controls/` renderer: all bands on one canvas, which has one lens. It is the drop of the band touched last; the others are drawn as that lens is at rest. Each band is a UI SDK Slider in a Field of its own; the hand and the arrow keys are the kit's, heard in the capture phase, because each slider would take ← and → for itself. The value is made whole for the bands there are (missing ones are 0, the rest left out). Values go through `useAsked` (`glass-asked.ts`), colours on glass through `useGlassInk` (`glass-ink.ts`). It has nothing to do with sound, and must not.
## index
export { GlassEqualizer, type GlassEqualizerBand, type GlassEqualizerProps } from './glass-equalizer'
## shared
none. (`glass-asked.ts` and `glass-ink.ts` came with XY Pad.)
## edges
- The value: late, in a transition, refusing, rounding, taken away, moved from the outside; too short, too long, NaN, Infinity, past the ends; steps of 0.1 without a tail.
- Data: no bands, one, 31 on a phone, bands that come and go, very long names, a million as currency.
- In a form: sent in order under one name, reset in silence, `input` and `change` only from the band that changed; label, hint, `disabled` of a Field; a fieldset.
- Pointer and finger: other button, far outside, over other bands, taken by the drop and beside it, double press, two presses on two bands, a second finger, called off, page does not scroll, Escape in the middle.
- Keyboard: every key, Shift, at the end, held (one commit), Control, one Tab stop, back to the band it was on.
- Open and close: does not apply. In a Dialog Escape is first for the held drop.
- Where it stands: the nine places and eight looks of `edges.cjs`; a height and a width of your own.
- Glass and theme: light, dark, plain, on cards over green, red, white and black; drops read from the drawn picture, clear while held.
- Right to left: low stays on the left, and → goes to the right.
- Motion: reduced motion at once.
- React and the server: twenty times on and off, server against browser, ref, id, style, class, data and handlers of the user's.
- Sound: none, in the component, its demos and its tests.
## results
CHECK PASS, CONSISTENT, HOOKS PASS, tsc clean but for the two known. scenes: ALL PASS. edges: ALL PASS (Basic, Many, Empty, Long). shoot: ALL PASS for the three demos, pictures looked at in both themes, on a phone, held, and on cards over four colours.
Not tried, for it cannot be here: Safari, Firefox, a real phone, a real screen reader, smoothness on a real screen, a real filter behind it.
