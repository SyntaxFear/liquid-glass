<!-- Generated from src/docs/content.ts by scripts/ai-files.ts. Do not edit by hand. -->

# GlassGanttChart

> A plan: each task is a bar on the days it takes, with what has to wait for it hanging on it. Clear glass lies over the bar you read, and takes it to other days.

```tsx
'use client'

import { useState } from 'react'

import { GlassGanttChart, type GlassGanttTask } from '@/components/liquid-glass/glass-gantt-chart'

const house: GlassGanttTask[] = [
  { value: 'plan', label: 'Drawings', start: '2026-10-05', end: '2026-10-09', progress: 100, description: 'Lena, with the town hall' },
  { value: 'roof', label: 'Roof', start: '2026-10-12', end: '2026-10-21', progress: 60, after: 'plan' },
  { value: 'windows', label: 'Windows', start: '2026-10-14', end: '2026-10-23', progress: 20, after: 'plan', tone: 'orange' },
  { value: 'walls', label: 'Walls and floors', start: '2026-10-26', end: '2026-11-04', progress: 0, after: ['roof', 'windows'] },
  { value: 'kitchen', label: 'Kitchen', start: '2026-11-05', end: '2026-11-11', progress: 0, after: 'walls', tone: 'orange' },
  { value: 'in', label: 'Move in', start: '2026-11-13', milestone: true, after: 'kitchen', tone: 'green' },
]

// Point at a bar and it is read. Take it and it goes to other days, with what has to wait for it; pull its end
// to make it longer. From the keyboard: Tab, up and down, Space to lift it, left and right. (The day is held in
// October. Leave `now` out for the real one.)
export default function Demo() {
  const [tasks, setTasks] = useState(house)
  return <GlassGanttChart aria-label="The house" tasks={tasks} onTasksChange={setTasks} now="2026-10-16" />
}
```

**Use it for**

- A house, a launch, a move: what is done when, and what waits for what.
- A year at a glance, only to be read.

**Not for**

- Appointments with their hours: use Event Calendar.
- What has happened, one after the other: use Timeline.
- Steps and questions without days: use Flow Diagram.

```bash
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/gantt-chart.json
```

## Usage

```tsx
import { useState } from 'react'
import { GlassGanttChart } from '@/components/liquid-glass/glass-gantt-chart'

export function Plan() {
  const [tasks, setTasks] = useState([
    { value: 'roof', label: 'Roof', start: '2026-10-12', end: '2026-10-16', progress: 60 },
    { value: 'walls', label: 'Walls', start: '2026-10-19', end: '2026-10-23', after: 'roof' },
  ])
  return <GlassGanttChart aria-label="The house" tasks={tasks} onTasksChange={setTasks} />
}
```

`start` and `end` are days as you read them off the wall, and `end` is the last one. It fits its place: days, weeks, months or years stand over it, whichever there is room for. In a narrow place the names stand over their bars. Needs UI SDK's packages (`@ui-sdk/core` and `@ui-sdk/react`).

## Examples

### A year, only to be read

```tsx
import { GlassGanttChart } from '@/components/liquid-glass/glass-gantt-chart'

// A year at a glance: the same chart writes months over it. Without a way to change the tasks it is only read.
export default function Demo() {
  return (
    <GlassGanttChart
      aria-label="The vineyard"
      now="2026-06-18"
      tone="green"
      tasks={[
        { value: 'prune', label: 'Pruning', start: '2026-01-12', end: '2026-03-06' },
        { value: 'tie', label: 'Tying', start: '2026-03-09', end: '2026-04-10', after: 'prune' },
        { value: 'leaves', label: 'Thinning the leaves', start: '2026-05-18', end: '2026-07-24' },
        { value: 'harvest', label: 'Harvest', start: '2026-09-07', end: '2026-10-09', tone: 'purple', description: 'Forty people, and the long table' },
        { value: 'press', label: 'Pressing', start: '2026-09-14', end: '2026-10-30', tone: 'purple' },
        { value: 'wine', label: 'First tasting', start: '2026-12-11', milestone: true, after: 'press', tone: 'pink' },
      ]}
    />
  )
}
```

Without `onTasksChange` and `onTaskChange` your `tasks` are only read. To open a task at a press, keep `active` with `onActiveChange` and give the element round the chart an `onClick`: it opens the one that is active, and a drag opens nothing. A `milestone` is a day to reach. Where one task says its `progress`, every bar shows what is done and what is not.

## API reference

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `tasks` | `GlassGanttTask[]` | — | From top to bottom: `value` (its own), `label`, `start`, `end` (the last day; the same day by default), `progress` from 0 to 100, `after` (the `value` it waits for, or several), `milestone`, `tone`, `description`, `locked`. With a time, `"2026-10-12T09:00"`, a task takes a part of a day. |
| `defaultTasks` | `GlassGanttTask[]` | — | The tasks at first, when the chart keeps them itself. |
| `onTasksChange` | `(tasks: GlassGanttTask[]) => void` | — | Runs with all the tasks after one was moved or made longer. With it the bars can be taken. |
| `onTaskChange` | `(task: GlassGanttTask, was: GlassGanttTask) => void` | — | Runs with each task that is somewhere else now, also those that were pushed on: for your server. |
| `readOnly` | `boolean` | `false` | Nothing can be moved. |
| `tone` | `GlassChartTone` | `'blue'` | The colour of the bars; a task may have its own. |
| `color` | `string` | — | A colour of your own in place of `tone`. |
| `now` | `string` | `today` | The day, or the time, the red line stands at. |
| `active` | `string \| null` | — | The task that is read. `defaultActive` for the first one, `onActiveChange` to know. It is `null` again once the pointer leaves or a press lands elsewhere: for a button that acts on it, keep the last one yourself. |
| `labels` | `Partial<GlassGanttLabels>` | — | The chart's own words in your language. |
| `locale` | `string` | `<html lang>` | The language of the days. |
| `empty` | `ReactNode` | `'Nothing planned'` | What is said when there are no tasks. |
| `className` | `string` | — | On the whole: its width. |

## Accessibility

- It is one stop for Tab. The up and down arrow keys go from task to task, Home and End to the first and the last. Give it an `aria-label`.
- Space lifts a task, the left and right arrow keys move it by a day, with Shift its end; Space lets it go and Escape puts it back. All of it is said to a screen reader, which has the plan as a table too.
- A finger that rests on a bar takes it; one that goes on scrolls the page.
- On a page that is read from right to left the days run to the left.
- With reduced motion everything is where it goes at once. Without WebGL2 the glass is a plain ring.

Source: https://liquidglasskit.vercel.app/docs/gantt-chart
