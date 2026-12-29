import { useState } from 'react'
import { GlassCard } from '@/components/liquid-glass/glass-card'
import { GlassTable, GlassTableBody, GlassTableCell, GlassTableHead, GlassTableHeader, GlassTableRow } from '@/components/liquid-glass/glass-table'
import { GlassGauge } from '@/components/liquid-glass/glass-gauge'
import { GlassBattery } from '@/components/liquid-glass/glass-battery'
export const Go = () => { const [v, set] = useState<number | null>(null); const [de, setDe] = useState('en'); const [n, k] = useState(0); (window as any).set = set; (window as any).de = setDe; (window as any).k = () => k((x) => x + 1); return <main className="flex flex-col gap-4 p-4">
  <a href="#open" className="block w-60"><GlassCard interactive className="p-4"><GlassGauge key={n} locale={de} label="Load" value={v} format={{ maximumFractionDigits: 1 }} zones={[{ from: 0, label: 'Normal' }, { from: 60, label: 'Hot', tone: 'red' }]} /><GlassBattery value={v} locale={de} label="Phone" className="w-full" /></GlassCard></a>
  <GlassTable aria-label="Rows" className="max-w-xl"><GlassTableHeader><GlassTableRow><GlassTableHead>Device</GlassTableHead><GlassTableHead numeric>Charge</GlassTableHead><GlassTableHead>Load</GlassTableHead></GlassTableRow></GlassTableHeader><GlassTableBody>{['Phone', 'Watch'].map((d) => <GlassTableRow key={d}><GlassTableCell>{d}</GlassTableCell><GlassTableCell numeric><GlassBattery value={v} aria-label={d} /></GlassTableCell><GlassTableCell><GlassGauge size="sm" tube={false} value={v} aria-label={d} /></GlassTableCell></GlassTableRow>)}</GlassTableBody></GlassTable></main> }
