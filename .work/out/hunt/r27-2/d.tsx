import { useState } from 'react'
import { GlassGanttChart, type GlassGanttTask } from '@/components/liquid-glass/glass-gantt-chart'
import { GlassOrgChart, type GlassOrgItem } from '@/components/liquid-glass/glass-org-chart'
import { GlassPanel } from '@/components/liquid-glass/glass-panel'
const T: GlassGanttTask[] = [
  { value: 'plan', label: 'Drawings', start: '2026-10-05', end: '2026-10-09', progress: 100 },
  { value: 'roof', label: 'Roof', start: '2026-10-12', end: '2026-10-21', progress: 60, after: 'plan' },
  { value: 'walls', label: 'Walls and floors', start: '2026-10-26', end: '2026-11-04', progress: 0, after: 'roof' },
  { value: 'in', label: 'Move in', start: '2026-11-06', milestone: true, after: 'walls' },
]
export function Plan() {
  const [tasks, setTasks] = useState(T)
  const [old, setOld] = useState<GlassGanttTask[]>([])
  const [log, setLog] = useState<string[]>([])
  return <div className="flex flex-col gap-4">
    <GlassPanel className="p-4"><GlassGanttChart aria-label="House" now="2026-10-14" tasks={tasks} onTasksChange={(n) => { setOld(tasks); setTasks(n) }} onTaskChange={(t) => setLog((l) => [...l, `${t.value}:${t.start}/${t.end ?? ''}`])} /></GlassPanel>
    <button data-undo onClick={() => setTasks(old)}>undo</button><button data-add onClick={() => setTasks([...tasks, { value: 'x' + tasks.length, label: 'New task', start: '2026-10-20', end: '2026-10-22' }])}>add</button><button data-del onClick={() => setTasks(tasks.slice(1))}>del</button>
    <button data-done onClick={() => setTasks(tasks.map((t) => t.value === 'walls' ? { ...t, progress: 50 } : t))}>done</button>
    <output data-log>{log.join(' ')}</output><output data-now>{tasks.map((t) => `${t.value}:${t.start}/${t.end ?? ''}`).join(' ')}</output></div>
}
export function Own() { return <GlassGanttChart defaultTasks={[{ value: 'a', label: 'Call', start: '2026-10-12T09:00', end: '2026-10-12T11:00' }, { value: 'b', label: 'Fix', start: '2026-10-12T13:00', end: '2026-10-12T18:00', after: 'a' }]} aria-label="Day" /> }
const O: GlassOrgItem[] = [{ value: 'ana', label: 'Ana Beridze', description: 'Owner', children: [
  { value: 'mateo', label: 'Mateo Silva', description: 'Kitchen', children: [{ value: 'yuki', label: 'Yuki Tanaka' }, { value: 'omar', label: 'Omar Haddad' }] },
  { value: 'lena', label: 'Lena Vogt', description: 'Rooms', children: [{ value: 'ines', label: 'Ines Duarte' }, { value: 'paul', label: 'Paul Meyer' }, { value: 'nia', label: 'Nia Okoye' }] },
  { value: 'tom', label: 'Tom Lindqvist', description: 'Garden' }] }]
export function Org() {
  const [items, setItems] = useState(O)
  const [v, setV] = useState<string | null>(null)
  const root = items[0]
  return <div className="flex flex-col gap-4"><GlassOrgChart aria-label="House" items={items} value={v} onValueChange={setV} />
    <div><button data-hire onClick={() => setItems([{ ...root, children: root.children!.map((c) => c.value === 'tom' ? { ...c, children: [...(c.children ?? []), { value: 'new' + (c.children?.length ?? 0), label: 'New Person' }] } : c) }])}>hire</button> <button data-fire onClick={() => setItems([{ ...root, children: root.children!.filter((c) => c.value !== 'mateo') }])}>fire</button> <button data-pick onClick={() => setV('ines')}>pick</button></div>
    <output data-v>{String(v)}</output></div>
}
