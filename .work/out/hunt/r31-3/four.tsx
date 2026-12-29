import { useState } from 'react'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassChip } from '@/components/liquid-glass/glass-chip'
import { GlassDialog, GlassDialogContent, GlassDialogClose, GlassDialogFooter, GlassDialogTitle, GlassDialogTrigger } from '@/components/liquid-glass/glass-dialog'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import { GlassMenuItem } from '@/components/liquid-glass/glass-menu'
import { GlassMonthPicker } from '@/components/liquid-glass/glass-month-picker'
import { GlassSheet, GlassSheetBody, GlassSheetClose, GlassSheetContent, GlassSheetFooter, GlassSheetTitle, GlassSheetTrigger } from '@/components/liquid-glass/glass-sheet'
import { GlassSoftButton } from '@/components/liquid-glass/glass-soft-button'
import { GlassSpotlightCard, GlassSpotlightGroup } from '@/components/liquid-glass/glass-spotlight-card'
import { GlassWheel, GlassWheelPicker } from '@/components/liquid-glass/glass-wheel-picker'
import { GlassWorkspaceSwitcher } from '@/components/liquid-glass/glass-workspace-switcher'
const w = (typeof window === 'undefined' ? {} : window) as any
w.log ??= []
const say = (...a: unknown[]) => void w.log.push(a.map((x) => (typeof x === 'string' ? x : JSON.stringify(x))).join(' '))
const wait = (ms: number) => new Promise<void>((r) => setTimeout(r, ms))

/** The bar of an app: a team is made in a dialog and one is in it at once; it can be renamed and left. */
export const Teams = () => {
  const [teams, setTeams] = useState([{ value: 'a', name: 'Harbour', detail: '24 members' }, { value: 'b', name: 'North Studio', detail: '6 members' }, { value: 'c', name: 'Broken', detail: 'Fails' }])
  const [team, setTeam] = useState<string | null>('a')
  const [asks, setAsks] = useState<null | 'new' | 'name'>(null)
  const [name, setName] = useState('')
  const go = async (v: string) => { say('go', v); await wait(400); if (v === 'c') throw new Error('no'); setTeam(v) }
  return <main className="p-4"><header className="flex items-center gap-3"><GlassWorkspaceSwitcher workspaces={teams} value={team} onValueChange={(v) => go(v).catch(() => { say('failed') })} onAdd={() => { setName(''); setAsks('new') }}>
    <GlassMenuItem onSelect={() => { setName(teams.find((t) => t.value === team)!.name); setAsks('name') }}>Rename</GlassMenuItem>
    <GlassMenuItem onSelect={() => { const rest = teams.filter((t) => t.value !== team); setTeams(rest); setTeam(rest[0]?.value ?? null) }}>Leave</GlassMenuItem></GlassWorkspaceSwitcher><b>Board</b></header>
    <GlassDialog open={!!asks} onOpenChange={(o) => !o && setAsks(null)}><GlassDialogContent><GlassDialogTitle>{asks === 'name' ? 'Rename' : 'New workspace'}</GlassDialogTitle>
      <form onSubmit={(e) => { e.preventDefault(); if (asks === 'new') { const v = `t${teams.length}`; setTeams([...teams, { value: v, name, detail: 'Just you' }]); setTeam(v) } else setTeams(teams.map((t) => (t.value === team ? { ...t, name } : t))); setAsks(null) }}><GlassInput aria-label="Name" value={name} onChange={(e: any) => setName(e.target.value)} /></form></GlassDialogContent></GlassDialog></main>
}
const days = (y: number, m: number) => Array.from({ length: new Date(y, m, 0).getDate() }, (_, i) => i + 1)
/** One's weight, in kilograms or pounds. */
export const Weight = () => {
  const [kg, setKg] = useState(true)
  const [v, setV] = useState(72)
  w.v = v
  const list = kg ? Array.from({ length: 171 }, (_, i) => 30 + i) : Array.from({ length: 375 }, (_, i) => 66 + i)
  return <main className="p-6"><GlassSheet><GlassSheetTrigger>{`${v} ${kg ? 'kg' : 'lb'}`}</GlassSheetTrigger><GlassSheetContent><GlassSheetTitle>Your weight</GlassSheetTitle><GlassSheetBody><div className="flex flex-col items-center gap-3">
    <div className="flex gap-2"><GlassChip pressed={kg} onPressedChange={() => { if (!kg) { setKg(true); setV(Math.round(v / 2.2046)) } }}>kg</GlassChip><GlassChip pressed={!kg} onPressedChange={() => { if (kg) { setKg(false); setV(Math.round(v * 2.2046)) } }}>lb</GlassChip></div>
    <GlassWheelPicker aria-label="Weight" options={list} unit={kg ? 'kg' : 'lb'} value={v} onValueChange={(n) => { say('v', n); setV(n) }} className="w-48" /></div></GlassSheetBody><GlassSheetFooter><GlassSheetClose variant="solid">Done</GlassSheetClose></GlassSheetFooter></GlassSheetContent></GlassSheet></main>
}
/** A birthday in a form: no 31 February. */
export const Birthday = () => {
  const [d, setD] = useState({ y: 1990, m: 1, d: 31 })
  const [sent, setSent] = useState('')
  const put = (n: Partial<typeof d>) => setD((o) => { const x = { ...o, ...n }; return { ...x, d: Math.min(x.d, days(x.y, x.m).length) } })
  return <main className="p-6"><form onSubmit={(e) => { e.preventDefault(); setSent(JSON.stringify([...new FormData(e.currentTarget)])) }}><GlassWheelPicker aria-label="Birthday"><GlassWheel aria-label="Day" name="d" loop options={days(d.y, d.m)} value={d.d} onValueChange={(v) => put({ d: v })} />
    <GlassWheel aria-label="Month" name="m" loop options={Array.from({ length: 12 }, (_, i) => ({ value: i + 1, label: new Date(2000, i, 1).toLocaleString('en', { month: 'long' }) }))} value={d.m} onValueChange={(v) => put({ m: v })} /><GlassWheel aria-label="Year" name="y" options={Array.from({ length: 100 }, (_, i) => 1930 + i)} value={d.y} onValueChange={(v) => put({ y: v })} /></GlassWheelPicker><GlassButton type="submit">Save</GlassButton></form><p data-sent="">{sent}</p></main>
}
/** Takings of a month, with steps beside the field, and a year's tab. */
export const Takings = () => {
  const [m, setM] = useState<string | null>('2026-01')
  const step = (n: number) => { const [y, k] = (m ?? '2026-01').split('-').map(Number); const at = new Date(Date.UTC(y, k - 1 + n, 1)); setM(at.toISOString().slice(0, 7)) }
  return <main className="p-4"><div className="mt-3 flex items-center gap-2"><GlassSoftButton onClick={() => step(-1)}>Before</GlassSoftButton><GlassMonthPicker aria-label="Month" today="2026-03-10" min="2024-05" max="2026-03" value={m} onValueChange={(v) => { say('m', v); setM(v) }} /><GlassSoftButton onClick={() => step(1)}>After</GlassSoftButton></div><p data-m="">{m ?? 'every month'}</p>
    <GlassDialog><GlassDialogTrigger>Card</GlassDialogTrigger><GlassDialogContent><GlassDialogTitle>Your card</GlassDialogTitle><GlassMonthPicker aria-label="Ends" locale="de" min="2026-03" today="2026-03-10" className="w-full" onValueChange={(v) => say('ends', v)} /><GlassDialogFooter><GlassDialogClose>Close</GlassDialogClose></GlassDialogFooter></GlassDialogContent></GlassDialog></main>
}
const plans = ['Garden', 'Kitchen', 'Roof', 'Cellar', 'Hall', 'Attic']
/** Rooms, found as one types; each card is a link with a button in it. */
export const Rooms = () => {
  const [q, setQ] = useState('')
  const [n, setN] = useState(4)
  return <main className="p-6"><GlassInput aria-label="Find" value={q} onChange={(e: any) => setQ(e.target.value)} /><GlassSpotlightGroup className="mt-4 grid grid-cols-2 gap-3">{plans.slice(0, n).filter((p) => p.toLowerCase().includes(q)).map((p) => <GlassSpotlightCard key={p} className="relative p-5"><h3><a href={`#${p}`} className="after:absolute after:inset-0">{p}</a></h3><GlassSoftButton className="relative z-1 mt-3" onClick={() => say('keep', p)}>Keep</GlassSoftButton></GlassSpotlightCard>)}</GlassSpotlightGroup><GlassButton onClick={() => setN(6)}>More</GlassButton><div className="h-[900px]" /></main>
}
