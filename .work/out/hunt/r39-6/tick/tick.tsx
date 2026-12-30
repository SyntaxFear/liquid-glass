import { useEffect, useState } from 'react'
import { GlassGanttChart } from '@/components/liquid-glass/glass-gantt-chart'
const ROWS = [{ id: 'a', name: 'Drawings', from: '2026-10-05', to: '2026-10-09' }, { id: 'b', name: 'Roof', from: '2026-10-12', to: '2026-10-21' }, { id: 'c', name: 'Walls', from: '2026-10-22', to: '2026-11-01' }]
const Plan = ({ fresh, tick, none }: { fresh: boolean; tick: boolean; none?: boolean }) => {
  const [n, setN] = useState(0), [once] = useState(() => ROWS.map((r) => ({ value: r.id, label: r.name, start: r.from, end: r.to })))
  useEffect(() => { if (!tick) return; const t = setInterval(() => setN((k) => k + 1), 1000); return () => clearInterval(t) }, [tick])
  return <main className="max-w-2xl"><p>Open for {n} s</p><GlassGanttChart aria-label="Plan" now="2026-10-16" defaultActive={none ? null : 'b'} tasks={fresh ? ROWS.map((r) => ({ value: r.id, label: r.name, start: r.from, end: r.to })) : once} /></main>
}
export const Inline = () => <Plan fresh tick />
export const Kept = () => <Plan fresh={false} tick />
export const Unread = () => <Plan fresh tick none />
const Ticker = () => { const [n, setN] = useState(0); useEffect(() => { const t = setInterval(() => setN((k) => k + 1), 1000); return () => clearInterval(t) }, []); return <p>Open for {n} s</p> }
export const Beside = () => <><Ticker /><Plan fresh={false} tick={false} /></>
