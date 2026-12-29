import { useEffect, useRef, useState } from 'react'
import { GlassQuickLook, GlassQuickLookItem, type GlassQuickLookFile } from '@/components/liquid-glass/glass-quick-look'
import { GlassSoftButton } from '@/components/liquid-glass/glass-soft-button'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassMenu, GlassMenuTrigger, GlassMenuContent, GlassMenuItem } from '@/components/liquid-glass/glass-menu'
import { GlassGradientPicker, GlassGradientPanel, parseGradient } from '@/components/liquid-glass/glass-gradient-picker'
import { GlassField, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { GlassSeatPicker } from '@/components/liquid-glass/glass-seat-picker'
import { GlassTabs } from "@/components/liquid-glass/glass-tabs"
import { GlassCard } from '@/components/liquid-glass/glass-card'
import { GlassMasonryGrid } from '@/components/liquid-glass/glass-masonry-grid'
import { GlassPanel } from '@/components/liquid-glass/glass-panel'
import { GlassCollapsible, GlassCollapsibleTrigger, GlassCollapsibleContent } from '@/components/liquid-glass/glass-collapsible'
import { GlassInput } from '@/components/liquid-glass/glass-input'

const svg = (c: string) => `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="800" height="500"><path fill="${c}" d="M0 0h800v500H0z"/></svg>`)}`
const t = (s: string) => `data:text/plain,${encodeURIComponent(s)}`
const months = ['January', 'February', 'March', 'April']
const all: GlassQuickLookFile[] = months.map((m, i) => ({ name: `Invoice ${m}.txt`, size: 1200 + i, src: t(`Invoice of ${m}\nTotal ${i * 100}`) }))
/** Find the invoice of March and send it on; delete another; search. */
export function Mail() {
  const [files, setFiles] = useState(all)
  const [q, setQ] = useState('')
  const [log, setLog] = useState('')
  const seen = files.filter((f) => f.name.toLowerCase().includes(q.toLowerCase()))
  return <main className="flex max-w-xl flex-col gap-4 p-4"><h1 className="text-2xl font-semibold">Invoices</h1>
    <GlassInput aria-label="Search" value={q} onChange={(e) => setQ(e.target.value)} />
    <GlassQuickLook files={seen} actions={(file, i) => <>
      <GlassMenu><GlassMenuTrigger asChild><GlassSoftButton>Send</GlassSoftButton></GlassMenuTrigger><GlassMenuContent><GlassMenuItem onSelect={() => setLog(`mail ${file.name}`)}>By mail</GlassMenuItem><GlassMenuItem onSelect={() => setLog(`chat ${file.name}`)}>By chat</GlassMenuItem></GlassMenuContent></GlassMenu>
      <GlassSoftButton onClick={() => setFiles((f) => f.filter((x) => x !== file))}>Delete</GlassSoftButton></>}>
      <div className="flex flex-wrap gap-2">{seen.map((f, i) => <GlassQuickLookItem key={f.name} index={i} />)}</div>
    </GlassQuickLook><p id="log">{log}</p></main>
}
/** Files somebody has just chosen, added in two goes. */
export function Chosen() {
  const [files, setFiles] = useState<File[]>([])
  return <main className="p-4"><input id="f" type="file" multiple onChange={(e) => { const more = [...(e.target.files ?? [])]; setFiles((f) => [...f, ...more]) }} />
    <GlassQuickLook files={files}><div className="flex flex-wrap gap-2">{files.map((f, i) => <GlassQuickLookItem key={i} index={i} />)}</div></GlassQuickLook></main>
}
/** The kept index and open state in the address; back shuts it. */
export function Url() {
  const [at, setAt] = useState<number | null>(() => { const m = /#f(\d)/.exec(location.hash); return m ? +m[1] : null })
  useEffect(() => { const on = () => { const m = /#f(\d)/.exec(location.hash); setAt(m ? +m[1] : null) }; addEventListener('popstate', on); return () => removeEventListener('popstate', on) }, [])
  const go = (n: number | null) => { history.pushState(null, '', n === null ? location.pathname + location.search : `#f${n}`); setAt(n) }
  return <main className="p-4"><GlassQuickLook files={all} index={at ?? 0} onIndexChange={go} open={at !== null} onOpenChange={(o) => go(o ? (at ?? 0) : null)}>
    <div className="flex gap-2">{all.map((f, i) => <GlassQuickLookItem key={f.name} index={i} />)}</div></GlassQuickLook><p id="at">{String(at)}</p></main>
}

export function Poster() {
  const [v, setV] = useState(() => localStorage.getItem('g') ?? 'linear-gradient(to right, tomato, gold 40%, navy)')
  const [n, setN] = useState(0)
  return <main className="flex flex-col gap-4 p-4"><h1>Poster</h1><div id="p" className="h-40 w-80 rounded-3xl" style={{ background: v }} />
    <GlassField className="w-72"><GlassFieldLabel>Cover</GlassFieldLabel><GlassGradientPicker value={v} onValueChange={setV} onValueCommit={(x) => { localStorage.setItem('g', x); setN((n) => n + 1) }} presets={['linear-gradient(90deg, red, blue)', { value: 'radial-gradient(circle, #fff, #000)', label: 'Lamp' }]} /></GlassField>
    <pre id="v">{v}</pre><p id="n">{n}</p></main>
}
export function GForm() {
  const [d, setD] = useState('')
  return <form className="flex flex-col gap-3 p-4" onSubmit={(e) => { e.preventDefault(); setD(JSON.stringify([...new FormData(e.currentTarget)])) }}>
    <GlassGradientPicker name="g" aria-label="G" defaultValue="conic-gradient(red, yellow, red)" /><GlassGradientPicker name="h" aria-label="H" types={['linear']} />
    <GlassSoftButton type="submit">Save</GlassSoftButton><GlassSoftButton type="reset">Reset</GlassSoftButton><p id="d">{d}</p></form>
}
export function GPanels() { const [a, setA] = useState('linear-gradient(90deg, red, blue)'); return <main className="flex flex-wrap gap-6 p-4"><GlassGradientPanel aria-label="One" value={a} onValueChange={setA} /><GlassGradientPanel aria-label="Two" value={a} onValueChange={setA} className="w-60" alpha={false} types={['linear', 'radial']} maxStops={3} /><pre id="v">{a}</pre></main> }

const rows = ['A', 'B', 'C', 'D'].map((l) => ({ label: l, seats: [1, 2, null, 3, 4, 5, 6].map((n) => (n ? `${l}${n}` : null)) }))
const shows: Record<string, string[]> = { fri: ['A1', 'B3', 'B4'], sat: ['C3', 'C4', 'A1'] }
/** Four for Friday, changed to Saturday. */
export function Cinema() {
  const [day, setDay] = useState('fri'); const [seats, setSeats] = useState<string[]>(() => JSON.parse(localStorage.getItem('s') ?? '[]')); const [step, setStep] = useState('')
  useEffect(() => localStorage.setItem('s', JSON.stringify(seats)), [seats])
  return <main className="flex flex-col gap-4 p-4"><h1>Cinema</h1>
    <GlassTabs aria-label="Day" value={day} onValueChange={setDay} options={[{ value: "fri", label: "Friday" }, { value: "sat", label: "Saturday" }]} />
    <GlassCard className="max-w-lg p-5"><GlassSeatPicker aria-label="Seats" stage="Screen" rows={rows} taken={shows[day]} max={4} value={seats} onValueChange={setSeats} /></GlassCard>
    <GlassButton disabled={!seats.length} onClick={() => setStep(`Booked ${day} ${seats.join(' ')}`)}>Reserve {seats.length}</GlassButton><p id="o">{step}</p><p id="s">{seats.join(' ')}</p></main>
}
/** One passenger after another: the same plan, the seats of the others are taken. */
export function Plane() {
  const [who, setWho] = useState(0); const [of, setOf] = useState<Record<number, string[]>>({})
  const others = Object.entries(of).filter(([k]) => +k !== who).flatMap(([, v]) => v)
  return <main className="p-4"><div className="flex gap-2">{['Ana', 'Ben', 'Cleo'].map((n, i) => <GlassSoftButton key={n} aria-pressed={i === who} onClick={() => setWho(i)}>{n} {of[i]?.[0] ?? ''}</GlassSoftButton>)}</div>
    <GlassSeatPicker aria-label="Seat" size="lg" max={1} rows={rows} taken={others} value={of[who] ?? []} onValueChange={(v) => setOf((o) => ({ ...o, [who]: v }))} /><p id="of">{JSON.stringify(of)}</p></main>
}

const words = 'The room looks onto the water. In the morning the fishermen come in, and from the balcony you can see the table. '
export function Notes() {
  const [n, setN] = useState(() => Array.from({ length: 9 }, (_, i) => ({ id: i, k: (i * 7) % 4 + 1 }))); const [q, setQ] = useState(false)
  return <main className="p-4"><div className="flex gap-2"><GlassSoftButton onClick={() => setN((n) => [{ id: 100 + n.length, k: 2 }, ...n])}>New</GlassSoftButton><GlassSoftButton onClick={() => setQ(!q)}>Filter</GlassSoftButton></div>
    <GlassMasonryGrid className="mt-3 gap-4">{n.filter((x) => !q || x.k > 2).map(({ id, k }) => <GlassPanel key={id} data-n={id} className="p-5"><p>{id}: {words.repeat(k)}</p><GlassCollapsible><GlassCollapsibleTrigger>More</GlassCollapsibleTrigger><GlassCollapsibleContent>{words.repeat(3)}</GlassCollapsibleContent></GlassCollapsible><GlassSoftButton onClick={() => setN((n) => n.filter((x) => x.id !== id))}>Delete {id}</GlassSoftButton></GlassPanel>)}</GlassMasonryGrid><footer id="foot">Footer</footer></main>
}
/** Photos of an address, no height known, some links around them. */
export function Photos() {
  return <main className="p-4"><GlassMasonryGrid columnWidth={150} columns={3}>{['#f55', '#5f5', '#55f', '#ff5', '#5ff', '#f5f'].map((c, i) => <a key={c} href="#x" data-n={i} className="block overflow-hidden rounded-[20px]"><img src={`data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="400" height="${200 + i * 90}"><path fill="${c}" d="M0 0h400v999H0z"/></svg>`)}`} alt="" loading="lazy" className="w-full" /></a>)}</GlassMasonryGrid><footer id="foot">Footer</footer></main>
}
