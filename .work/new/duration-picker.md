---
slug: duration-picker
title: Duration Picker
name: GlassDurationPicker
file: glass-duration-picker.tsx
kind: dates
after: date-reel
sdk: none
---
## decided
How long something takes, on wheels of units. Date Reel and Time Picker choose a time of day; this is a length of time, with no clock and no half of the day.

| Piece | Part |
| --- | --- |
| the wheels, the band, the motion, the keys | `GlassWheelPicker`, `GlassWheel`, unchanged |
| the units and the numbers | `Intl`, in the page's language |
| a value that a parent refuses or gives late | `useAnswers` |
| the form | one field out of sight, as Wheel Picker's; `useReset`, `tellForm` |
| the Field | `useFieldControl`; it names the group, and each wheel keeps its own name |

Left open and decided: the value is a number of milliseconds, as Stopwatch's laps. `null` is no time yet, and what it starts with: 0 is a time. The lower wheels go round and carry nothing over. Over `min` or `max` the whole is brought back to the end. A value between two steps, or past the last entry, has a row of its own, so that what is seen is what is sent. A reset jumps, as Wheel Picker's. Phone: the same; no keyboard comes up. Reduced motion: an entry is there at once. No WebGL2: the same, there is no glass.
## page
```ts
{
    slug: 'duration-picker',
    group: 'components',
    title: 'Duration Picker',
    name: 'GlassDurationPicker',
    description: 'How long something takes, turned in on wheels: hours and minutes, or whichever units you name, under one band. With a shortest and a longest time, and one value for a form.',
    verb: 'Allot',
    signature: 'Hours and minutes on two wheels, and one length of time comes out.',
    hero: 'glass-duration-picker-basic',
    blocks: [
      {
        type: 'when',
        use: [
          'A length of time somebody sets: a timer, a meeting, a rest between two sets.',
          'A touch screen, where turning is quicker than typing.',
        ],
        avoid: [
          'A time of day: use Time Picker, or Date Reel with `mode="time"`.',
          'From one day to another: use Date Range Picker.',
          'Three or four usual lengths: use Toggle Group or Choice Card.',
        ],
      },
      { type: 'install', item: 'duration-picker' },
      {
        type: 'note',
        text: 'The Field it stands in and the page\'s language are UI SDK\'s, so Duration Picker needs `@ui-sdk/core` and `@ui-sdk/react`. The install command adds them at the exact version this was built on: UI SDK is in beta and its API may still change.',
      },
      h('Usage'),
      {
        type: 'code',
        title: 'app.tsx',
        code: `import { GlassDurationPicker } from '@/components/liquid-glass/glass-duration-picker'

const MINUTE = 60_000

<GlassDurationPicker aria-label="Cook for" defaultValue={45 * MINUTE} step={5} onValueChange={setTime} />

// Minutes and seconds, from half a minute to ten:
<GlassDurationPicker aria-label="Rest" units={['minutes', 'seconds']} min={0.5 * MINUTE} max={10 * MINUTE} />`,
      },
      {
        type: 'p',
        text: 'A length of time is a number of milliseconds, as in Stopwatch. `onValueChange` runs once a wheel stands on a new entry, not while it turns by, and at once for a key. A value you set turns the wheels to it, and one your code refuses turns them back.',
      },
      {
        type: 'p',
        text: 'What `min` and `max` leave out is fainter, and no wheel comes to rest on it. If the hours are turned so that the whole would go over an end, the minutes turn back to it. A value of yours between two steps has a row of its own.',
      },
      h('Examples'),
      { type: 'demo', id: 'glass-duration-picker-form', title: 'In a form, from half an hour to three' },
      {
        type: 'p',
        text: 'Without a value there is no time yet: the wheels are quiet, and with `required` the form asks for one. In a Field, the label names the picker and its name is what is sent.',
      },
      h('API reference'),
      {
        type: 'props',
        rows: [
          { name: 'value / defaultValue', type: 'number | null', default: 'null', description: 'The length of time in ms: yours to keep, or only what it starts with. `null` is none.' },
          { name: 'onValueChange', type: '(value: number) => void', description: 'Called when a wheel stands on a new entry, with the whole of it in ms.' },
          { name: 'units', type: '(\'days\' | \'hours\' | \'minutes\' | \'seconds\')[]', default: '[\'hours\', \'minutes\']', description: 'Which wheels there are, the largest first.' },
          { name: 'step', type: 'number', default: '1', description: 'How far apart the entries of the last wheel are, in its unit.' },
          { name: 'min / max', type: 'number', description: 'The shortest and the longest, in ms. By default from nothing to under a day, or under 31 of them with `days`.' },
          { name: 'name / form / required', type: 'string / string / boolean', description: 'For a form: it gets the milliseconds under `name`, by default the name of the GlassField around it.' },
          { name: 'disabled / readOnly', type: 'boolean', default: 'false', description: 'It cannot be turned; or it can only be read.' },
          { name: 'intro', type: 'boolean', default: 'true', description: 'Whether the wheels turn in the first time they are seen.' },
          { name: 'locale', type: 'string', description: 'The language of the numbers and the units. By default the page\'s.' },
          { name: 'className', type: 'string', description: 'Its width: as wide as its wheels by default, `w-full` for that of its place.' },
          { name: '…', type: 'div props', description: 'Every other native prop goes to the picker: `aria-label`, `id`, `data-*`…' },
        ],
      },
      h('Accessibility'),
      {
        type: 'list',
        items: [
          'Each wheel is a listbox named after its unit, and an entry is read with it: 30 min.',
          'Arrow keys, Page Up and Down, Home and End turn a wheel; Left and Right go from one to the next; a number that is typed goes to it.',
          'With no time yet, Enter or Space takes what stands in the band.',
          'With reduced motion a wheel is at its entry at once.',
        ],
      },
    ],
  },
```
## item
```ts
{
    name: 'duration-picker',
    title: 'GlassDurationPicker',
    description: 'Allot: how long something takes, turned in on wheels of hours and minutes or of any units, with a shortest and a longest time, one value in milliseconds and a form (GlassWheelPicker included). Needs @ui-sdk/core and @ui-sdk/react.',
    entries: [liquid('glass-duration-picker.tsx')],
    dependencies: ['@ui-sdk/core', '@ui-sdk/react'],
  },
```
## change
```ts
{ kind: 'new', page: 'duration-picker', text: 'Duration Picker: how long something takes, turned in on wheels of hours and minutes.' },
```
## task
Let people set how long their workout rest is, between 30 seconds and 5 minutes, in steps of 5 seconds.
## also
timer|time span|length of time|hours and minutes|countdown setter
## skill
| Allot | How long something takes, in hours and minutes or other units | `GlassDurationPicker` | `duration-picker` |
## imports
| `GlassDurationPicker` | `glass-duration-picker` | `value` / `defaultValue` / `onValueChange` (ms or `null`), `units`, `step`, `min`, `max`, `name` |
## agents
- `glass-duration-picker.tsx` (allot): GlassWheels whose numbers add up to one value in ms. A turn is reckoned from what was last turned to (`latest`), not from what was last drawn, since two wheels may land together. The wheels' own fields are silenced for the form (`quiet`), which hears of one. Each wheel is named by itself (`aria-labelledby` is its own id), or a Field gives the first one the label of them all.
## index
export { GlassDurationPicker, type GlassDurationPickerProps, type GlassDurationUnit } from './glass-duration-picker'
## shared
It needs `glass-wheel-picker.tsx`: `new100/g1-inputs` at 8d6b4e51 is merged into this branch, unchanged. `.work/tools/consistent.cjs`: the name of this component is not taken for a duration class.
## edges
- The value: refused, 250 ms late with seven quick keys on two wheels, `null` and another from outside, turned on from none, two wheels landing together.
- Data: 7 among fives, steps of 7 and 45 that do not go into an hour, one day and two, four wheels in 248 px, 30 hours, negative, `NaN`, ends the wrong way round, a step of 0, no units, units in the wrong order or with one left out, Arabic digits, German words.
- In a form: name, required, reset, Field (label, message, focus), fieldset, sent once, the form's `onChange` once and by its name.
- Pointer and finger: tap, a tap on the other wheel while one turns, 320 px. Flick, drag and mouse wheel are Wheel Picker's own cases.
- Keyboard: arrows, End, Home, from wheel to wheel, Enter on none, over entries that are off.
- Open and close: opens nothing.
- Where it stands: by machine in nine places; `w-96`, `w-full` on a panel and in a Dialog with three wheels.
- Glass and theme: light, dark; there is no glass of its own.
- Motion: reduced is there at once.
- React and the server: by machine.
## results
check: PASS. consistent: CONSISTENT. tsc: the 2 known errors. hooks: PASS. shoot: ALL PASS (2 demos). edges: ALL PASS. scenes: ALL PASS. Three faults were found by the cases and repaired: the first wheel took the name of the Field, a turn from none forgot what stood on the other wheel, and a reset left the wheels where they were.
Not tried: Safari, Firefox, a real phone, a screen reader.
Unsure: nothing.
