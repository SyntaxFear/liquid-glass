Make a plan of our launch as a Gantt chart: tasks with their days, what waits for what, and let me move them.

Use `GlassGanttChart` from Liquid Glass UI. It is installed as real files: do not write a version of your own.

1. Read its page first: https://liquidglasskit.vercel.app/docs/gantt-chart.md (or `get_component` "gantt-chart" of the liquid-glass MCP server).

2. It needs React 19, Tailwind CSS 4.1 or newer and an `@/` alias. If the project has no `components.json`, run this first:

   ```bash
   npx shadcn@4.24.1 init -d
   ```

3. Install it, with what this code needs besides:

   ```bash
   npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/gantt-chart.json --overwrite
   ```

4. Call it like this. Names, texts and data are samples: write mine.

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

If I turn out to need one of these, use that instead and tell me:
- Appointments with their hours: use Event Calendar.
- What has happened, one after the other: use Timeline.
- Steps and questions without days: use Flow Diagram.

- Never edit the files in `components/liquid-glass/`. Change the look with props and `className` only.
- Import from the component's own file, as above.
- Fit my project: its routes, data, language and the way its code is written.

You are done when the project type-checks and builds, the control works with the keyboard alone, and it looks right in light and dark and on a screen 390 px wide. Then tell me in a few lines what you changed.
