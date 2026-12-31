import { startTransition, useDeferredValue, useEffect, useState } from 'react'
import { GlassGanttChart, type GlassGanttTask } from '@/components/liquid-glass/glass-gantt-chart'
import { GlassRadialMenu } from '@/components/liquid-glass/glass-radial-menu'
const w = () => window as any
const tasks: GlassGanttTask[] = [
  { value: 'roof', label: 'Roof', start: '2026-10-12', end: '2026-10-16', progress: 60 },
  { value: 'walls', label: 'Walls', start: '2026-10-19', end: '2026-10-23' },
  { value: 'garden', label: 'Garden', start: '2026-10-14', end: '2026-10-27', tone: 'green' },
]
function useLate<T>(first: T, how: string) {
  const [v, set] = useState(first)
  const d = useDeferredValue(v)
  return [how === 'defer' ? d : v, (n: T) => (how === 'frame' ? requestAnimationFrame(() => set(n)) : how === 'trans' ? startTransition(() => set(n)) : set(n))] as const
}
const G = ({ how }: { how: string }) => {
  const [all, set] = useLate(tasks, how)
  useEffect(() => void (w().all = all))
  return <GlassGanttChart className="max-w-2xl" aria-label="The house" tasks={all} onTasksChange={(n) => ((w().told ??= []).push(n.map((t) => `${t.value} ${t.start}..${t.end}`)), set(n))} now="2026-10-15" />
}
export const Now = () => <G how="now" />
export const Frame = () => <G how="frame" />
export const Trans = () => <G how="trans" />
export const Defer = () => <G how="defer" />
const glyph = <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="6" /></svg>
export const Radial = () => (
  <GlassRadialMenu label="Add" className="fixed! right-6 bottom-6" items={['Photo', 'File', 'Note', 'Link', 'Fifth'].map((label) => ({ label, icon: glyph, onSelect: () => (w().did ??= []).push(label) }))} />
)
