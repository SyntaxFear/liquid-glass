---
slug: hold-button
title: Hold Button
name: GlassHoldButton
file: glass-hold-button.tsx
kind: buttons
after: slide-to-confirm
sdk: bindHold (UI SDK's core), Button
---
## decided
Slide to Confirm asks for a way across a wide track, Popconfirm for a second button. This asks for time, in the place of one button.

| Piece | Part |
| --- | --- |
| the press, the keys, Escape, a finger that scrolls | UI SDK's `bindHold` |
| the button | GlassButton, or GlassSoftButton with `variant="soft"` |
| the colour | the second glass of GlassToggle, in its tones, cut at the front |
| the words that change | GlassSwap, Glyph, GlassSpinner |
| the shake | `useRefusal` of `glass-pressed.ts` |

Left open and decided: names as in Slide to Confirm and Action Button (`onConfirm`, `onConfirmError`, `pendingLabel`, `successLabel`, `errorLabel`, `resetAfter`, which is 0). It confirms the moment the end is reached, the finger still down. A press that is too short is not answered with words: the colour that comes and goes says it. A click with no press behind it (a screen reader, a switch, a voice) asks for a second click, since a hold cannot be sent. A finger may wander 24 px. `children` is a string: it is the name, and stands in two colours. Room is kept for every word it is given.
## page
```ts
{
    slug: 'hold-button',
    group: 'components',
    title: 'Hold Button',
    name: 'GlassHoldButton',
    description: 'A button that has to be held. A colour runs over it for as long as it is, the words change where it passes them, and what cannot be undone happens only at the end. Let go sooner, and it runs back.',
    verb: 'Confirm',
    signature: 'Hold it: red glass runs over the button, and only at the end does it happen.',
    hero: 'glass-hold-button-basic',
    blocks: [
      {
        type: 'when',
        use: [
          'What cannot be undone, where a dialog would be too much: deleting, leaving, stopping.',
          'Actions in a row or a panel, where Slide to Confirm has no room.',
          'What one could set off by accident with a tap.',
        ],
        avoid: [
          'What can be undone: do it at once, and offer Undo in a Toast.',
          'A choice that needs explaining first: use Alert Dialog, or Popconfirm beside the button.',
          'The one large step at the end, such as paying: use Slide to Confirm.',
        ],
      },
      { type: 'install', item: 'hold-button' },
      {
        type: 'note',
        text: 'The press is UI SDK\'s, so it needs `@ui-sdk/core` and `@ui-sdk/react`. The install command adds them at the exact version this was built on: UI SDK is in beta and its API may still change.',
      },
      h('Usage'),
      {
        type: 'code',
        title: 'app.tsx',
        code: `import { GlassHoldButton } from '@/components/liquid-glass/glass-hold-button'

<GlassHoldButton
  pendingLabel="Deleting"
  successLabel="Deleted"
  onConfirm={() => deleteProject(project.id)}
>
  Hold to delete
</GlassHoldButton>`,
      },
      {
        type: 'p',
        text: 'Say in the words that it is held. `onConfirm` runs once the colour has reached the end, with the finger still down. Return a promise, and the button waits for it: a spinner, then a check. It stays done; `resetAfter` opens it again.',
      },
      h('Examples'),
      { type: 'demo', id: 'glass-hold-button-panel', title: 'In a panel' },
      {
        type: 'p',
        text: 'On a panel, a card or in a dialog use `variant="soft"`: it has no glass of its own. The second one here fails: the colour runs back, the button shakes, and `errorLabel` stands there until it is held again.',
      },
      { type: 'demo', id: 'glass-hold-button-tones', title: 'Tones and time' },
      {
        type: 'p',
        text: '`tone` is the colour that runs and `duration` how long it takes, 1200 ms unless you say otherwise. The longer, the heavier the step feels; over two seconds it is a test of patience.',
      },
      h('API reference'),
      {
        type: 'props',
        rows: [
          { name: 'children', type: 'string', description: 'The words, and its name: Hold to delete.' },
          { name: 'onConfirm', type: '() => unknown', description: 'Runs once it has been held to the end. Return a promise to stay pending until it settles.' },
          { name: 'onConfirmError', type: '(error: unknown) => void', description: 'Runs with the reason when `onConfirm` throws or rejects.' },
          { name: 'duration', type: 'number', default: '1200', description: 'How long it is held, in milliseconds.' },
          { name: 'pendingLabel / successLabel', type: 'string', description: 'What it says while it waits and once it is done. Without them the words stay.' },
          { name: 'errorLabel', type: 'string', description: 'Takes the place of the words after a failure, until the next press.' },
          { name: 'againLabel', type: 'string', default: "'Press again'", description: 'What it says to someone who sent a click and cannot hold. A second click confirms.' },
          { name: 'resetAfter', type: 'number', default: '0', description: 'Milliseconds after a success before it can be held again. 0: it stays done.' },
          { name: 'icon / iconOnly', type: 'ReactNode / boolean', description: 'An icon before the words, or alone in a circle; the words are its name then.' },
          { name: 'tone', type: "'red' | 'blue' | 'green' | 'orange' | 'neutral'", default: "'red'", description: 'The colour that runs over it.' },
          { name: 'variant', type: "'glass' | 'soft'", default: "'glass'", description: '`soft` stands on a panel or in a list and has no glass of its own.' },
          { name: 'size', type: "'sm' | 'md' | 'lg'", default: "'md'", description: '32, 40 or 48 px tall; `soft` is 28, 32 or 40.' },
          { name: 'disabled', type: 'boolean', default: 'false', description: 'Dimmed, and it cannot be held. A hold under way counts no more.' },
          { name: 'surface / tint / pull', type: 'GlassSurfaceOptions / number / boolean', description: 'Button\'s own, for the `glass` variant.' },
          { name: 'className', type: 'string', description: 'On the button.' },
        ],
      },
      h('Accessibility'),
      {
        type: 'list',
        items: [
          'Space and Enter hold it as a finger does. Escape lets go, and leaves a dialog around it open.',
          'A screen reader, a switch or a voice sends a click and cannot hold: it is asked to press again, and the second click confirms.',
          'What it waits for, what is done and what failed are said aloud.',
          'With reduced motion the colour comes up all over instead of running, in the same time.',
        ],
      },
    ],
  },
```
## item
```ts
{
    name: 'hold-button',
    title: 'GlassHoldButton',
    description: 'Confirm: a button that has to be held. A colour runs over it, the words change where it passes them, and the action runs only at the end; let go sooner and it runs back. Needs @ui-sdk/core and @ui-sdk/react.',
    entries: [liquid('glass-hold-button.tsx')],
    dependencies: ['@ui-sdk/core', '@ui-sdk/react'],
  },
```
## change
```ts
{ kind: 'new', page: 'hold-button', text: 'Hold Button: a colour runs over it for as long as it is held, and what cannot be undone happens only at the end.' },
```
## task
Make people hold the delete button for a second before the project is deleted.
## also
hold to confirm|long press button|press and hold|hold to delete|hold to submit|confirm button
## skill
| Confirm | One button for what cannot be undone, held until its colour is full | `GlassHoldButton` | `hold-button` |
## imports
| `GlassHoldButton` | `glass-hold-button` | `onConfirm` (a promise keeps it waiting), `duration`, `pendingLabel`, `successLabel`, `errorLabel`, `resetAfter`, `tone`, `icon`, `iconOnly`, `variant`, `size` |
## agents
- `glass-hold-button.tsx` (confirm): UI SDK's `bindHold` on GlassButton or GlassSoftButton. Three layers are cut at one line that travels: the fill (GlassToggle's second glass) and the words in its colour before it, the words in the button's colour behind it; keep their numbers the same (`PAST`), or the line breaks. Once full the classes say it (`data-full`) and no animation is held. A click that no press made asks for a second one; the click after a short press of a finger or key is that press's and asks nothing. `spoilt` is a hold that was switched off half way.
## index
export { GlassHoldButton, type GlassHoldButtonProps, type GlassHoldButtonSize, type GlassHoldState } from './glass-hold-button'
## shared
none
## edges
- The value: held to the end once; not twice; an action that waits, fails, throws at once; done and opened again.
- Data: Georgian and German words, no icon, an icon alone, forty in a panel.
- In a form: it sends nothing and is none of its fields; Enter in a field still sends.
- Pointer and finger: too short, moved off, a hand that shakes, the right button, a finger that scrolls, off, switched off and on while it is held.
- Keyboard: Space and Enter, held and short, key repeat, Escape, the focus taken away; the focus stays.
- Open and close: in a Dialog the first Escape lets go and the next one closes; gone before its answer.
- Where it stands: by machine in nine places; 320 px; a width of your own.
- Glass and theme: glass and soft, five tones, light and dark, with and without WebGL2.
- Motion: the front and the two colours of the words meet at one line, also right to left; reduced motion fades.
- React and the server: by machine; a parent that draws itself again 25 times a second, at rest and while it is held.
## results
check: PASS. consistent: CONSISTENT. tsc: the known error only. hooks: PASS. shoot: ALL PASS (light, dark, phone, no WebGL). edges: ALL PASS. scenes: ALL PASS; five parts broken on purpose, each failed its own cases.
Not tried: Safari, Firefox, a real phone, a real screen reader (its clicks were sent as it sends them).
Unsure: the front is a straight line across round glass, and cuts the shadow under it straight too while it runs.
