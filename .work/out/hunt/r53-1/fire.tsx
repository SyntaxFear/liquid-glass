import { useEffect, useMemo, useRef, useState } from 'react'
import { GlassOrgChart } from '@/components/liquid-glass/glass-org-chart'
import { GlassWheel, GlassWheelPicker } from '@/components/liquid-glass/glass-wheel-picker'
import { createVirtualListController, GlassVirtualList } from '@/components/liquid-glass/glass-virtual-list'
import { GlassBattery } from '@/components/liquid-glass/glass-battery'
import { GlassHoldButton } from '@/components/liquid-glass/glass-hold-button'
import { GlassFlowDiagram } from '@/components/liquid-glass/glass-flow-diagram'
import { GlassCascader } from '@/components/liquid-glass/glass-cascader'
import { GlassSidebar, GlassSidebarContent, GlassSidebarMenu, GlassSidebarMenuBadge, GlassSidebarMenuButton, GlassSidebarMenuItem, GlassSidebarProvider, GlassSidebarTrigger } from '@/components/liquid-glass/glass-sidebar'
import { GlassItem, GlassItemGroup } from '@/components/liquid-glass/glass-item'
import { GlassPanel } from '@/components/liquid-glass/glass-panel'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassSoftButton } from '@/components/liquid-glass/glass-soft-button'
import { GlassSelect } from '@/components/liquid-glass/glass-select'
import { Switch } from '@/components/liquid-glass/controls/Switch'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import { GlassField, GlassFieldError, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { GlassForm, GlassFormMessage, GlassFormSubmit } from '@/components/liquid-glass/glass-form'
import { GlassSheet, GlassSheetBody, GlassSheetContent, GlassSheetTitle } from '@/components/liquid-glass/glass-sheet'
import { GlassToaster, toast } from '@/components/liquid-glass/glass-toast'
import { Glyph } from '@/components/liquid-glass/glass-parts'
const W: any = window, log = (...a: any[]) => (W.heard ??= []).push(a), wait = (ms: number) => new Promise((d) => setTimeout(d, ms))
type P = { id: string; name: string; post: string; crew: string; charge: number | null; charging?: boolean }
const people: P[] = [['ines', 'Ines Duarte', 'Leader', 'a', 82], ['kwame', 'Kwame Mensah', 'Pump', 'a', 64], ['yuki', 'Yuki Tanaka', 'Ladder', 'a', 12], ['mateo', 'Mateo Silva', 'Leader', 'b', 45], ['lena', 'Lena Vogt', 'Medic', 'b', null], ['tom', 'Tomas Rivera', 'Driver', 'b', 97]].map(([id, name, post, crew, charge]: any) => ({ id, name, post, crew, charge }))
const steps = ['Called', 'On the way', 'Fire out?', 'Back up', 'Clean up', 'Home']
const ways = [{ from: 'Called', to: 'On the way' }, { from: 'On the way', to: 'Fire out?' }, { from: 'Fire out?', to: 'Back up', label: 'No' }, { from: 'Back up', to: 'Fire out?' }, { from: 'Fire out?', to: 'Clean up', label: 'Yes' }, { from: 'Clean up', to: 'Home' }]
type J = { id: number; what: string; place: string | null; way: string[] | null; step: string; crew: string; eta?: number }
const districts = [{ value: 'old', label: 'Old Town', children: [{ value: 'mill', label: 'Mill Street', children: [] }, { value: 'tower', label: 'Tower Lane', children: [] }] }, { value: 'port', label: 'Port', children: [{ value: 'quay', label: 'Long Quay', children: [] }] }]
type L = { id: number; at: string; text: string }
let fails = 1
export function Fire() {
  const [page, setPage] = useState('Calls'), [jobs, setJobs] = useState<J[] | null>(null), [open, setOpen] = useState<number | null>(null), [crew, setCrew] = useState(people), [who, setWho] = useState<string | null>(null), [folds, setFolds] = useState(['chief', 'a', 'b'])
  const [entries, setEntries] = useState<L[]>(() => Array.from({ length: 40 }, (_, i) => ({ id: 1000 - i, at: `${23 - Math.floor(i / 4)}:0${i % 4}`, text: `Entry ${1000 - i}${i % 7 ? '' : ', with a long tail of words about what was seen on the way there and who said what to whom, so that it takes two lines'}` })))
  const [q, setQ] = useState(''), [night, setNight] = useState(document.documentElement.dataset.theme === 'dark'), [list] = useState(createVirtualListController), [hm, setHm] = useState<{ h: number; m: number }>({ h: 0, m: 5 }), [read, setRead] = useState<string | null>(null)
  const next = useRef(1001)
  useEffect(() => { document.documentElement.dataset.theme = night ? 'dark' : 'light' }, [night])
  useEffect(() => { const t = setTimeout(() => setJobs([{ id: 1, what: 'Smoke in a kitchen', place: null, way: null, step: 'Called', crew: 'a' }, { id: 2, what: 'Cat on a roof', place: 'Port, Long Quay, 14', way: ['port', 'quay', '14'], step: 'On the way', crew: 'b' }]), 700); return () => clearTimeout(t) }, [])
  const write = (text: string) => setEntries((e) => [{ id: next.current++, at: '23:59', text }, ...e])
  const job = jobs?.find((j) => j.id === open), change = (id: number, c: Partial<J>) => setJobs((js) => js!.map((j) => (j.id === id ? { ...j, ...c } : j)))
  const org = useMemo(() => [{ value: 'chief', label: 'Nino Kapanadze', description: 'Chief', children: ['a', 'b'].map((c) => ({ value: c, label: `Crew ${c.toUpperCase()}`, description: `${crew.filter((p) => p.crew === c).length} on duty`, icon: <Glyph name="plus" />, children: crew.filter((p) => p.crew === c).map((p) => ({ value: p.id, label: p.name, description: p.post })) })) }], [crew])
  const person = crew.find((p) => p.id === who), shown = entries.filter((e) => e.text.toLowerCase().includes(q.toLowerCase()))
  const now = jobs?.find((j) => j.step !== 'Home')
  return <GlassSidebarProvider className="h-screen bg-white text-neutral-900 dark:bg-[#1c1d20] dark:text-white">
    <GlassSidebar className="w-52"><GlassSidebarContent aria-label="Station"><GlassSidebarMenu>{['Calls', 'Crew', 'Procedure', 'Log', 'Radios'].map((n) => <GlassSidebarMenuItem key={n}><GlassSidebarMenuButton href={'#' + n} current={n === page} onClick={(e: any) => { e.preventDefault(); setPage(n) }}>{n}</GlassSidebarMenuButton>{n === 'Calls' && jobs && <GlassSidebarMenuBadge>{jobs.filter((j) => j.step !== 'Home').length}</GlassSidebarMenuBadge>}</GlassSidebarMenuItem>)}</GlassSidebarMenu></GlassSidebarContent></GlassSidebar>
    <main className="grid min-w-0 flex-1 content-start gap-4 overflow-y-auto p-4">
      <div className="flex items-center gap-3"><GlassSidebarTrigger /><h1 className="me-auto text-xl font-semibold">{page}</h1><Switch label="Night" checked={night} onChange={setNight} /></div>
      {page === 'Calls' && (!jobs ? <p>Listening…</p> : <GlassItemGroup aria-label="Calls">{jobs.map((j) => <GlassItem key={j.id} title={j.what} description={j.place ?? 'Where?'} meta={j.step} onClick={() => setOpen(j.id)} />)}</GlassItemGroup>)}
      {page === 'Crew' && <><GlassOrgChart aria-label="The station" items={org} value={who} onValueChange={(v) => { log('who', v); setWho(v) }} expanded={folds} onExpandedChange={(v) => { log('folds', v); setFolds(v) }} />
        {person && <GlassPanel className="grid max-w-md gap-3 p-4"><div className="flex items-center gap-3"><b className="me-auto">{person.name}</b><GlassBattery value={person.charge} charging={person.charging} aria-label={`Radio of ${person.name}`} /></div>
          <GlassSelect label="Crew" options={[{ value: 'a', label: 'Crew A' }, { value: 'b', label: 'Crew B' }]} value={person.crew} onValueChange={(c) => { if (c) setCrew((ps) => ps.map((p) => (p.id === who ? { ...p, crew: c as string } : p))) }} />
          <GlassHoldButton variant="soft" key={who} pendingLabel="Sending home" successLabel="Sent home" errorLabel="No line. Hold again" onConfirm={async () => { await wait(500); if (fails-- > 0) throw new Error('no line'); setCrew((ps) => ps.filter((p) => p.id !== who)); setWho(null); write(`${person.name} went home`); toast(`${person.name} went home`, { action: { label: 'Undo', onAction: () => { setCrew((ps) => [...ps, person]); setWho(person.id) } } }) }}>Hold to send home</GlassHoldButton></GlassPanel>}</>}
      {page === 'Procedure' && <><p className="text-sm">{now ? `${now.what}: ${now.step}` : 'Nothing is burning.'}</p><GlassFlowDiagram aria-label="A call" data={ways} nodes={[{ id: 'Fire out?', description: 'The leader decides' }, { id: 'Home', tone: 'green' }]} active={read ?? now?.step ?? null} onActiveChange={(v) => { log('read', v); setRead(v) }} />
        {now && <div className="flex flex-wrap gap-2">{ways.filter((w) => w.from === now.step).map((w) => <GlassButton key={w.to} onClick={() => { setRead(null); change(now.id, { step: w.to }); write(`${now.what}: ${w.to}`) }}>{w.label ? `${w.label}: ${w.to}` : w.to}</GlassButton>)}</div>}</>}
      {page === 'Log' && <><div className="flex flex-wrap gap-2"><GlassInput aria-label="Find in the log" placeholder="Find" value={q} onChange={(e: any) => { setQ(e.target.value); list.scrollTo(0, { align: 'start' }) }} /><GlassSoftButton onClick={() => write('A note')}>Note</GlassSoftButton><GlassSoftButton onClick={() => list.scrollTo(0, { align: 'start' })}>Newest</GlassSoftButton></div>
        <GlassVirtualList aria-label="Log" className="h-96" controller={list} items={shown} itemKey={(e) => e.id} empty="Nothing like it" onReachEnd={q || entries.length > 100 ? undefined : async () => { log('more'); await wait(500); setEntries((e) => { const low = e[e.length - 1].id; return [...e, ...Array.from({ length: 30 }, (_, i) => ({ id: low - 1 - i, at: 'Mon', text: `Entry ${low - 1 - i}` }))] }) }}>{(e) => <GlassItem title={e.text} meta={e.at} actions={<GlassSoftButton size="sm" variant="bare" aria-label={`Strike entry ${e.id}`} onClick={() => setEntries((es) => es.filter((x) => x.id !== e.id))}>Strike</GlassSoftButton>} />}</GlassVirtualList></>}
      {page === 'Radios' && <GlassPanel className="grid gap-2 p-4">{crew.map((p) => <div key={p.id} className="flex items-center gap-3"><span className="me-auto">{p.name}</span><GlassBattery value={p.charge} charging={p.charging} aria-label={`Radio of ${p.name}`} /><GlassSoftButton size="sm" aria-label={`${p.charging ? 'Take off' : 'Charge'} ${p.name}`} onClick={() => setCrew((ps) => ps.map((x) => (x.id === p.id ? { ...x, charging: !x.charging, charge: x.charging ? Math.min(100, (x.charge ?? 0) + 30) : x.charge } : x)))}>{p.charging ? 'Take off' : 'Charge'}</GlassSoftButton></div>)}<div className="flex justify-center pt-2"><GlassBattery size="lg" label="Weakest radio" value={Math.min(...crew.map((p) => p.charge ?? 100))} charging={crew.some((p) => p.charging)} /></div></GlassPanel>}
    </main>
    <GlassSheet open={open !== null} onOpenChange={(o) => { if (!o) setOpen(null) }}><GlassSheetContent><GlassSheetTitle>{job?.what ?? 'Call'}</GlassSheetTitle><GlassSheetBody><GlassForm onSubmit={async (v: any) => { log('send', JSON.stringify(v)); await wait(400); change(open!, { place: v.where.join ? v.where.join(', ') : String(v.where), way: [v.where].flat(), step: 'On the way', eta: +v.m, crew: v.crew }); write(`${job!.what}: sent`); setOpen(null); toast('They are on their way') }}>
      <GlassField name="where"><GlassFieldLabel>Where</GlassFieldLabel><GlassCascader required search="Find a street" className="w-full" options={districts} defaultValue={job?.way ?? null} loadChildren={async (o) => { log('ask', o.value); await wait(500); if (o.value === 'mill' && !W.once) { W.once = 1; throw new Error('x') } return ['3', '9', '14'].map((n) => ({ value: n, label: `${o.label} ${n}` })) }} /><GlassFieldError match="valueMissing">Where is it?</GlassFieldError></GlassField>
      <GlassSelect name="crew" label="Who goes" defaultValue={job?.crew ?? 'a'} options={[{ value: 'a', label: 'Crew A' }, { value: 'b', label: 'Crew B' }]} />
      <GlassWheelPicker aria-label="There in" className="mx-auto"><GlassWheel aria-label="Hours" name="h" unit="h" options={[0, 1, 2, 3]} value={hm.h} onValueChange={(h) => { log('h', h); setHm((x) => ({ ...x, h: +h! })) }} /><GlassWheel aria-label="Minutes" name="m" unit="min" loop options={Array.from({ length: 12 }, (_, i) => i * 5)} value={hm.m} onValueChange={(m) => { log('m', m); setHm((x) => ({ ...x, m: +m! })) }} /></GlassWheelPicker>
      <GlassFormMessage /><GlassFormSubmit pendingLabel="Sending">Send them</GlassFormSubmit></GlassForm></GlassSheetBody></GlassSheetContent></GlassSheet>
    <GlassToaster />
  </GlassSidebarProvider>
}
