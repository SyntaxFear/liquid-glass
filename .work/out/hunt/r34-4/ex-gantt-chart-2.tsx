import { useState } from 'react'
import { GlassGanttChart } from '@/components/liquid-glass/glass-gantt-chart'

export function Plan() {
  const [tasks, setTasks] = useState([
    { value: 'roof', label: 'Roof', start: '2026-10-12', end: '2026-10-16', progress: 60 },
    { value: 'walls', label: 'Walls', start: '2026-10-19', end: '2026-10-23', after: 'roof' },
  ])
  return <GlassGanttChart aria-label="The house" tasks={tasks} onTasksChange={setTasks} />
}
