import { useState } from 'react'
import { GlassLeaderboard } from '@/components/liquid-glass/glass-leaderboard'
import { GlassSeatPicker } from '@/components/liquid-glass/glass-seat-picker'
import { GlassTreeTable } from '@/components/liquid-glass/glass-tree-table'
import { GlassAddressInput } from '@/components/liquid-glass/glass-address-input'
import { GlassNumberKeypad } from '@/components/liquid-glass/glass-number-keypad'
const w = window as any
const C = [{ accessor: 'name' as const, header: 'Name' }]
const D = [{ id: 'a', name: 'Aa', children: [{ id: 'a1', name: 'A1' }, { id: 'a2', name: 'A2' }] }, { id: 'b', name: 'Bb', children: [{ id: 'b1', name: 'B1' }] }, { id: 'c', name: 'Cc' }]
export const Late = () => { const [e, setE] = useState<string[]>([]); const [s, setS] = useState<string[]>([]); w.now = { e, s }; return <GlassTreeTable aria-label="T" columns={C} data={D} selectable expanded={e} selected={s} onExpandedChange={(x) => setTimeout(() => setE(x), 200)} onSelectedChange={(x) => setTimeout(() => setS(x), 200)} /> }
export const Blocks = () => { const [b, set] = useState('L'); const [v, pick] = useState<string[]>([]); const [t, taken] = useState<string[]>([]); w.block = set; w.taken = taken; w.v = v; return <GlassSeatPicker aria-label="S" rows={[{ label: b, seats: [b + '1', b + '2', b + '3'] }]} taken={t} value={v} onValueChange={(x) => setTimeout(() => pick(x), 80)} /> }
export const Txt = () => <GlassLeaderboard aria-label="W" goodWhen="down" format={(s) => s.toFixed(1) + ' s'} items={[{ id: '1', name: 'A', score: '9.58' as any }, { id: '2', name: 'B', score: 9.69 }, { id: '3', name: 'C', score: null }, { id: '4', name: 'D', score: undefined as any }]} />
export const St = () => { const [a, set] = useState<any>({ country: 'US' }); w.a = a; return <GlassAddressInput aria-label="A" value={a} onValueChange={set} required regions={{ US: [{ value: 'ME', label: 'Maine' }, { value: 'NM', label: 'New Mexico' }, { value: 'CA', label: 'California' }] }} /> }
export const Lock = () => { const [v, set] = useState(''); const [off, no] = useState(false); return <GlassNumberKeypad value={v} onValueChange={set} maxLength={2} disabled={off} onComplete={() => { no(true); setTimeout(() => { set(''); no(false) }, 200) }} /> }
