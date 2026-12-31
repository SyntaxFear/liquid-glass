import { useState } from 'react'
import { GlassGanttChart } from '@/components/liquid-glass/glass-gantt-chart'
import Basic from '@/docs/demos/glass-gantt-chart-basic'
import Year from '@/docs/demos/glass-gantt-chart-year'
const W = window as any
const log = (k: string) => (...a: any[]) => { (W[k] ??= []).push(a) }
const base: any = [
  { value: 'roof', label: 'Roof', start: '2026-10-12', end: '2026-10-16', progress: 60, description: 'Lena' },
  { value: 'walls', label: 'Walls', start: '2026-10-19', end: '2026-10-23', after: 'roof', tone: 'orange' },
  { value: 'fix', label: 'Fixed', start: '2026-10-26', after: ['walls', 'nobody', 'fix'], locked: true },
  { value: 'in', label: 'Move in', start: '2026-10-28', milestone: true, after: 'walls' },
]
export function Plan() {
  const [tasks, setTasks] = useState([
    { value: 'roof', label: 'Roof', start: '2026-10-12', end: '2026-10-16', progress: 60 },
    { value: 'walls', label: 'Walls', start: '2026-10-19', end: '2026-10-23', after: 'roof' },
  ])
  W.tasks = tasks
  return <GlassGanttChart aria-label="The house" tasks={tasks} onTasksChange={setTasks} />
}
export function Ends() {
  const [{ k, ...o }, set] = useState<any>({}); W.set = set
  return <div onClick={() => log('press')(1)}><GlassGanttChart key={k} id="v" data-x="1" aria-label="The house" defaultTasks={base} onTasksChange={log('all')} onTaskChange={log('one')} onActiveChange={log('act')} now="2026-10-14" {...o} /></div>
}
export const Pics = () => <div className="flex flex-col gap-10"><Basic /><Year /><GlassGanttChart defaultTasks={[{ value: 'a', label: 'Morning', start: '2026-10-12T09:00', end: '2026-10-12T12:30', progress: 100 }, { value: 'b', label: 'Lunch', start: '2026-10-12T12:30' }, { value: 'c', label: 'Afternoon', start: '2026-10-12T14:00', end: '2026-10-12T18:00', after: 'b' }]} now="2026-10-12T13:00" color="teal" defaultActive="a" /></div>
