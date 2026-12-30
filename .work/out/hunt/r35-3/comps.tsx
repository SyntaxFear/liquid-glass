import { useRef, useState, type ReactNode } from 'react'
import { GlassViewer360 } from '@/components/liquid-glass/glass-viewer-360'
import { GlassTimeZonePicker } from '@/components/liquid-glass/glass-time-zone-picker'
import { GlassLyrics } from '@/components/liquid-glass/glass-lyrics'
import { GlassCardInput } from '@/components/liquid-glass/glass-card-input'
import { GlassTreemap } from '@/components/liquid-glass/glass-treemap'
import { GlassGanttChart, type GlassGanttTask } from '@/components/liquid-glass/glass-gantt-chart'
import { GlassTreeTable } from '@/components/liquid-glass/glass-tree-table'
import { GlassWorkspaceSwitcher } from '@/components/liquid-glass/glass-workspace-switcher'
import { GlassBrowserTabs, GlassBrowserTabsPanel } from '@/components/liquid-glass/glass-browser-tabs'
import { GlassOrgChart } from '@/components/liquid-glass/glass-org-chart'
import { GlassFlipCard } from '@/components/liquid-glass/glass-flip-card'
import { GlassNumberKeypad } from '@/components/liquid-glass/glass-number-keypad'
import { GlassActivityFeed } from '@/components/liquid-glass/glass-activity-feed'
import { GlassWordCloud } from '@/components/liquid-glass/glass-word-cloud'
import { GlassInput } from '@/components/liquid-glass/glass-input'
const pic = (i: number) => `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="200" height="200"><rect width="200" height="200" fill="hsl(${i * 30} 60% 60%)"/><text x="60" y="120" font-size="60">${i}</text></svg>`)}`
const images = Array.from({ length: 12 }, (_, i) => pic(i))
const T = Date.UTC(2026, 9, 16, 12)
const house: GlassGanttTask[] = [
  { value: 'plan', label: 'Drawings', start: '2026-10-05', end: '2026-10-09', progress: 100, description: 'Lena, with the town hall' },
  { value: 'roof', label: 'Roof', start: '2026-10-12', end: '2026-10-21', progress: 60, after: 'plan' },
  { value: 'walls', label: 'Walls and floors', start: '2026-10-26', end: '2026-11-04', progress: 0, after: ['roof'] },
  { value: 'in', label: 'Move in', start: '2026-11-13', milestone: true, after: 'walls', tone: 'green' },
]
type Row = { id: string; name: string; size: string; children?: Row[] }
const rows: Row[] = [{ id: 'a', name: 'Travel', size: '$2,870', children: [{ id: 'b', name: 'Tbilisi to Lisbon', size: '$1,190' }, { id: 'c', name: 'Trains', size: '$284' }] }, { id: 'd', name: 'Gifts', size: '$45' }]
const Gantt = () => { const [t, s] = useState(house); return <GlassGanttChart aria-label="The house" tasks={t} onTasksChange={s} now="2026-10-16" /> }
const Keys = () => { const [v, s] = useState('24'); return <GlassNumberKeypad value={v} onValueChange={s} /> }
const Card = () => { const [v, s] = useState(''); return <GlassFlipCard aria-label="Word" className="p-5" front={<div><p>Portuguese</p><p className="text-3xl">Saudade</p><p>What does it mean?</p></div>} back={<div><p>Noun</p><p>A longing for someone, or something, that is far away.</p><GlassInput aria-label="n" value={v} onChange={(e) => s(e.currentTarget.value)} /></div>} /> }
export const C: Record<string, () => ReactNode> = {
  viewer: () => <GlassViewer360 alt="A chair" images={images} />,
  zone: () => <GlassTimeZonePicker aria-label="Zone" defaultValue="Europe/Berlin" clearLabel="Clear" date="2026-07-01" />,
  lyrics: () => <GlassLyrics value={5} onValueChange={() => {}} lines={Array.from({ length: 14 }, (_, i) => ({ time: i * 2, text: ['The last tram leaves at two', 'With nobody but you', 'Rain writes on every pane'][i % 3] }))} />,
  card: () => <GlassCardInput aria-label="Card" defaultValue={{ number: '4242424242424242', expiry: '12/34', cvc: '123' }} />,
  treemap: () => <GlassTreemap aria-label="Spent" data={[{ label: 'House', children: [{ label: 'Rent', value: 1150 }, { label: 'Power', value: 140 }] }, { label: 'Food', children: [{ label: 'Market', value: 420 }, { label: 'Eating out', value: 210 }] }]} />,
  gantt: () => <Gantt />,
  table: () => <GlassTreeTable aria-label="Budget" columns={[{ accessor: 'name', header: 'Trip' }, { accessor: 'size', header: 'Spent', align: 'end', width: 92 }]} data={rows} defaultExpanded={['a']} />,
  work: () => <GlassWorkspaceSwitcher workspaces={[{ value: 'h', name: 'Harbour', detail: '24 members' }, { value: 's', name: 'North Studio', detail: '6 members' }]} onAdd={() => {}} />,
  tabs: () => <GlassBrowserTabs aria-label="Pages" defaultItems={[{ value: 'a', label: 'Trip to Lisbon' }, { value: 'b', label: 'Map' }, { value: 'c', label: 'Photos', unsaved: true }]} onAdd={() => {}}><GlassBrowserTabsPanel value="a">Trip panel</GlassBrowserTabsPanel><GlassBrowserTabsPanel value="b">Map panel</GlassBrowserTabsPanel><GlassBrowserTabsPanel value="c">Photos panel</GlassBrowserTabsPanel></GlassBrowserTabs>,
  org: () => <GlassOrgChart aria-label="House" defaultValue="i" items={[{ value: 'ana', label: 'Ana Beridze', description: 'Owner', children: [{ value: 'm', label: 'Mateo Silva', description: 'Kitchen', children: [{ value: 'y', label: 'Yuki Tanaka' }] }, { value: 'l', label: 'Lena Vogt', description: 'Rooms', children: [{ value: 'i', label: 'Ines Duarte' }, { value: 'p', label: 'Paul Meyer' }] }] }]} />,
  flip: () => <Card />,
  keys: () => <Keys />,
  feed: () => <GlassActivityFeed aria-label="Activity" groupByDay={false} items={[{ id: '1', people: [{ name: 'Kwame Mensah' }], action: 'commented on Harbour plan', time: T, body: 'Could the ferry stop on the north side?', unread: true }, { id: '2', people: [{ name: 'Ana Beridze' }, { name: 'Mina Sato' }], action: 'added 12 photos', time: T - 36e5 }]} />,
  cloud: () => <GlassWordCloud aria-label="Guests" data={[['quiet', 64], ['breakfast', 41], ['garden', 33], ['the view', 27], ['friendly', 25], ['apricot jam', 19], ['linen', 12], ['coffee', 12]].map(([label, value]) => ({ label: label as string, value: value as number }))} />,
}
const words = 'A long text beside it that says what this is about and goes on for a good while, so that it needs more room than there is, and has to break into lines as any text of a page does. '
const S = ({ n, children }: { n: string; children: ReactNode }) => <section data-l={n} className="min-w-0 border-t border-red-500 pb-2"><b className="block text-[10px] text-red-600">{n}</b>{children}</section>
const Q = () => new URLSearchParams(typeof location === 'undefined' ? '' : location.search)
export function Lay() {
  const X = C[Q().get('c') ?? 'viewer']!
  const [hid, set] = useState(true)
  if (typeof window !== 'undefined') (window as any).show = () => set(false)
  return <div className="p-2 text-neutral-900 dark:text-white">
    <S n="plain"><div data-p=""><X /></div></S>
    <S n="col"><div className="flex h-[420px] flex-col gap-4 overflow-y-auto border"><h3>Head</h3><X /><p>{words.repeat(3)}</p><X /><p>{words.repeat(3)}</p></div></S>
    <S n="row"><div className="flex items-start gap-4"><X /><p>{words}</p></div></S>
    <S n="between"><div className="flex justify-between"><h3>Title of it</h3><X /></div></S>
    <S n="grid2"><div className="grid grid-cols-2 gap-3"><X /><p>{words}</p></div></S>
    <S n="gridauto"><div className="grid grid-cols-[1fr_auto] gap-3"><p>{words}</p><X /></div></S>
    <S n="td"><table><tbody><tr><td>Name</td><td><X /></td><td>after it</td></tr></tbody></table></S>
    <S n="columns"><div className="columns-2"><p>{words}</p><X /><p>{words}</p></div></S>
    <S n="sticky"><div className="h-[300px] overflow-auto border"><div className="sticky top-0"><X /></div><p>{words.repeat(12)}</p></div></S>
    <S n="type"><div className="text-center text-xs leading-none font-bold whitespace-nowrap uppercase"><X /></div></S>
    <S n="hidden"><div className={hid ? 'hidden' : ''}><X /></div></S>
  </div>
}

const W = ({ c }: { c: string }) => { const X = C[c]!; return <div className="p-4 text-neutral-900 dark:text-white"><div data-p=""><X /></div><p data-after="">After it</p></div> }
export const Pviewer = () => <W c="viewer" />
export const Pzone = () => <W c="zone" />
export const Plyrics = () => <W c="lyrics" />
export const Pcard = () => <W c="card" />
export const Ptreemap = () => <W c="treemap" />
export const Pgantt = () => <W c="gantt" />
export const Ptable = () => <W c="table" />
export const Pwork = () => <W c="work" />
export const Ptabs = () => <W c="tabs" />
export const Porg = () => <W c="org" />
export const Pflip = () => <W c="flip" />
export const Pkeys = () => <W c="keys" />
export const Pfeed = () => <W c="feed" />
export const Pcloud = () => <W c="cloud" />
