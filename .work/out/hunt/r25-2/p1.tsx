import { useEffect, useRef, useState } from 'react'
import { GlassTestimonial } from '@/components/liquid-glass/glass-testimonial'
import { GlassMasonryGrid } from '@/components/liquid-glass/glass-masonry-grid'
import { GlassStopwatch } from '@/components/liquid-glass/glass-stopwatch'
import { GlassFooter, GlassFooterBrand, GlassFooterEnd, GlassFooterGroup, GlassFooterLink, GlassFooterLinks } from '@/components/liquid-glass/glass-footer'
import { GlassSeatPicker } from '@/components/liquid-glass/glass-seat-picker'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassTabs } from '@/components/liquid-glass/glass-tabs'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import { GlassSheet, GlassSheetContent, GlassSheetTitle, GlassSheetTrigger } from '@/components/liquid-glass/glass-sheet'
const wait = (ms: number) => new Promise((r) => setTimeout(r, ms))
const L = 'It was the week of the storm and the ferry did not go. They rang us before we had even thought of asking, and had a room for all six of us, with a cot, by the time we were back at the harbour. The children still talk about the soup. '
type R = { id: string; who: string; stars: number | null; text: Record<string, string>; at: string }
const all: R[] = Array.from({ length: 14 }, (_, i) => ({ id: 'r' + i, who: ['Ana Beridze', 'Mateo Silva', 'Hana Mori', 'Jo'][i % 4], stars: i % 5 ? 3 + (i % 3) : null, text: { en: i % 3 ? L.slice(0, 60 + i * 12) : L + L, fr: i % 3 ? 'Très bien. ' : (L + L).toUpperCase() }, at: `2026-0${1 + (i % 9)}-12` }))
/** Reviews: page by page, a filter by stars, and "translate". */
export function Reviews() {
  const [got, set] = useState<R[]>([]), [lang, setLang] = useState('en'), [busy, setBusy] = useState(false), [five, setFive] = useState(false)
  const more = async () => { setBusy(true); await wait(500); set((g) => [...g, ...all.slice(g.length, g.length + 5)]); setBusy(false) }
  const once = useRef(false)
  useEffect(() => { if (!once.current) { once.current = true; void more() } }, [])
  const list = got.filter((r) => !five || r.stars === 5)
  return <main className="mx-auto max-w-4xl p-4"><div className="flex flex-wrap gap-2 pb-4"><GlassButton onClick={() => setLang(lang === 'en' ? 'fr' : 'en')}>Translate</GlassButton><GlassButton onClick={() => setFive(!five)}>Only five</GlassButton></div>
    <GlassMasonryGrid>{list.map((r) => <GlassTestimonial key={r.id} data-r={r.id} variant="plate" name={r.who} rating={r.stars} lines={3} trailing={new Date(r.at).toLocaleDateString('en', { month: 'short', year: 'numeric' })}>{r.text[lang]}</GlassTestimonial>)}</GlassMasonryGrid>
    {got.length < all.length && <GlassButton className="mt-4" disabled={busy} onClick={more}>More</GlassButton>}</main>
}
/** Training: exercises, a stopwatch each, laps saved to a server, one can be opened again. */
type W = { id: string; name: string; laps: number[]; ms: number }
let db: W[] = [{ id: 'a', name: 'Intervals', laps: [61000, 59500], ms: 131000 }, { id: 'b', name: 'Hill', laps: [], ms: 0 }]
export function Training() {
  const [list, set] = useState<W[] | null>(null), [open, setOpen] = useState('a'), [log, setLog] = useState('')
  useEffect(() => { void wait(400).then(() => set(db)) }, [])
  const save = async (id: string, patch: Partial<W>) => { await wait(120); db = db.map((w) => (w.id === id ? { ...w, ...patch } : w)); set(db); setLog(JSON.stringify(patch)) }
  if (!list) return <p className="p-4">Loading</p>
  const w = list.find((x) => x.id === open)!
  return <main className="flex flex-col items-start gap-4 p-4"><GlassTabs aria-label="Exercise" value={open} onValueChange={setOpen} options={list.map((x) => ({ value: x.id, label: x.name }))} />
    <GlassStopwatch key={w.id} aria-label={w.name} defaultValue={w.ms} laps={w.laps} onLapsChange={(laps) => save(w.id, { laps })} onRunningChange={(on, ms) => { if (!on) void save(w.id, { ms }) }} onReset={() => save(w.id, { ms: 0, laps: [] })} />
    <p data-log="">{log}</p><p data-n="">{w.laps.length}</p></main>
}
/** A site with a router of its own: the footer marks where one is; its groups come from a CMS. */
export function Site() {
  const [at, go] = useState('/a'), [g, setG] = useState<{ t: string; l: [string, string][] }[]>([]), [mail, setMail] = useState('')
  useEffect(() => { void wait(300).then(() => setG([{ t: 'Stay', l: [['/a', 'Rooms'], ['/b', 'Breakfast']] }, { t: 'Go', l: [['/c', 'Ferries'], ['/d', 'Old port']] }, { t: 'One', l: [['/e', 'Jobs']] }])) }, [])
  return <div className="flex min-h-dvh flex-col"><main className="flex-1 p-4"><h1 data-at="">{at}</h1></main>
    <GlassFooter className="mt-auto" onClick={(e) => { const a = (e.target as HTMLElement).closest('a'); if (a) { e.preventDefault(); go(a.getAttribute('href')!) } }}>
      <GlassFooterBrand href="/a" description={<form onSubmit={(e) => { e.preventDefault(); go('sent ' + mail) }}><GlassInput aria-label="Mail" value={mail} onValueChange={setMail} placeholder="Your address" /></form>}>Harbour</GlassFooterBrand>
      <GlassFooterLinks>{g.map((x) => <GlassFooterGroup key={x.t} title={x.t}>{x.l.map(([h, n]) => <GlassFooterLink key={h} href={h} current={h === at}>{n}</GlassFooterLink>)}</GlassFooterGroup>)}</GlassFooterLinks>
      <GlassFooterEnd>© 2026<GlassFooterLink href="/legal" current={at === '/legal'}>Legal</GlassFooterLink></GlassFooterEnd></GlassFooter></div>
}
/** A cinema: a showing chosen by tabs, held at the server (which may refuse one), paid in a sheet. */
const hall = ['A', 'B', 'C'].map((label) => ({ label, seats: [1, 2, 3, null, 4, 5, 6].map((n) => (n ? label + n : null)) }))
export function Cinema() {
  const [show, setShow] = useState('18'), [held, setHeld] = useState<Record<string, string[]>>({ 18: [], 21: [] }), [taken, setTaken] = useState<Record<string, string[]>>({ 18: ['A1'], 21: ['B2', 'B3'] }), [msg, setMsg] = useState(''), [paid, setPaid] = useState(false)
  const hold = async (next: string[]) => { const s = show; setHeld((h) => ({ ...h, [s]: next })); await wait(250); if (next.includes('C6')) { setTaken((t) => ({ ...t, [s]: [...t[s], 'C6'] })); setMsg('C6 has just gone') } }
  return <main className="flex max-w-lg flex-col gap-4 p-4"><GlassTabs aria-label="Showing" value={show} onValueChange={setShow} options={[{ value: '18', label: '18:00' }, { value: '21', label: '21:00' }]} />
    <GlassSeatPicker aria-label="Seats" rows={hall} value={held[show]} onValueChange={hold} taken={taken[show]} max={3} readOnly={paid} />
    <p data-v="">{held[show].join(',')}</p><p data-m="">{msg}</p>
    <GlassSheet><GlassSheetTrigger asChild><GlassButton disabled={!held[show].length}>Pay</GlassButton></GlassSheetTrigger><GlassSheetContent><GlassSheetTitle>Your seats</GlassSheetTitle><GlassSeatPicker aria-label="Yours" rows={hall} value={held[show]} taken={taken[show]} readOnly /><GlassButton onClick={() => setPaid(true)}>Pay now</GlassButton></GlassSheetContent></GlassSheet></main>
}
