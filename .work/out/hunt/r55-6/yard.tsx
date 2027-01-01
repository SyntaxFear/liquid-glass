'use client'
import { useEffect, useMemo, useState } from 'react'
import { GlassAvatar } from '@/components/liquid-glass/glass-avatar'
import { GlassBackToTop } from '@/components/liquid-glass/glass-back-to-top'
import { GlassBentoGrid, GlassBentoTile } from '@/components/liquid-glass/glass-bento-grid'
import { GlassBrowserTabs, GlassBrowserTabsPanel, type GlassBrowserTab } from '@/components/liquid-glass/glass-browser-tabs'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassCalculator } from '@/components/liquid-glass/glass-calculator'
import { GlassDrawingCanvas, type GlassDrawing } from '@/components/liquid-glass/glass-drawing-canvas'
import { GlassField, GlassFieldError, GlassFieldHint, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { GlassForm, GlassFormMessage, GlassFormSubmit } from '@/components/liquid-glass/glass-form'
import { GlassGradientPanel, GlassGradientPicker, parseGradient } from '@/components/liquid-glass/glass-gradient-picker'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import { GlassItem } from '@/components/liquid-glass/glass-item'
import { GlassJoystick } from '@/components/liquid-glass/glass-joystick'
import { GlassMaskedInput } from '@/components/liquid-glass/glass-masked-input'
import { GlassOrgChart, type GlassOrgItem } from '@/components/liquid-glass/glass-org-chart'
import { GlassPanel } from '@/components/liquid-glass/glass-panel'
import { GlassSelect } from '@/components/liquid-glass/glass-select'
import { GlassSheet, GlassSheetBody, GlassSheetClose, GlassSheetContent, GlassSheetFooter, GlassSheetTitle } from '@/components/liquid-glass/glass-sheet'
import { GlassSoftButton } from '@/components/liquid-glass/glass-soft-button'
import { Switch } from '@/components/liquid-glass/controls/Switch'
import { GlassTabBar, GlassTabBarPanel } from '@/components/liquid-glass/glass-tab-bar'
import { GlassToaster, toast } from '@/components/liquid-glass/glass-toast'
import { GlassVirtualList } from '@/components/liquid-glass/glass-virtual-list'

const W = globalThis as any
const log = (s: string) => (W.L ??= []).push(s)
const wait = (ms: number) => new Promise<void>((d) => setTimeout(d, ms))
type Boat = { id: string; name: string; hull: string; paint: string; marks: GlassDrawing | null; price: number | null; who: string | null; done?: boolean }
const BOATS: Boat[] = [
  { id: 'tern', name: 'Arctic Tern', hull: 'NO12345A101', paint: 'linear-gradient(180deg, #0f4c81 0%, #7cc7e8 100%)', marks: { width: 480, height: 200, strokes: [{ color: '#ff383c', points: [[120, 120, 6], [135, 128, 6], [150, 122, 6], [170, 130, 6]] }] }, price: 840, who: 'ola' },
  { id: 'kelp', name: 'Kelp', hull: 'DK00721B219', paint: 'linear-gradient(90deg, #34c759, #00c3d0)', marks: null, price: null, who: null },
  { id: 'rust', name: 'Old Rust', hull: 'SE55120C318', paint: 'radial-gradient(circle, #ff8d28, #b8503e)', marks: null, price: 1290.5, who: 'pia' },
]
const CREW = [['ines', 'Ines Duarte', 'Yard master', null], ['ola', 'Ola Berg', 'Carpenter', 'ines'], ['pia', 'Pia Lind', 'Painter', 'ines'], ['tom', 'Tom Reed', 'Rigger', 'ines'], ['yuki', 'Yuki Tanaka', 'Apprentice', 'ola'], ['sam', 'Sam Okafor', 'Apprentice', 'ola']] as const
const PARTS = Array.from({ length: 5000 }, (_, i) => ({ id: i, name: ['Bronze screw', 'Oak plank', 'Caulking', 'Cleat', 'Epoxy'][i % 5], size: `${6 + (i % 40)} mm`, price: 1 + ((i * 7) % 90) }))
const Hull = ({ paint }: { paint: string }) => <div className="relative h-52 bg-[#d8ecf5]"><div className="absolute inset-x-[8%] top-[38%] h-[38%] rounded-b-[90px]" style={{ background: paint }} /><span className="absolute top-[8%] left-1/2 h-[30%] w-1.5 bg-[#7d5a3c]" /><span className="absolute inset-x-0 bottom-0 h-[16%] bg-[#2f7ea8]/60" /></div>
let saves = 0
const icon = (d: string) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d={d} /></svg>
export const App = () => {
  const [page, setPage] = useState<'yard' | 'jobs' | 'crew' | 'crane'>('yard')
  const [boats, setBoats] = useState<Boat[] | null>(null)
  const [tabs, setTabs] = useState<GlassBrowserTab[]>([])
  const [tab, setTab] = useState<string | null>(null)
  const [tape, setTape] = useState<string[]>([])
  const [who, setWho] = useState<string | null>(null)
  const [open, setOpen] = useState<string[]>(['ines'])
  const [parts, setParts] = useState(false)
  const [find, setFind] = useState('')
  const [adding, setAdding] = useState(false)
  const [load, setLoad] = useState({ x: 50, y: 60 }), [free, setFree] = useState(false)
  useEffect(() => { const t = setTimeout(() => setBoats(BOATS), 700); return () => clearTimeout(t) }, [])
  const put = (id: string, p: Partial<Boat>) => { setBoats((all) => all!.map((b) => (b.id === id ? { ...b, ...p } : b))); setTabs((all) => all.map((t) => (t.value === id ? { ...t, unsaved: true } : t))) }
  const start = (b: Boat) => { setTabs((all) => (all.some((t) => t.value === b.id) ? all : [...all, { value: b.id, label: b.name }])); setTab(b.id); setPage('jobs') }
  const jobs = (id: string) => (boats ?? []).filter((b) => b.who === id && !b.done)
  const tree = (up: string | null): GlassOrgItem[] => CREW.filter((c) => c[3] === up).map(([value, label, role]) => ({ value, label, description: jobs(value).length ? jobs(value).map((b) => b.name).join(', ') : role, children: tree(value) }))
  const found = useMemo(() => PARTS.filter((p) => `${p.name} ${p.size}`.toLowerCase().includes(find.toLowerCase())), [find])
  return <div className="min-h-dvh pb-32">
    <GlassTabBar aria-label="Yard" value={page} onValueChange={(v) => { log('page ' + v); setPage(v) }} className="fixed bottom-6 left-1/2 z-20 -translate-x-1/2" items={[{ value: 'yard', label: 'Yard', icon: icon('M4 14h16l-3 5H7zM12 3v11') }, { value: 'jobs', label: 'Jobs', icon: icon('M5 4h14v16H5zM9 9h6') }, { value: 'crew', label: 'Crew', icon: icon('M12 4v6M5 20v-5h14v5') }, { value: 'crane', label: 'Crane', icon: icon('M6 20V4h12M16 4v8') }]}>
      <main id="main" className="mx-auto w-full max-w-4xl p-4">
      <GlassTabBarPanel value="yard"><div className="space-y-4"><div className="flex items-center justify-between gap-3"><h1 className="text-2xl font-semibold">In the yard</h1><GlassButton onClick={() => setAdding(true)}>Add a boat</GlassButton></div>
        <GlassBentoGrid columns={3}>{boats ? boats.map((b, i) => <GlassBentoTile key={b.id} across={i === 0 ? 2 : 1} down={i === 0 ? 2 : 1} title={<h2>{b.name}</h2>} description={b.done ? 'Finished' : b.price == null ? 'No price yet' : `${b.price} €`}>
          <div className="space-y-3">{i === 0 && <GlassDrawingCanvas readOnly aria-label={`Marks on ${b.name}`} value={b.marks}><Hull paint={b.paint} /></GlassDrawingCanvas>}<GlassSoftButton onClick={() => start(b)}>Open</GlassSoftButton></div></GlassBentoTile>) : <GlassBentoTile across={3} title="Fetching the boats" />}</GlassBentoGrid></div></GlassTabBarPanel>
      <GlassTabBarPanel value="jobs"><div className="space-y-5">
        <GlassBrowserTabs aria-label="Open jobs" items={tabs} onItemsChange={setTabs} value={tab} onValueChange={setTab} labels={{ add: 'Open another job' }} onAdd={() => { const b = boats?.find((x) => !tabs.some((t) => t.value === x.id)); if (b) start(b); else toast('All boats are open') }}>
          {tabs.map((t) => { const b = boats!.find((x) => x.id === t.value)!; return <GlassBrowserTabsPanel key={t.value} value={t.value} className="pt-5"><GlassForm className="grid grid-cols-1 gap-6 md:grid-cols-2" onSubmit={async (v: any) => { log('save ' + Object.entries(v).map(([k, x]) => `${k}:${String(x).slice(0, 22)}`).join(' ')); await wait(400); if (saves++ === 0) return { hull: 'This number belongs to another boat.' }; setTabs((all) => all.map((x) => (x.value === t.value ? { ...x, unsaved: false } : x))); toast.success(`${b.name} is saved`) }}>
            <div className="min-w-0 space-y-5"><GlassField name="marks"><GlassFieldLabel>Where is it damaged?</GlassFieldLabel><GlassDrawingCanvas required value={b.marks} onValueChange={(m) => { log('marks ' + (m?.strokes.length ?? null)); put(b.id, { marks: m }) }} colors={[{ value: '#ff383c', label: 'Red' }, { value: '#ffcc00', label: 'Yellow' }]}><Hull paint={b.paint} /></GlassDrawingCanvas><GlassFieldError match="valueMissing">Mark one place at least.</GlassFieldError></GlassField>
              <GlassField name="hull"><GlassFieldLabel>Hull number</GlassFieldLabel><GlassMaskedInput className="w-full" uppercase required mask="@@-#####-@###" defaultValue={b.hull} /><GlassFieldHint>Twelve signs on the stern.</GlassFieldHint><GlassFieldError /></GlassField></div>
            <div className="min-w-0 space-y-5"><GlassField name="paint"><GlassFieldLabel>New paint</GlassFieldLabel><GlassGradientPicker className="w-full" value={b.paint} onValueChange={(paint) => put(b.id, { paint })} onValueCommit={(v) => log('paint ' + parseGradient(v)?.stops.length + ' ' + v.slice(0, 30))} presets={['linear-gradient(180deg, #1c1c1e, #8e8e93)', 'linear-gradient(90deg, #ff2d55, #ff8d28)']} /></GlassField>
              <GlassField name="who"><GlassFieldLabel>Who does it?</GlassFieldLabel><GlassSelect className="w-full" placeholder="Nobody yet" value={b.who} onValueChange={(w) => put(b.id, { who: w })} options={CREW.map((c) => ({ value: c[0], label: c[1] }))} /></GlassField>
              <div className="space-y-2"><p className="text-sm font-medium">Price: {b.price == null ? 'none' : `${b.price} €`}</p><GlassCalculator className="w-full" defaultValue={b.price ?? undefined} onResult={(r, s) => { log(`${s} = ${r}`); setTape((all) => [`${s} ${r}`, ...all].slice(0, 4)); put(b.id, { price: Math.round(r * 100) / 100 }) }} /><ul className="text-sm tabular-nums opacity-70">{tape.map((x, i) => <li key={i}>{x}</li>)}</ul></div>
              <div className="flex flex-wrap items-center gap-3"><GlassSoftButton onClick={() => setParts(true)}>Parts</GlassSoftButton><GlassFormMessage /><GlassFormSubmit className="ms-auto">Save the job</GlassFormSubmit></div></div></GlassForm></GlassBrowserTabsPanel> })}
        </GlassBrowserTabs>{!tabs.length && <p>No job is open. Open one in the yard, or press the plus.</p>}</div></GlassTabBarPanel>
      <GlassTabBarPanel value="crew"><div className="space-y-4"><h1 className="text-2xl font-semibold">Crew</h1><GlassOrgChart aria-label="Crew" items={tree(null)} value={who} onValueChange={(v) => { log('who ' + v); setWho(v) }} expanded={open} onExpandedChange={(v) => { log('open ' + v); setOpen(v) }} />
        {who && <GlassPanel className="flex flex-wrap items-center gap-3 p-4"><GlassAvatar name={CREW.find((c) => c[0] === who)![1]} aria-hidden /><p className="min-w-0 flex-1">{jobs(who).length ? `Works on ${jobs(who).map((b) => b.name).join(' and ')}` : 'Is free'}</p>{boats?.filter((b) => !b.who).map((b) => <GlassSoftButton key={b.id} onClick={() => put(b.id, { who })}>Give {b.name}</GlassSoftButton>)}{jobs(who).map((b) => <GlassSoftButton key={b.id} onClick={() => start(b)}>Open {b.name}</GlassSoftButton>)}</GlassPanel>}</div></GlassTabBarPanel>
      <GlassTabBarPanel value="crane"><div className="space-y-5"><h1 className="text-2xl font-semibold">Crane</h1><Switch label="The ground is clear" checked={free} onChange={setFree} /><div className="relative h-56 rounded-[20px] bg-[#cfe3ec]" data-load={`${Math.round(load.x)} ${Math.round(load.y)}`}><span className="absolute top-0 w-1 bg-black/60" style={{ left: `${load.x}%`, height: `${load.y}%` }} /><span className="absolute h-5 w-16 -translate-x-1/2 rounded-b-full bg-[#b8503e]" style={{ left: `${load.x}%`, top: `${load.y}%` }} /></div>
        <div className="flex justify-between gap-6 sm:justify-center"><GlassJoystick label="Along" axis="x" disabled={!free} onHold={({ x }, s) => setLoad((l) => ({ ...l, x: Math.min(92, Math.max(8, l.x + x * 40 * s)) }))} /><GlassJoystick label="Up and down" axis="y" disabled={!free} onHold={({ y }, s) => setLoad((l) => ({ ...l, y: Math.min(85, Math.max(5, l.y - y * 40 * s)) }))} /></div></div></GlassTabBarPanel>
      </main>
    </GlassTabBar>
    <GlassBackToTop className="bottom-28" after={200} />
    <GlassSheet side="right" open={parts} onOpenChange={setParts}><GlassSheetContent><GlassSheetTitle>Parts</GlassSheetTitle><GlassSheetBody className="flex min-h-0 flex-col gap-3"><GlassInput aria-label="Find a part" value={find} onChange={(e: any) => setFind(e.target.value)} className="w-full" /><GlassVirtualList aria-label="Parts" variant="bare" items={found} itemKey={(p) => p.id} estimatedSize={56} className="h-96">{(p) => <GlassItem title={`${p.name} ${p.size}`} description={`${p.price} €`} onClick={() => { log('part ' + p.id); const b = boats!.find((x) => x.id === tab)!; put(b.id, { price: (b.price ?? 0) + p.price }); toast(`${p.name} added`) }} />}</GlassVirtualList></GlassSheetBody><GlassSheetFooter><GlassSheetClose>Done</GlassSheetClose></GlassSheetFooter></GlassSheetContent></GlassSheet>
    <GlassSheet side="right" open={adding} onOpenChange={setAdding}><GlassSheetContent><GlassForm className="contents" onSubmit={async (v: any) => { log('add ' + JSON.stringify(v)); const b = { id: v.name, name: v.name, hull: '', paint: v.paint, marks: null, price: null, who: null }; setBoats((all) => [...(all ?? []), b]); setAdding(false) }}><GlassSheetTitle>A new boat</GlassSheetTitle><GlassSheetBody className="space-y-5"><GlassField name="name"><GlassFieldLabel>Name</GlassFieldLabel><GlassInput required className="w-full" /><GlassFieldError /></GlassField><GlassField name="paint"><GlassFieldLabel>Paint</GlassFieldLabel><GlassGradientPanel className="w-full" types={['linear']} maxStops={3} /></GlassField></GlassSheetBody><GlassSheetFooter><GlassFormSubmit>Add</GlassFormSubmit></GlassSheetFooter></GlassForm></GlassSheetContent></GlassSheet>
    <GlassToaster side="top" />
  </div>
}
