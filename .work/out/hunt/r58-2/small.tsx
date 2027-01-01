import { useEffect, useMemo, useRef, useState } from 'react'
import { GlassBattery } from '@/components/liquid-glass/glass-battery'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassCommentThread, toCommentTree } from '@/components/liquid-glass/glass-comment-thread'
import { GlassCountryPicker, useCountryOptions } from '@/components/liquid-glass/glass-country-picker'
import { GlassDialog, GlassDialogClose, GlassDialogContent, GlassDialogDescription, GlassDialogFooter, GlassDialogTitle } from '@/components/liquid-glass/glass-dialog'
import { GlassField, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { GlassFunnelChart } from '@/components/liquid-glass/glass-funnel-chart'
import { GlassGradientPicker } from '@/components/liquid-glass/glass-gradient-picker'
import { GlassHoldButton } from '@/components/liquid-glass/glass-hold-button'
import { GlassLikeButton } from '@/components/liquid-glass/glass-like-button'
import { GlassPanel } from '@/components/liquid-glass/glass-panel'
import { GlassPopover, GlassPopoverContent, GlassPopoverTitle, GlassPopoverTrigger } from '@/components/liquid-glass/glass-popover'
import { GlassRadarChart } from '@/components/liquid-glass/glass-radar-chart'
import { GlassScrollProgress } from '@/components/liquid-glass/glass-scroll-progress'
import { GlassSelect } from '@/components/liquid-glass/glass-select'
import { GlassStopwatch } from '@/components/liquid-glass/glass-stopwatch'
import { GlassTimeZonePicker } from '@/components/liquid-glass/glass-time-zone-picker'
const w = () => (typeof window === 'undefined' ? {} : window) as any
const log = (...a: any[]) => (w().heard ??= []).push(a.map((x) => (typeof x === 'object' ? JSON.stringify(x) : String(x))).join(' '))
const later = (ms: number) => new Promise<void>((r) => setTimeout(r, ms))
// Files one ticks and clears away: the number in the words of a held button, a dialog that is shut by it, one in a popover.
export function Hold() {
  const [files, setFiles] = useState(['a.txt', 'b.txt', 'c.txt', 'd.txt']), [sel, setSel] = useState<string[]>([]), [open, setOpen] = useState(false), [pop, setPop] = useState(false)
  useEffect(() => { w().more = () => setSel(files) }, [files])
  return <div className="flex flex-col items-start gap-4">
    <GlassPanel className="flex w-72 flex-col gap-1 p-3">{files.map((f) => <label key={f} className="flex gap-2 p-1"><input type="checkbox" checked={sel.includes(f)} onChange={() => setSel((s) => (s.includes(f) ? s.filter((x) => x !== f) : [...s, f]))} />{f}</label>)}{files.length === 0 && 'Nothing left'}</GlassPanel>
    <GlassHoldButton disabled={!sel.length} resetAfter={800} pendingLabel="Deleting" successLabel="Deleted" onConfirm={async () => { log('del', sel.length); await later(400); setFiles((f) => f.filter((x) => !sel.includes(x))); setSel([]) }}>{`Hold to delete ${sel.length} ${sel.length === 1 ? 'file' : 'files'}`}</GlassHoldButton>
    <GlassButton onClick={() => setOpen(true)}>Close the account</GlassButton>
    <GlassPopover open={pop} onOpenChange={setPop}><GlassPopoverTrigger>Leave</GlassPopoverTrigger><GlassPopoverContent className="w-64"><GlassPopoverTitle>Leave the group?</GlassPopoverTitle><GlassHoldButton variant="soft" className="mt-3 w-full" onConfirm={() => { log('left'); setPop(false) }}>Hold to leave</GlassHoldButton></GlassPopoverContent></GlassPopover>
    <GlassDialog open={open} onOpenChange={setOpen}><GlassDialogContent><GlassDialogTitle>Close the account?</GlassDialogTitle><GlassDialogDescription>All of it goes.</GlassDialogDescription><GlassHoldButton className="my-3 w-full" variant="soft" size="lg" onConfirm={async () => { await later(300); log('closed'); setOpen(false) }}>Hold to close it</GlassHoldButton><GlassDialogFooter><GlassDialogClose>Keep it</GlassDialogClose></GlassDialogFooter></GlassDialogContent></GlassDialog>
  </div>
}
// Written before the server knows it: a place of its own id first, the server's id later.
export function Thread() {
  const [cs, setCs] = useState<any[]>([{ id: '1', author: 'Ana', time: '2026-12-30T08:00Z', body: 'First', likes: 1 }, { id: '2', author: 'Bo', time: '2026-12-31T08:00Z', body: 'Second' }])
  useEffect(() => { w().come = (x: any) => setCs((c) => [...c, x]); w().front = (x: any) => setCs((c) => [x, ...c]) }, [])
  const n = useRef(0)
  return <div className="max-w-md"><GlassCommentThread aria-label="Talk" comments={toCommentTree(cs)} onLike={(c, on) => setCs((a) => a.map((x) => (x.id === c.id ? { ...x, liked: on, likes: (x.likes ?? 0) + (on ? 1 : -1) } : x)))} onEdit={(c, body) => setCs((a) => a.map((x) => (x.id === c.id ? { ...x, body, edited: true } : x)))} onRemove={(c) => setCs((a) => a.filter((x) => x.id !== c.id))}
    onSend={(body, to) => { const t = `t${n.current++}`; setCs((a) => [...a, { id: t, parentId: to?.id, author: 'You', mine: true, body, time: new Date().toISOString() }]); setTimeout(() => setCs((a) => a.map((x) => (x.id === t ? { ...x, id: 's' + t } : x))), 1200) }} /></div>
}
// A country first, its zones then; the page's language turned.
export function Where() {
  const [region, setRegion] = useState<string | null>('EU'), [c, setC] = useState<string | null>('DE'), [lang, setLang] = useState('en'), [z, setZ] = useState<string | null>('Europe/Berlin'), [day, setDay] = useState('2026-07-01')
  return <div className="flex flex-col items-start gap-4"><GlassSelect label="Region" value={region} onValueChange={(r) => { setRegion(r); setC(null) }} options={[{ value: 'EU', label: 'Europe' }, { value: 'AS', label: 'Asia' }]} />
    <GlassField><GlassFieldLabel>Country</GlassFieldLabel><GlassCountryPicker locale={lang} countries={region === 'EU' ? ['DE', 'FR', 'GE', 'GR', 'AT', 'CI'] : ['JP', 'KR', 'IN', 'TR']} value={c} onValueChange={(x) => { log('c', x); setC(x) }} /></GlassField>
    <GlassField><GlassFieldLabel>Zone</GlassFieldLabel><GlassTimeZonePicker locale={lang} date={day} value={z} onValueChange={(x) => { log('z', x); setZ(x) }} /></GlassField>
    <div className="flex gap-3"><GlassButton onClick={() => { setLang((l) => (l === 'en' ? 'de' : 'en')) }}>Language</GlassButton><GlassButton onClick={() => setDay((d) => (d.includes('-07-') ? '2026-12-01' : '2026-07-01'))}>Winter</GlassButton><GlassButton onClick={() => setC('FR')}>To France</GlassButton></div><output>{String(c)} {String(z)}</output></div>
}
// Steps and marks that are filtered while one reads them.
export function Charts() {
  const [who, setWho] = useState<string[]>(['a', 'b']), [n, setN] = useState(5), [pct, setPct] = useState(false)
  const rows = useMemo(() => 'January February March April May June July August September October November December'.split(' ').map((m, i) => ({ m, a: 10 + i * 3, b: 50 - i * 4, c: i % 2 ? 20 : -5 })), [])
  return <div className="flex max-w-lg flex-col gap-4"><div className="flex flex-wrap gap-2">{['a', 'b', 'c'].map((k) => <GlassButton key={k} onClick={() => setWho((x) => (x.includes(k) ? x.filter((y) => y !== k) : [...x, k].sort()))}>{k}</GlassButton>)}<GlassButton onClick={() => setN((x) => (x === 5 ? 2 : 5))}>Steps</GlassButton><GlassButton onClick={() => setPct((x) => !x)}>Format</GlassButton></div>
    <GlassPanel className="p-4"><GlassRadarChart aria-label="Year" data={rows} x="m" series={who.map((k) => ({ key: k as 'a', label: `Street ${k}` }))} onActiveChange={(i) => log('r', i)} /></GlassPanel>
    <GlassPanel className="p-4"><GlassFunnelChart aria-label="Sieve" format={pct ? { style: 'currency', currency: 'EUR' } : undefined} data={[{ label: 'All', value: 1000 }, { label: 'Large', value: 800 }, { label: 'Round', value: 0 }, { label: 'Smooth', value: 300 }, { label: 'Blue', value: 1 }].slice(0, n)} onActiveChange={(i) => log('f', i)} /></GlassPanel></div>
}
// One thing liked in two places, pressed often and fast, saved slowly.
export function Likes() {
  const [s, setS] = useState({ count: 9, on: false })
  const save = async (on: boolean) => { log('save', on); setS((x) => ({ count: x.count + (on ? 1 : -1), on })); await later(600) }
  const save2 = async (on: boolean) => { log('own', on); await later(on ? 900 : 100) }
  return <div className="flex gap-4"><GlassLikeButton label="Top" count={s.count} pressed={s.on} onPressedChange={save} /><GlassLikeButton label="Foot" variant="soft" count={s.count} pressed={s.on} onPressedChange={save} /><GlassLikeButton label="Own" count={99} onPressedChange={save2} /><GlassBattery value={63.7} aria-label="B" charging={s.on} label="Phone" /></div>
}
// Two runners, both started by one whistle, each stopped by hand.
export function Race() {
  const [go, setGo] = useState<Record<string, boolean>>({ a: false, b: false }), [res, setRes] = useState<Record<string, number>>({}), [k, setK] = useState(0)
  return <div className="flex flex-col items-start gap-4"><GlassButton onClick={() => setGo({ a: true, b: true })}>Whistle</GlassButton><GlassButton onClick={() => { setK((x) => x + 1); setRes({}); setGo({ a: false, b: false }) }}>New race</GlassButton><div className="flex flex-wrap gap-4">{['a', 'b'].map((r) => <GlassStopwatch key={r + k} size="sm" aria-label={r} lappable={r === 'b'} running={go[r]} onRunningChange={(on, ms) => { log(r, on, Math.round(ms / 100)); setGo((g) => ({ ...g, [r]: on })); if (!on) setRes((x) => ({ ...x, [r]: ms })) }} />)}</div><output>{Object.entries(res).map(([x, ms]) => `${x} ${(ms / 1000).toFixed(1)}`).join(', ')}</output></div>
}
// Stories one after another under one line; the next comes by itself.
export function Story() {
  const [n, setN] = useState(1), [of, setOf] = useState('#s0')
  return <div className="max-w-md"><GlassScrollProgress from={of} className="top-0" /><div className="fixed end-4 top-4 flex gap-2"><GlassButton onClick={() => { setOf('#s0'); scrollTo(0, 0) }}>1</GlassButton><GlassButton onClick={() => { setN(2); setOf('#s1'); setTimeout(() => document.getElementById('s1')?.scrollIntoView(), 50) }}>2</GlassButton></div>{Array.from({ length: n }, (_, j) => <article key={j} id={`s${j}`}><h2 className="text-xl font-semibold">Story {j}</h2>{Array.from({ length: 30 }, (_, i) => <p key={i} className="pb-4">A line of story {j} that is long enough to be read for a while, number {i}.</p>)}</article>)}</div>
}
// A cover on a card of colours, its picker beside one of another.
export function Cover() {
  const [v, setV] = useState('linear-gradient(to right, red, blue)')
  return <div className="flex flex-col items-start gap-4"><div data-testid="c" className="h-24 w-64 rounded-[20px]" style={{ background: v }} /><GlassGradientPicker aria-label="Cover" value={v} onValueChange={(x) => { setV(x) }} onValueCommit={(x) => log(x)} /><GlassGradientPicker aria-label="Second" defaultValue="conic-gradient(from 0.25turn, gold, tomato 50%, gold)" /><GlassButton onClick={() => setV('radial-gradient(circle at 30% 20%, rgb(0 128 128 / .5), black)')}>Ready one</GlassButton></div>
}
