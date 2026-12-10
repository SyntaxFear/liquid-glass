import { useEffect, useState } from 'react'
import { GlassSortableList } from '@/components/liquid-glass/glass-sortable-list'
import { GlassListbox } from '@/components/liquid-glass/glass-listbox'
import { GlassTreeView } from '@/components/liquid-glass/glass-tree-view'
import { GlassItem, GlassItemGroup } from '@/components/liquid-glass/glass-item'
import { GlassTimeline } from '@/components/liquid-glass/glass-timeline'
import { GlassDescriptionItem, GlassDescriptionList } from '@/components/liquid-glass/glass-description-list'
import { GlassLineChart, GlassBarChart, GlassDonutChart, GlassSparkline } from '@/components/liquid-glass/glass-chart'
import { GlassStat, GlassStatGroup } from '@/components/liquid-glass/glass-stat'
import { GlassNumberTicker } from '@/components/liquid-glass/glass-number-ticker'
import { GlassProgressCircle } from '@/components/liquid-glass/glass-progress-circle'
import { Progress } from '@/components/liquid-glass/controls/Progress'
import { GlassStatusDot } from '@/components/liquid-glass/glass-status-dot'
import { GlassAvatar } from '@/components/liquid-glass/glass-avatar'
import { GlassAvatarGroup } from '@/components/liquid-glass/glass-avatar-group'
import { GlassKbd } from '@/components/liquid-glass/glass-kbd'
import { GlassChip, GlassChipGroup } from '@/components/liquid-glass/glass-chip'
import { GlassCalendar } from '@/components/liquid-glass/glass-calendar'
import { GlassDateReel } from '@/components/liquid-glass/glass-date-reel'
import { GlassKanban } from '@/components/liquid-glass/glass-kanban'
import { GlassEventCalendar } from '@/components/liquid-glass/glass-event-calendar'
import { GlassDataTable } from '@/components/liquid-glass/glass-data-table'
import { GlassTable, GlassTableBody, GlassTableCell, GlassTableHead, GlassTableHeader, GlassTableRow } from '@/components/liquid-glass/glass-table'
import { GlassCounter } from '@/components/liquid-glass/glass-counter'
import { GlassBadge } from '@/components/liquid-glass'
import { GlassDialog, GlassDialogTrigger, GlassDialogContent, GlassDialogTitle } from '@/components/liquid-glass/glass-dialog'
const long = 'Uluslararası Karadeniz Kıyı Taşımacılığı ve Lojistik Hizmetleri Anonim Şirketi'
const o = [long, 'Two with a longer name', 'c'].map((label, i) => ({ value: 'v' + i, label }))
const ev = [{ title: long, time: '2026-12-01T10:00', body: long }, { title: 'Second', time: '2026-12-02', active: true }, { title: 'Third' }].map((e, i) => ({ id: 'e' + i, ...e }))
const d = [3, 5, 2, 8].map((v, i) => ({ d: 'Category ' + i, v }))
const S: any = [{ key: 'v', label: 'V' }]
const cards = o.concat([{ value: 'w', label: 'another' }]).map((c, i) => ({ ...c, column: i % 2 ? 'a' : 'b' }))
const colsK = [{ value: 'a', label: long }, { value: 'b', label: 'B', limit: 1 }, { value: 'c', label: 'Empty' }]
const events = [{ value: 'x', label: long, start: '2026-10-14T09:00', end: '2026-10-14T10:30' }, { value: 'y', label: 'n', start: '2026-10-14T09:15', tone: 'neutral' as const }, { value: 'z', label: '', start: '2026-10-15' }]
const cols: any[] = [{ accessor: 'label', header: 'Name', sortable: true }, { accessor: 'value', header: 'V' }]
const P: Record<string, (c?: string) => any> = {
  sortable: (c) => <GlassSortableList defaultItems={o} className={c} />, listbox: (c) => <GlassListbox aria-label="l" options={o} defaultValue="v1" className={c} />, listglass: (c) => <GlassListbox aria-label="l" variant="glass" options={o} className={c} />,
  tree: (c) => <GlassTreeView aria-label="t" items={[{ ...o[0], children: o.slice(1) }]} defaultExpanded={['v0']} className={c} />, treeglass: (c) => <GlassTreeView aria-label="t" variant="glass" items={o} className={c} />,
  items: (c) => <GlassItemGroup aria-label="i" className={c}>{o.map((x) => <GlassItem key={x.value} title={x.label} meta="2 h" onClick={() => {}} />)}</GlassItemGroup>, item: (c) => <GlassItem title={long} description={long} className={c} />,
  timeline: (c) => <GlassTimeline items={ev} className={c} />, dl: (c) => <GlassDescriptionList className={c}><GlassDescriptionItem label={long} copy>{long}</GlassDescriptionItem><GlassDescriptionItem label="b">c</GlassDescriptionItem></GlassDescriptionList>,
  line: (c) => <GlassLineChart aria-label="c" data={d} x="d" series={S} height={140} className={c} />, bar: (c) => <GlassBarChart aria-label="c" data={d} x="d" series={S} height={140} className={c} />, donut: (c) => <GlassDonutChart aria-label="c" data={d.map((x) => ({ label: x.d, value: x.v }))} height={140} className={c} />,
  stats: (c) => <GlassStatGroup aria-label="s" className={c}><GlassStat label={long} value={123456789} change={0.2} note="n" /><GlassStat label="b" value={2} /><GlassStat label="c" value={2} /></GlassStatGroup>, stat: (c) => <GlassStat label={long} value={1234567} className={c} />,
  progress: (c) => <Progress label="p" value={40} className={c} />, table: (c) => <GlassTable className={c}><GlassTableHeader><GlassTableRow><GlassTableHead>A</GlassTableHead><GlassTableHead>B</GlassTableHead></GlassTableRow></GlassTableHeader><GlassTableBody><GlassTableRow><GlassTableCell>{long}</GlassTableCell><GlassTableCell>{long}</GlassTableCell></GlassTableRow></GlassTableBody></GlassTable>,
  data: (c) => <GlassDataTable aria-label="d" columns={cols} data={o.map((x) => ({ ...x, id: x.value }))} filterable className={c} />,
  kanban: (c) => <GlassKanban defaultColumns={colsK} defaultCards={cards} onAdd={() => {}} className={c ?? 'h-60'} />, chips: (c) => <GlassChipGroup aria-label="c" className={c}>{o.map((x) => <GlassChip key={x.value} onRemove={() => {}}>{x.label}</GlassChip>)}</GlassChipGroup>,
  events: (c) => <GlassEventCalendar defaultEvents={events} defaultDate="2026-10-14" className={c ?? 'h-80'} />, calendar: (c) => <GlassCalendar aria-label="c" className={c} />, reel: (c) => <GlassDateReel aria-label="r" className={c} />,
  avatars: (c) => <GlassAvatarGroup aria-label="a" className={c}>{o.map((x) => <GlassAvatar key={x.value} name={x.label} />)}</GlassAvatarGroup>, dot: (c) => <GlassStatusDot label={long} className={c} />, badge: (c) => <GlassBadge className={c}>{long}</GlassBadge>, chip: (c) => <GlassChip className={c}>{long}</GlassChip>,
}
/** Beside a word, in a flex row of 520 px; in two in flex-1; in a grid cell. */
const Row = ({ from, to }: any) => <div className="flex flex-col gap-6">{Object.keys(P).slice(from, to).map((k) => <div key={k} data-c={k} className="flex flex-col gap-2"><small>{k}</small>
  <div data-k="row" className="flex w-[520px] max-w-full items-start gap-4 border border-dashed border-current/20 p-2">{P[k]()}<p className="shrink-0">Beside it</p></div>
  <div data-k="flex1" className="flex w-[520px] max-w-full items-start gap-4 border border-dashed border-current/20 p-2">{P[k]('flex-1')}{P[k]('flex-1')}</div>
  <div data-k="cell" className="grid w-[520px] max-w-full grid-cols-2 items-start gap-4 border border-dashed border-current/20 p-2">{P[k]()}<p>Beside it</p></div></div>)}</div>
export const r1 = () => <Row from={0} to={9} />
export const r2 = () => <Row from={9} to={18} />
export const r3 = () => <Row from={18} to={40} />
const H = ({ from, to }: any) => <div className="flex flex-col gap-6">{Object.keys(P).slice(from, to).map((k) => <div key={k} data-c={k}><small>{k}</small><div data-k="h" className="w-80 border border-dashed border-current/20">{P[k]('h-32')}</div></div>)}</div>
export const h1 = () => <H from={0} to={18} />
/** What changes every second. */
export const live = () => { const [n, set] = useState(0); useEffect(() => { Object.assign(window, { go: (x?: number) => set((o) => x ?? o + 1) }) }, []); const r = (k: number) => ((n * 7919 + k * 104729) % 1000)
  return <div className="flex w-full max-w-2xl flex-col gap-4"><div className="flex flex-wrap items-center gap-6 text-xl"><GlassCounter value={r(1)} /><GlassNumberTicker value={r(2) * 1000} /><GlassStatusDot count={r(3)} label="x" tone="red" /><GlassProgressCircle value={r(4) / 10} label="c" /><GlassSparkline data={[r(1), r(2), r(3), r(4), r(5)]} className="h-8 w-24" /><GlassAvatarGroup aria-label="a">{Array.from({ length: n % 5 }, (_, i) => <GlassAvatar key={i} name={'P ' + i} />)}</GlassAvatarGroup></div>
  <Progress label="p" value={r(6) / 10} /><GlassStatGroup aria-label="s"><GlassStat label="A" value={r(1)} change={r(2) / 1000 - 0.5} /><GlassStat label="B" value={n % 3 ? r(3) : null} change={n % 2 ? 0 : null} /></GlassStatGroup>
  <GlassLineChart aria-label="l" data={Array.from({ length: 5 + (n % 4) }, (_, i) => ({ d: 'T' + (i + n), v: r(i) }))} x="d" series={S} height={150} /><GlassBarChart aria-label="b" data={Array.from({ length: n % 4 }, (_, i) => ({ d: 'T' + i, v: r(i) - 300 }))} x="d" series={S} height={150} /><GlassDonutChart aria-label="d" data={Array.from({ length: n % 4 }, (_, i) => ({ label: 'T' + i, value: r(i) }))} totalLabel="T" height={150} /><GlassTimeline items={ev.slice(0, n % 4)} /></div> }
const Side = () => <nav className="w-40 shrink-0 rounded-xl bg-current/5 p-4">Menu<br />Trips<br />People</nav>
const KB = (p: any) => <GlassKanban defaultColumns={colsK} defaultCards={cards} {...p} />, EV = (p: any) => <GlassEventCalendar defaultEvents={events} defaultDate="2026-10-14" {...p} />
export const boards = () => <div className="flex w-full flex-col gap-4">
  <div data-b="kanban flex-1 beside a menu" className="flex gap-4"><Side /><KB className="min-w-0 flex-1" /></div>
  <div data-b="kanban max-h-96"><KB className="max-h-96" /></div>
  <div data-b="kanban flex-1 in a column of 300" className="flex h-[300px] flex-col"><p>Head</p><KB className="min-h-0 flex-1" /></div>
  <div data-b="kanban flex-1 in a row of 300" className="flex h-[300px]"><Side /><KB className="min-w-0 flex-1" /></div>
  <div data-b="events flex-1 beside a menu" className="flex gap-4"><Side /><EV className="min-w-0 flex-1" /></div>
  <div data-b="events max-h-96"><EV className="max-h-96" /></div></div>
export const two = () => <div className="flex w-[520px] max-w-full flex-col gap-4">{['sortable', 'listbox', 'tree', 'items', 'chips'].map((k) => <div key={k} data-b={k} className="flex gap-4 rounded border border-dashed border-current/20 p-2">{P[k]('flex-1')}{P[k]('flex-1')}</div>)}</div>
