import { useState } from 'react'
import { GlassKanban } from '@/components/liquid-glass/glass-kanban'
import { GlassDataTable } from '@/components/liquid-glass/glass-data-table'
import { GlassAvatarGroup } from '@/components/liquid-glass/glass-avatar-group'
import { GlassAvatar } from '@/components/liquid-glass/glass-avatar'
import { GlassKbd } from '@/components/liquid-glass/glass-kbd'
import { GlassBadge } from '@/components/liquid-glass/glass-badge'
const w = window as any
const KB = () => { const [c, set] = useState<any[]>([{ value: 'a', label: 'Ferry', column: 't' }, { value: 'b', label: 'Tents', column: 't' }, { value: 'c', label: 'Menu', column: 'd' }]); const [co, setCo] = useState<any[]>([{ value: 't', label: 'To do' }, { value: 'e', label: 'Empty', limit: 1 }, { value: 'd', label: 'Doing' }]); w.c = c; w.co = co; return <GlassKanban aria-label="K" columns={co} onColumnsChange={setCo} cards={c} onCardsChange={setCards(set)} onAdd={(col: any) => { w.add = col }} className="h-96 w-full" /> }
const setCards = (s: any) => (x: any) => s(x)
const cols: any = [{ accessor: 'name', header: 'Name', sortable: true, cell: (r: any) => <b>{r.name}</b> }, ...['city', 'height', 'bags', 'score', 'price'].map((a) => ({ accessor: a, header: a[0].toUpperCase() + a.slice(1), sortable: true, hideable: true }))]
const rows = Array.from({ length: 30 }, (_, i) => ({ id: 'r' + i, name: 'A very long farm name ' + i, city: 'Bogotá ' + (i % 7), height: 1000 + i * 13, bags: i % 9, score: 80 + (i % 11), price: '$' + i }))
const DT = () => <div className="w-full"><GlassDataTable aria-label="T" columns={cols} data={rows} stickyHeader stickyColumn selectable filterable resizable detail={(r: any) => <p>Details of {r.name}</p>} className="max-h-96" /></div>
const names = ['Ana Beridze', 'Kwame Mensah', 'Mei Lin', 'Bilal G', 'Priya R', 'Kofi A', 'Lena S']
const AG = () => { const [n, set] = useState(5); w.n = set; return <div className="flex flex-col items-start gap-6"><GlassAvatarGroup aria-label="People" max={4}>{names.slice(0, n).map((x) => <GlassAvatar key={x} name={x} />)}</GlassAvatarGroup><p>Press <GlassKbd keys="mod+k" listen /> or <GlassKbd keys="esc" listen /></p><GlassBadge>New</GlassBadge></div> }
const few = ['Ana Beridze','Kwame Mensah Boateng','Finca Santa Rosa','Bilal'];const D2 = ({ sel, det }: any) => <div className="w-full"><GlassDataTable aria-label="T" columns={cols} data={rows.slice(0, 5).map((r, i) => ({ ...r, name: few[i % 4] + (i > 3 ? ' 2' : '') }))} stickyColumn selectable={sel} detail={det && ((r: any) => <p>{r.name}</p>)} /></div>
export default { sel: () => <D2 sel />, both: () => <D2 sel det />, bare: () => <D2 />, kb: KB, dt: DT, ag: AG }
