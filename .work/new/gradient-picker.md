---
slug: gradient-picker
title: Gradient Picker
name: GlassGradientPicker
file: glass-gradient-picker.tsx
kind: choosing
after: color-picker
sdk: color-picker
---
## decided
Color Picker for more than one colour. Its pane is Color Picker's own mixer, with a bar and one row above it; nothing of it is copied.

| Piece | Part |
| --- | --- |
| the button, its sizes, the pane that swells out of it, its queue | Color Picker's, word for word |
| area, tracks, pipette, field for the colour | `Mixer` of Color Picker, for the colour that is picked |
| the drop on the bar | Color Picker's drop (`DROP`, `OPTICS`), one lens; the other colours are 18 px rings |
| the row under it | the shape of Color Picker's field: a disc, what is written, a soft button that goes on to the next kind; two soft buttons |
| gradients of yours | Color Picker's swatches |
| late, refusing parents; one commit; the form | `useAsked` (`glass-asked.ts`, from XY Pad) |

Glass: the pane and its drops. No WebGL2: plain rings, a frosted pane.
Open, and decided: the value is CSS, in and out, one gradient and no stack of them. The bar always goes from left to right, whichever way the gradient turns, also in right to left; the small disc shows it as it is. Two colours are the fewest, eight the most unless you say so. A colour is taken away by Delete or the button and never by dragging it off the bar, which a finger does by mistake. Where two stand in one place the one that is picked is taken. What CSS says before the colours and nobody changes here (`circle at top`, `in oklch`) is kept until the kind changes.
## page
```ts
{
    slug: 'gradient-picker',
    group: 'components',
    title: 'Gradient Picker',
    name: 'GlassGradientPicker',
    description: 'A gradient put together by hand: its colours on a bar, its angle and its kind, and Color Picker\'s own pane for the colour that is picked.',
    verb: 'Blend',
    signature: 'A drop of clear glass moves along the gradient and shows the colour under it larger.',
    hero: 'glass-gradient-picker-basic',
    blocks: [
      {
        type: 'when',
        use: [
          'The background of a cover, a card, a poster or a slide.',
          'Colours of a theme that run into each other.',
          'A value that goes straight into CSS.',
        ],
        avoid: [
          'One colour: use Color Picker.',
          'A choice from a few ready ones: use Radio Cards.',
        ],
      },
      { type: 'install', item: 'gradient-picker' },
      {
        type: 'note',
        text: 'The pane and its colours come from UI SDK, so Gradient Picker needs `@ui-sdk/core` and `@ui-sdk/react`. The install command adds them at the exact version this was built on: UI SDK is in beta and its API may still change.',
      },
      h('Usage'),
      {
        type: 'code',
        title: 'app.tsx',
        code: `import { GlassGradientPicker } from '@/components/liquid-glass/glass-gradient-picker'

const [cover, setCover] = useState('linear-gradient(90deg, #ff2d55, #6155f5)')

<GlassGradientPicker aria-label="Cover" value={cover} onValueChange={setCover} />
<div style={{ background: cover }} />`,
      },
      {
        type: 'p',
        text: 'The value is a CSS gradient. Going in it may have sides, turns and names of colours, with places in percent, as angles or none, from 0 to 100 %; coming out it has hex colours and a percentage for each. `parseGradient` takes one apart into its kind, its angle and its stops, and `formatGradient` writes it again. What cannot be read, such as a place in px or `currentColor`, is shown as the default, and `parseGradient` gives `undefined` for it.',
      },
      h('Examples'),
      { type: 'demo', id: 'glass-gradient-picker-panel', title: 'In the page' },
      {
        type: 'p',
        text: '`GlassGradientPanel` is the pane alone, always open. It takes the same props but `size`, `showValue`, `chooseLabel`, `surface`, `tempo` and the three of `open`. `onValueChange` runs all the while a drop moves, `onValueCommit` once it is let go.',
      },
      h('API reference'),
      {
        type: 'props',
        rows: [
          { name: 'value', type: 'string', description: 'The gradient, as CSS, when it is yours to keep. A text that is none shows the default.' },
          { name: 'defaultValue', type: 'string', description: 'The gradient at first, and the one a form\'s reset goes back to.' },
          { name: 'onValueChange', type: '(value: string) => void', description: 'Called all the while it changes.' },
          { name: 'onValueCommit', type: '(value: string) => void', description: 'Called once a drop is let go, a key comes up or a button is pressed: for saving.' },
          { name: 'types', type: "('linear' | 'radial' | 'conic')[]", default: 'all three', description: 'Which kinds there are to choose from. With one the button for it goes.' },
          { name: 'maxStops', type: 'number', default: '8', description: 'So many colours at most. There are always two.' },
          { name: 'presets', type: '(string | { value, label })[]', description: 'Gradients of yours, under the pane: a press takes one.' },
          { name: 'alpha', type: 'boolean', default: 'true', description: 'Whether a colour can be less than opaque.' },
          { name: 'swatches', type: 'GlassColorSwatch[]', description: 'Colours of yours, as Color Picker takes them.' },
          { name: 'format', type: "'hex' | 'rgb' | 'hsl'", default: "'hex'", description: 'How the field writes a colour at first.' },
          { name: 'disabled', type: 'boolean', default: 'false', description: 'It cannot be used, and is dimmed. A disabled Field or fieldset does the same.' },
          { name: 'readOnly', type: 'boolean', default: 'false', description: 'Each colour can be picked and read, and none changed.' },
          { name: 'name', type: 'string', description: 'The form gets the gradient under this name. By default the name of the Field around it.' },
          { name: 'form', type: 'string', description: 'The id of a form elsewhere on the page.' },
          { name: 'typeNames', type: '{ linear, radial, conic }', description: 'What the three kinds are called, in your language.' },
          { name: 'stopLabel, addLabel, removeLabel, angleLabel, typeLabel, presetsLabel', type: 'string', description: 'The accessible names of the gradient\'s own parts.' },
          { name: 'areaLabel, valueLabel, hueLabel, alphaLabel, formatLabel, pickLabel, swatchesLabel', type: 'string', description: 'The accessible names of the mixer\'s parts, as Color Picker takes them.' },
          { name: 'GlassGradientPanel', type: 'the props above', description: 'The pane alone takes `value`, `defaultValue`, `types`, `maxStops`, `presets`, every label and the rest above, and `className`. What follows is the button\'s.' },
          { name: 'size', type: "'sm' | 'md' | 'lg'", default: "'md'", description: '32, 40 or 48 px tall.' },
          { name: 'showValue', type: 'boolean', default: 'true', description: 'Its kind and its angle beside the disc. Without it the button is a disc itself.' },
          { name: 'chooseLabel', type: 'string', default: "'Choose a gradient'", description: 'The accessible name of the button and the pane, where no `aria-label` says it.' },
          { name: 'open, defaultOpen, onOpenChange', type: 'boolean, boolean, (open) => void', description: 'Whether the pane is open.' },
          { name: 'surface', type: "'hybrid' | 'liquid' | 'frosted'", description: 'Which glass the button is made of.' },
          { name: 'tempo', type: "'default' | 'quick'", description: 'How fast it opens.' },
          { name: 'className', type: 'string', description: 'On the button: its width, its corners and its place. On the panel: its width (18rem by default) and its corners.' },
        ],
      },
      h('Accessibility'),
      {
        type: 'list',
        items: [
          'Each colour on the bar is a slider and a stop for Tab. Enter or Space picks it for the mixer below; going past picks nothing. The arrow keys move it by a hundredth, with Shift by a tenth, Home and End to the ends. It says its place and its colour. Delete takes it away; the next one has the focus then.',
          'The two buttons add and take away a colour too, so no drag is needed.',
          'In the angle ↑ and ↓ turn by a degree, with Shift to the next 15. The first Enter takes what was written and does not send the form.',
          'Escape while a drop is held puts the gradient back and leaves the pane open. The next one shuts it, and the focus goes back to the button.',
          'On a touch screen the page does not scroll under a finger on the bar.',
        ],
      },
    ],
  },
```
## item
```ts
{ name: 'gradient-picker', title: 'GlassGradientPicker', description: 'Blend: a gradient put together by hand in a pane that swells out of its button, with the colours on a bar and Color Picker\'s mixer for each.', entries: [liquid('glass-gradient-picker.tsx')], dependencies: ['@ui-sdk/core'] },
```
## change
```ts
{ kind: 'new', page: 'gradient-picker', text: 'Gradient Picker: colours on a bar, an angle, three kinds. The value is CSS, going in and coming out. `GlassGradientPanel` is the same, always open.' },
```
## task
Let people make the background of their page with a gradient picker.
## also
gradient editor|gradient generator|color stops|background picker|css gradient
## skill
| Blend | a gradient made by hand, as CSS | `GlassGradientPicker`, `GlassGradientPanel` | `gradient-picker` |
## imports
| `GlassGradientPicker`, `GlassGradientPanel`, `parseGradient`, `formatGradient` | `glass-gradient-picker` | `value`, `onValueChange`, `onValueCommit`, `presets`, `types`, `maxStops`, `alpha`, `size`, `showValue` |
## agents
- `glass-gradient-picker.tsx` (blend): Color Picker's button, pane and `Mixer` (all imported from it) with a bar above: one canvas, one lens (`DROP`, `OPTICS`) on the colour that is picked, rings for the others, a native button with the role of a slider for each. The row of stops is always in order: `move` puts one past another and `pick` goes with it, and the focus goes with `picked`. Values go through `useAsked`; its key is the CSS text. The group says `data-slot="color-picker"`, for that is how UI SDK's label finds a group whose button it gives the focus.
## index
export { formatGradient, GlassGradientPanel, GlassGradientPicker, parseGradient, type GlassGradient, type GlassGradientPanelProps, type GlassGradientPickerProps, type GlassGradientPreset, type GlassGradientStop, type GlassGradientType } from './glass-gradient-picker'
## shared
`src/components/liquid-glass/glass-color-picker.tsx`: `export` before `SQUARES`, `DROP`, `UNITS`, `OPTICS`, `type Shared`, `Mixer` and `useMixer`, nothing else, so that the pane is Color Picker's and not a copy. In a commit of its own, "Shared: …".
## edges
- The value: eleven ways to write one and nine that are none, checked against `CSS.supports`; late, in a transition, refusing, taken away, moved from outside, nonsense; one past another and back; two in one place; at both ends.
- Data: twelve clear colours in a narrow pane, long German names, an angle of 359.5.
- In a form: sent once under its name, also while it is shut, and no part of the mixer with it; reset in silence; `input`; the label finds the button; off by a field; a fieldset that goes off while a drop is held and on again; Enter in a field does not send.
- Pointer and finger: other button, far outside, on one and beside it, at the most, called off (also one only just added), page does not scroll, Escape in the middle.
- Keyboard: every key, Shift, Control, held (one commit), Delete, the focus after each; by Tab alone each colour can be picked and changed; Tab while one is held.
- Open and close: focus back to the button; three Escapes in a Dialog: the drop, the pane, the dialog. The rest is Color Picker's.
- Where it stands: the nine places and eight looks of `edges.cjs`.
- Glass and theme: light, dark, plain, phone; colours and drop read from the drawn picture.
- Motion: reduced motion at once; the queue runs down through the mixer as one.
- React and the server: twenty times on and off, server against browser, ref, id, style, class and data of the user's.
## results
CHECK PASS, CONSISTENT, HOOKS PASS, tsc clean but for the two known. scenes: ALL PASS. edges: ALL PASS (Basic, Many, Long). shoot: ALL PASS for both demos, pictures looked at in both themes, open, held, on a phone.
Not tried, for it cannot be here: Safari, Firefox, a real phone, a real screen reader, smoothness on a real screen.
