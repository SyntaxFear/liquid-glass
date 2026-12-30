'use client'
import { useState } from 'react'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import { GlassGanttChart, type GlassGanttTask } from '@/components/liquid-glass/glass-gantt-chart'
import { GlassBarChart } from '@/components/liquid-glass/glass-chart'
const day = (n: number) => new Date(Date.UTC(2026, 11, 20 + n)).toISOString().slice(0, 10)
const NAMES = ['Boat to Poti', 'Truck to Tbilisi', 'Post to Batumi', 'Boat to Varna', 'Truck to Kutaisi', 'Pier']
const PLAN: GlassGanttTask[] = NAMES.map((label, i) => ({ value: label, label, start: day(i * 3), end: day(i * 3 + 3) }))
/** A plan with a field to find a delivery in it. */
export const Plan = () => {
  const [find, setFind] = useState('')
  return <div className="flex max-w-3xl flex-col gap-4"><GlassInput aria-label="Find" value={find} onValueChange={setFind} /><GlassGanttChart aria-label="Deliveries" now="2026-12-30" tasks={PLAN.filter((t) => String(t.label).toLowerCase().includes(find.toLowerCase()))} /></div>
}
const SOLD = { week: [4, 9, 6, 12, 8, 15, 11], last: [10, 3, 14, 5, 13, 2, 7] }
/** Sold a day: one week or the other; while the server is asked there is nothing. */
export const Sold = () => {
  const [data, setData] = useState(SOLD.week)
  const show = (which: 'week' | 'last') => { setData([]); setTimeout(() => setData(SOLD[which]), 250) }
  const rows = data.map((sold, i) => ({ day: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'][i], sold }))
  return <div className="flex max-w-3xl flex-col gap-4"><button type="button" onClick={() => show('week')}>This week</button><button type="button" onClick={() => show('last')}>Last week</button><GlassBarChart aria-label="Sold" data={rows} x="day" series={[{ key: 'sold', label: 'Sold' }]} /></div>
}
