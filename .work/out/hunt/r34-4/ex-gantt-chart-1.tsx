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
