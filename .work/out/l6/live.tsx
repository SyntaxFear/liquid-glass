import { useState } from 'react'
import { GlassListbox } from '@/components/liquid-glass/glass-listbox'
import { GlassTreeView } from '@/components/liquid-glass/glass-tree-view'
import { GlassTimeline } from '@/components/liquid-glass/glass-timeline'
import { GlassStat, GlassStatGroup } from '@/components/liquid-glass/glass-stat'
const w = window as any
const mk = (n: number, g?: boolean) => Array.from({ length: n }, (_, i) => ({ value: 'v' + i, label: 'Person ' + i, trailing: i, group: g ? (i < 4 ? 'On' : 'Off') : undefined }))
const LB = ({ groups, multiple }: any) => { const [o, set] = useState<any[]>(mk(8, groups)); const [v, setV] = useState<any>(multiple ? ['v2', 'v3'] : 'v3'); w.set = set; w.setV = setV; w.v = v; return <GlassListbox aria-label="L" multiple={multiple} options={o} value={v} onValueChange={setV} className="h-64 w-64" /> }
const TV = () => { const [o, set] = useState<any[]>([{ value: 'a', label: 'A', children: [{ value: 'a1', label: 'A1' }, { value: 'a2', label: 'A2' }] }, { value: 'b', label: 'B', children: [{ value: 'b1', label: 'B1' }] }, { value: 'c', label: 'C' }]); const [v, setV] = useState<any>('a2'); w.set = set; w.v = v; return <GlassTreeView aria-label="T" items={o} defaultExpanded={['a']} value={v} onValueChange={setV} className="w-64" onRename={(id: string, l: string) => { w.ren = [id, l] }} /> }
const TL = () => { const [o, set] = useState<any[]>([{ id: '1', title: 'Ordered', time: Date.now() - 7200e3 }, { id: '2', title: 'Packed', time: Date.now() - 60e3, active: true }, { id: '3', title: 'Sent' }]); w.set = set; return <GlassTimeline items={o} className="w-80" /> }
const ST = () => { const [s, set] = useState<any>({ v: 1200, c: 0.05 }); w.set = set; return <GlassStatGroup className="w-full"><GlassStat label="Sales" value={s.v} change={s.c} format={s.f} /><GlassStat label="Money" value={s.v} format={{ style: 'currency', currency: 'USD', maximumFractionDigits: 0 }} change={s.c} /><GlassStat label="Users" value={s.v2 ?? 5} note="today" /></GlassStatGroup> }
export default { lb: LB, lbg: () => <LB groups />, lbm: () => <LB multiple />, tv: TV, tl: TL, st: ST }
