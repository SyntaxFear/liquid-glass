import { useState } from 'react'
import { GlassGanttChart, type GlassGanttTask } from '@/components/liquid-glass/glass-gantt-chart'
const say = (x: unknown) => void ((window as any).said ??= []).push(x)
const house: GlassGanttTask[] = [
  { value: 'plan', label: 'Drawings', start: '2026-10-05', end: '2026-10-09', progress: 100, description: 'Lena' },
  { value: 'roof', label: 'Roof', start: '2026-10-12', end: '2026-10-21', progress: 60 },
  { value: 'walls', label: 'Walls and floors', start: '2026-10-26', end: '2026-11-04', progress: 0, locked: true },
  { value: 'in', label: 'Move in', start: '2026-11-13', milestone: true, tone: 'green' },
]
export const G = () => <div className="p-4"><GlassGanttChart aria-label="The house" defaultTasks={house} onTaskChange={(t, w) => say(`${t.value} ${w.start.slice(5)}>${t.start.slice(5)} ${w.end?.slice(5)}>${t.end?.slice(5)}`)} onActiveChange={(a) => say('@' + a)} now="2026-10-16" /><p data-after="">After</p></div>
export const Column = () => { const [t, s] = useState(house); return <div className="p-2"><div data-box="" className="flex h-64 flex-col gap-4 overflow-y-auto border p-3"><p>{'Some words over it. '.repeat(12)}</p><GlassGanttChart aria-label="The house" tasks={t} onTasksChange={s} now="2026-10-16" /><p>{'And after it. '.repeat(20)}</p></div></div> }
