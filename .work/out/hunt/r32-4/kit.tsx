import { useMemo, useState, type ReactNode } from 'react'
import { GlassFlowDiagram } from '@/components/liquid-glass/glass-flow-diagram'
import { GlassUserMenu, GlassUserMenuAccounts } from '@/components/liquid-glass/glass-user-menu'
import { GlassTreeTable } from '@/components/liquid-glass/glass-tree-table'
import { GlassLanguageSwitcher } from '@/components/liquid-glass/glass-language-switcher'
import { GlassDrawingCanvas, type GlassDrawing } from '@/components/liquid-glass/glass-drawing-canvas'
import { GlassWorkspaceSwitcher } from '@/components/liquid-glass/glass-workspace-switcher'
import { GlassMasonryGrid } from '@/components/liquid-glass/glass-masonry-grid'
import { GlassBrowserTabs, GlassBrowserTabsPanel } from '@/components/liquid-glass/glass-browser-tabs'
import { GlassGanttChart } from '@/components/liquid-glass/glass-gantt-chart'
import { GlassMap } from '@/components/liquid-glass/glass-map'
import { GlassFlipClock } from '@/components/liquid-glass/glass-flip-clock'
import { GlassSignInButton, GlassSignInButtons } from '@/components/liquid-glass/glass-sign-in-buttons'
import { GlassCalculator } from '@/components/liquid-glass/glass-calculator'
import { GlassShareSheet, GlassShareSheetAction, GlassShareSheetActions, GlassShareSheetContent, GlassShareSheetCopy, GlassShareSheetMore, GlassShareSheetRow, GlassShareSheetTarget, GlassShareSheetTrigger } from '@/components/liquid-glass/glass-share-sheet'
import { GlassMenuItem } from '@/components/liquid-glass/glass-menu'
import { GlassPanel } from '@/components/liquid-glass/glass-panel'
import { Glyph } from '@/components/liquid-glass/glass-parts'
import { GlassSheet, GlassSheetBody, GlassSheetContent, GlassSheetTitle, GlassSheetTrigger } from '@/components/liquid-glass/glass-sheet'
import { GlassDialog, GlassDialogContent, GlassDialogTitle, GlassDialogTrigger } from '@/components/liquid-glass/glass-dialog'
import { GlassPopover, GlassPopoverContent, GlassPopoverTrigger } from '@/components/liquid-glass/glass-popover'
import { GlassTabs } from '@/components/liquid-glass/glass-tabs'
import { GlassCollapsible, GlassCollapsibleContent, GlassCollapsibleTrigger } from '@/components/liquid-glass/glass-collapsible'
import { GlassAccordion, GlassAccordionContent, GlassAccordionItem, GlassAccordionTrigger } from '@/components/liquid-glass/glass-accordion'
import { GlassCarousel, GlassCarouselControls, GlassCarouselItem, GlassCarouselNext, GlassCarouselSlides } from '@/components/liquid-glass/glass-carousel'
import { GlassNavbar, GlassNavbarActions, GlassNavbarBrand } from '@/components/liquid-glass/glass-navbar'
import { GlassButton } from '@/components/liquid-glass/glass-button'

type S = 'sm' | 'md' | 'lg'
const line = (y: number, color = 'currentColor') => ({ color, points: Array.from({ length: 23 }, (_, i) => [40 + 10 * i, y + 6 * Math.sin(i), 4] as [number, number, number]) })
const SAVED: GlassDrawing = { width: 600, height: 288, strokes: [line(60), line(120, '#ff383c'), line(180, '#0088ff')] }
const FLOW = [{ from: 'Order placed', to: 'In stock?' }, { from: 'In stock?', to: 'Pack the parcel', label: 'Yes' }, { from: 'In stock?', to: 'Reorder', label: 'No' }, { from: 'Reorder', to: 'In stock?' }, { from: 'Pack the parcel', to: 'Send' }]
type R = { id: string; name: string; size: string; day: string; children?: R[] }
const TREE: R[] = [{ id: 'p', name: 'Projects', size: '2.4 GB', day: '12 Oct', children: [{ id: 'k', name: 'Kitchen renovation', size: '1.1 GB', day: '3 Oct', children: [{ id: 'f', name: 'floor-plan.pdf', size: '4 MB', day: '1 Oct' }] }, { id: 'i', name: 'invoice.pdf', size: '90 KB', day: '2 Oct' }] }, { id: 'n', name: 'Notes', size: '12 KB', day: '9 Oct' }]
const COLS = [{ accessor: 'name' as const, header: 'Name' }, { accessor: 'size' as const, header: 'Size', align: 'end' as const }, { accessor: 'day' as const, header: 'Changed' }]
const ana = { name: 'Ana Beridze', email: 'ana@example.com' }
const WS = [{ value: 'a', name: 'Harbour Studio', detail: '12 members' }, { value: 'b', name: 'North Coast Architects', detail: 'Free plan' }, { value: 'c', name: 'Club' }]
const TABS = [{ value: 'mail', label: 'Mail', icon: <Glyph name="file" />, pinned: true }, { value: 'n', label: 'Trip notes', icon: <Glyph name="file" /> }, { value: 'b', label: 'Budget', unsaved: true }, { value: 'm', label: 'Map of the old town', loading: true }]
const TASKS = [{ value: 'd', label: 'Design', start: '2026-10-12', end: '2026-10-16', progress: 60 }, { value: 'b', label: 'Build the harbour site', start: '2026-10-19', end: '2026-10-30', after: 'd', tone: 'green' as const }, { value: 'l', label: 'Launch', start: '2026-11-02', milestone: true, after: 'b' }]
const PLACES = [{ id: 'a', lat: 41.71, lng: 44.79, label: 'Old Town', detail: 'Baths and balconies' }, { id: 'b', lat: 41.64, lng: 41.63, label: 'Batumi', detail: 'The sea' }, { id: 'c', lat: 42.27, lng: 42.7, label: 'Kutaisi' }]
export const SVG = ({ z, x, y }: { z: number; x: number; y: number }) => `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="256" height="256"><rect width="256" height="256" fill="${(x + y) % 2 ? '#dfe8d8' : '#d8e4ee'}"/><text x="90" y="130" font-size="20">${z}/${x}/${y}</text></svg>`)}`
const Dot = () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}><circle cx="12" cy="12" r="8" /></svg>
export const Share = ({ children, ...rest }: any) => <GlassShareSheet {...rest}><GlassShareSheetTrigger>Share</GlassShareSheetTrigger><GlassShareSheetContent title="Harbour walk" url="/walks/harbour" data-share=""><GlassShareSheetRow label="People">{['Ana Beridze', 'Kwame Mensah', 'Maximiliane Oberhuber', 'Li', 'Notes', 'Mail', 'Messages'].map((l) => <GlassShareSheetTarget key={l} label={l} onSelect={() => {}} />)}<GlassShareSheetMore /></GlassShareSheetRow><GlassShareSheetActions><GlassShareSheetCopy /><GlassShareSheetAction label="Print" icon={<Dot />} description="On A4" onSelect={() => {}} /></GlassShareSheetActions></GlassShareSheetContent></GlassShareSheet>
export const K: Record<string, (s?: S) => ReactNode> = {
  flow: () => <GlassFlowDiagram aria-label="An order" data={FLOW} nodes={[{ id: 'In stock?', description: 'The shelf knows.' }]} defaultActive="In stock?" />,
  flowh: () => <GlassFlowDiagram aria-label="An order" orientation="horizontal" data={FLOW} defaultActive="Send" />,
  user: (s) => <GlassUserMenu user={ana} size={s} details><GlassMenuItem>Settings</GlassMenuItem><GlassUserMenuAccounts value="a" accounts={[{ value: 'a', ...ana }, { value: 'b', name: 'Club' }]} /></GlassUserMenu>,
  tree: () => <GlassTreeTable aria-label="Files" columns={COLS} data={TREE} defaultExpanded={['p', 'k']} selectable defaultSelected={['f']} />,
  lang: (s) => <GlassLanguageSwitcher size={s} languages={['en', 'de', 'pt-BR', 'ka', 'ar']} defaultValue="pt-BR" />,
  draw: (s) => <GlassDrawingCanvas aria-label="Sketch" size={s} defaultValue={SAVED} />,
  work: (s) => <GlassWorkspaceSwitcher size={s} workspaces={WS} defaultValue="b" onAdd={() => {}} />,
  mason: () => <GlassMasonryGrid>{[1, 4, 2, 3, 1, 5].map((n, i) => <GlassPanel key={i} className="p-4"><b>Card {i}</b><p>{'Some words here. '.repeat(n)}</p></GlassPanel>)}</GlassMasonryGrid>,
  tabs: (s) => <GlassBrowserTabs aria-label="Files" size={s} defaultItems={TABS} defaultValue="m" onAdd={() => {}}>{TABS.map((t) => <GlassBrowserTabsPanel key={t.value} value={t.value} className="p-3">{t.label} here</GlassBrowserTabsPanel>)}</GlassBrowserTabs>,
  gantt: () => <GlassGanttChart aria-label="Plan" now="2026-10-21" defaultTasks={TASKS} defaultActive="b" />,
  map: () => <GlassMap tiles={SVG} aria-label="Georgia" attribution="© Drawn here" places={PLACES} defaultSelected="a" />,
  clock: (s) => <GlassFlipClock at="2026-10-16T21:47:08Z" timeZone="Asia/Tokyo" seconds hour12 size={s} label="Tokyo" />,
  sign: (s) => <GlassSignInButtons size={s === 'lg' ? 'lg' : 'md'} last="b" error="That did not work.">{['Continue with email', 'Continue with a passkey', 'Continue with work'].map((l, i) => <GlassSignInButton key={i} value={'abc'[i]} icon={<Dot />}>{l}</GlassSignInButton>)}</GlassSignInButtons>,
  signr: (s) => <GlassSignInButtons variant="glass" layout="row" size={s === 'lg' ? 'lg' : 'md'} last="b">{['Email', 'Passkey', 'Work'].map((l, i) => <GlassSignInButton key={i} value={'abc'[i]} icon={<Dot />}>{l}</GlassSignInButton>)}</GlassSignInButtons>,
  calc: (s) => <GlassCalculator size={s} defaultValue={1234567.891} />,
  share: () => <Share />,
}
const PART = [['flow', 'flowh', 'user', 'tree', 'lang', 'work'], ['draw', 'mason', 'tabs', 'gantt'], ['map', 'clock', 'sign', 'signr', 'calc', 'share']]
const Room = ({ w, part, sizes = ['sm', 'md', 'lg'] }: { w: number; part: number; sizes?: S[] }) => <main className="flex items-start gap-6 p-4">{sizes.map((s) => <div key={s} style={{ width: w }} className="flex shrink-0 flex-col gap-6">{PART[part].map((k) => <section key={k} data-k={`${k} ${s} ${w}`}>{K[k](s)}</section>)}</div>)}</main>
export const R160a = () => <Room w={160} part={0} />
export const R160b = () => <Room w={160} part={1} />
export const R160c = () => <Room w={160} part={2} />
export const R240a = () => <Room w={240} part={0} />
export const R240b = () => <Room w={240} part={1} />
export const R240c = () => <Room w={240} part={2} />
export const R300a = () => <Room w={300} part={0} />
export const R300b = () => <Room w={300} part={1} />
export const R300c = () => <Room w={300} part={2} />
export const R1600a = () => <Room w={1600} part={0} sizes={['md']} />
export const R1600b = () => <Room w={1600} part={1} sizes={['md']} />
export const R1600c = () => <Room w={1600} part={2} sizes={['md']} />

/** One component in one place: ?k=…&at=… */
const q = () => new URLSearchParams(location.search)
export const At = () => {
  const [k, at] = useMemo(() => [q().get('k')!, q().get('at')!], [])
  const c = K[k]('md'), [tab, setTab] = useState('one')
  const side = at.replace('sheet-', '') as 'left'
  if (at.startsWith('sheet-')) return <main className="p-4"><GlassSheet side={side}><GlassSheetTrigger>Open</GlassSheetTrigger><GlassSheetContent><GlassSheetTitle>Title</GlassSheetTitle><GlassSheetBody><div data-in="">{c}</div></GlassSheetBody></GlassSheetContent></GlassSheet></main>
  if (at === 'dialog') return <main className="p-4"><GlassDialog><GlassDialogTrigger>Open</GlassDialogTrigger><GlassDialogContent><GlassDialogTitle>Title</GlassDialogTitle><div data-in="">{c}</div></GlassDialogContent></GlassDialog></main>
  if (at === 'popover') return <main className="p-4"><GlassPopover><GlassPopoverTrigger>Open</GlassPopoverTrigger><GlassPopoverContent aria-label="Pop" className="w-80"><div data-in="">{c}</div></GlassPopoverContent></GlassPopover></main>
  if (at === 'tabs') return <main className="max-w-xl p-4"><GlassTabs aria-label="Views" options={[{ value: 'one', label: 'One' }, { value: 'two', label: 'Open' }]} value={tab} onValueChange={setTab} /><div hidden={tab !== 'two'} data-in="" className="mt-4">{c}</div></main>
  if (at === 'coll') return <main className="max-w-xl p-4"><GlassCollapsible><GlassCollapsibleTrigger>Open</GlassCollapsibleTrigger><GlassCollapsibleContent><div data-in="" className="p-3">{c}</div></GlassCollapsibleContent></GlassCollapsible></main>
  if (at === 'acc') return <main className="max-w-xl p-4"><GlassAccordion><GlassAccordionItem value="a"><GlassAccordionTrigger>Open</GlassAccordionTrigger><GlassAccordionContent><div data-in="">{c}</div></GlassAccordionContent></GlassAccordionItem></GlassAccordion></main>
  if (at === 'slide') return <main className="p-4"><GlassCarousel aria-label="Slides" className="max-w-lg"><GlassCarouselSlides><GlassCarouselItem><p>One</p></GlassCarouselItem><GlassCarouselItem><div data-in="" className="p-3">{c}</div></GlassCarouselItem></GlassCarouselSlides><GlassCarouselControls><GlassCarouselNext aria-label="Open" /></GlassCarouselControls></GlassCarousel></main>
  if (at === 'fixed') return <Fixed>{c}</Fixed>
  return <><GlassNavbar className="sticky top-0"><GlassNavbarBrand>Tide</GlassNavbarBrand><GlassNavbarActions>{['user', 'lang', 'work', 'share'].includes(k) ? c : <span>x</span>}</GlassNavbarActions></GlassNavbar><main id="main" className="p-4"><div data-in="">{c}</div><div className="h-[1500px]" /></main></>
}
const Fixed = ({ children }: { children: ReactNode }) => { const [on, set] = useState(false); return <main className="p-4"><GlassButton onClick={() => set(!on)}>Open</GlassButton><div className={`fixed inset-y-0 right-0 w-96 overflow-y-auto border-l bg-white p-4 dark:bg-black ${on ? '' : 'hidden'}`} data-in=""><div className="h-40" />{children}<div className="h-[900px]" /></div></main> }
