import { useMemo, useRef, useState, type ReactNode } from 'react'
import { GlassAccordion, GlassAccordionItem, GlassAccordionTrigger, GlassAccordionContent } from '@/components/liquid-glass/glass-accordion'
import { GlassCard } from '@/components/liquid-glass/glass-card'
import { GlassDialog, GlassDialogContent, GlassDialogTitle, GlassDialogTrigger, GlassDialogClose } from '@/components/liquid-glass/glass-dialog'
import { GlassSheet, GlassSheetBody, GlassSheetContent, GlassSheetTitle, GlassSheetTrigger } from '@/components/liquid-glass/glass-sheet'
import { GlassPopover, GlassPopoverContent, GlassPopoverTrigger } from '@/components/liquid-glass/glass-popover'
import { GlassCollapsible, GlassCollapsibleContent, GlassCollapsibleTrigger } from '@/components/liquid-glass/glass-collapsible'
import { GlassCarousel, GlassCarouselControls, GlassCarouselItem, GlassCarouselSlides } from '@/components/liquid-glass/glass-carousel'
import { GlassPanel } from '@/components/liquid-glass/glass-panel'
import { GlassResizableHandle, GlassResizablePanel, GlassResizablePanels } from '@/components/liquid-glass/glass-resizable-panels'
import { GlassScrollArea } from '@/components/liquid-glass/glass-scroll-area'
import { GlassSidebar, GlassSidebarContent, GlassSidebarProvider } from '@/components/liquid-glass/glass-sidebar'
import { GlassTable, GlassTableBody, GlassTableCell, GlassTableHead, GlassTableHeader, GlassTableRow } from '@/components/liquid-glass/glass-table'
import { GlassSortableList } from '@/components/liquid-glass/glass-sortable-list'
import { GlassNavbar, GlassNavbarActions, GlassNavbarBrand } from '@/components/liquid-glass/glass-navbar'
import { GlassTabs } from '@/components/liquid-glass/glass-tabs'
import { GlassField, GlassFieldError, GlassFieldHint, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { GlassForm, GlassFormReset, GlassFormSubmit } from '@/components/liquid-glass/glass-form'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassSoftButton } from '@/components/liquid-glass/glass-soft-button'
import { GlassToaster, toast } from '@/components/liquid-glass/glass-toast'
import { GlassPlaylist } from '@/components/liquid-glass/glass-playlist'
import { GlassFunnelChart } from '@/components/liquid-glass/glass-funnel-chart'
import { GlassCoupon } from '@/components/liquid-glass/glass-coupon'
import { GlassCardStack } from '@/components/liquid-glass/glass-card-stack'
import { GlassNotificationBell, GlassNotificationCenter, type GlassNotification } from '@/components/liquid-glass/glass-notification-center'
import { GlassCalculator } from '@/components/liquid-glass/glass-calculator'
import { GlassCardInput, type GlassCardValue } from '@/components/liquid-glass/glass-card-input'
import { GlassWordCloud } from '@/components/liquid-glass/glass-word-cloud'
import { GlassXYPad } from '@/components/liquid-glass/glass-xy-pad'
import { GlassHotspot, GlassHotspots } from '@/components/liquid-glass/glass-hotspot'
import { GlassCommentThread, toCommentTree } from '@/components/liquid-glass/glass-comment-thread'
import { GlassThemeSwitcher, type GlassTheme } from '@/components/liquid-glass/glass-theme-switcher'
import { GlassStorageMeter } from '@/components/liquid-glass/glass-storage-meter'
import { GlassRadarChart } from '@/components/liquid-glass/glass-radar-chart'

const q = new URLSearchParams(location.search)
const log = (...a: unknown[]) => ((window as any).log ??= []).push(a.map((x) => (typeof x === 'string' ? x : JSON.stringify(x))).join(' '))
const four = (n: number) => [n & 255, (n >> 8) & 255, (n >> 16) & 255, (n >> 24) & 255]
const quiet = (seconds: number) => { const size = Math.round(seconds * 8000), b = [82, 73, 70, 70, ...four(36 + size), 87, 65, 86, 69, 102, 109, 116, 32, ...four(16), 1, 0, 1, 0, ...four(8000), ...four(8000), 1, 0, 8, 0, 100, 97, 116, 97, ...four(size), ...Array(size).fill(128)]; let s = ''; for (const c of b) s += String.fromCharCode(c); return `data:audio/wav;base64,${btoa(s)}` }
const SRC = [20, 21, 22, 23].map(quiet)
const H = 36e5
const say = (what: string) => { log(what); if (q.get('toast')) toast({ title: what }) }

/** Everything the page keeps, above all of it. */
function useParts() {
  const [n, setN] = useState(0), again = () => setN((x) => x + 1)
  const [tracks, setTracks] = useState(['Night Tram', 'Rain', 'River', 'Lamps'].map((title, i) => ({ id: `t${i}`, title, artist: 'Loma', src: SRC[i], duration: 20 + i })))
  const [song, setSong] = useState<string | null>(null)
  const [codes, setCodes] = useState([{ code: 'HELLO20', offer: '20% off', title: 'Your first order' }, { code: 'SHIP', offer: 'Free delivery', title: 'Over $50' }]), [used, setUsed] = useState<string | null>(null)
  const [cards, setCards] = useState(['Nino', 'Tom', 'Aylin', 'Mina']), [top, setTop] = useState(0)
  const [news, setNews] = useState<readonly GlassNotification[]>(() => [
    { id: '1', group: 'Mail', title: 'Inès Moreau', description: 'The contract is signed.', time: Date.now() - H, onSelect: () => say('open 1') },
    { id: '2', group: 'Mail', title: 'Hollis Grant', description: 'Photos', time: Date.now() - 2 * H, onSelect: () => say('open 2') },
    { id: '3', group: 'Calendar', title: 'Design review', description: 'In ten minutes', type: 'info' as const, time: Date.now() - 3 * H, onSelect: () => say('open 3') },
    { id: '4', group: 'Website', title: 'Preview is ready', type: 'success' as const, onSelect: () => say('open 4') }])
  const [sum, setSum] = useState<number | null>(12), [card, setCard] = useState<GlassCardValue>({ number: '', expiry: '', cvc: '' })
  const [word, setWord] = useState<number | null>(null), [step, setStep] = useState<number | null>(null), [spoke, setSpoke] = useState<number | null>(null)
  const [xy, setXy] = useState({ x: 62, y: 30 }), [saving, setSaving] = useState(false)
  const [spot, setSpot] = useState<string | null>(null)
  const [talk, setTalk] = useState<any[]>(() => [{ id: 'a', author: 'Ana Beridze', time: Date.now() - 5 * H, body: 'The bridge is closed until May.', likes: 3 }, { id: 'b', parentId: 'a', author: 'Kwame Mensah', time: Date.now() - 4 * H, body: 'How much longer is that?', likes: 1 }, { id: 'd', parentId: 'a', author: 'Mina Sato', time: Date.now() - 2 * H, body: 'Then I will bring breakfast.', mine: true }, { id: 'e', author: 'Tomás', time: Date.now() - 26 * H, body: 'Is there a place for bicycles?', likes: 3 }])
  const change = (id: string, part: object) => setTalk((all) => all.map((one) => (one.id === id ? { ...one, ...part } : one)))
  const [theme, setTheme] = useState<GlassTheme>('light')
  const parts: Record<string, ReactNode> = {
    playlist: <GlassPlaylist tracks={tracks} value={song} onValueChange={(id) => { setSong(id); say(`song ${id}`); setTracks((all) => [all.find((t) => t.id === id)!, ...all.filter((t) => t.id !== id)]) }} trackActions={({ id }) => [{ label: 'Remove', onSelect: () => setTracks((all) => all.filter((t) => t.id !== id)) }]} className="w-full" />,
    funnel: <GlassFunnelChart aria-label="Bookings" data={[{ label: 'Looked', value: 1200 }, { label: 'Asked', value: 400 }, { label: 'Booked', value: 90, tone: step === 2 ? 'green' : undefined }]} active={step} onActiveChange={(i) => { setStep(i); say(`step ${i}`) }} />,
    coupon: <div className="flex flex-col gap-3">{codes.map((c) => <GlassCoupon key={c.code} {...c} expires="2099-01-31" applied={used === c.code} onApply={async (code) => { await new Promise((r) => setTimeout(r, 200)); if (code === 'SHIP') return false; setUsed(code); say(`code ${code}`) }} />)}</div>,
    stack: <GlassCardStack aria-label="Requests" value={top} onValueChange={(i) => { setTop(i); say(`card ${i}`) }} className="min-h-40 max-w-72">{cards.map((name) => <article key={name}><h3>{name}</h3><GlassSoftButton onClick={() => { say(`yes ${name}`); setCards((all) => all.filter((x) => x !== name)) }}>Accept</GlassSoftButton><input aria-label={`Note ${name}`} className="block w-40 border" /></article>)}</GlassCardStack>,
    news: <GlassNotificationCenter items={news} onItemsChange={(items) => { setNews(items); say(`news ${items.length} ${items.filter((i) => !i.read).length}`) }} className="w-full" />,
    bell: <GlassNotificationBell items={news} onItemsChange={(items) => { setNews(items); say(`news ${items.length} ${items.filter((i) => !i.read).length}`) }} />,
    calc: <GlassCalculator size="sm" value={sum} onValueChange={(v) => { setSum(v); say(`sum ${v}`) }} onResult={(v, s) => { say(`result ${s} ${v}`); again() }} />,
    card: <GlassCardInput required value={card} onValueChange={(v, d) => { setCard(v); say(`card ${v.number} ${v.expiry} ${v.cvc} ${d.complete}`) }} name="card" className="w-full" />,
    words: <GlassWordCloud aria-label="Words" height={200} data={['quiet', 'breakfast', 'garden', 'view', 'linen'].map((label, i) => ({ label, value: 60 - i * 10, tone: word === i ? 'red' as const : undefined }))} active={word} onActiveChange={(i) => { setWord(i); say(`word ${i}`) }} />,
    pad: <GlassXYPad aria-label="Filter" value={xy} defaultValue={{ x: 62, y: 30 }} onValueChange={(v) => { setXy(v); log('xy', v) }} onValueCommit={(v) => { say(`commit ${v.x} ${v.y}`); if (q.get('save')) { setSaving(true); setTimeout(() => setSaving(false), 400) } }} readOnly={saving} x={{ label: 'Cutoff', name: 'cutoff' }} y={{ label: 'Resonance', name: 'res' }} />,
    spots: <GlassHotspots aria-label="Room"><div className="h-60 w-full rounded-3xl bg-[#a9d6e5]" />{[['lamp', 20, 30], ['chair', 70, 60]].map(([id, x, y]) => <GlassHotspot key={id} x={x as number} y={y as number} label={id as string} open={spot === id} onOpenChange={(is) => { setSpot((now) => (is ? (id as string) : now === id ? null : now)); say(`spot ${id} ${is}`) }}><p>About the {id}</p><GlassSoftButton onClick={() => say(`buy ${id}`)}>Buy {id}</GlassSoftButton></GlassHotspot>)}</GlassHotspots>,
    talk: <GlassCommentThread aria-label="Comments" comments={toCommentTree(q.get('sort') ? [...talk].sort((a, b) => (b.likes ?? 0) - (a.likes ?? 0)) : talk)} onSend={async (body, to) => { await new Promise((r) => setTimeout(r, 200)); say(`sent ${body} ${to?.id ?? ''}`); const mine = { id: `m${Date.now()}`, parentId: to?.id, author: 'Mina Sato', time: Date.now(), body, mine: true }; setTalk((all) => (to ? [...all, mine] : [mine, ...all])) }} onLike={({ id, likes = 0 }, liked) => { change(id, { liked, likes: likes + (liked ? 1 : -1) }); say(`like ${id} ${liked}`) }} onEdit={({ id }, body) => change(id, { body, edited: true })} onRemove={({ id }) => { say(`gone ${id}`); setTalk((all) => all.filter((x) => x.id !== id)) }} />,
    theme: <GlassThemeSwitcher value={theme} onValueChange={(t) => { setTheme(t); say(`theme ${t}`); document.documentElement.dataset.theme = t === 'dark' ? 'dark' : 'light' }} />,
    sun: <GlassThemeSwitcher compact value={theme} onValueChange={(t) => { setTheme(t); say(`theme ${t}`); document.documentElement.dataset.theme = t === 'dark' ? 'dark' : 'light' }} />,
    storage: <GlassStorageMeter label="iPhone" max={128e9} data={[{ label: 'Photos', value: 41.2e9 + n }, { label: 'Apps', value: 22.8e9 }, { label: 'Music', value: 6.1e9 }]} />,
    radar: <GlassRadarChart aria-label="Houses" height={220} data={['Quiet', 'Kitchen', 'View', 'Beds', 'Price'].map((of, i) => ({ of, lisbon: 5 + i, porto: 9 - i }))} x="of" max={10} series={[{ key: 'lisbon', label: 'Lisbon' }, { key: 'porto', label: 'Porto' }]} active={spoke} onActiveChange={(i) => { setSpoke(i); say(`spoke ${i}`) }} />,
  }
  return { part: parts[q.get('part')!], n, again }
}
const Fill = ({ h = 500 }) => <div aria-hidden style={{ height: h }} className="w-40 rounded-2xl bg-current/5" />

export function F() {
  const { part, n } = useParts(), frame = q.get('frame')!
  const [tab, setTab] = useState('a'), [off, setOff] = useState(false), [rows, setRows] = useState([{ value: 'x', label: 'First' }, { value: 'p', label: 'Part' }, { value: 'z', label: 'Last' }])
  const before = <button id="before" className="rounded border px-3 py-1">before</button>, after = <input id="after" aria-label="after" className="rounded border px-3 py-1" />
  const inner = <div className="flex flex-col items-start gap-4">{before}<div data-part="" className="w-full">{part}</div>{after}</div>
  const place: Record<string, ReactNode> = {
    page: inner,
    form: <GlassForm onSubmit={(_: any, e: any) => { log('submit'); return new Promise<void>((r) => setTimeout(r, 200)) }} onSubmitCapture={(e: any) => log('send', [...new FormData(e.currentTarget)])} className="max-w-md"><fieldset disabled={off} className="contents"><GlassField name="a"><GlassFieldLabel>First</GlassFieldLabel><GlassInput id="before" defaultValue="one" /></GlassField><GlassField name="part"><GlassFieldLabel>The part</GlassFieldLabel><div data-part="" className="w-full">{part}</div><GlassFieldHint>A hint</GlassFieldHint><GlassFieldError match="valueMissing">Missing.</GlassFieldError><GlassFieldError match="customError" /></GlassField><GlassField name="b"><GlassFieldLabel>Last</GlassFieldLabel><GlassInput id="after" /></GlassField></fieldset><div className="flex gap-2"><GlassFormReset>Reset</GlassFormReset><GlassFormSubmit>Send</GlassFormSubmit><button type="button" id="off" onClick={() => setOff(!off)}>off</button></div></GlassForm>,
    nav: <><GlassNavbar><GlassNavbarBrand href="#top">Harbour</GlassNavbarBrand><GlassNavbarActions><GlassButton size="sm">Book</GlassButton></GlassNavbarActions></GlassNavbar><div className="flex flex-col gap-4 p-4"><Fill h={700} />{inner}<Fill h={900} /></div></>,
    bar: <><GlassNavbar><GlassNavbarBrand href="#top">Harbour</GlassNavbarBrand><GlassNavbarActions>{before}<span data-part="">{part}</span></GlassNavbarActions></GlassNavbar><div className="p-4">{after}<Fill h={1500} /></div></>,
    sheet: <GlassSheet side="right"><GlassSheetTrigger>Open</GlassSheetTrigger><GlassSheetContent><GlassSheetTitle>Sheet</GlassSheetTitle><GlassSheetBody><Fill h={300} />{inner}<Fill /></GlassSheetBody></GlassSheetContent></GlassSheet>,
    drawer: <GlassSheet><GlassSheetTrigger>Open</GlassSheetTrigger><GlassSheetContent><GlassSheetTitle>Drawer</GlassSheetTitle><GlassSheetBody><Fill h={100} />{inner}<Fill /></GlassSheetBody></GlassSheetContent></GlassSheet>,
    dialog: <GlassDialog><GlassDialogTrigger>Open</GlassDialogTrigger><GlassDialogContent><GlassDialogTitle>Dialog</GlassDialogTitle>{inner}<GlassDialogClose>Done</GlassDialogClose></GlassDialogContent></GlassDialog>,
    popover: <div className="grid place-items-center pt-10"><GlassPopover><GlassPopoverTrigger>Open</GlassPopoverTrigger><GlassPopoverContent aria-label="Pop" className="w-96">{inner}</GlassPopoverContent></GlassPopover></div>,
    tab: <div className="flex flex-col gap-4"><GlassTabs aria-label="Tabs" value={tab} onValueChange={setTab} options={[{ value: 'a', label: 'One' }, { value: 'b', label: 'Two' }]} /><div hidden={tab !== 'b'}>{inner}</div>{tab === 'a' && <p>One</p>}</div>,
    accordion: <GlassAccordion><GlassAccordionItem value="a"><GlassAccordionTrigger>Open</GlassAccordionTrigger><GlassAccordionContent>{inner}</GlassAccordionContent></GlassAccordionItem><GlassAccordionItem value="b"><GlassAccordionTrigger>Other</GlassAccordionTrigger><GlassAccordionContent>Words</GlassAccordionContent></GlassAccordionItem></GlassAccordion>,
    fold: <GlassPanel className="p-2"><GlassCollapsible><GlassCollapsibleTrigger>Open</GlassCollapsibleTrigger><GlassCollapsibleContent>{inner}</GlassCollapsibleContent></GlassCollapsible></GlassPanel>,
    carousel: <GlassCarousel aria-label="Slides" slideSize="420px"><GlassCarouselSlides>{[0, 1, 2].map((i) => <GlassCarouselItem key={i}>{i === 1 ? inner : <Fill h={300} />}</GlassCarouselItem>)}</GlassCarouselSlides><GlassCarouselControls /></GlassCarousel>,
    split: <GlassPanel className="h-[560px] w-full"><GlassResizablePanels><GlassResizablePanel defaultSize={55} minSize={30}><GlassScrollArea aria-label="Left" className="h-full" contentClassName="p-4">{inner}<Fill /></GlassScrollArea></GlassResizablePanel><GlassResizableHandle label="Size" /><GlassResizablePanel minSize={20}><p className="p-4">Right</p></GlassResizablePanel></GlassResizablePanels></GlassPanel>,
    side: <GlassSidebarProvider className="h-[640px]"><GlassSidebar className="w-80"><GlassSidebarContent aria-label="Side"><div className="p-2">{inner}</div></GlassSidebarContent></GlassSidebar><div className="p-4">Page</div></GlassSidebarProvider>,
    table: <GlassTable aria-label="Rows" className="max-w-3xl"><GlassTableHeader><GlassTableRow><GlassTableHead>Name</GlassTableHead><GlassTableHead>Part</GlassTableHead></GlassTableRow></GlassTableHeader><GlassTableBody><GlassTableRow><GlassTableCell>{before}</GlassTableCell><GlassTableCell><div data-part="" className="w-80">{part}</div></GlassTableCell></GlassTableRow><GlassTableRow><GlassTableCell>Next</GlassTableCell><GlassTableCell>{after}</GlassTableCell></GlassTableRow></GlassTableBody></GlassTable>,
    sort: <GlassSortableList aria-label="Order" items={rows} onItemsChange={(r: any) => { setRows(r); log('order', r.map((x: any) => x.value)) }} renderItem={(one: any) => (one.value === 'p' ? inner : <span>{one.label}</span>)} className="max-w-md" />,
    link: <a href="#there" className="block max-w-md" onClick={(e) => { e.preventDefault(); log('link') }}><GlassCard className="p-4"><div data-part="">{part}</div><b id="words">Read on</b></GlassCard></a>,
  }
  return <><div id="page" data-n={n}>{place[frame]}</div><GlassToaster /></>
}
