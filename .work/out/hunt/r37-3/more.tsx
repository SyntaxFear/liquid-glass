import { useEffect, useRef, useState } from 'react'
import { GlassAppSwitcher } from '@/components/liquid-glass/glass-app-switcher'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassCandlestickChart } from '@/components/liquid-glass/glass-candlestick-chart'
import { GlassCard } from '@/components/liquid-glass/glass-card'
import { GlassChip } from '@/components/liquid-glass/glass-chip'
import { GlassCommentThread, toCommentTree } from '@/components/liquid-glass/glass-comment-thread'
import { GlassDialog, GlassDialogClose, GlassDialogContent, GlassDialogFooter, GlassDialogTitle, GlassDialogTrigger } from '@/components/liquid-glass/glass-dialog'
import { GlassField, GlassFieldHint, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { GlassHoldButton } from '@/components/liquid-glass/glass-hold-button'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import { GlassItem, GlassItemGroup } from '@/components/liquid-glass/glass-item'
import { GlassJoystick } from '@/components/liquid-glass/glass-joystick'
import { GlassMenuItem } from '@/components/liquid-glass/glass-menu'
import { GlassOrgChart, type GlassOrgItem } from '@/components/liquid-glass/glass-org-chart'
import { GlassPageHeader, GlassPageHeaderBack } from '@/components/liquid-glass/glass-page-header'
import { GlassPanel } from '@/components/liquid-glass/glass-panel'
import { Glyph } from '@/components/liquid-glass/glass-parts'
import { GlassProductCard } from '@/components/liquid-glass/glass-product-card'
import { GlassQuickLook, GlassQuickLookItem } from '@/components/liquid-glass/glass-quick-look'
import { GlassSankeyChart } from '@/components/liquid-glass/glass-sankey-chart'
import { GlassSeatPicker } from '@/components/liquid-glass/glass-seat-picker'
import { GlassSelect } from '@/components/liquid-glass/glass-select'
import { GlassSheet, GlassSheetContent, GlassSheetTitle, GlassSheetTrigger } from '@/components/liquid-glass/glass-sheet'
import { GlassSoftButton } from '@/components/liquid-glass/glass-soft-button'
import { GlassTabs } from '@/components/liquid-glass/glass-tabs'
import { GlassViewer360 } from '@/components/liquid-glass/glass-viewer-360'
import { GlassWorldClock } from '@/components/liquid-glass/glass-world-clock'
import { GlassXYPad } from '@/components/liquid-glass/glass-xy-pad'

const w = (typeof window === 'undefined' ? {} : window) as any
w.said = []
const say = (x: unknown) => w.said.push(typeof x === 'string' ? x : JSON.stringify(x))
const later = (ms = 300, fail = false) => new Promise<void>((y, n) => setTimeout(() => (fail ? n(new Error('503')) : y()), ms))
const svg = (s: string) => `data:image/svg+xml,${encodeURIComponent(s)}`
const block = (c: string, t = '') => svg(`<svg xmlns="http://www.w3.org/2000/svg" width="400" height="300" viewBox="0 0 400 300"><path fill="${c}" d="M0 0h400v300H0z"/><circle cx="270" cy="110" r="60" fill="#ffc53d"/><path d="M0 300 140 130l90 90 60-50 110 130z" fill="#1f4a4d"/><text x="20" y="40" font-size="30" fill="#fff">${t}</text></svg>`)
const TRAIN = ['1', '2', '3', '4', '5', '6', '7', '8', '9', '10'].map((r, i) => ({ label: r, gap: i === 5, seats: [`${r}A`, `${r}B`, null, i === 0 ? { id: `${r}C`, detail: 'Wheelchair space', icon: <Glyph name="info" /> } : `${r}C`, `${r}D`] }))

/** A seat change in a dialog's form; and the ticket, only to read. */
export function Change() {
  const [seat, setSeat] = useState('4C')
  const [day, setDay] = useState('fri')
  const [open, setOpen] = useState(false)
  const taken = day === 'fri' ? ['1A', '2B', '5C', '5D'] : ['4C', '7A']
  return (
    <main className="mx-auto max-w-3xl p-6">
      <GlassPageHeader sticky={false} title="Night train to Zugdidi" description="Coach 7" level={2} actions={
        <GlassDialog open={open} onOpenChange={setOpen}><GlassDialogTrigger material="clear">Change seat</GlassDialogTrigger>
          <GlassDialogContent><GlassDialogTitle>Another seat</GlassDialogTitle>
            <form className="flex flex-col gap-4" onSubmit={(e) => { e.preventDefault(); const d = new FormData(e.currentTarget); say(Object.fromEntries(d)); setSeat(String(d.get('seat') ?? '')); setOpen(false) }}>
              <GlassTabs aria-label="Day" value={day} onValueChange={setDay} options={[{ value: 'fri', label: 'Friday' }, { value: 'sat', label: 'Saturday' }]} />
              <GlassField name="seat" className="min-h-0 max-h-[40vh] overflow-y-auto"><GlassFieldLabel>Seat</GlassFieldLabel><GlassSeatPicker rows={TRAIN} taken={taken} defaultValue={[seat]} max={1} size="lg" stage="Front" onValueChange={say} /><GlassFieldHint>One a person.</GlassFieldHint></GlassField>
              <GlassDialogFooter><GlassDialogClose>Cancel</GlassDialogClose><GlassButton type="submit" material="tinted" className="bg-[#0088ff] text-white">Take it</GlassButton></GlassDialogFooter>
            </form>
          </GlassDialogContent></GlassDialog>} />
      <GlassPanel className="p-5"><GlassSeatPicker readOnly aria-label="Your ticket" rows={TRAIN} taken={[...taken, seat]} value={[seat]} size="sm" legend={false} stage={false} /></GlassPanel>
      <p data-seat-now="">{seat}</p>
    </main>
  )
}

const DEEP: GlassOrgItem[] = [{ value: 'a', label: 'Ana Beridze', description: 'Runs the house', children: ['Kwame Mensah', 'Lena Vogt', 'Inès Moreau'].map((n, i) => ({ value: n, label: n, description: 'Leads', children: Array.from({ length: 4 }, (_, k) => ({ value: `${i}${k}`, label: ['Yuki Ono', 'Mateo Silva', 'Giorgi Kapanadze', 'Mina Park', 'Leo Rossi', 'Felix Braun', 'Amara Diallo', 'Jonas Weber', 'Sofia Marques', 'Tomás Oliveira', 'Nino Lomidze', 'Ravi Shah'][i * 4 + k] })) })) }]
const flat = (l: GlassOrgItem[]): GlassOrgItem[] => l.flatMap((x) => [x, ...flat(x.children ?? [])])
/** A finder over the chart, that opens the team of who is found. */
export function Finder() {
  const [who, setWho] = useState<string | null>(null)
  const [open, setOpen] = useState(['a'])
  const all = flat(DEEP)
  return (
    <main className="mx-auto flex max-w-5xl flex-col gap-6 p-6">
      <div className="flex flex-wrap items-center gap-3">
        <GlassSelect aria-label="Find somebody" searchable placeholder="Find somebody" value={who} onValueChange={(v: string | null) => { setWho(v); const boss = all.find((p) => p.children?.some((c) => c.value === v)); if (boss) setOpen((o) => [...new Set([...o, boss.value])]) }} options={all.map((p) => ({ value: p.value, label: String(p.label) }))} />
        <GlassSoftButton onClick={() => setOpen([])}>Fold all</GlassSoftButton><GlassSoftButton onClick={() => setOpen(all.map((x) => x.value))}>Open all</GlassSoftButton>
        <GlassChip>{who ?? 'nobody'}</GlassChip>
      </div>
      <GlassOrgChart aria-label="House" items={DEEP} value={who} onValueChange={(v) => { say('who ' + v); setWho(v) }} expanded={open} onExpandedChange={(v) => { say('open ' + v.join()); setOpen(v) }} />
    </main>
  )
}

/** Reviews: pages, a second person writing at the same time, long texts, a menu of my own; files of mine to be sent with one. */
export function Reviews() {
  const now = Date.now()
  const [list, set] = useState<any[]>(() => Array.from({ length: 3 }, (_, i) => ({ id: `r${i}`, author: ['Nino Lomidze', 'Ravi Shah', 'Mina Park'][i], time: now - (i + 1) * 36e5, body: `Review ${i}. ` + 'It rained for two days and the tent stood, dry inside, with four of us and the dog in it. '.repeat(3), likes: i })))
  const page = useRef(0)
  const [more, setMore] = useState(true)
  const [files, setFiles] = useState<File[]>([])
  w.other = (to: string | null, body: string) => set((l) => [...l, { id: `o${Math.random()}`, parentId: to, author: 'Lena Vogt', time: Date.now(), body }])
  w.drop = (id: string) => set((l) => l.filter((x) => x.id !== id))
  return (
    <main className="mx-auto flex max-w-xl flex-col gap-6 p-6">
      <input type="file" multiple aria-label="Pictures" onChange={(e) => setFiles((f) => [...f, ...(e.target.files ?? [])])} />
      <GlassQuickLook files={files} labels={{ close: 'Schließen' }} actions={(f, i) => <GlassSoftButton size="lg" variant="bare" iconOnly aria-label={`Leave out ${f.name}`} onClick={() => setFiles((l) => l.filter((_, k) => k !== i))}><Glyph name="trash" /></GlassSoftButton>}>
        <div className="flex flex-wrap gap-1">{files.map((f, i) => <GlassQuickLookItem key={f.name} index={i} />)}</div>
      </GlassQuickLook>
      <GlassCommentThread aria-label="Reviews" lines={2} maxDepth={1} comments={toCommentTree(list)} labels={{ reply: 'Answer' }} menu={(c) => <GlassMenuItem onSelect={() => say('report ' + c.id)}>Report</GlassMenuItem>}
        onSend={async (body, to) => { await later(); set((l) => [...l, { id: `m${Math.random()}`, parentId: to?.id, author: 'Me', mine: true, time: Date.now(), body }]) }} onRemove={(c) => set((l) => l.map((x) => (x.id === c.id ? { ...x, removed: true } : x)))}
        onLoadMore={more ? async () => { const p = ++page.current; await later(300, p === 1); set((l) => [...l, { id: `p${p}`, author: 'Jonas Weber', time: now - 9e8, body: 'Older ' + p }]); if (p === 3) setMore(false) } : undefined} />
    </main>
  )
}

/** A screen in a box that scrolls: header, card of glass over a picture, viewer that turns, prices in a sheet. */
export function Pane() {
  const [side, setSide] = useState(90)
  const [photos, setPhotos] = useState<string[]>([])
  useEffect(() => { const t = setTimeout(() => setPhotos(Array.from({ length: 24 }, (_, i) => block(`hsl(${i * 15} 40% 45%)`, String(i * 15)))), 500); return () => clearTimeout(t) }, [])
  const [rows, setRows] = useState([{ day: '2026-10-01', open: 212, high: 218, low: 209, close: 216 }, { day: '2026-10-02', open: 216, high: 217, low: 204, close: 206 }, { day: '2026-10-05', open: 206, high: 213, low: 205, close: 211 }])
  w.tick = (close: number) => setRows((r) => [...r.slice(0, -1), { ...r[r.length - 1], close, high: Math.max(r[r.length - 1].high, close), low: Math.min(r[r.length - 1].low, close) }])
  w.day = () => setRows((r) => [...r, { day: `2026-10-${String(5 + r.length).padStart(2, '0')}`, open: 211, high: 219, low: 208, close: 217 }])
  return (
    <div className="h-screen overflow-y-auto" data-box=""><div className="mx-auto max-w-2xl px-4 pt-2 pb-96">
      <GlassPageHeader surface="liquid" title="Hut at Koruldi" description="2 700 m" back={<GlassPageHeaderBack asChild><button type="button" onClick={() => say('back')}>Huts</button></GlassPageHeaderBack>} actions={<GlassAppSwitcher variant="plain" size="md" align="end" columns={2} defaultValue="a" onValueChange={(v) => say('app ' + v)} apps={[{ value: 'a', label: 'Huts', color: '#0f766e' }, { value: 'b', label: 'Weather and snow', color: '#1e6ef4' }, { value: 'c', label: 'Rescue', disabled: true }]} />}><GlassChip>12 beds</GlassChip></GlassPageHeader>
      <div className="relative overflow-hidden rounded-[28px] p-5" style={{ background: `url("${block('#2b7a99')}") center/cover` }}><GlassProductCard variant="glass" className="w-64" title="A bed for a night" description="With breakfast" price={32} originalPrice={40} currency="GEL" locale="ka" rating={4.2} addLabel="Book a bed" successLabel="Booked" onAdd={() => later(400)} /></div>
      <GlassCard className="mt-6 p-5"><GlassViewer360 alt="The hut" images={photos} value={side} onValueChange={setSide} ratio={4 / 3} fit="cover" autoPlay duration={6} /></GlassCard>
      <p data-side="">{side}</p>
      <GlassSheet><GlassSheetTrigger>Prices</GlassSheetTrigger><GlassSheetContent><GlassSheetTitle>What a bed cost</GlassSheetTitle><GlassCandlestickChart aria-label="Bed" data={rows} x="day" height={200} defaultActive={2} format={{ style: 'currency', currency: 'GEL' }} upTone="blue" downTone="orange">{({ y, left, right }: any) => <path d={`M${left} ${y(210)}H${right}`} stroke="currentColor" strokeDasharray="4 4" />}</GlassCandlestickChart><GlassSankeyChart aria-label="Bed flows" height={180} data={[{ from: 'Guests', to: 'Hut', value: 320 }, { from: 'Hut', to: 'Wood', value: 90 }, { from: 'Hut', to: 'Food', value: 230 }]} /></GlassSheetContent></GlassSheet>
      <GlassWorldClock className="mt-6" aria-label="Guests" size="lg" seconds hour12={false} cities={[{ timeZone: 'Asia/Tbilisi', name: 'Here' }, { timeZone: 'Pacific/Auckland' }, { timeZone: 'Moon/Base' }]} />
    </div></div>
  )
}

/** A list where each row can be ended by holding, a crane with one axis, a colour of a lamp; everything locked while it is saved. */
export function Desk() {
  const [rows, setRows] = useState(['Hall 1', 'Hall 2', 'Bar'])
  const [locked, lock] = useState(false)
  const [pan, setPan] = useState({ x: 0, y: 0 })
  return (
    <main className="mx-auto flex max-w-3xl flex-col gap-6 p-6">
      <GlassItemGroup>{rows.map((r) => <GlassItem key={r} title={r} description="On since 18:00" actions={<GlassHoldButton variant="soft" size="sm" iconOnly icon={<Glyph name="trash" />} duration={700} onConfirm={() => later(200).then(() => setRows((l) => l.filter((x) => x !== r)))}>{`Hold to switch off ${r}`}</GlassHoldButton>} />)}</GlassItemGroup>
      <form onSubmit={(e) => { e.preventDefault(); say(Object.fromEntries(new FormData(e.currentTarget))) }}>
        <fieldset disabled={locked} className="flex flex-wrap items-start gap-6">
          <GlassField className="w-72"><GlassFieldLabel>Where the lamp points</GlassFieldLabel><GlassXYPad className="w-full" x={{ label: 'Pan', min: -90, max: 90, step: 5, name: 'pan', format: { style: 'unit', unit: 'degree' } }} y={{ label: 'Tilt', min: 0, max: 45, name: 'tilt' }} defaultValue={{ x: 0, y: 20 }} color="#ff8d28" onValueCommit={(v) => say(v)} /></GlassField>
          <GlassJoystick label="Crane" axis="y" size="lg" onValueChange={(v) => { say(v); setPan(v) }} />
          <GlassJoystick label="Trolley" axis="x" size="sm" directions={4} deadZone={0.3} onValueChange={say} />
          <GlassHoldButton tone="blue" size="lg" duration={900} onConfirm={() => { say('go') }} resetAfter={800}>Hold to lift</GlassHoldButton>
        </fieldset>
        <div className="mt-4 flex gap-2"><GlassButton type="submit">Save</GlassButton><GlassButton type="reset">Reset</GlassButton><GlassButton onClick={() => lock(!locked)}>{locked ? 'Unlock' : 'Lock'}</GlassButton></div>
      </form>
      <p>{pan.y.toFixed(2)}</p>
    </main>
  )
}
