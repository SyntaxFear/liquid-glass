---
slug: gantt-chart
title: Gantt Chart
name: GlassGanttChart
file: glass-gantt-chart.tsx
kind: lists
after: org-chart
sdk: none
---
## decided
A plan in which the bars hang on each other: take one, and what has to wait for it goes along. Event Calendar shows a week of appointments; here one sees weeks or years, and what comes after what.

| Piece | Part |
| --- | --- |
| when a task is, days and clock in words, moving by a day | Event Calendar's arithmetic, `glass-event-days.ts` (`spanOf`, `timesOf`, `nudged`, `clockOf`) |
| colours, the way of reading, the glass over a bar and its pane | Chart (`inkOf`, `useReading`, `ReadingGlass`, `RIM`), `useRide` keeps it on a bar that goes |
| going to other places | Chart's `useMoves` and `useAxis` |
| when a hand has a bar | `START` of the sortable list: a mouse after 4 px, a finger after 200 ms |
| a change that is answered late or refused | `useHeld` |
| names and words for moving | Event Calendar's: `start`, `end`, `locked`, `readOnly`, `now`, `labels`, `onTasksChange`, `onTaskChange` |
| the red line, the empty state, the table | Event Calendar's, `GlassEmptyState`, Chart's `Sheet` |

Glass: over the bar that is read, and its pane. The bars are plain.
Open, and decided: it fits its place and never scrolls sideways, as every chart here; so the days over it are written as days, weeks, months or years by the room there is. Under a hand the days that show stand still; held at their end or past it, there are more of them, step by step, so a task can be put off by weeks in one pull. It goes by whole days, and by springs from one to the next. What waits for a task is pushed on, never pulled back, and only where the two did not overlap before: a plan is left as somebody has made it. No groups of tasks and no share of days off: say so with the order and the colours.
## page
```ts
{
    slug: 'gantt-chart',
    group: 'components',
    title: 'Gantt Chart',
    name: 'GlassGanttChart',
    description: 'A plan: each task is a bar on the days it takes, with what has to wait for it hanging on it. Clear glass lies over the bar you read, and takes it to other days.',
    verb: 'Schedule',
    signature: 'Take a bar to later days, and all that waits for it is pushed on, one after the other.',
    hero: 'glass-gantt-chart-basic',
    blocks: [
      {
        type: 'when',
        use: [
          'A house, a launch, a move: what is done when, and what waits for what.',
          'A year at a glance, only to be read.',
        ],
        avoid: [
          'Appointments with their hours: use Event Calendar.',
          'What has happened, one after the other: use Timeline.',
          'Steps and questions without days: use Flow Diagram.',
        ],
      },
      { type: 'install', item: 'gantt-chart' },
      h('Usage'),
      {
        type: 'code',
        title: 'app.tsx',
        code: `import { useState } from 'react'
import { GlassGanttChart } from '@/components/liquid-glass/glass-gantt-chart'

export function Plan() {
  const [tasks, setTasks] = useState([
    { value: 'roof', label: 'Roof', start: '2026-10-12', end: '2026-10-16', progress: 60 },
    { value: 'walls', label: 'Walls', start: '2026-10-19', end: '2026-10-23', after: 'roof' },
  ])
  return <GlassGanttChart aria-label="The house" tasks={tasks} onTasksChange={setTasks} />
}`,
      },
      {
        type: 'p',
        text: '`start` and `end` are days as you read them off the wall, and `end` is the last one. It fits its place: days, weeks, months or years stand over it, whichever there is room for. In a narrow place the names stand over their bars. Needs UI SDK\'s packages (`@ui-sdk/core` and `@ui-sdk/react`).',
      },
      h('Examples'),
      { type: 'demo', id: 'glass-gantt-chart-year', title: 'A year, only to be read' },
      {
        type: 'p',
        text: 'Without `onTasksChange` and `onTaskChange` your `tasks` are only read. A `milestone` is a day to reach. Where one task says its `progress`, every bar shows what is done and what is not.',
      },
      h('API reference'),
      {
        type: 'props',
        rows: [
          { name: 'tasks', type: 'GlassGanttTask[]', description: 'From top to bottom: `value` (its own), `label`, `start`, `end` (the last day; the same day by default), `progress` from 0 to 100, `after` (the `value` it waits for, or several), `milestone`, `tone`, `description`, `locked`. With a time, `"2026-10-12T09:00"`, a task takes a part of a day.' },
          { name: 'defaultTasks', type: 'GlassGanttTask[]', description: 'The tasks at first, when the chart keeps them itself.' },
          { name: 'onTasksChange', type: '(tasks: GlassGanttTask[]) => void', description: 'Runs with all the tasks after one was moved or made longer. With it the bars can be taken.' },
          { name: 'onTaskChange', type: '(task: GlassGanttTask, was: GlassGanttTask) => void', description: 'Runs with each task that is somewhere else now, also those that were pushed on: for your server.' },
          { name: 'readOnly', type: 'boolean', default: 'false', description: 'Nothing can be moved.' },
          { name: 'tone', type: 'GlassChartTone', default: "'blue'", description: 'The colour of the bars; a task may have its own.' },
          { name: 'color', type: 'string', description: 'A colour of your own in place of `tone`.' },
          { name: 'now', type: 'string', default: 'today', description: 'The day, or the time, the red line stands at.' },
          { name: 'active', type: 'string | null', description: 'The task that is read. `defaultActive` for the first one, `onActiveChange` to know.' },
          { name: 'labels', type: 'Partial<GlassGanttLabels>', description: 'The chart\'s own words in your language.' },
          { name: 'locale', type: 'string', default: '<html lang>', description: 'The language of the days.' },
          { name: 'empty', type: 'ReactNode', default: "'Nothing planned'", description: 'What is said when there are no tasks.' },
          { name: 'className', type: 'string', description: 'On the whole: its width.' },
        ],
      },
      h('Accessibility'),
      {
        type: 'list',
        items: [
          'It is one stop for Tab. The up and down arrow keys go from task to task, Home and End to the first and the last. Give it an `aria-label`.',
          'Space lifts a task, the left and right arrow keys move it by a day, with Shift its end; Space lets it go and Escape puts it back. All of it is said to a screen reader, which has the plan as a table too.',
          'A finger that rests on a bar takes it; one that goes on scrolls the page.',
          'On a page that is read from right to left the days run to the left.',
          'With reduced motion everything is where it goes at once. Without WebGL2 the glass is a plain ring.',
        ],
      },
    ],
  },
```
## item
```ts
{ name: 'gantt-chart', title: 'GlassGanttChart', description: 'Schedule: tasks as bars on their days, with what waits for them, to be read and moved. Needs @ui-sdk/core and @ui-sdk/react.', entries: [liquid('glass-gantt-chart.tsx')], dependencies: ['@ui-sdk/core'] },
```
## change
```ts
{ kind: 'new', page: 'gantt-chart', text: 'Gantt Chart: tasks as bars on their days. Take one, and what has to wait for it goes along.' },
```
## task
Make a plan of our launch as a Gantt chart: tasks with their days, what waits for what, and let me move them.
## also
project plan|roadmap|project timeline|schedule chart|milestones
## skill
| Schedule | tasks on their days, and what waits for what | `GlassGanttChart` | `gantt-chart` |
## imports
| `GlassGanttChart` | `glass-gantt-chart` | `tasks` (`value`, `label`, `start`, `end`, `progress`, `after`, `milestone`), `onTasksChange`, `now` |
## agents
- `glass-gantt-chart.tsx` (schedule): days are Event Calendar's minutes (`glass-event-days.ts`); `moved` says where all tasks are with one somewhere else, and is the only place that knows what pushes what. Under a hand `held.range` keeps the days still: without it the scale runs away under the pointer. Bars, arrows, the grip and the lens are drawn by one `paint` on every frame, so an arrow ends at its bar; what a render brings is painted once more after it. The hand is its own small one and not the sortable list's: a bar never leaves its row.
## index
export { GlassGanttChart, type GlassGanttChartProps, type GlassGanttLabels, type GlassGanttTask } from './glass-gantt-chart'
## shared
- `glass-chart.tsx`: `useSeen` also counts a drawing that has reached the middle of the window, for one much taller than the window never showed a quarter of itself and stayed empty. Nothing changes for one that fits.
- `glass-chart.tsx`: `useRide` stands there (it came with Flow Diagram).
- `glass-parts.tsx`: `useHeld`, word for word as `new100/w3-menus` has it.
## edges
- The value: refused, 80 ms late with two quick moves, written anew in every render, kept by itself, the active one from outside or not there: tested.
- Data: none, one, a day that is none, a year half typed, an end before its start, hours, centuries, ages, a circle, waits for itself or for nobody, the same name twice, `__proto__`, overlaps, `progress` over 100, under 0 and no number, 120 tasks, long German and Arabic names, an emoji, gone while it is held: tested.
- In a form: does not apply.
- Pointer and finger: move, end, thrown far away, Escape in the middle, a finger that rests, one that does not, `touchcancel`: tested. A second finger and a pen: the same code as the first, not tried.
- Keyboard and screen reader: every key, lifted, longer, let go, put back, Tab away while it is held, a locked one, what is said, the table: tested.
- Open and close: the glass; Escape in a Dialog puts back the task and leaves the dialog open: tested.
- Where it stands: `edges.cjs`; 390 px, right to left with hand and keys: tested.
- Glass and theme: light, dark, no WebGL2: pictures, also while a bar is held.
- Motion: bar, arrow and glass together in every frame; at once with reduced motion.
- React and the server: `edges.cjs`.
## results
CHECK PASS, CONSISTENT, HOOKS PASS, tsc clean but for dialog-lab. scenes, edges and shoot of both demos: ALL PASS, pictures looked at.
Ten breaks put in on purpose, all seen: more days while it is held, a line through a name, what is pushed on, what stops it, the grip, the days that stand still, one that is lost, years that are none, a finger that does not rest, the hand from right to left.
Not tried, for it cannot be here: Safari, Firefox, a real phone, a real screen reader, smoothness on a real screen.
