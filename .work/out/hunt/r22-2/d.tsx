import { useEffect, useState } from 'react'
import { Progress } from '@/components/liquid-glass/controls/Progress'
import { GlassBattery } from '@/components/liquid-glass/glass-battery'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassCard } from '@/components/liquid-glass/glass-card'
import { GlassGauge } from '@/components/liquid-glass/glass-gauge'
import { GlassPanel } from '@/components/liquid-glass/glass-panel'
import { GlassProgressCircle } from '@/components/liquid-glass/glass-progress-circle'
import { GlassStorageMeter } from '@/components/liquid-glass/glass-storage-meter'
import { GlassTable, GlassTableBody, GlassTableCell, GlassTableHead, GlassTableHeader, GlassTableRow } from '@/components/liquid-glass/glass-table'
const w = (typeof window === 'undefined' ? {} : window) as any
const ZONES = [{ from: 0, label: 'Normal', tone: 'green' as const }, { from: 60, label: 'Busy', tone: 'orange' as const }, { from: 85, label: 'Too much', tone: 'red' as const }]
/** The battery of this computer, as the page has it: unknown until the browser says. */
export const Laptop = () => { const [b, set] = useState<any>(); w.battery = set; return <div className="flex items-end gap-5"><GlassBattery value={b?.level} max={1} charging={b?.charging} label="This laptop" /><GlassBattery size="lg" value={b?.level} max={1} charging={b?.charging} label="This laptop" /></div> }
/** A computer that is watched: a new reading each moment. */
export const Watched = () => { const [v, set] = useState<number | null>(null); w.load = set; return <div className="flex gap-6">{(['sm', 'md', 'lg'] as const).map((s) => <GlassGauge key={s} size={s} label="Processor" value={v} format={(value) => `${value}%`} zones={ZONES} />)}<GlassGauge label="Memory" value={v === null ? null : v * 163.84} max={16384} showRange target={12000} /><GlassGauge label="Outside" value={v === null ? null : v / 2 - 10} min={-20} max={40} showRange format={{ style: 'unit', unit: 'celsius' }} /></div> }
/** An account's room, fetched; then things are deleted, and one overtakes another. */
export const Disk = () => {
  const [d, set] = useState<any>(null); w.disk = set
  return <div className="flex max-w-md flex-col gap-6"><GlassStorageMeter label="iPhone" max={d?.max} data={d?.data ?? []} /><GlassStorageMeter tube={false} size="sm" label="Plan" max={d?.max ?? 0} data={d?.data ?? []} /></div>
}
export const InTable = () => <GlassTable aria-label="Devices"><GlassTableHeader><GlassTableRow><GlassTableHead>Name</GlassTableHead><GlassTableHead>Battery</GlassTableHead><GlassTableHead>Disk</GlassTableHead><GlassTableHead>Load</GlassTableHead></GlassTableRow></GlassTableHeader><GlassTableBody>{['Phone', 'Watch', 'Laptop'].map((n, i) => <GlassTableRow key={n}><GlassTableCell>{n}</GlassTableCell><GlassTableCell><GlassBattery value={i * 45 + 5} charging={i === 1} aria-label={n} /></GlassTableCell><GlassTableCell><GlassStorageMeter tube={false} size="sm" legend={false} aria-label={n} max={128e9} data={[{ label: 'Used', value: 41e9 * (i + 1) }]} /></GlassTableCell><GlassTableCell><GlassGauge tube={false} size="sm" value={40 * i} aria-label={n} /></GlassTableCell></GlassTableRow>)}</GlassTableBody></GlassTable>
export const Beside = () => <div className="flex max-w-4xl flex-wrap items-start gap-5"><GlassBattery value={80} aria-label="Phone, battery" /><GlassBattery size="md" value={12} label="Watch" /><GlassBattery size="lg" value={64} charging label="Phone" /><GlassGauge label="Processor" value={71} zones={ZONES} format={(v) => `${v}%`} /><GlassProgressCircle value={71} label="Upload" /><GlassGauge size="lg" label="Speed" value={840} max={1000} target={600} showRange />
  <GlassStorageMeter label="iPhone" max={128e9} data={[{ label: 'Photos', value: 41.2e9 }, { label: 'Apps', value: 22.8e9 }, { label: 'Music', value: 6.1e9 }]} /><div className="w-80"><Progress label="Copy" value={54} /></div>
  <GlassCard className="flex gap-4 p-5"><GlassGauge size="sm" value={20} label="A" /><GlassBattery size="md" value={50} charging /></GlassCard><GlassPanel className="p-4"><GlassStorageMeter className="w-72" label="Cloud" max={5e9} data={[{ label: 'Mail', value: 4e9 }, { label: 'Files', value: 2e9 }]} /></GlassPanel></div>
