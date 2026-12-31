import { useState } from 'react'
import { GlassHeatmap, GlassHeatmapDays } from '@/components/liquid-glass/glass-heatmap'
import Basic from '@/docs/demos/glass-heatmap-basic'
import Days from '@/docs/demos/glass-heatmap-days'
import Two from '@/docs/demos/glass-heatmap-two-ways'
const W = window as any
export function Ends() {
  const [{ k, d, w, ...o }, set] = useState<any>({}); W.set = set
  const act = (i: any) => (W.act ??= []).push(i)
  return <div style={{ width: w ?? 500 }}>{d ? <GlassHeatmapDays key={k} aria-label="Runs" data={[{ date: '2026-10-12', value: 5 }, { date: '2026-09-02', value: 9 }, { date: '2026-09-30', value: null }]} onActiveChange={act} {...o} />
    : <GlassHeatmap key={k} aria-label="Guests" rows={['Mon', 'Tue', 'Wed']} columns={['9:00', '10:00', '11:00']} data={[[4, 12, 30], [0, 9, 22], [null, null, 18]]} onActiveChange={act} {...o} />}</div>
}
export const Demos = () => <div className="grid gap-8"><Basic /><Days /><Two /></div>
