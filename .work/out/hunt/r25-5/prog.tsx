import { useEffect, useMemo, useRef, useState } from 'react'
import { GlassMonthPicker } from '@/components/liquid-glass/glass-month-picker'
import { GlassPricingTable, type GlassPricingPlan } from '@/components/liquid-glass/glass-pricing-table'
import { GlassXYPad } from '@/components/liquid-glass/glass-xy-pad'
import { GlassHotspots, GlassHotspot } from '@/components/liquid-glass/glass-hotspot'
import { GlassRadarChart } from '@/components/liquid-glass/glass-radar-chart'
import { GlassOnboardingChecklist } from '@/components/liquid-glass/glass-onboarding-checklist'
import { GlassTransferList } from '@/components/liquid-glass/glass-transfer-list'
import { GlassLeaderboard } from '@/components/liquid-glass/glass-leaderboard'
import { GlassDynamicIsland } from '@/components/liquid-glass/glass-dynamic-island'
import { GlassMap, type GlassMapHandle, type GlassMapView } from '@/components/liquid-glass/glass-map'
import { GlassAddressInput, type GlassAddress } from '@/components/liquid-glass/glass-address-input'
import { GlassFollowButton } from '@/components/liquid-glass/glass-follow-button'
import { GlassNumberKeypad } from '@/components/liquid-glass/glass-number-keypad'
import { GlassSpotlightCard, GlassSpotlightGroup } from '@/components/liquid-glass/glass-spotlight-card'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassButtonGroupItem } from '@/components/liquid-glass/glass-button-group'
import { GlassSoftButton } from '@/components/liquid-glass/glass-soft-button'
import { GlassPopoverTitle, GlassPopoverDescription } from '@/components/liquid-glass/glass-popover'
import { GlassDialog, GlassDialogContent, GlassDialogTitle, GlassDialogClose, GlassDialogFooter } from '@/components/liquid-glass/glass-dialog'
import { GlassTabs } from '@/components/liquid-glass/glass-tabs'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import { GlassPanel } from '@/components/liquid-glass/glass-panel'
const w = window as any
const wait = (ms: number) => new Promise<void>((r) => setTimeout(r, ms))
const log = (...a: unknown[]) => { (w.log ??= []).push(a.map((x) => (typeof x === 'string' ? x : JSON.stringify(x))).join(' ')) }
// 1 statements by month; the bounds come from the server, arrows step it from outside, kept in the address
const shift = (m: string, n: number) => { const [y, k] = m.split('-').map(Number); return new Date(Date.UTC(y, k - 1 + n, 1)).toISOString().slice(0, 7) }
export const Statements = () => {
  const [m, set] = useState<string | null>(null); const [b, bounds] = useState<{ min?: string; max?: string }>({}); const [rows, setRows] = useState<string[] | null>(null)
  useEffect(() => { void wait(300).then(() => { bounds({ min: '2025-03', max: '2026-09' }); set('2026-09') }) }, [])
  useEffect(() => { if (!m) return; let on = true; setRows(null); void wait(150).then(() => on && setRows([`Rent ${m}`, `Water ${m}`])); return () => { on = false } }, [m])
  return <div className="flex w-full max-w-lg flex-col gap-3"><div className="flex items-center gap-2"><GlassButton iconOnly aria-label="Earlier" disabled={!m || m <= (b.min ?? '')} onClick={() => set(shift(m!, -1))}>‹</GlassButton><GlassMonthPicker aria-label="Statement" today="2026-10-16" required min={b.min} max={b.max} value={m} onValueChange={(v) => { log('m', v); set(v) }} className="w-44" /><GlassButton iconOnly aria-label="Later" disabled={!m || m >= (b.max ?? '')} onClick={() => set(shift(m!, 1))}>›</GlassButton></div><ul id="rows">{rows ? rows.map((r) => <li key={r}>{r}</li>) : <li>Loading</li>}</ul></div>
}
// 2 plans come from a server; the choice is asked for in a dialog; two currencies
export const Shop = () => {
  const [plans, set] = useState<GlassPricingPlan[]>([]); const [cur, setCur] = useState('EUR'); const [ask, setAsk] = useState<null | { plan: string; end: (yes: boolean) => void }>(null); const [mine, setMine] = useState('free'); const [per, setPer] = useState('m')
  useEffect(() => { void wait(250).then(() => set([{ value: 'free', title: 'Free', price: 0, features: ['1 seat'] }, { value: 'pro', title: 'Pro', price: { m: 1249.5, y: 999 }, originalPrice: { y: 1249.5 }, highlighted: true, features: ['10 seats', 'Shared pages'] }, { value: 'max', title: 'Max', price: { m: 12490, y: 9990 }, features: ['50 seats'] }])) }, [])
  return <div className="w-full"><GlassTabs aria-label="Currency" value={cur} onValueChange={setCur} options={['EUR', 'JPY', 'GEL'].map((value) => ({ value, label: value }))} />
    <GlassPricingTable plans={plans} currency={cur} periods={[{ value: 'm', label: 'Monthly', unit: 'a month' }, { value: 'y', label: 'Yearly', unit: 'a month' }]} period={per} onPeriodChange={setPer} currentPlan={mine} onChoose={(plan, p) => { log('choose', plan, p); return new Promise<void>((ok, no) => setAsk({ plan, end: (yes) => { setAsk(null); if (yes) { setTimeout(() => setMine(plan), 600); ok() } else no(new Error('no')) } })) }} labels={{ error: 'Not taken' }} />
    <GlassDialog open={!!ask} onOpenChange={(o) => !o && ask?.end(false)}><GlassDialogContent><GlassDialogTitle>Take {ask?.plan}?</GlassDialogTitle><GlassDialogFooter><GlassSoftButton size="xl" onClick={() => ask?.end(false)}>Not now</GlassSoftButton><GlassSoftButton size="xl" variant="solid" onClick={() => ask?.end(true)}>Take it</GlassSoftButton></GlassDialogFooter></GlassDialogContent></GlassDialog></div>
}
// 3 the focal point of each photo of an album
export const Focal = () => {
  const [all, set] = useState<Record<string, { x: number; y: number }>>({ a: { x: 50, y: 50 }, b: { x: 20, y: 80 } }); const [on, pick] = useState('a'); const [saving, setSaving] = useState(false)
  return <GlassPanel className="flex w-full max-w-md flex-col gap-4 p-4"><GlassTabs aria-label="Photo" value={on} onValueChange={pick} options={[{ value: 'a', label: 'Boat' }, { value: 'b', label: 'Bridge' }]} /><div id="photo" className="h-32 rounded-xl" style={{ background: `radial-gradient(circle at ${all[on].x}% ${100 - all[on].y}%, red, blue)` }} /><GlassXYPad aria-label="Focal point" className="w-full" value={all[on]} defaultValue={{ x: 50, y: 50 }} onValueChange={(v) => set({ ...all, [on]: v })} onValueCommit={(v) => { log('save', on, v); setSaving(true); void wait(300).then(() => setSaving(false)) }} x={{ label: 'Across', format: { style: 'unit', unit: 'percent' } }} y={{ label: 'Up', step: 5 }} /><output>{JSON.stringify(all)}{saving ? ' saving' : ''}</output></GlassPanel>
}
// 4 an editor of points: a press on the picture sets one, its card renames or removes it
export const Tagger = () => {
  const [pts, set] = useState([{ id: 1, x: 30, y: 40, label: 'Lamp' }, { id: 2, x: 70, y: 60, label: 'Chair' }]); const [open, setOpen] = useState<number | null>(null); const n = useRef(2)
  return <div className="w-full max-w-lg"><GlassHotspots aria-label="Room"><div id="pic" className="aspect-[3/2] w-full rounded-3xl bg-[#7fb4c9]" onClick={(e) => { const r = e.currentTarget.getBoundingClientRect(), id = ++n.current; set((p) => [...p, { id, x: ((e.clientX - r.left) / r.width) * 100, y: ((e.clientY - r.top) / r.height) * 100, label: 'New' }]); setOpen(id) }} />{pts.map((p) => <GlassHotspot key={p.id} x={p.x} y={p.y} label={p.label} open={open === p.id} onOpenChange={(o) => setOpen(o ? p.id : null)}><GlassInput aria-label="Name" value={p.label} onChange={(e: any) => { const label = e.target.value; set((all) => all.map((q) => (q.id === p.id ? { ...q, label } : q))) }} /><GlassSoftButton onClick={() => { void wait(200).then(() => { set((all) => all.filter((q) => q.id !== p.id)); setOpen(null) }) }}>Remove</GlassSoftButton></GlassHotspot>)}</GlassHotspots><output>{pts.map((p) => p.label).join()}</output></div>
}
// 5 phones compared: up to three, the scores come from a server
const SC: Record<string, number[]> = { Aero: [8, 6, 9, 7, 5], Brio: [6, 9, 5, 8, 7], Cleo: [9, 7, 7, 4, 8] }
export const Phones = () => {
  const [on, set] = useState<string[]>(['Aero']); const [have, setHave] = useState<Record<string, number[]>>({}); const [act, setAct] = useState<any>(null)
  useEffect(() => { for (const k of on) if (!have[k]) void wait(200).then(() => setHave((h) => ({ ...h, [k]: SC[k] }))) }, [on])
  const data = ['Camera', 'Battery', 'Screen', 'Weight', 'Price'].map((of, i) => ({ of, ...Object.fromEntries(on.map((k) => [k, have[k]?.[i] ?? null])) })) as any[]
  return <div className="w-full max-w-xl"><div className="flex gap-2">{Object.keys(SC).map((k) => <GlassButton key={k} size="sm" aria-pressed={on.includes(k)} onClick={() => set((s) => (s.includes(k) ? s.filter((x) => x !== k) : [...s, k]))}>{k}</GlassButton>)}</div><GlassRadarChart aria-label="Phones" data={on.some((k) => have[k]) ? data : []} empty="Loading" x="of" series={on.map((k) => ({ key: k, label: k })) as any} max={10} active={act} onActiveChange={(a: any) => { log('act', a); setAct(a) }} /><output>{act === null ? 'none' : JSON.stringify(act)}</output></div>
}
// 6 steps whose work is done in a dialog; the server says what is done
export const Setup = () => {
  const [done, set] = useState<string[]>([]); const [dlg, open] = useState<string | null>(null); const [name, setName] = useState('')
  const steps = [['name', 'Name the shop'], ['pay', 'Add an account'], ['open', 'Open']].map(([value, label], i) => ({ value, label, description: 'About ' + label, disabled: value === 'open' && done.length < 2, action: <GlassSoftButton onClick={() => open(value)}>Do {value}</GlassSoftButton> }))
  return <div className="w-full max-w-md"><GlassOnboardingChecklist readOnly title="Set up" doneTitle="All done" steps={steps} value={done} /><GlassDialog open={!!dlg} onOpenChange={(o) => !o && open(null)}><GlassDialogContent><GlassDialogTitle>{dlg}</GlassDialogTitle><GlassInput aria-label="Value" value={name} onChange={(e: any) => setName(e.target.value)} /><GlassDialogFooter><GlassDialogClose>Cancel</GlassDialogClose><GlassDialogClose variant="solid" onClick={() => { const k = dlg!; void wait(500).then(() => set((d) => [...d, k])) }}>Save</GlassDialogClose></GlassDialogFooter></GlassDialogContent></GlassDialog></div>
}
// 7 permissions of a role: another role, other rights; nothing is saved until Save
const RIGHTS = ['Read', 'Write', 'Delete', 'Invite', 'Billing', 'Export'].map((label, i) => ({ value: label.toLowerCase(), label, group: i < 3 ? 'Pages' : 'People' }))
export const Roles = () => {
  const [role, setRole] = useState('editor'); const server = useRef<Record<string, string[]>>({ editor: ['read', 'write'], guest: ['read'], admin: RIGHTS.map((r) => r.value) }); const [v, set] = useState<string[] | null>(null); const [busy, setBusy] = useState(false)
  useEffect(() => { let on = true; set(null); void wait(200).then(() => on && set(server.current[role])); return () => { on = false } }, [role])
  const dirty = !!v && v.join() !== server.current[role].join()
  return <div className="flex w-full max-w-xl flex-col gap-3"><GlassTabs aria-label="Role" value={role} onValueChange={setRole} options={['editor', 'guest', 'admin'].map((value) => ({ value, label: value }))} /><GlassTransferList aria-label="Rights" options={RIGHTS} value={v ?? []} onValueChange={set} disabled={!v || busy} filterable /><div className="flex gap-2"><GlassButton disabled={!dirty} onClick={() => set(server.current[role])}>Undo</GlassButton><GlassButton disabled={!dirty || busy} onClick={async () => { setBusy(true); await wait(300); server.current[role] = v!; log('saved', role, v); setBusy(false) }}>Save</GlassButton></div><output>{v?.join() ?? 'loading'}</output></div>
}
// 8 a quiz: teams or people, polled each half second, rows that lead somewhere
export const Quiz = () => {
  const [by, setBy] = useState('people'); const [n, tick] = useState(0); useEffect(() => { w.tick = () => tick((x) => x + 1) }, [])
  const items = by === 'people' ? ['Ana', 'Ben', 'Cho', 'Dua', 'Eli', 'Fay', 'Gus'].slice(0, 5 + Math.min(n, 2)).map((name, i) => ({ id: name, name, score: 100 + ((i * 37 + n * 53 * (i + 1)) % 90), me: name === 'Eli', onSelect: () => log('open', name) })) : ['Red', 'Blue'].map((name, i) => ({ id: name, name, score: 300 + i * 20 + n * 10, href: '#' + name }))
  return <div className="flex w-full max-w-sm flex-col gap-3"><GlassTabs aria-label="By" value={by} onValueChange={setBy} options={[{ value: 'people', label: 'People' }, { value: 'teams', label: 'Teams' }]} /><GlassLeaderboard aria-label="Quiz" podium max={4} items={items} /></div>
}
// 9 uploads: each an activity that counts up ten times a second, says it is done, and goes
export const Uploads = () => {
  const [ups, set] = useState<{ id: string; at: number }[]>([]); const [ex, setEx] = useState<string | null>(null)
  useEffect(() => { if (!ups.length) return; const t = setInterval(() => set((u) => u.map((x) => ({ ...x, at: Math.min(100, x.at + 4) }))), 100); return () => clearInterval(t) }, [!ups.length])
  const over = ups.filter((u) => u.at >= 100).map((u) => u.id).join(); useEffect(() => { if (over) void wait(700).then(() => set((u) => u.filter((x) => x.at < 100))) }, [over]); useEffect(() => { w.add = (id: string) => set((u) => [...u, { id, at: 0 }]) }, [])
  return <div className="flex w-full flex-col items-center gap-60"><GlassDynamicIsland expanded={ex} onExpandedChange={(e) => { log('ex', e); setEx(e) }} activities={ups.map((u) => ({ id: u.id, label: 'Upload ' + u.id, leading: <b>↑</b>, trailing: u.at >= 100 ? 'Done' : u.at + '%', content: <><GlassPopoverTitle>{u.id}</GlassPopoverTitle><GlassPopoverDescription>{u.at} %</GlassPopoverDescription><GlassSoftButton onClick={() => { log('cancel', u.id); set((x) => x.filter((y) => y.id !== u.id)) }}>Cancel</GlassSoftButton></> }))} /><p>Page</p></div>
}
// 10 a store finder: a word narrows the places, a button goes to where one is, the view is kept
const STORES = [['a', 'Berlin Mitte', 52.52, 13.4], ['b', 'Berlin Kreuzberg', 52.5, 13.41], ['c', 'Hamburg', 53.55, 10], ['d', 'München', 48.14, 11.58]] as const
export const Finder = () => {
  const [q, setQ] = useState(''); const [view, setView] = useState<GlassMapView | undefined>(); const [sel, setSel] = useState<string | null>(null); const map = useRef<GlassMapHandle>(null); const [ok, setOk] = useState(true)
  const places = useMemo(() => STORES.filter((s) => s[1].toLowerCase().includes(q.toLowerCase())).map(([id, label, lat, lng]) => ({ id, label, lat, lng, detail: 'Open until 20:00' })), [q])
  useEffect(() => { if (q) map.current?.fit() }, [places]); w.mapok = () => setOk(!ok)
  return <div className="flex w-full max-w-2xl flex-col gap-3"><GlassInput aria-label="City" value={q} onChange={(e: any) => setQ(e.target.value)} />{ok && <GlassMap ref={map} aria-label="Stores" className="h-96" places={places} selected={sel} onSelectedChange={(s) => { log('sel', s); setSel(s) }} defaultValue={view} onValueCommit={(v) => { log('view', { lat: +v.lat.toFixed(2), lng: +v.lng.toFixed(2), zoom: +v.zoom.toFixed(1) }); setView(v) }} actions={<GlassButtonGroupItem aria-label="Where I am" onClick={() => map.current?.goTo({ lat: 52.51, lng: 13.38, zoom: 13 })}>◎</GlassButtonGroupItem>} />}<output>{JSON.stringify(view)}</output></div>
}
// 11 saved addresses: one is chosen from the saved ones and changed, or a new one begun
const SAVED: Record<string, GlassAddress> = { home: { country: 'DE', line1: 'Hafenstraße 9', line2: '', city: 'Hamburg', region: '', postalCode: '20359' }, work: { country: 'US', line1: '548 Market Street', line2: 'Floor 3', city: 'San Francisco', region: 'CA', postalCode: '94104' } }
export const Saved = () => {
  const [k, setK] = useState('home'); const [v, set] = useState<Partial<GlassAddress> | null>(SAVED.home)
  return <form className="flex w-full max-w-lg flex-col gap-4" onSubmit={(e) => { e.preventDefault(); log('send', Object.fromEntries(new FormData(e.currentTarget))) }}><GlassTabs aria-label="Saved" value={k} onValueChange={(n) => { setK(n); set(SAVED[n] ?? null) }} options={['home', 'work', 'new'].map((value) => ({ value, label: value }))} /><GlassAddressInput aria-label="Deliver to" name="to" required value={v} onValueChange={(a) => { log('addr', a); set(a) }} regions={{ US: [{ value: 'CA', label: 'California' }, { value: 'NY', label: 'New York' }] }} /><GlassButton type="submit">Send</GlassButton><output>{JSON.stringify(v)}</output></form>
}
// 12 whom one follows: a tab of all and of those followed, a count, more on pressing
export const People = () => {
  const [all, set] = useState(['Ana', 'Ben', 'Cho', 'Dua'].map((name, i) => ({ name, on: i % 2 === 0 }))); const [tab, setTab] = useState('all')
  return <GlassPanel className="flex w-full max-w-md flex-col gap-3 p-4"><p id="count">Following {all.filter((p) => p.on).length}</p><GlassTabs aria-label="Which" value={tab} onValueChange={setTab} options={[{ value: 'all', label: 'All' }, { value: 'mine', label: 'Following' }]} /><ul>{all.filter((p) => tab === 'all' || p.on).map((p) => <li key={p.name} className="flex justify-between p-2"><span>{p.name}</span><GlassFollowButton variant="soft" size="sm" aria-label={'Follow ' + p.name} pressed={p.on} onPressedChange={(on) => { log('f', p.name, on); set((a) => a.map((q) => (q.name === p.name ? { ...q, on } : q))); return wait(300).then(() => { if (p.name === 'Dua' && on) { set((a) => a.map((q) => (q.name === 'Dua' ? { ...q, on: false } : q))); throw new Error('no') } }) }} /></li>)}</ul></GlassPanel>
}
// 13 an order counted at a till: one pad for the line that is chosen
export const Till = () => {
  const [q, set] = useState<Record<string, string>>({ Bread: '2', Milk: '', Eggs: '12' }); const [on, pick] = useState('Bread'); const [type, setType] = useState<'digits' | 'decimal'>('digits')
  return <div className="flex w-full max-w-xs flex-col gap-3">{Object.entries(q).map(([k, n]) => <button key={k} aria-pressed={on === k} className="flex justify-between rounded-xl border p-2 aria-pressed:bg-black/10" onClick={() => pick(k)}><span>{k}</span><b data-q={k}>{n || '0'}</b></button>)}<GlassButton size="sm" onClick={() => setType(type === 'digits' ? 'decimal' : 'digits')}>{type}</GlassButton><GlassNumberKeypad type={type} maxLength={3} value={q[on]} onValueChange={(n) => { log('q', on, n); set({ ...q, [on]: n }) }} labels={{ pad: on }} onComplete={() => log('full')} corner={<GlassSoftButton onClick={() => pick('Eggs')}>Next</GlassSoftButton>} /></div>
}
// 14 a gallery: a word narrows the cards, one opens to more, a mark on it is saved
export const Gallery = () => {
  const [q, setQ] = useState(''); const [open, set] = useState<string | null>(null); const [n, more] = useState(4); const all = ['Sea', 'Hill', 'Lake', 'Town', 'Wood', 'Cave', 'Moor', 'Dune']
  return <div className="flex w-full flex-col gap-3"><GlassInput aria-label="Find" value={q} onChange={(e: any) => setQ(e.target.value)} /><GlassSpotlightGroup className="grid grid-cols-2 gap-3 sm:grid-cols-4">{all.slice(0, n).filter((x) => x.toLowerCase().includes(q)).map((x) => <GlassSpotlightCard key={x} id={x} className={`p-4 ${open === x ? 'col-span-2' : ''}`}><button onClick={() => { log('card', x); set(open === x ? null : x) }}>{x}</button>{open === x && <p>More about it</p>}</GlassSpotlightCard>)}</GlassSpotlightGroup><GlassButton onClick={() => more(n + 4)}>More</GlassButton></div>
}
