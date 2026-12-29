import { useState } from 'react'
import { GlassCoupon } from '@/components/liquid-glass/glass-coupon'
import { GlassDescriptionList, GlassDescriptionItem } from '@/components/liquid-glass/glass-description-list'
import { GlassHotspot } from '@/components/liquid-glass/glass-hotspot'
import { GlassGauge } from '@/components/liquid-glass/glass-gauge'
import { GlassBattery } from '@/components/liquid-glass/glass-battery'
import { GlassProgressCircle } from '@/components/liquid-glass/glass-progress-circle'
import { GlassJoystick } from '@/components/liquid-glass/glass-joystick'
import { GlassTicket } from '@/components/liquid-glass/glass-ticket'
import { GlassPoll } from '@/components/liquid-glass/glass-poll'
import { GlassAddressInput } from '@/components/liquid-glass/glass-address-input'
import { GlassLeaderboard } from '@/components/liquid-glass/glass-leaderboard'
import { GlassHeatmapDays } from '@/components/liquid-glass/glass-heatmap'
import { GlassDataTable } from '@/components/liquid-glass/glass-data-table'

/** The page says at once that it is taken, and takes it back when the shop says no. */
export const Optimist = () => {
  const [on, set] = useState(false)
  return <div className="max-w-md"><GlassCoupon offer="20% off" title="Your first order" code="HELLO20" applied={on} onApply={async () => { set(true); try { await new Promise((_, no) => setTimeout(no, 700)) } catch { set(false); return false } }} /></div>
}
/** The same without a hurry: asked, refused; then taken, removed and refused. */
export const Again = () => {
  const [on, set] = useState(false), [ok, setOk] = useState(true)
  return <div className="max-w-md"><GlassCoupon offer="20% off" title="Your first order" code="HELLO20" applied={on} onApply={() => { if (!ok) return false; set(true) }} /><button onClick={() => { set(false); setOk(false) }}>Remove</button></div>
}
const L = [['Name', 'Ana Beridze'], ['Email', 'ana.beridze@example.com'], ['Delivery address', '14 Harbour Street, Lisbon'], ['Krankenversicherungsnummer', 'A123456789'], ['Rechtsschutzversicherung', 'Aktiv seit 2019']]
const DL = (p: any) => <GlassDescriptionList {...p}>{L.map(([a, b], i) => <GlassDescriptionItem key={a} label={a} copy={i > 0} action={i === 2 ? <a href="#x">Change</a> : undefined}>{b}</GlassDescriptionItem>)}</GlassDescriptionList>
export const Lists = () => <div className="flex flex-wrap gap-5">{[240, 300, 358].map((w) => <div key={w} style={{ width: w }}><DL /></div>)}{[500, 700].map((w) => <div key={w} style={{ width: w }}><DL columns={2} layout="beside" /></div>)}<div style={{ width: 300 }}><DL size="lg" variant="bare" /></div></div>
export const Spots = () => <div className="grid gap-6"><div className="relative h-[360px] w-full bg-sky-200">{([['left', 5], ['left', 50], ['right', 50], ['right', 95], ['top', 30], ['bottom', 70]] as const).map(([side, x], i) => <GlassHotspot key={i} x={x} y={15 + i * 14} side={side} label={`Point ${i}`}><b>Card {i}</b><p>Two lines of words about what is here, and some more of them.</p></GlassHotspot>)}</div></div>
export const Gives = () => <div className="grid gap-6"><div className="flex w-80 gap-4 bg-black/5"><GlassGauge value={40} label="Load" className="w-full" /><b className="shrink-0">beside</b></div><div className="flex w-80 gap-4 bg-black/5"><GlassBattery value={40} label="Phone" className="w-1/2" /><GlassBattery value={40} label="Laptop of the whole house" className="w-1/2" /></div><div className="flex w-80 gap-4 bg-black/5"><GlassProgressCircle value={40} label="Upload" className="w-1/3" /><GlassProgressCircle value={70} label="Backup" className="w-1/3" /><GlassProgressCircle value={70} label="Sync" className="w-1/3" /></div><div className="flex w-80 gap-4 bg-black/5"><GlassJoystick label="Move" className="w-1/2" /><GlassJoystick label="Look" className="w-1/2" /></div><div className="flex h-40 w-80 flex-col gap-2 bg-black/5"><GlassGauge value={40} label="Load" className="w-full" /><GlassGauge value={40} label="Heat" className="w-full" /></div></div>
const T = [{ label: 'Gate', value: 'B14' }, { label: 'Seat', value: '21A' }, { label: 'Boards', value: '14:20' }, { label: 'Class', value: 'Eco' }]
export const Tickets = () => <div className="flex flex-wrap gap-5">{[280, 340, 390, 560].map((w) => <div key={w} style={{ width: w }}><GlassTicket title="Lisbon to Porto" details={T} code="NX48217QK2" /><p className="h-4" /><GlassTicket title="Lisbon to Porto" details={T.slice(0, 3)} code="NX48217QK2" /></div>)}</div>
export const Address = () => { const [v, set] = useState<any>({ country: 'US' }); const regions = { US: [{ value: 'ME', label: 'Maine' }, { value: 'MA', label: 'Massachusetts' }, { value: 'IN', label: 'Indiana' }, { value: 'IL', label: 'Illinois' }, { value: 'NM', label: 'New Mexico' }, { value: 'NY', label: 'New York' }, { value: 'OR', label: 'Oregon' }, { value: 'CA', label: 'California' }, { value: 'WY', label: 'Wyoming' }, { value: 'DC', label: 'District of Columbia', keywords: ['Washington'] }, { value: 'WA', label: 'Washington' }, { value: 'WI', label: 'Wisconsin' }] }; return <form className="max-w-md" onSubmit={(e) => { e.preventDefault(); (window as any).sent = Object.fromEntries(new FormData(e.currentTarget)) }}><GlassAddressInput legend="Address" value={v} onValueChange={set} regions={regions} /><button>Send</button><pre>{JSON.stringify(v)}</pre></form> }
export const Boards = () => <div className="flex flex-wrap gap-5">{[290, 358, 520].map((w) => <div key={w} style={{ width: w }}><GlassLeaderboard aria-label="Points" podium items={[{ id: 'a', name: 'Mercedes Fernández', score: 980 }, { id: 'b', name: 'Yuki', score: 920 }, { id: 'c', name: 'Aleksandre Beridze', score: 871 }, { id: 'd', name: 'Mateo Silva', score: 700 }] as any} /><p className="h-4" /><GlassPoll question="Where to?" defaultValue="a" options={[{ value: 'a', label: 'Lisbon', votes: 12 }, { value: 'b', label: 'A long walk along the coast to the lighthouse', votes: 30 }, { value: 'c', label: 'Donaudampfschifffahrt', votes: 2 }] as any} /></div>)}</div>
const days = Array.from({ length: 80 }, (_, i) => ({ date: new Date(Date.UTC(2026, 6, 1 + i)).toISOString().slice(0, 10), value: i % 9 }))
export const Heat = () => <div className="grid w-80 gap-4">{['en', 'de', 'pt-PT', 'ka', 'ar', 'ja', 'vi', 'th', 'fa', 'hu'].map((l) => <div key={l}>{l}<GlassHeatmapDays aria-label={l} locale={l} data={days as any} /></div>)}</div>
type R = { id: string; name: string; n: number }
const rows: R[] = Array.from({ length: 23 }, (_, i) => ({ id: `r${i}`, name: `Row ${i}`, n: (i * 7) % 23 }))
const cols = [{ accessor: 'name', header: 'Name', sortable: true }, { accessor: 'n', header: 'N', sortable: true }] as any
/** Three at most: a fourth is refused. */
export const Three = () => { const [s, set] = useState<string[]>([]); return <><GlassDataTable aria-label="Rows" data={rows} columns={cols} selectable pageSize={10} selected={s} onSelectedChange={(n: string[]) => { if (n.length <= 3) set(n) }} /><pre>{s.join()}</pre></> }
export const Own = () => { const [l, set] = useState<string[]>([]); return <><GlassDataTable aria-label="Rows" data={rows} columns={cols} selectable pageSize={10} onSelectedChange={set} /><pre>{l.join()}</pre></> }
/** The chosen are taken away. */
export const Gone = () => { const [all, setAll] = useState(rows), [s, set] = useState<string[]>([]); return <><GlassDataTable aria-label="Rows" data={all} columns={cols} selectable pageSize={10} selected={s} onSelectedChange={set} selectionActions={(ids: string[], clear: () => void) => <button onClick={() => { setAll((a) => a.filter((r) => !ids.includes(r.id))); clear() }}>Delete</button>} /><button onClick={() => set(['r1', 'r2'])}>Mine</button><pre>{s.join()}</pre></> }
