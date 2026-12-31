import { useEffect, useState } from 'react'
import { GlassGauge } from '@/components/liquid-glass/glass-gauge'
import { GlassHeatmap, GlassHeatmapDays } from '@/components/liquid-glass/glass-heatmap'
const log = (s: any) => ((window as any).said ??= []).push(typeof s === 'string' ? s : JSON.stringify(s))
const zones = [{ from: 0, label: 'Normal', tone: 'green' as const }, { from: 60, label: 'Busy', tone: 'orange' as const }, { from: 85, label: 'Too much', tone: 'red' as const }]
export function Gauges() {
  const [load, set] = useState<number | null | undefined>(71); (window as any).load = set
  return <div className="flex flex-wrap gap-6"><GlassGauge label="Processor" value={load} format={(value) => `${value}%`} zones={zones} target={80} />
    <GlassGauge aria-label="Outside" value={-12.5} min={-30} max={50} showRange size="lg" target={20} targetLabel="Aim" format={{ style: 'unit', unit: 'celsius' }} />
    <GlassGauge label="Disk" value={130} tube={false} size="sm" format={{ style: 'percent' }} color="#ff375f" />
    <GlassGauge label="Money" value={1234567} max={2000000} format={{ style: 'currency', currency: 'USD' }} locale="de" />
    <GlassGauge label="Empty" value={null} emptyLabel="Not measured" zones={zones} />
    <GlassGauge label="Own" value={40}><b>Ok</b></GlassGauge><GlassGauge aria-label="Hidden" value={0} showValue={false} /></div>
}
export function Heat() {
  return <div className="grid gap-8"><GlassHeatmap
    aria-label="Guests by the hour"
    rows={['Mon', 'Tue', 'Wed']}
    columns={['9:00', '10:00', '11:00']}
    data={[[4, 12, 30], [0, 9, 22], [null, null, 18]]}
    onActiveChange={(c) => log(c ? c.row + '.' + c.column : 'null')}
  />
  <GlassHeatmapDays aria-label="Runs" data={[{ date: '2026-10-12', value: 5 }]} missing={0} />
  <GlassHeatmapDays aria-label="Year" data={Array.from({ length: 80 }, (_, i) => ({ date: new Date(Date.UTC(2026, 0, 1 + i * 4)).toISOString().slice(0, 10), value: i % 7 }))} from="2026-01-01" to="2026-12-31" missing={0} weekStartsOn={1} tone="green" onActiveChange={(d) => log('d' + d)} />
  <GlassHeatmap aria-label="Plus minus" rows={['North', 'South']} columns={['Jan', 'Feb', 'Mar', 'Apr']} data={[[-5, 0, 3, 10], [2, -10, 7, null]]} format={{ signDisplay: 'exceptZero' }} steps={3} defaultActive={{ row: 1, column: 1 }} />
  <GlassHeatmap aria-label="None" rows={['a']} columns={['b']} data={[[null]]} empty="Nobody came" /></div>
}
