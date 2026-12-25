import { useEffect, useState } from 'react'

import { GlassGanttChart, type GlassGanttChartProps, type GlassGanttTask } from '@/components/liquid-glass/glass-gantt-chart'

type W = Window & { use?: (o: Partial<GlassGanttChartProps>) => void; told?: unknown[]; all?: GlassGanttTask[]; ones?: string[]; keep?: (tasks: GlassGanttTask[]) => void }
const w = () => window as W

const tasks: GlassGanttTask[] = [
  { value: 'roof', label: 'Roof', start: '2026-10-12', end: '2026-10-16', progress: 60 },
  { value: 'walls', label: 'Walls', start: '2026-10-19', end: '2026-10-23', after: 'roof' },
  { value: 'garden', label: 'Garden', start: '2026-10-14', end: '2026-10-27', tone: 'green', description: 'With Tom' },
  { value: 'in', label: 'Move in', start: '2026-10-26', milestone: true, after: ['walls'] },
]

export const Basic = () => <GlassGanttChart aria-label="The house" defaultTasks={tasks} now="2026-10-15" />
export const Many = () => (
  <GlassGanttChart
    aria-label="Many"
    tasks={Array.from({ length: 120 }, (_, i) => ({ value: `t${i}`, label: `Task ${i}`, start: new Date(Date.UTC(2025, 0, 1 + i * 5)).toISOString().slice(0, 10), end: new Date(Date.UTC(2025, 0, 4 + i * 5 + (i % 7) * 4)).toISOString().slice(0, 10), after: i % 3 ? `t${i - 1}` : undefined, progress: i < 60 ? 100 : 0 }))}
  />
)
export const Empty = () => <GlassGanttChart aria-label="None" tasks={[]} />
export const Long = () => (
  <GlassGanttChart
    aria-label="Long names"
    defaultTasks={[
      { value: 'a', label: 'Donaudampfschifffahrtsgesellschaftskapitän', start: '2026-10-12', end: '2026-11-16', description: 'Everything that can be said of it, and a little more than that, on more than one line.' },
      { value: 'b', label: 'سهولة الوصول إلى المنزل من الحديقة الخلفية', start: '2026-10-19', end: '2026-10-23', after: 'a' },
      { value: 'c', label: '🏡', start: '2026-12-26', after: ['a', 'b'] },
    ]}
  />
)

/** Everything can be changed from the test. */
export const Driven = () => {
  const [o, set] = useState<Partial<GlassGanttChartProps>>({})
  useEffect(() => {
    w().told ??= []
    w().ones ??= []
    w().use = (next) => set(next)
  }, [])
  return (
    <GlassGanttChart
      id="mine"
      data-mine=""
      style={{ marginTop: 7 }}
      className="max-w-2xl"
      aria-label="The house"
      defaultTasks={tasks}
      now="2026-10-15"
      onActiveChange={(i) => w().told?.push(i)}
      onTasksChange={(all) => void (w().all = all)}
      onTaskChange={(task, was) => w().ones?.push(`${task.value} ${was.start} ${was.end ?? ''} > ${task.start} ${task.end ?? ''}`)}
      {...o}
    />
  )
}
/** The parent says no. */
export const Refusing = () => <GlassGanttChart id="mine" className="max-w-2xl" aria-label="The house" tasks={tasks} onTasksChange={() => {}} now="2026-10-15" />
/** The parent answers 80 ms later. */
export const Late = () => {
  const [all, set] = useState(tasks)
  return <GlassGanttChart id="mine" className="max-w-2xl" aria-label="The house" tasks={all} onTasksChange={(next) => setTimeout(() => (set(next), (w().all = next)), 80)} now="2026-10-15" />
}
/** It renders again and again, with tasks written in render. */
export const Again = () => {
  const [n, set] = useState(0)
  const [all, setAll] = useState(tasks)
  useEffect(() => {
    const id = setInterval(() => set((n) => n + 1), 50)
    return () => clearInterval(id)
  }, [])
  return <GlassGanttChart id="mine" data-n={n} className="max-w-2xl" aria-label="The house" tasks={all.map((task) => ({ ...task }))} onTasksChange={(next) => (setAll(next), (w().all = next))} now="2026-10-15" />
}
export const Two = () => (
  <>
    <Basic />
    <Basic />
  </>
)
