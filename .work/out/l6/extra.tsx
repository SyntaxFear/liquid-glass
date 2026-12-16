import { useState } from 'react'
import last from './last'
import board from './board'
import items from './items'
import live from './live'
import cal from './cal'
import r1 from './r1'
import { GlassItem, GlassItemGroup } from '@/components/liquid-glass/glass-item'
import { GlassLineChart, GlassBarChart } from '@/components/liquid-glass/glass-chart'
import { GlassTable, GlassTableBody, GlassTableCell, GlassTableHead, GlassTableHeader, GlassTableRow } from '@/components/liquid-glass/glass-table'
import { GlassEventCalendar } from '@/components/liquid-glass/glass-event-calendar'
const X = <svg viewBox="0 0 20 20"><path d="M4 4l12 12M16 4L4 16" stroke="currentColor" strokeWidth="2" /></svg>
const w = window as any
function Ask({ more = false }: any) {
  const [rows, set] = useState(['Ana', 'Kwame', 'Mei', 'Bilal', 'Priya', 'Kofi'])
  const [q, ask] = useState<string | null>(null)
  const lose = (n: string) => set((r) => r.filter((x) => x !== n))
  w.lose = lose
  return (
    <div className="w-full max-w-md">
      <GlassItemGroup data-g="a" aria-label="A">
        {rows.map((n) => (
          <GlassItem key={n} data-id={n} title={n} description="The jeep leaves at six" onClick={() => {}} swipeActions={[
            { label: 'Archive', icon: X, tone: 'blue', onSelect: () => lose(n) },
            { label: 'Ask', icon: X, tone: 'red', removes: false, onSelect: () => ask(n) },
            { label: 'AskRed', icon: X, tone: 'red', onSelect: () => ask(n) },
            ...(more ? [{ label: 'Wait', icon: X, tone: 'green', onSelect: () => new Promise((ok) => setTimeout(ok, 3000)).then(() => lose(n)) },
            { label: 'Fails', icon: X, tone: 'green', onSelect: () => Promise.reject(new Error('quiet server')) }] : []) as any,
            { label: 'Slow', icon: X, tone: 'green', onSelect: () => void setTimeout(() => lose(n), 120) },
          ]} />
        ))}
      </GlassItemGroup>
      <p data-under>under</p>
      <button data-yes onClick={() => { if (q) lose(q); ask(null) }}>yes {q}</button>
      <button data-swipeoff onClick={() => set([])}>none</button>
    </div>
  )
}
const Sticky = ({ head = false }: any) => (
  <GlassTable stickyColumn stickyHeader={head} className="max-h-60 w-full">
    <GlassTableHeader><GlassTableRow><GlassTableHead><span data-w style={{ display: 'inline-block', width: 'var(--w,150px)' }}>Name</span></GlassTableHead>{'ABCDEF'.split('').map((c) => <GlassTableHead key={c}>Col {c}</GlassTableHead>)}</GlassTableRow></GlassTableHeader>
    <GlassTableBody>{Array.from({ length: 12 }, (_, i) => <GlassTableRow key={i}><GlassTableCell>Row {i}</GlassTableCell>{'ABCDEF'.split('').map((c) => <GlassTableCell key={c}>{c} value {i}</GlassTableCell>)}</GlassTableRow>)}</GlassTableBody>
  </GlassTable>
)
const Late = () => { const [e, set] = useState<any[]>([{ value: 'b', label: 'Stand-up', start: '2026-10-26T09:00' }, { value: 'd', label: 'Dinner', start: '2026-10-26T19:00' }, { value: 'm', label: 'Lunch', start: '2026-10-26T12:00' }]); w.setEv = set; return <GlassEventCalendar readOnly events={e} defaultDate="2026-10-26" weekStartsOn={1} locale="en-US" className="h-96 w-full" /> }
const m = ['A', 'B', 'C', 'D', 'E', 'F', 'G'].map((d, i) => ({ d, a: 1200000 + i * 1e5, b: 12 + i }))
const S: any = [{ key: 'a', label: 'Money' }, { key: 'b', label: 'Users' }], L: any = [{ key: 'a', label: 'Money received from the farms' }, { key: 'b', label: 'Users' }]
const Full = () => { const [r, s] = useState(['Ana', 'Mei', 'Kofi']); return <GlassItemGroup aria-label="f" className="w-full">{r.map((n) => <GlassItem key={n} data-id={n} title={n} description="d" swipeActions={[{ label: 'Archive', icon: X, tone: 'blue', onSelect: () => s((a) => a.filter((x) => x !== n)) }, { label: 'Pin', icon: X, onSelect: () => {} }]} />)}</GlassItemGroup> }
export default { full: Full, ...(r1 as any), ...last, ...board, ...items, ...live, ...cal, ask: Ask, ask2: () => <Ask more />, sticky: () => <Sticky />, stickyh: () => <Sticky head />, late: Late,
  ch7: () => <div className="w-full"><GlassLineChart aria-label="c" data={m} x="d" height={220} series={S} /></div>, chlong: () => <div className="w-full"><GlassLineChart aria-label="c" data={m} x="d" height={220} series={L} /></div>, chbar: () => <div className="w-full"><GlassBarChart aria-label="c" data={m} x="d" height={220} series={S} /></div> } as any
