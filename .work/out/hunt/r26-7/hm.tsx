import { useState } from 'react'
import { GlassHeatmap, GlassHeatmapDays, type GlassHeatmapCell } from '@/components/liquid-glass/glass-heatmap'
import { GlassCard } from '@/components/liquid-glass/glass-card'
import { GlassTabs } from '@/components/liquid-glass/glass-tabs'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassDialog, GlassDialogContent, GlassDialogTitle, GlassDialogTrigger } from '@/components/liquid-glass/glass-dialog'
import Basic from '@/docs/demos/glass-heatmap-basic'
import Days from '@/docs/demos/glass-heatmap-days'
import Two from '@/docs/demos/glass-heatmap-two-ways'
const habit = Array.from({ length: 200 }, (_, i) => ({ date: new Date(Date.UTC(2026, 5, 10 + i)).toISOString().slice(0, 10), value: (i * 7) % 5 }))
const hours = Array.from({ length: 24 }, (_, i) => `${i}:00`)
const week = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday']
const visits = (k: number) => week.map((_, r) => hours.map((_, c) => (c < 7 ? 0 : Math.round((20 + 15 * Math.sin((c + r + k) / 3)) * k))))
export const Habit = () => {
  const [log, set] = useState(habit); const [day, setDay] = useState<string | null>(null); const [k, setK] = useState('1'); const [cell, setCell] = useState<GlassHeatmapCell | null>(null)
  return <div className="mx-auto flex max-w-3xl flex-col gap-6"><h1 className="text-2xl font-bold">Reading</h1>
    <GlassCard className="p-5"><h2 className="mb-3 font-semibold">Pages a day</h2><GlassHeatmapDays aria-label="Pages" data={log} from="2026-01-01" to="2026-12-31" missing={0} active={day} onActiveChange={setDay} />
      <p id="day">{day ?? 'none'}</p><GlassButton size="sm" onClick={() => set((l) => [...l, { date: '2026-12-29', value: 40 }])}>Log today</GlassButton></GlassCard>
    <div className="flex items-center justify-between"><h2 className="font-semibold">When people visit</h2><GlassTabs aria-label="k" size="sm" value={k} onValueChange={setK} options={[{ value: '1', label: 'May' }, { value: '9', label: 'June' }]} /></div>
    <GlassHeatmap aria-label="Visits" rows={week} columns={hours} data={visits(+k)} tone="teal" active={cell} onActiveChange={setCell} /><p id="cell">{JSON.stringify(cell)}</p>
    <GlassHeatmap aria-label="Small" rows={['Tbilisi', 'Batumi']} columns={['Q1', 'Q2', 'Q3', 'Q4']} data={[[1200000, 2300000, 900000, 4100000], [300000, null, 500000, 800000]]} format={{ style: 'currency', currency: 'USD' }} />
    <GlassDialog><GlassDialogTrigger asChild><GlassButton>In a dialog</GlassButton></GlassDialogTrigger><GlassDialogContent><GlassDialogTitle>Last month</GlassDialogTitle><GlassHeatmapDays aria-label="m" data={habit.slice(-28)} /></GlassDialogContent></GlassDialog><footer>Foot</footer></div>
}
export const Usage = () => <div className="flex flex-col gap-6"><Basic /><Days /><Two /></div>
