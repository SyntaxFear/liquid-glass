import { useEffect, useRef, useState } from 'react'
import { GlassBrowserTabs, GlassBrowserTabsPanel, type GlassBrowserTab } from '@/components/liquid-glass/glass-browser-tabs'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassDialog, GlassDialogContent, GlassDialogTitle } from '@/components/liquid-glass/glass-dialog'
import { GlassGauge } from '@/components/liquid-glass/glass-gauge'
import { GlassHeatmap } from '@/components/liquid-glass/glass-heatmap'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import { GlassItem } from '@/components/liquid-glass/glass-item'
import { GlassMenu, GlassMenuContent, GlassMenuItem, GlassMenuTrigger } from '@/components/liquid-glass/glass-menu'
import { GlassPageHeader, GlassPageHeaderBack } from '@/components/liquid-glass/glass-page-header'
import { GlassPanel } from '@/components/liquid-glass/glass-panel'
import { GlassScatterPlot } from '@/components/liquid-glass/glass-scatter-plot'
import { GlassSearch } from '@/components/liquid-glass/glass-search'
import { GlassSheet, GlassSheetBody, GlassSheetContent, GlassSheetTitle } from '@/components/liquid-glass/glass-sheet'
import { GlassSoftButton } from '@/components/liquid-glass/glass-soft-button'
import { GlassTabs } from '@/components/liquid-glass/glass-tabs'
import { GlassToaster, toast } from '@/components/liquid-glass/glass-toast'
import { createVirtualListController, GlassVirtualList } from '@/components/liquid-glass/glass-virtual-list'
import { GlassWorkspaceSwitcher } from '@/components/liquid-glass/glass-workspace-switcher'

const log = (...a: any[]) => void ((window as any).heard ??= []).push(a)
const wait = (ms: number) => new Promise<void>((r) => setTimeout(r, ms))
const People = Array.from({ length: 400 }, (_, i) => ({ id: i, name: `${['Ada', 'Bo', 'Cai', 'Dita', 'Emre'][i % 5]} ${i}` }))

/** Questions to a database in tabs: each has a list of its own that stays, and a new one is named in a dialog first. */
export function Queries() {
  const [tabs, setTabs] = useState<GlassBrowserTab[]>([{ value: 'a', label: 'People' }, { value: 'b', label: 'Orders by hour' }]), [tab, setTab] = useState<string | null>('a'), [naming, setNaming] = useState(false), [name, setName] = useState('')
  return <div className="mx-auto max-w-xl p-4"><GlassBrowserTabs aria-label="Queries" items={tabs} onItemsChange={setTabs} value={tab} onValueChange={setTab} onAdd={() => { setName(''); setNaming(true) }}>
    {tabs.map((t) => <GlassBrowserTabsPanel key={t.value} value={t.value} keepMounted className="mt-4">{t.value === 'b' ? <GlassHeatmap aria-label="Orders" rows={['Mon', 'Tue']} columns={['9', '10', '11', '12']} data={[[1, 2, 3, 9], [4, null, 6, 7]]} /> : <GlassVirtualList aria-label={t.label} items={People} itemKey={(x) => x.id} className="h-72">{(x) => <GlassItem title={x.name} />}</GlassVirtualList>}</GlassBrowserTabsPanel>)}</GlassBrowserTabs>
    {!tabs.length && <p>Nothing is open.</p>}
    <GlassDialog open={naming} onOpenChange={setNaming}><GlassDialogContent><GlassDialogTitle>New query</GlassDialogTitle><form className="mt-3 flex gap-2" onSubmit={(e) => { e.preventDefault(); const value = 'n' + Date.now(); setTabs((l) => [...l, { value, label: name, loading: true }]); setTab(value); setNaming(false); setTimeout(() => setTabs((l) => l.map((x) => (x.value === value ? { ...x, loading: false } : x))), 800) }}><GlassInput aria-label="Name" required value={name} onValueChange={setName} className="flex-1" /><GlassButton type="submit">Open</GlassButton></form></GlassDialogContent></GlassDialog></div>
}
/** A finder of people in a sheet: type and the list is another, press one and it folds open, delete and undo. */
export function Finder() {
  const [open, setOpen] = useState(false), [q, setQ] = useState(''), [all, setAll] = useState<typeof People>([]), [more, setMore] = useState<number | null>(null), [list] = useState(createVirtualListController)
  useEffect(() => { if (open && !all.length) void wait(600).then(() => setAll(People)) }, [open])
  useEffect(() => list.scrollTo(0, { align: 'start' }), [q])
  const shown = all.filter((x) => x.name.toLowerCase().includes(q.toLowerCase()))
  return <div className="p-6"><GlassToaster /><GlassButton onClick={() => setOpen(true)}>Find</GlassButton><p data-n="">{shown.length}</p><GlassSheet open={open} onOpenChange={setOpen}><GlassSheetContent><GlassSheetTitle>People</GlassSheetTitle><GlassSheetBody><GlassInput aria-label="Find" value={q} onValueChange={setQ} className="w-full" />
    <GlassVirtualList aria-label="People" controller={list} items={shown} itemKey={(x) => x.id} empty={all.length ? 'Nobody of that name' : 'Loading'} className="mt-3 h-80">{(x) => <div><GlassItem title={x.name} description={more === x.id ? 'Lives at the harbour, and comes on Sundays. Knows the way.' : undefined} onClick={() => setMore(more === x.id ? null : x.id)} actions={<GlassSoftButton size="sm" onClick={() => { const was = all; setAll(was.filter((y) => y.id !== x.id)); toast(`${x.name} is gone`, { action: { label: 'Undo', onAction: () => setAll(was) } }) }}>Delete</GlassSoftButton>} /></div>}</GlassVirtualList></GlassSheetBody></GlassSheetContent></GlassSheet></div>
}
/** Shoes by weight and price: another brand, another sort, prices that change by themselves while one reads. */
export function Shoes() {
  const all = ['Fell', 'Moor', 'Tarn', 'Crag', 'Beck', 'Scree', 'Force', 'Gill'].map((name, i) => ({ name, g: 180 + ((i * 37) % 120), eur: 90 + ((i * 53) % 130), brand: i % 2 ? 'Dent' : 'Kell' })), [brand, setBrand] = useState<string>('all'), [up, setUp] = useState(0), [read, setRead] = useState<number | null>(null)
  const data = all.filter((x) => brand === 'all' || x.brand === brand).map((x) => ({ ...x, eur: x.eur + up }))
  const keep = useRef<string | null>(null); if (read !== null && data[read]) keep.current = data[read].name
  return <div className="mx-auto flex max-w-xl flex-col gap-4 p-4"><div className="flex gap-3"><GlassTabs aria-label="Brand" value={brand} onValueChange={setBrand} options={[{ value: 'all', label: 'All' }, { value: 'Kell', label: 'Kell' }, { value: 'Dent', label: 'Dent' }]} /><GlassButton onClick={() => setUp((u) => u + 10)}>Dearer</GlassButton></div>
    <GlassScatterPlot aria-label="Shoes" data={data} x="g" xLabel="Weight" y="eur" yLabel="Price" label="name" group="brand" active={read} onActiveChange={(i) => { log('read', i); setRead(i) }} /><p data-r="">{read === null ? 'none' : data[read]?.name}|{keep.current}</p>
    <GlassHeatmap aria-label="Sold" rows={data.map((d) => d.name)} columns={['36', '38', '40', '42', '44']} data={data.map((d, i) => [1, 4, 6, 3, 1].map((n, j) => (n * (i + 2) * (j + 1)) % 17))} onActiveChange={(c) => log('sold', c && c.row)} /></div>
}
/** A project's page: a header with tabs under its name and a menu, teams that are made, gauges with odd readings. */
export function Project() {
  const [teams, setTeams] = useState([{ value: 't1', name: 'Roof' }, { value: 't2', name: 'Cellar', detail: '2 people' }]), [team, setTeam] = useState<string | null>('t1'), [n, setN] = useState(40), [part, setPart] = useState('now')
  return <div className="mx-auto max-w-2xl px-4 pb-[60rem]"><GlassPageHeader title="A very long name of a project that has been going on for eleven years" back={<GlassPageHeaderBack href="#x">Projects</GlassPageHeaderBack>} actions={<><GlassWorkspaceSwitcher compact variant="plain" workspaces={teams} value={team} onValueChange={setTeam} onAdd={() => { const value = 't' + Date.now(); setTeams((t) => [...t, { value, name: `Team ${t.length + 1}` }]); setTeam(value) }}><GlassMenuItem onSelect={() => { setTeams((t) => t.filter((x) => x.value !== team)); setTeam(null) }}>Leave this one</GlassMenuItem></GlassWorkspaceSwitcher><GlassMenu><GlassMenuTrigger asChild><GlassSoftButton size="lg">More</GlassSoftButton></GlassMenuTrigger><GlassMenuContent><GlassMenuItem>Rename</GlassMenuItem><GlassMenuItem>Archive</GlassMenuItem></GlassMenuContent></GlassMenu></>}><GlassTabs aria-label="Part" value={part} onValueChange={setPart} options={[{ value: 'now', label: 'Now' }, { value: 'then', label: 'Then' }]} /></GlassPageHeader>
    <GlassPanel className="mt-4 flex flex-wrap gap-6 p-5"><GlassGauge label="Done" value={n} target={80} /><GlassGauge label="Spent" value={n * 30} max={2000} format={{ style: 'currency', currency: 'EUR', maximumFractionDigits: 0 }} showRange /><GlassGauge label="Days left" min={0} max={30} value={n > 100 ? null : -4} size="sm" /><GlassGauge aria-label="Free" value={0.4} max={1} format={{ style: 'percent' }} /></GlassPanel><GlassButton className="mt-4" onClick={() => setN((x) => x + 35)}>Go on</GlassButton><p data-t="">{team ?? 'none'}</p></div>
}
