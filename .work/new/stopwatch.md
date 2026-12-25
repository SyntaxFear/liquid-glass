---
slug: stopwatch
title: Stopwatch
name: GlassStopwatch
file: glass-stopwatch.tsx
kind: dates
after: number-ticker
sdk: none
---
## decided
How long something takes, started and stopped by hand, with laps. Number Ticker goes to a number or down to a day by itself.

| Piece | Part |
| --- | --- |
| the pane | `GlassCard`, or nothing (`plain`) |
| Start and Stop, Lap and Reset | `GlassSoftButton`: `solid`, `destructive`, quiet |
| the number | text, written frame by frame; in whole seconds `GlassCounter follow="near"`, as Number Ticker's cells |
| the laps | rows of 40 px with the kit's lines, `TONE` for the fastest and the slowest |
| the list that grows | `slideHeight`, `tellGlass` |
| more laps than fit | `GlassScrollBar` |
| laps that a parent gives late | `useAnswers` |

Left open and decided: hundredths do not roll (a drum takes most of a second), so they are text. It reckons with `Date.now()`, since `performance.now()` stands still while some machines sleep; a clock set back takes nothing away. The moment of the press counts, not that of the next render. No keys of its own beside the two buttons'. The lap that runs is shown from the first lap on. Phone: the same. Reduced motion: whole seconds while it runs. No WebGL2: a frosted card.
## page
```ts
{
    slug: 'stopwatch',
    group: 'components',
    title: 'Stopwatch',
    name: 'GlassStopwatch',
    description: 'How long something takes, with its laps. Start and Stop are one button, Lap and Reset the other; the fastest and the slowest lap are named.',
    verb: 'Time',
    signature: 'Start, stop, take laps: the fastest and the slowest find their own names.',
    hero: 'glass-stopwatch-basic',
    blocks: [
      {
        type: 'when',
        use: [
          'Something that is timed by hand: a run, an exercise, a round of a game.',
          'The time that goes into a task (`precision={0}`, `lappable={false}`).',
        ],
        avoid: [
          'The time until a day: use Number Ticker with `until`.',
          'A length of time that somebody chooses: use Duration Picker.',
          'How far something has come: use Progress Circle.',
        ],
      },
      { type: 'install', item: 'stopwatch' },
      {
        type: 'note',
        text: 'The page\'s language comes from UI SDK\'s dates, so Stopwatch needs `@ui-sdk/core` and `@ui-sdk/react`. The install command adds them at the exact version this was built on: UI SDK is in beta and its API may still change.',
      },
      h('Usage'),
      {
        type: 'code',
        title: 'app.tsx',
        code: `import { GlassStopwatch } from '@/components/liquid-glass/glass-stopwatch'

<GlassStopwatch aria-label="Run" onLapsChange={setLaps} />

// Whole seconds, no laps, on a surface of your own:
<GlassStopwatch variant="plain" precision={0} lappable={false} defaultValue={spent} onRunningChange={(running, ms) => running || save(ms)} />`,
      },
      {
        type: 'p',
        text: 'Every length of time is a number of milliseconds. It goes by the clock, so a tab in the background or a phone that slept has lost nothing. To carry on after a reload, keep what `onRunningChange` tells you and give it back as `defaultValue`.',
      },
      h('Examples'),
      { type: 'demo', id: 'glass-stopwatch-plain', title: 'The time in a task' },
      {
        type: 'p',
        text: 'In whole seconds the digits roll, as in Number Ticker. Without laps there is one button while it runs.',
      },
      h('API reference'),
      {
        type: 'props',
        rows: [
          { name: 'defaultValue', type: 'number', default: '0', description: 'The time that has gone by already, in ms.' },
          { name: 'running / defaultRunning', type: 'boolean', default: 'false', description: 'Whether it runs: yours to keep, or only from the start.' },
          { name: 'onRunningChange', type: '(running: boolean, ms: number) => void', description: 'Called at Start and at Stop, with the time on it.' },
          { name: 'laps / defaultLaps', type: 'number[]', description: 'How long each lap took, the first one first: yours to keep, or only from the start.' },
          { name: 'onLapsChange', type: '(laps: number[]) => void', description: 'Called with every lap, and with none at Reset.' },
          { name: 'onReset', type: '() => void', description: 'Called at Reset.' },
          { name: 'precision', type: '0 | 1 | 2', default: '2', description: 'How many places it has after the second. With 0 its digits roll.' },
          { name: 'lappable', type: 'boolean', default: 'true', description: 'Whether it takes laps.' },
          { name: 'size', type: '\'sm\' | \'md\' | \'lg\'', default: '\'md\'', description: 'A number of 32, 48 or 56 px. With hours on it, it is smaller where it would not fit.' },
          { name: 'variant', type: '\'glass\' | \'plain\'', default: '\'glass\'', description: '`plain` leaves the card out, for a panel or a dialog of your own.' },
          { name: 'disabled', type: 'boolean', default: 'false', description: 'Its buttons cannot be pressed.' },
          { name: 'startLabel / stopLabel / lapLabel / resetLabel', type: 'string', default: '\'Start\' / \'Stop\' / \'Lap\' / \'Reset\'', description: 'The words on its buttons.' },
          { name: 'lapName', type: '(lap: number) => string', description: 'The name of a lap. By default `Lap 3`.' },
          { name: 'lapsLabel / fastestLabel / slowestLabel', type: 'string', default: '\'Laps\' / \'Fastest\' / \'Slowest\'', description: 'The accessible name of the list, and what stands at two of them once there are three.' },
          { name: 'locale', type: 'string', description: 'The language of the digits and of what is read out. By default the page\'s.' },
          { name: 'className', type: 'string', description: 'Its width (18rem by default, 15 or 20 for the other sizes), its room (`p-*`) and its place.' },
          { name: '…', type: 'div props', description: 'Every other native prop goes to the card: `aria-label`, `id`, `data-*`…' },
        ],
      },
      h('Accessibility'),
      {
        type: 'list',
        items: [
          'The number is a timer: a screen reader does not follow it, and may be asked for it. When it stops, and at each lap, the time is said in words.',
          'Both buttons keep the focus while their words change.',
          'The fastest and the slowest lap have a word beside their colour.',
          'With reduced motion only whole seconds go by, and the rest is there once it stops. Without WebGL2 the card is a frosted one.',
        ],
      },
    ],
  },
```
## item
```ts
{
    name: 'stopwatch',
    title: 'GlassStopwatch',
    description: 'Time: how long something takes, started and stopped by hand, with laps of which the fastest and the slowest are named, by the clock and not by frames. Needs @ui-sdk/core and @ui-sdk/react.',
    entries: [liquid('glass-stopwatch.tsx')],
    dependencies: ['@ui-sdk/core', '@ui-sdk/react'],
  },
```
## change
```ts
{ kind: 'new', page: 'stopwatch', text: 'Stopwatch: how long something takes, with laps of which the fastest and the slowest are named.' },
```
## task
Add a stopwatch to my running page that keeps the laps and saves them when I stop.
## also
timer|chronometer|laps|time tracker|elapsed time
## skill
| Time | How long something takes, started and stopped by hand, with laps | `GlassStopwatch` | `stopwatch` |
## imports
| `GlassStopwatch` | `glass-stopwatch` | `running` / `onRunningChange(running, ms)`, `laps` / `onLapsChange`, `precision`, `lappable`, `variant` |
## agents
- `glass-stopwatch.tsx` (time): two soft buttons, a number and a list on a GlassCard. The time is reckoned from `Date.now()` and the moment of the press; the digits are text written past React (`paint`) on every frame, and only while they are seen: do not put them in a state. In whole seconds they roll on GlassCounter. The number's size goes by its own width in em (`widthOf`) and the card's (`cqw`), so hours never widen it.
## index
export { GlassStopwatch, type GlassStopwatchProps } from './glass-stopwatch'
## shared
none
## edges
- The value: refused Start, Stop and lap; 300 ms late; five quick laps answered 80 ms late; run and stopped from outside; negative, `NaN`, 25 and 123 hours, one place cut and not rounded.
- Data: no laps, 200, `NaN` among them, very long names, Arabic digits.
- In a form: its buttons send nothing. It is no field.
- Pointer and finger: press, tap at 320 px, three times fast.
- Keyboard: Tab, Enter, Space; the focus stays when a button changes or goes off.
- Open and close: opens nothing.
- Where it stands: by machine in nine places; `w-96 p-8`, `w-full` in a Dialog, 320 px.
- Glass and theme: light, dark, plain on a panel; by machine without WebGL2.
- Motion: reduced shows whole seconds; the list slides by the kit's own.
- React and the server: by machine; nothing asked for once it is gone; nothing written off the screen; a clock set back.
## results
check: PASS. consistent: CONSISTENT. tsc: the 2 known errors. hooks: PASS. shoot: ALL PASS (2 demos). edges: ALL PASS. scenes: ALL PASS. Two cases failed on an earlier version and were repaired: a lap that is no number, and long words on the two buttons, which now stand under each other.
Not tried: Safari, Firefox, a real phone, a screen reader, a machine that really slept.
Unsure: whether the laps should show the running one from the start, before the first lap.
