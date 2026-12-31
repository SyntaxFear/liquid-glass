import { useState, type ReactNode } from 'react'
import { GlassBrowserTabs, GlassBrowserTabsPanel, type GlassBrowserTab } from '@/components/liquid-glass/glass-browser-tabs'
import { GlassCookieConsent, useCookieConsent } from '@/components/liquid-glass/glass-cookie-consent'
import { GlassDialog, GlassDialogClose, GlassDialogContent, GlassDialogFooter, GlassDialogTitle, GlassDialogTrigger } from '@/components/liquid-glass/glass-dialog'
import { GlassFollowButton } from '@/components/liquid-glass/glass-follow-button'
import { GlassHotspot, GlassHotspots } from '@/components/liquid-glass/glass-hotspot'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import { GlassJsonViewer } from '@/components/liquid-glass/glass-json-viewer'
import { GlassPopover, GlassPopoverContent, GlassPopoverDescription, GlassPopoverTitle, GlassPopoverTrigger } from '@/components/liquid-glass/glass-popover'
import { GlassSheet, GlassSheetBody, GlassSheetContent, GlassSheetTitle, GlassSheetTrigger } from '@/components/liquid-glass/glass-sheet'
import { GlassTabBar } from '@/components/liquid-glass/glass-tab-bar'
import { GlassTestimonial } from '@/components/liquid-glass/glass-testimonial'
import { GlassTiltCard, GlassTiltLayer } from '@/components/liquid-glass/glass-tilt-card'
import { GlassWordCloud } from '@/components/liquid-glass/glass-word-cloud'
const say = (...a: any[]) => { ((window as any).heard ??= []).push(a.map((x) => (typeof x === 'object' ? JSON.stringify(x) : String(x))).join(' ')) }
const tabs = ['Home', 'Search', 'Me'].map((l) => ({ value: l, label: l, icon: <b>{l[0]}</b> }))
const lines = (n: number) => Array.from({ length: n }, (_, i) => <p key={i} className="px-4 py-2 text-sm">Line {i + 1} of a page that goes on for a while.</p>)
function App({ children }: { children: ReactNode }) {
  return (
    <div className="-m-4 min-h-screen pb-28">
      <header className="sticky top-0 z-20 flex h-14 items-center bg-white/90 px-4 font-semibold dark:bg-black/90">My app</header>
      {lines(6)}<div className="grid grid-cols-1 gap-4 px-4 py-2" data-k="it">{children}</div>{lines(20)}
      <div className="fixed inset-x-0 bottom-4 z-30 flex justify-center"><GlassTabBar items={tabs as any} aria-label="App" onValueChange={(v: any) => say('tab', v)} /></div>
    </div>
  )
}
const wait = (ms: number, bad?: boolean) => new Promise<void>((y, n) => setTimeout(() => (bad ? n(new Error('no')) : y()), ms))
const InSheet = ({ children }: { children: ReactNode }) => <App><GlassSheet onOpenChange={(o) => say('sheet', o)}><GlassSheetTrigger>Open</GlassSheetTrigger><GlassSheetContent><GlassSheetTitle>Title</GlassSheetTitle><GlassSheetBody>{children}</GlassSheetBody></GlassSheetContent></GlassSheet></App>
const InDialog = ({ children }: { children: ReactNode }) => <App><GlassDialog onOpenChange={(o) => say('dialog', o)}><GlassDialogTrigger>Open</GlassDialogTrigger><GlassDialogContent><GlassDialogTitle>Title</GlassDialogTitle><div className="-mx-[22px] min-h-0 flex-1 overflow-y-auto overscroll-contain px-[22px]">{children}</div><GlassDialogFooter><GlassDialogClose>Cancel</GlassDialogClose></GlassDialogFooter></GlassDialogContent></GlassDialog></App>
const InPop = ({ children }: { children: ReactNode }) => <App><div><GlassPopover onOpenChange={(o) => say('pop', o)}><GlassPopoverTrigger>Open</GlassPopoverTrigger><GlassPopoverContent aria-label="Pop">{children}</GlassPopoverContent></GlassPopover></div></App>
const all = (X: () => ReactNode) => [() => <App><X /></App>, () => <InSheet><X /></InSheet>, () => <InDialog><X /></InDialog>, () => <InPop><X /></InPop>] as const

const FILES: GlassBrowserTab[] = ['Trip to Lisbon', 'Map', 'Photos of the old town', 'Budget', 'Letters', 'Tickets'].map((label) => ({ value: label, label }))
let c = 0
function Tabs() { const [items, set] = useState(FILES), [v, setV] = useState<string | null>('Map'); return <GlassBrowserTabs aria-label="Pages" items={items} onItemsChange={(i) => { set(i); say('items', i.map((t) => t.label[0]).join('')) }} value={v} onValueChange={(n) => { setV(n); say('v', n) }} onAdd={() => { const n = `New ${++c}`; set((a) => [...a, { value: n, label: n }]); setV(n); say('add') }} onClose={(t) => (t.label === 'Budget' ? wait(500).then(() => false) : true)}>{items.map((t) => <GlassBrowserTabsPanel key={t.value} value={t.value} className="p-3"><GlassInput aria-label={`Note ${t.label}`} /></GlassBrowserTabsPanel>)}</GlassBrowserTabs> }
export const [TabsPage, TabsSheet, TabsDialog] = all(Tabs)
function Tilt() { return <GlassTiltCard className="flex h-56 w-full flex-col justify-between p-5"><p>Tonight</p><GlassTiltLayer depth={30}><button className="h-11 rounded-full bg-current/10 px-4" onClick={() => say('book')}>Book</button> <a href="#more" onClick={() => say('more')}>More</a></GlassTiltLayer></GlassTiltCard> }
export const [TiltPage, TiltSheet, TiltDialog] = all(Tilt)
const data = { id: 4120, status: 'paid', customer: { name: 'Ana', address: { street: '12 Rustaveli Ave', city: 'Tbilisi' } }, items: Array.from({ length: 30 }, (_, i) => ({ sku: `S${i}`, price: i })), note: 'The bank took longer than usual to answer, so the payment was tried again after ten seconds. '.repeat(3) }
function Json() { return <GlassJsonViewer title="order.json" data={data} search="Search" className="h-80 w-full" /> }
export const [JsonPage, JsonSheet, JsonDialog] = all(Json)
const pic = `data:image/svg+xml,${encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="800"><path fill="#2f6f8f" d="M0 0h1200v800H0z"/></svg>')}`
function Spots() { return <GlassHotspots aria-label="Parts"><img src={pic} width={1200} height={800} alt="A boat" className="h-auto w-full rounded-3xl" />{([['Sail', 50, 40], ['Hull', 6, 90], ['Weather', 95, 8]] as const).map(([l, x, y]) => <GlassHotspot key={l} x={x} y={y} label={l} onOpenChange={(o) => say(l, o)}><GlassPopoverTitle>{l}</GlassPopoverTitle><GlassPopoverDescription>Cotton, sewn by hand in Batumi. It is taken down and dried after each trip.</GlassPopoverDescription><button className="h-11" onClick={() => say('buy', l)}>Buy {l}</button></GlassHotspot>)}</GlassHotspots> }
export const [SpotsPage, SpotsSheet, SpotsDialog] = all(Spots)
function People() { return <ul>{['Nino', 'Emre', 'Aiko', 'Tom', 'Ana', 'Lia', 'Max', 'Ida', 'Bo', 'Cy', 'Di', 'Ed'].map((n) => <li key={n} className="flex items-center gap-3 py-2"><span className="flex-1">{n}</span><GlassFollowButton variant="soft" icon={null} className="w-24" aria-label={`Follow ${n}`} onPressedChange={async (o) => { say(n, o); await wait(600, n === 'Emre') }} /></li>)}</ul> }
export const [PeoplePage, PeopleSheet, PeopleDialog, PeoplePop] = all(People)
export const Quotes = () => <App><GlassTestimonial name="Kwame Boateng" description="Mountain guide, Accra" href="#kwame" rating={4} trailing="May 2026">My mother booked the whole trip herself. She is eighty-one, and she asked me why I still use the telephone.</GlassTestimonial><div className="relative overflow-hidden rounded-[28px] bg-[#7dd3fc] p-3 pt-20"><GlassTestimonial size="lg" variant="glass" name="Kwame Boateng" description="Mountain guide, Accra" href="#kwame2">She asked me why I still use the telephone.</GlassTestimonial></div></App>
export const [, QuoteSheet, QuoteDialog] = all(() => <GlassTestimonial name="Kwame Boateng" description="Mountain guide, Accra" href="#kwame" rating={4}>My mother booked the whole trip herself. She is eighty-one, and she asked me why I still use the telephone.</GlassTestimonial>)
const words = Object.entries({ quiet: 64, breakfast: 41, garden: 33, 'the view': 27, friendly: 25, 'apricot jam': 19, 'old stairs': 14, swallows: 13, linen: 12, coffee: 12, 'the bells': 9, 'fig tree': 9, slow: 8 }).map(([label, value]) => ({ label, value }))
function Cloud() { const [a, set] = useState<string | null>(null); return <div><output data-k="read">{a ?? 'none'}</output><GlassWordCloud aria-label="Words" data={words} height={220} format={(n) => `${n} times`} onActiveChange={(i: any) => { say('w', i); set(i === null ? null : JSON.stringify(i)) }} /></div> }
export const [CloudPage, CloudSheet, CloudDialog] = all(Cloud)
const cats = [{ id: 'necessary', label: 'Necessary', description: 'Your basket, and that you are signed in.', required: true }, { id: 'statistics', label: 'Statistics', description: 'Which pages are read, without your name.' }, { id: 'maps', label: 'Maps', description: 'The map of the harbour comes from another site.' }]
export function Cookies() { const { choice, forget, ask } = useCookieConsent({ storageKey: 'k' }); return <App><button onClick={() => ask()}>Ask</button><button onClick={() => forget()}>Forget</button><output data-k="ans">{JSON.stringify(choice)}</output><GlassInput aria-label="Mail" /><GlassSheet onOpenChange={(o) => say('sheet', o)}><GlassSheetTrigger>Settings</GlassSheetTrigger><GlassSheetContent><GlassSheetTitle>Settings</GlassSheetTitle><button className="h-11" onClick={() => ask()}>Cookies</button></GlassSheetContent></GlassSheet><GlassCookieConsent storageKey="k" categories={cats} policy={<a href="#privacy">Read more</a>} onConsent={(v) => say('consent', v)} /></App> }
