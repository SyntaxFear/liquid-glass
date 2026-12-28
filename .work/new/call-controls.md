---
slug: call-controls
title: Call Controls
name: GlassCallControls
file: glass-call-controls.tsx
kind: media
after: voice-input
sdk: Toggle, Tooltip, Button
---
## decided
Toolbar is for the tools of an editor and folds; these are the few big discs of a call, over a picture, with the one red button.

| Piece | Part |
| --- | --- |
| what is on or off | GlassToggle, an icon alone, with its flood |
| leave, decline, answer | GlassButton, tinted in the kit's red and green (`PICKED_RED`, `PICKED_GREEN`) |
| their names | GlassTooltip, or words under them (`showLabels`), on the frost of the time |
| while Answer waits | GlassSpinner in the disc |
| the time over them | GlassMarker's frosted pill, the clock of Audio Player |
| the arrow keys | `useRoving` |

Left open and decided. Each disc is glass by itself, not one bar: they lie on a face, and what is between them stays clear. A name says what a press does to the thing (Mute, Stop video) and stays the same; whether it is pressed says the rest. Off by you is red, on by you is blue. `level` is a number you measure: nothing here asks for a microphone. The ring is green and goes when one is muted. One that is disabled can still be reached with the arrows, as in Toolbar, so that its name can be read. No part for a call's list of people or a grid of pictures: that is a page's.
## page
```ts
{
    slug: 'call-controls',
    group: 'components',
    title: 'Call Controls',
    name: 'GlassCallControls',
    description: 'The buttons of a call: microphone, camera, screen, and the red one that ends it. Round discs of glass over the picture, with the time of the call above them.',
    verb: 'Talk',
    signature: 'Press the microphone: red glass floods the disc and a line goes through the icon. While you speak a green ring stands round it.',
    hero: 'glass-call-controls-basic',
    blocks: [
      {
        type: 'when',
        use: [
          'A video or voice call, over the picture of who is there.',
          'A call that comes in: Answer and Decline.',
          'A room to listen in, a live lesson, a recording with people in it.',
        ],
        avoid: [
          'Recording a voice note: use Voice Input.',
          'Playing a film or a song: use Video Player or Audio Player.',
          'The tools of an editor: use Toolbar, which folds.',
        ],
      },
      { type: 'install', item: 'call-controls' },
      {
        type: 'note',
        text: 'Its buttons and tooltips are built on UI SDK, so it needs `@ui-sdk/core` and `@ui-sdk/react`. The install command adds them at the exact version this was built on: UI SDK is in beta and its API may still change.',
      },
      h('Usage'),
      {
        type: 'code',
        title: 'call.tsx',
        code: `import { GlassCallAction, GlassCallControl, GlassCallControls } from '@/components/liquid-glass/glass-call-controls'

<GlassCallControls startedAt={call.startedAt} className="absolute inset-x-0 bottom-6">
  <GlassCallControl kind="microphone" pressed={muted} onPressedChange={setMuted} />
  <GlassCallControl kind="camera" pressed={hidden} onPressedChange={setHidden} />
  <GlassCallControl kind="screen" pressed={shares} onPressedChange={setShares} />
  <GlassCallAction kind="leave" onAction={hangUp} />
</GlassCallControls>`,
      },
      {
        type: 'p',
        text: 'It draws the buttons and tells you of a press. The call, the microphone and the camera are yours: nothing here listens or looks. `level` takes how loud the voice is, from 0 to 1, as your call measures it.',
      },
      h('Examples'),
      { type: 'demo', id: 'glass-call-controls-incoming', title: 'A call that comes in' },
      {
        type: 'p',
        text: 'Return a Promise from `onAction` and the button waits until it settles. `status` puts words where the time is, and `showLabels` writes the names under the discs.',
      },
      h('API reference'),
      {
        type: 'props',
        rows: [
          { name: 'children', type: 'ReactNode', description: 'GlassCallControls and GlassCallActions, in order.' },
          { name: 'startedAt', type: 'Date | number | null', description: 'When the call began: over the buttons stands how long it has been.' },
          { name: 'status', type: 'ReactNode', description: 'Words in place of that time.' },
          { name: 'size', type: "'md' | 'lg' | 'xl'", default: "'lg'", description: 'Discs of 40, 48 or 64 px.' },
          { name: 'showLabels', type: 'boolean', default: 'false', description: 'The names stand under the discs, not in a tooltip.' },
          { name: 'locale', type: 'string', description: "The language the time is written in. Default: the page's." },
          { name: 'className', type: 'string', description: 'On the whole of it: its place, its width.' },
          { name: 'GlassCallControl kind', type: "'microphone' | 'camera' | 'speaker' | 'screen' | 'hand' | 'captions'", description: 'What it turns on and off: it brings the icon, the name and the colour.' },
          { name: 'GlassCallControl label', type: 'string', description: 'Its name. Default: that of the `kind`, in English.' },
          { name: 'GlassCallControl icon / pressedIcon', type: 'ReactNode', description: 'Icons of your own.' },
          { name: 'GlassCallControl pressed', type: 'boolean', default: 'false', description: 'Whether it is pressed (muted, stopped, shared), when that is yours to keep; else `defaultPressed`.' },
          { name: 'GlassCallControl onPressedChange', type: '(pressed, details) => void', description: 'Runs with the new state.' },
          { name: 'GlassCallControl level', type: 'number', description: 'How loud the voice is, 0 to 1: a ring round the disc.' },
          { name: 'GlassCallControl shortcut', type: 'string', description: 'The keys that do the same (`mod+d`), written in the tooltip. Bind them yourself.' },
          { name: 'GlassCallControl tone', type: "'red' | 'blue' | 'green' | 'orange' | 'neutral'", description: 'The colour while it is pressed.' },
          { name: 'GlassCallAction kind', type: "'leave' | 'decline' | 'answer'", default: "'leave'", description: 'Red, red or green.' },
          { name: 'GlassCallAction label', type: 'string', description: 'Its name. Default: `Leave`, `Decline` or `Answer`.' },
          { name: 'GlassCallAction onAction', type: '() => unknown', description: 'Runs when it is pressed. Return a Promise and it waits until that settles.' },
          { name: 'GlassCallAction onActionError', type: '(error) => void', description: 'Runs when that fails: it can be pressed again.' },
        ],
      },
      h('Accessibility'),
      {
        type: 'list',
        items: [
          'The row is a toolbar: one tab stop, the arrow keys, Home and End.',
          'Each button has a name that stays the same, and says whether it is pressed. The line through the icon says it too, besides the colour.',
          '`status` is read out when it changes. The time is not.',
          'With reduced motion the ring of the voice gets brighter and does not grow.',
        ],
      },
    ],
  },
```
## item
```ts
{
    name: 'call-controls',
    title: 'GlassCallControls',
    description: 'Talk: the buttons of a video or voice call as round discs of glass, with microphone, camera, screen, hand, answer, decline and leave, a ring for the voice and the time of the call. Needs @ui-sdk/core and @ui-sdk/react.',
    entries: [liquid('glass-call-controls.tsx')],
    dependencies: ['@ui-sdk/core', '@ui-sdk/react'],
  },
```
## change
```ts
{ kind: 'new', page: 'call-controls', text: 'Call Controls: microphone, camera, screen and the red button, as discs of glass over a call.' },
```
## task
Put mute, camera and hang-up buttons over my video call.
## also
video call|mute button|hang up|end call|meeting controls|answer call|decline|phone call|call bar
## skill
| Talk | The buttons of a voice or video call | `GlassCallControls` | `call-controls` |
## imports
| `GlassCallControls`, `GlassCallControl`, `GlassCallAction` | `glass-call-controls` | `startedAt`, `status`, `size`, `showLabels`; `kind`, `pressed`, `onPressedChange`, `level`; `kind`, `onAction` |
## agents
- `glass-call-controls.tsx` (talk): GlassToggles and tinted GlassButtons in a row, each its own glass. It never touches a microphone or a camera: `level` is a number of the user's. A disabled one is `aria-disabled`, so that it can be reached and its tooltip read. The time is only written in the browser, since the server has another clock; its room is kept.
## index
export { GlassCallAction, GlassCallControl, GlassCallControls, type GlassCallActionProps, type GlassCallControlKind, type GlassCallControlProps, type GlassCallControlsProps, type GlassCallControlsSize } from './glass-call-controls'
## shared
`.work/tools/edges.cjs`: the same change as on new100/w2-buttons (549d404d), taken over as it is: a GlassToggle's flood is not glass on glass.
## edges
- The value: a parent that refuses; `level` past its ends and NaN; a start that is still to come, `null`, past the hour.
- Data: ten buttons, long German, Georgian and Arabic names; an icon and a name of one's own.
- In a form: sends nothing and has no field.
- Pointer and finger: press, tap, double click on Leave; a Promise that waits, fails, and ends after the page has gone; one that throws at once.
- Keyboard: one tab stop, arrows (also right to left), Home, End, Space, a disabled one.
- Open and close: in a Dialog Escape reaches it; the tooltip opens on focus.
- Where it stands: by machine in nine places; 320 and 500 px, where the discs wrap.
- Glass and theme: by machine, light and dark, with and without WebGL2; the demo over a picture.
- Over a film: the names are read over a dark one on a light page and the other way round; a press beside the discs is the film's.
- Motion: with reduced motion the ring does not grow.
- React and the server: by machine; a parent that draws itself again 25 times a second.
## results
check: CHECK PASS. consistent: CONSISTENT. tsc: the known error only. hooks: HOOKS PASS. shoot: ALL PASS (light, dark, phone, no WebGL). edges: ALL PASS. scenes: ALL PASS; three parts broken on purpose failed their own cases.
Not tried: Safari, Firefox, a real phone, a screen reader; a real call; the discs over a film that plays.
Unsure: over a film that plays, the glass shows the picture as it was when it last looked.
