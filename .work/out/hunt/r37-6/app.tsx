import { useEffect, useMemo, useRef, useState, type ReactNode } from 'react'
import { HugeiconsIcon } from '@hugeicons/react'
import { Call02Icon, CreditCardIcon, File02Icon, Folder01Icon, Mail01Icon, PrinterIcon, Share01Icon } from '@hugeicons/core-free-icons'
import { GlassAlert } from '@/components/liquid-glass/glass-alert'
import { GlassBattery } from '@/components/liquid-glass/glass-battery'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassCard } from '@/components/liquid-glass/glass-card'
import { GlassCardInput, type GlassCardValue } from '@/components/liquid-glass/glass-card-input'
import { GlassCodeEditor } from '@/components/liquid-glass/glass-code-editor'
import { GlassDialog, GlassDialogClose, GlassDialogContent, GlassDialogDescription, GlassDialogTitle, GlassDialogTrigger } from '@/components/liquid-glass/glass-dialog'
import { GlassDynamicIsland, type GlassActivity } from '@/components/liquid-glass/glass-dynamic-island'
import { GlassField, GlassFieldError, GlassFieldHint, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { GlassFlipClock } from '@/components/liquid-glass/glass-flip-clock'
import { GlassForm, GlassFormMessage, GlassFormSubmit } from '@/components/liquid-glass/glass-form'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import { GlassItem, GlassItemGroup } from '@/components/liquid-glass/glass-item'
import { GlassJsonViewer } from '@/components/liquid-glass/glass-json-viewer'
import { GlassLikeButton } from '@/components/liquid-glass/glass-like-button'
import { GlassLyrics } from '@/components/liquid-glass/glass-lyrics'
import { GlassMenuItem, GlassMenuSeparator } from '@/components/liquid-glass/glass-menu'
import { GlassMonthPicker } from '@/components/liquid-glass/glass-month-picker'
import { GlassNavbar, GlassNavbarActions, GlassNavbarBrand, GlassNavbarLink, GlassNavbarLinks } from '@/components/liquid-glass/glass-navbar'
import { GlassPdfViewer, type GlassPdfRequest } from '@/components/liquid-glass/glass-pdf-viewer'
import { GlassPlaylist } from '@/components/liquid-glass/glass-playlist'
import { GlassShareSheet, GlassShareSheetAction, GlassShareSheetActions, GlassShareSheetContent, GlassShareSheetCopy, GlassShareSheetMore, GlassShareSheetRow, GlassShareSheetTarget, GlassShareSheetTrigger } from '@/components/liquid-glass/glass-share-sheet'
import { GlassSoftButton } from '@/components/liquid-glass/glass-soft-button'
import { GlassTabs } from '@/components/liquid-glass/glass-tabs'
import { GlassToaster, toast } from '@/components/liquid-glass/glass-toast'
import { GlassToolbarButton } from '@/components/liquid-glass/glass-toolbar'
import { GlassTreeTable, type GlassTreeTableColumn } from '@/components/liquid-glass/glass-tree-table'
import { GlassTreemap } from '@/components/liquid-glass/glass-treemap'
import { GlassUserMenu, GlassUserMenuAccounts } from '@/components/liquid-glass/glass-user-menu'

const w = (typeof window === 'undefined' ? {} : window) as any
w.got ??= []
/** The server: 200 to 900 ms, and no when the test says so (`fail` counts down). */
const server = (what: string, body?: unknown, ms = 450) => new Promise<void>((done, no) => setTimeout(() => { if (w.fail > 0) { w.fail--; w.got.push({ what, refused: true }); no(new Error('The bank did not answer')) } else { w.got.push({ what, body }); done() } }, w.ms ?? ms))
const euro = (n: number) => n.toLocaleString('en-IE', { style: 'currency', currency: 'EUR' })

function wav(notes: number[], beat: number) {
  const rate = 8000, size = Math.floor(notes.length * beat * rate), v = new DataView(new ArrayBuffer(44 + size))
  ;[0x52494646, 36 + size, 0x57415645, 0x666d7420, 16, 0x10001, rate, rate, 0x80001, 0x64617461, size].forEach((x, i) => v.setUint32(i * 4, x, x < 0x50000000))
  for (let i = 0; i < size; i++) v.setUint8(44 + i, 128 + 40 * Math.sin((2 * Math.PI * notes[Math.floor(i / rate / beat)] * i) / rate))
  return URL.createObjectURL(new Blob([v], { type: 'audio/wav' }))
}
const accounts = [
  { value: 'own', name: 'Nino Kapanadze', email: 'nino@home.example' },
  { value: 'cafe', name: 'Café Mzia', email: 'till@cafemzia.example' },
]
type Store = { user: string | null; page: string; month: string; from: string | null; to: string | null; likes: Record<string, boolean>; rule: string; song: string | null; cards: { brand: string; last: string }[]; dark: boolean; open: string[]; sheet: number }
const first: Store = { user: null, page: 'home', month: '2026-11', from: '2026-03', to: '2026-10', likes: { e2: true }, rule: '{\n  "event": "payment.captured",\n  "min": 5\n}', song: null, cards: [{ brand: 'Visa', last: '4242' }], dark: false, open: ['house'], sheet: 1 }
const read = (): Store => { try { return { ...first, ...JSON.parse(localStorage.getItem('bank') ?? '{}') } } catch { return first } }

async function openPdf({ src, password }: GlassPdfRequest) {
  const pdf = await import('pdfjs-dist')
  pdf.GlobalWorkerOptions.workerSrc = new URL('pdfjs-dist/build/pdf.worker.min.mjs', import.meta.url).href
  return pdf.getDocument({ url: src, password }).promise
}

export const App = () => {
  const [s, setS] = useState(read)
  const set = (x: Partial<Store>) => setS((was) => ({ ...was, ...x }))
  useEffect(() => { localStorage.setItem('bank', JSON.stringify(s)); w.store = s }, [s])
  useEffect(() => { document.documentElement.dataset.theme = s.dark ? 'dark' : 'light' }, [s.dark])
  const [call, setCall] = useState<'none' | 'rings' | 'runs'>('none')
  const [sec, setSec] = useState(0)
  const [pay, setPay] = useState<string | null>(null)
  const [open, setOpen] = useState<string | null>(null)
  w.ring = () => { setSec(0); setCall('rings'); setOpen('call') }
  w.pay = setPay
  useEffect(() => { if (call !== 'runs') return; const t = setInterval(() => setSec((n) => n + 1), 1000); return () => clearInterval(t) }, [call])
  const acts: GlassActivity[] = [
    ...(call === 'none' ? [] : [{ id: 'call', label: call === 'rings' ? 'Your adviser is calling' : 'Call with Tamar, adviser', leading: <HugeiconsIcon icon={Call02Icon} />, trailing: call === 'rings' ? 'Tamar' : `0:${String(sec).padStart(2, '0')}`, content: (
      <div className="flex items-center gap-3"><div className="min-w-0 flex-1"><p className="font-semibold">Tamar Lomidze</p><p className="text-sm opacity-70">Your adviser at Harbour Bank</p></div>
        <GlassSoftButton variant="destructive" onClick={() => { setCall('none'); setOpen(null); void server('hangup') }}>{call === 'rings' ? 'Decline' : 'Hang up'}</GlassSoftButton>
        {call === 'rings' && <GlassSoftButton variant="solid" onClick={() => { setCall('runs'); setOpen(null) }}>Answer</GlassSoftButton>}</div>) }]),
    ...(pay ? [{ id: 'pay', label: 'Payment to Market Hall', leading: <HugeiconsIcon icon={CreditCardIcon} />, trailing: pay, content: <div><p className="font-semibold">Market Hall, stall 14</p><p className="text-sm opacity-70">{pay} waits for the shop</p><GlassSoftButton className="mt-3" onClick={() => server('stop payment').then(() => { setPay(null); toast.success('Payment stopped') }, () => toast.error('Not stopped. Try again.'))}>Stop payment</GlassSoftButton></div> }] : []),
  ]
  if (!s.user) return <Login onIn={() => set({ user: 'own' })} />
  const user = accounts.find((a) => a.value === s.user)
  const link = (page: string, name: string) => <GlassNavbarLink key={page} href={`#${page}`} current={s.page === page} onClick={(e: React.MouseEvent) => { e.preventDefault(); set({ page }); scrollTo(0, 0) }}>{name}</GlassNavbarLink>
  return (
    <div className="min-h-dvh bg-[#f3f5f4] text-neutral-900 dark:bg-[#131517] dark:text-white">
      <GlassNavbar>
        <GlassNavbarBrand href="#home">Harbour Bank</GlassNavbarBrand>
        <GlassNavbarLinks>{link('home', 'Home')}{link('spend', 'Spending')}{link('docs', 'Documents')}{link('stories', 'Stories')}{link('dev', 'Developers')}</GlassNavbarLinks>
        <GlassNavbarActions>
          <GlassUserMenu variant="plain" user={user}>
            <GlassUserMenuAccounts accounts={accounts} value={s.user} onValueChange={(v) => void server('account', v).then(() => set({ user: v }), () => toast.error('Could not change the account'))} />
            <GlassMenuSeparator />
            <GlassMenuItem onSelect={() => set({ dark: !s.dark })}>{s.dark ? 'Light' : 'Dark'} mode</GlassMenuItem>
            <GlassMenuItem onSelect={() => set({ user: null, page: 'home' })}>Sign out</GlassMenuItem>
          </GlassUserMenu>
        </GlassNavbarActions>
      </GlassNavbar>
      <GlassDynamicIsland className="fixed inset-x-0 top-20 z-30" activities={acts} expanded={open} onExpandedChange={setOpen} />
      <main id="main" className="mx-auto flex max-w-5xl flex-col gap-6 px-4 pt-10 pb-24">
        <h1 className="text-3xl font-semibold tracking-tight">{{ home: `Good morning, ${user?.name.split(' ')[0]}`, spend: 'Spending', docs: 'Documents', stories: 'Stories', dev: 'Developers' }[s.page]}</h1>
        {s.page === 'home' && <Home s={s} set={set} />}
        {s.page === 'spend' && <Spend s={s} set={set} />}
        {s.page === 'docs' && <Docs s={s} set={set} />}
        {s.page === 'stories' && <Stories s={s} set={set} />}
        {s.page === 'dev' && <Dev s={s} set={set} />}
      </main>
      <GlassToaster />
    </div>
  )
}
type P = { s: Store; set: (x: Partial<Store>) => void }

const Login = ({ onIn }: { onIn: () => void }) => (
  <main className="grid min-h-dvh place-items-center bg-[#d5e6df] p-4 text-neutral-900 dark:bg-[#1b2a25] dark:text-white">
    <GlassCard className="w-full max-w-sm p-6">
      <h1 className="mb-4 text-2xl font-semibold">Harbour Bank</h1>
      <GlassForm onSubmit={async (d: any) => { await server('login', d); onIn() }}>
        <GlassField name="email"><GlassFieldLabel>Email</GlassFieldLabel><GlassInput type="email" required className="w-full" /><GlassFieldError match="valueMissing">Enter your email.</GlassFieldError></GlassField>
        <div className="flex items-center gap-4"><GlassFormMessage /><GlassFormSubmit className="ms-auto">Sign in</GlassFormSubmit></div>
      </GlassForm>
    </GlassCard>
  </main>
)

const devices = [{ name: 'Counter reader', at: 82, on: false }, { name: 'Terrace reader', at: 14, on: false }, { name: 'Spare reader', at: 9, on: true }, { name: 'Old reader', at: null, on: false }]
const Home = ({ s, set }: P) => {
  const [adding, setAdding] = useState(false)
  const [card, setCard] = useState<GlassCardValue | null>(null)
  const [charge, setCharge] = useState(64)
  w.charge = setCharge
  return (
    <>
      <div className="grid gap-6 md:grid-cols-2">
        <GlassCard className="p-6">
          <p className="text-sm opacity-70">Current account</p><p className="mt-1 text-4xl font-semibold tabular-nums">{euro(4820.35)}</p>
          <GlassItemGroup variant="bare" className="mt-4">{s.cards.map((c) => <GlassItem key={c.last} title={`${c.brand} ending ${c.last}`} description="Active" />)}</GlassItemGroup>
          <GlassDialog open={adding} onOpenChange={setAdding}>
            <GlassDialogTrigger className="mt-4">Add a card</GlassDialogTrigger>
            <GlassDialogContent>
              <GlassDialogTitle>Add a card</GlassDialogTitle><GlassDialogDescription>To top up from another bank.</GlassDialogDescription>
              <GlassForm onSubmit={async () => { await server('card', card); set({ cards: [...s.cards, { brand: brandOf(card?.number), last: (card?.number ?? '').slice(-4) }] }); setAdding(false); setCard(null); toast.success('Card added') }}>
                <GlassField name="holder"><GlassFieldLabel>Name on the card</GlassFieldLabel><GlassInput required className="w-full" /><GlassFieldError match="valueMissing">Enter the name.</GlassFieldError></GlassField>
                <GlassField name="card"><GlassFieldLabel>Card</GlassFieldLabel><GlassCardInput required value={card} onValueChange={(v, m) => { setCard(v); w.meta = m }} className="w-full" /><GlassFieldError match="valueMissing">Enter your card.</GlassFieldError><GlassFieldError match="customError" /></GlassField>
                <div className="flex items-center gap-3"><GlassFormMessage /><GlassDialogClose className="ms-auto">Cancel</GlassDialogClose><GlassFormSubmit pendingLabel="Adding">Add</GlassFormSubmit></div>
              </GlassForm>
            </GlassDialogContent>
          </GlassDialog>
        </GlassCard>
        <GlassCard className="flex flex-col items-center justify-center gap-4 p-6">
          <GlassFlipClock label="Lisbon branch, open till 16:30" timeZone="Europe/Lisbon" hour12={false} seconds />
        </GlassCard>
      </div>
      <section className="grid gap-6 md:grid-cols-[1fr_auto]">
        <div><h2 className="mb-3 text-lg font-semibold">Card readers</h2>
          <GlassItemGroup>{devices.map((d) => <GlassItem key={d.name} title={d.name} description={d.on ? 'Charging in the office' : d.at === null ? 'Not seen since May' : 'In use'} actions={<GlassBattery value={d.at} charging={d.on} aria-label={`${d.name}, battery`} />} />)}</GlassItemGroup></div>
        <GlassCard className="grid place-items-center p-8"><GlassBattery size="lg" value={charge} charging={charge > 90} label="Your phone reader" /></GlassCard>
      </section>
    </>
  )
}
const brandOf = (n = '') => (n[0] === '4' ? 'Visa' : n[0] === '5' ? 'Mastercard' : n[0] === '3' ? 'Amex' : 'Card')

type Row = { id: string; name: string; spent: number; plan: number; children?: Row[] }
const spending = (m: string): Row[] => { const k = 1 + (Number(m.slice(5)) % 5) / 10, r = (n: number) => Math.round(n * k)
  return [
    { id: 'house', name: 'House', plan: 1500, spent: r(1350), children: [{ id: 'rent', name: 'Rent', plan: 1100, spent: r(1100) }, { id: 'power', name: 'Power and heating', plan: 250, spent: r(140) }, { id: 'net', name: 'Internet', plan: 150, spent: r(110) }] },
    { id: 'food', name: 'Food', plan: 600, spent: r(520), children: [{ id: 'market', name: 'Market Hall', plan: 400, spent: r(360) }, { id: 'coffee', name: 'Coffee', plan: 60, spent: r(74) }, { id: 'out', name: 'Eating out', plan: 140, spent: r(86) }] },
    { id: 'travel', name: 'Travel', plan: 300, spent: r(244), children: [{ id: 'train', name: 'Trains', plan: 200, spent: r(190) }, { id: 'tram', name: 'Tram', plan: 50, spent: r(38) }, { id: 'bike', name: 'Bicycle repair', plan: 50, spent: r(16) }] },
    { id: 'rest', name: 'Everything else', plan: 200, spent: 0, children: [] },
  ] }
const columns: GlassTreeTableColumn<Row>[] = [{ accessor: 'name', header: 'Name' }, { accessor: 'plan', header: 'Planned', align: 'end', width: 90, cell: (r) => euro(r.plan) }, { accessor: 'spent', header: 'Spent', align: 'end', width: 90, cell: (r) => euro(r.spent) }]
const Spend = ({ s, set }: P) => {
  const rows = useMemo(() => spending(s.month), [s.month])
  const [ticked, setTicked] = useState<string[]>([])
  const [q, setQ] = useState('')
  const shown = useMemo(() => (q ? rows.flatMap((r) => { const c = r.children!.filter((x) => x.name.toLowerCase().includes(q.toLowerCase())); return c.length ? [{ ...r, children: c }] : [] }) : rows), [rows, q])
  return (
    <>
      <div className="flex flex-wrap items-end gap-4">
        <GlassField className="w-56"><GlassFieldLabel>Month</GlassFieldLabel><GlassMonthPicker required min="2025-03" max="2026-12" value={s.month} onValueChange={(m) => { if (m) { set({ month: m }); void server('month', m) } }} className="w-full" /></GlassField>
        <GlassField className="w-56"><GlassFieldLabel>Find</GlassFieldLabel><GlassInput value={q} onChange={(e) => setQ(e.target.value)} className="w-full" /></GlassField>
      </div>
      <GlassTreemap aria-label="Spent this month" valueLabel="Spent" data={rows.map((r) => ({ label: r.name, children: r.children!.map((c) => ({ label: c.name, value: c.spent })) }))} format={{ style: 'currency', currency: 'EUR', maximumFractionDigits: 0 }} onActiveChange={(i) => (w.tile = i)} />
      <GlassTreeTable aria-label="Budget" columns={columns} data={shown} expanded={q ? shown.map((r) => r.id) : s.open} onExpandedChange={(open) => { if (!q) set({ open }) }} selectable selected={ticked} onSelectedChange={(v) => { setTicked(v); w.ticked = v }} loadChildren={() => server('rest').then(() => [{ id: 'gift', name: 'Gift for Levan', plan: 200, spent: 45 }])} />
      <div className="flex items-center gap-4"><p>{ticked.length} chosen</p><GlassButton disabled={!ticked.length} onClick={() => server('export', ticked).then(() => toast.success('Sent to your email'), () => toast.error('Not sent'))}>Send as a list</GlassButton></div>
    </>
  )
}

const people = [['tamar', 'Tamar Lomidze'], ['levan', 'Levan'], ['mum', 'Mum'], ['jon', 'Jonathan Featherstonehaugh'], ['ana', 'Ana'], ['gio', 'Giorgi'], ['tax', 'Tax office']]
const Share = ({ title, url, trigger }: { title: string; url: string; trigger?: ReactNode }) => (
  <GlassShareSheet>
    <GlassShareSheetTrigger size="sm" variant="soft" icon={<HugeiconsIcon icon={Share01Icon} />}>{trigger ?? 'Share'}</GlassShareSheetTrigger>
    <GlassShareSheetContent title={title} url={url}>
      <GlassShareSheetRow label="People">{people.map(([id, name]) => <GlassShareSheetTarget key={id} label={name} shape="circle" onSelect={() => server('send', { title, to: id }, 800).then(() => void toast.success(`Sent to ${name}`))} />)}</GlassShareSheetRow>
      <GlassShareSheetRow label="Apps"><GlassShareSheetTarget label="Mail" icon={<HugeiconsIcon icon={Mail01Icon} />} color="#1e6ef4" href="mailto:?subject=Statement" /><GlassShareSheetMore /></GlassShareSheetRow>
      <GlassShareSheetActions><GlassShareSheetCopy onCopied={(t) => (w.copied = t)} /><GlassShareSheetAction label="Print" icon={<HugeiconsIcon icon={PrinterIcon} />} onSelect={() => void w.got.push({ what: 'print' })} /></GlassShareSheetActions>
    </GlassShareSheetContent>
  </GlassShareSheet>
)
const Docs = ({ s, set }: P) => {
  const [doc, setDoc] = useState('/guide.pdf')
  return (
    <>
      <GlassForm className="flex-row! flex-wrap items-end" onSubmit={async (d: any) => { await server('report', d) }}>
        <GlassField name="from" className="w-48"><GlassFieldLabel>From</GlassFieldLabel><GlassMonthPicker required value={s.from} onValueChange={(from) => set({ from })} max="2026-12" className="w-full" /><GlassFieldError match="valueMissing">Choose a month.</GlassFieldError></GlassField>
        <GlassField name="to" className="w-48"><GlassFieldLabel>To</GlassFieldLabel><GlassMonthPicker required value={s.to} min={s.from ?? undefined} max="2026-12" onValueChange={(to) => set({ to })} className="w-full" /><GlassFieldError match="valueMissing">Choose a month.</GlassFieldError><GlassFieldError match="rangeUnderflow">Before the first month.</GlassFieldError></GlassField>
        <GlassFormSubmit>Make a report</GlassFormSubmit><GlassFormMessage sent="On its way to you." />
      </GlassForm>
      <div className="flex items-center justify-between gap-3"><GlassTabs aria-label="Document" value={doc} onValueChange={(v) => { setDoc(v); set({ sheet: 1 }) }} options={[{ value: '/guide.pdf', label: 'Prices' }, { value: '/missing.pdf', label: 'Contract' }]} /><Share title="Prices and terms" url="/guide.pdf" /></div>
      <GlassPdfViewer src={doc} load={openPdf} page={s.sheet} onPageChange={(sheet) => set({ sheet })} aria-label="Prices and terms" onZoomChange={(z) => (w.zoom = z)} actions={<GlassToolbarButton label="Read" icon={<HugeiconsIcon icon={File02Icon} />} onSelect={() => server('read', s.sheet).then(() => toast.success('Marked as read'))} />} className="h-[36rem]" />
    </>
  )
}

const shows = [{ id: 'e1', title: 'What a pension is made of', artist: 'Harbour Talks', d: 12, likes: 128 }, { id: 'e2', title: 'Buying a first flat', artist: 'Harbour Talks', d: 10, likes: 1283 }, { id: 'e3', title: 'Money for two', artist: 'Harbour Talks', d: 8, likes: 0 }]
const words: Record<string, { time: number; text: string; translation?: string }[]> = {
  e1: [{ time: 0, text: 'Good morning, this is Harbour Talks' }, { time: 2, text: 'A pension stands on three legs' }, { time: 4, text: '' }, { time: 7, text: 'The first comes from the state' }, { time: 9, text: 'The second from your work' }, { time: 11, text: 'And the third is your own' }],
  e2: [{ time: 0, text: 'Buying a flat begins with a list' }, { time: 3, text: 'What do you earn, what do you owe' }, { time: 6, text: 'Then go and see the street at night' }],
  e3: [{ time: 0, text: 'One account or three' }, { time: 4, text: 'Talk about it before you move in' }],
}
const Stories = ({ s, set }: P) => {
  const audio = useRef<HTMLAudioElement>(null)
  const [src, setSrc] = useState<string[]>([])
  useEffect(() => { const all = shows.map((e, i) => wav(Array.from({ length: e.d }, (_, n) => 220 + 20 * ((n * 3 + i) % 7)), 1)); setSrc(all); return () => all.forEach(URL.revokeObjectURL) }, [])
  w.audio = audio
  const now = shows.find((e) => e.id === s.song) ?? shows[0]
  return (
    <div className="grid items-start gap-6 md:grid-cols-2">
      <GlassPlaylist ref={audio} title="Harbour Talks" tracks={shows.map((e, i) => ({ id: e.id, title: e.title, artist: e.artist, src: src[i] ?? '', duration: e.d }))} value={s.song} onValueChange={(song) => { set({ song }); void server('listen', song) }} speeds={[1, 1.5, 2]} className="w-full" trackActions={(t) => [{ label: 'Save for later', icon: <HugeiconsIcon icon={Folder01Icon} />, onSelect: () => void server('save', t.id) }]} />
      <div className="flex min-w-0 flex-col gap-4">
        <div className="flex items-center gap-3"><h2 className="min-w-0 flex-1 truncate text-lg font-semibold">{now.title}</h2>
          <GlassLikeButton key={now.id} size="sm" count={now.likes + (s.likes[now.id] && now.id !== 'e2' ? 1 : 0)} defaultPressed={!!s.likes[now.id]} onPressedChange={(on) => server('like', { id: now.id, on }).then(() => { s.likes[now.id] = on; w.likes = { ...s.likes } })} label={`Like ${now.title}`} /><Share title={now.title} url={`/talks/${now.id}`} /></div>
        <GlassLyrics media={audio} lines={words[now.id]} label="Transcript" className="h-72" />
      </div>
    </div>
  )
}

const events = Array.from({ length: 40 }, (_, i) => ({ id: `evt_${1040 - i}`, event: i % 3 ? 'payment.captured' : 'payment.refused', amount: 4.5 + i, at: `2026-12-29T0${i % 10}:15:00Z`, card: { brand: i % 2 ? 'visa' : 'mastercard', last4: String(4242 + i) }, items: [{ name: 'Flat white', count: 1 + (i % 3) }], note: i % 5 ? null : 'Paid at the terrace, table 4, by the window that looks out to the harbour' }))
const Dev = ({ s, set }: P) => {
  const [text, setText] = useState(s.rule)
  const [n, setN] = useState(40)
  const problems = useMemo(() => { try { JSON.parse(text); return [] } catch (e: any) { const at = Number(/position (\d+)/.exec(e.message)?.[1] ?? text.length); return [{ line: text.slice(0, at).split('\n').length, message: e.message }] } }, [text])
  const data = useMemo(() => { try { const r = JSON.parse(s.rule); return events.slice(0, n).filter((e) => (!r.event || e.event === r.event) && e.amount >= (r.min ?? 0)) } catch { return events } }, [s.rule, n])
  return (
    <div className="grid items-start gap-6 lg:grid-cols-2">
      <GlassForm onSubmit={async (d: any) => { if (problems.length) throw new Error('The rule cannot be read.'); await server('rule', d); set({ rule: text }) }}>
        <GlassField name="rule"><GlassFieldLabel>Which events we send you</GlassFieldLabel><GlassCodeEditor title="rule.json" lang="json" required value={text} onValueChange={setText} problems={problems} /><GlassFieldHint>JSON, with an event and the least amount.</GlassFieldHint><GlassFieldError match="valueMissing">Write a rule.</GlassFieldError></GlassField>
        <div className="flex items-center gap-4"><GlassFormMessage sent="Saved" /><GlassFormSubmit className="ms-auto">Save rule</GlassFormSubmit></div>
      </GlassForm>
      <div className="flex min-w-0 flex-col gap-3">
        <GlassJsonViewer title="Last events" data={data} search="Find in events" defaultExpanded={1} />
        <GlassButton onClick={() => setN(n === 40 ? 12 : 40)}>{n === 40 ? 'Only the last twelve' : 'All forty'}</GlassButton>
        <GlassAlert title="Your reader is on version 4.2" />
      </div>
    </div>
  )
}
const at = (page: string) => () => { const [ready] = useState(() => { if (!w.placed) { w.placed = 1; if (!localStorage.getItem('bank')) localStorage.setItem('bank', JSON.stringify({ user: page === 'login' ? null : 'own', page: page === 'login' ? 'home' : page, likes: { e2: true }, dark: document.documentElement.dataset.theme === 'dark' })) } return true }); return ready ? <App /> : null }
export const AtLogin = at('login'), AtHome = at('home'), AtSpend = at('spend'), AtDocs = at('docs'), AtStories = at('stories'), AtDev = at('dev')
