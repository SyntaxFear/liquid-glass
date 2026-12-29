import { useEffect, useMemo, useState, type ReactNode } from 'react'
import { GlassAccordion, GlassAccordionContent, GlassAccordionItem, GlassAccordionTrigger } from '@/components/liquid-glass/glass-accordion'
import { GlassAddressInput, type GlassAddress } from '@/components/liquid-glass/glass-address-input'
import { GlassBarcodeScanner } from '@/components/liquid-glass/glass-barcode-scanner'
import { GlassBrowserTabs, GlassBrowserTabsPanel, type GlassBrowserTab } from '@/components/liquid-glass/glass-browser-tabs'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassCard } from '@/components/liquid-glass/glass-card'
import { GlassCarousel, GlassCarouselControls, GlassCarouselItem, GlassCarouselSlides } from '@/components/liquid-glass/glass-carousel'
import { GlassCollapsible, GlassCollapsibleContent, GlassCollapsibleTrigger } from '@/components/liquid-glass/glass-collapsible'
import { GlassDialog, GlassDialogContent, GlassDialogTitle, GlassDialogTrigger } from '@/components/liquid-glass/glass-dialog'
import { GlassDownloadButton } from '@/components/liquid-glass/glass-download-button'
import { GlassDurationPicker } from '@/components/liquid-glass/glass-duration-picker'
import { GlassField, GlassFieldError, GlassFieldHint, GlassFieldLabel, GlassFieldset } from '@/components/liquid-glass/glass-field'
import { GlassForm, GlassFormMessage, GlassFormReset, GlassFormSubmit } from '@/components/liquid-glass/glass-form'
import { GlassHeatmap, GlassHeatmapDays } from '@/components/liquid-glass/glass-heatmap'
import { GlassHoldButton } from '@/components/liquid-glass/glass-hold-button'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import { GlassMaskedInput } from '@/components/liquid-glass/glass-masked-input'
import { GlassMasonryGrid } from '@/components/liquid-glass/glass-masonry-grid'
import { GlassNavbar, GlassNavbarBrand } from '@/components/liquid-glass/glass-navbar'
import { GlassPageHeader } from '@/components/liquid-glass/glass-page-header'
import { GlassPanel } from '@/components/liquid-glass/glass-panel'
import { GlassPdfViewer, type GlassPdfDocument } from '@/components/liquid-glass/glass-pdf-viewer'
import { GlassPopover, GlassPopoverContent, GlassPopoverTitle, GlassPopoverTrigger } from '@/components/liquid-glass/glass-popover'
import { GlassPricingTable } from '@/components/liquid-glass/glass-pricing-table'
import { GlassResizableHandle, GlassResizablePanel, GlassResizablePanels } from '@/components/liquid-glass/glass-resizable-panels'
import { GlassSankeyChart } from '@/components/liquid-glass/glass-sankey-chart'
import { GlassScrollArea } from '@/components/liquid-glass/glass-scroll-area'
import { GlassScrollProgress } from '@/components/liquid-glass/glass-scroll-progress'
import { GlassSheet, GlassSheetBody, GlassSheetContent, GlassSheetTitle, GlassSheetTrigger } from '@/components/liquid-glass/glass-sheet'
import { GlassShoppingCart, type GlassShoppingCartItem } from '@/components/liquid-glass/glass-shopping-cart'
import { GlassSortableList } from '@/components/liquid-glass/glass-sortable-list'
import { GlassStopwatch } from '@/components/liquid-glass/glass-stopwatch'
import { GlassTable, GlassTableBody, GlassTableCell, GlassTableHead, GlassTableHeader, GlassTableRow } from '@/components/liquid-glass/glass-table'
import { GlassTabs } from '@/components/liquid-glass/glass-tabs'
import { GlassToaster, toast } from '@/components/liquid-glass/glass-toast'

const q = (k: string) => (typeof location === 'undefined' ? null : new URLSearchParams(location.search).get(k))
const say = (name: string, what: unknown) => void ((window as any).log ??= []).push([name, what])
const wait = (ms: number) => new Promise((r) => setTimeout(r, ms))

export const paper = (pages: number): GlassPdfDocument => ({
  numPages: pages,
  getPage: async (number) => ({
    getViewport: ({ scale }) => ({ width: 420 * scale, height: 595 * scale, transform: [scale, 0, 0, -scale, 0, 595 * scale] }),
    render: ({ canvas, viewport }: { canvas: HTMLCanvasElement; viewport: { width: number } }) => {
      const g = canvas.getContext('2d')!
      g.fillStyle = '#fff'; g.fillRect(0, 0, canvas.width, canvas.height); g.scale(viewport.width / 420, viewport.width / 420); g.fillStyle = '#1c1d20'; g.font = '20px sans-serif'; g.fillText(`Sheet ${number}`, 40, 60)
      return { promise: wait(10), cancel: () => {} }
    },
    getTextContent: async () => ({ items: [`Sheet ${number}`, 'The harbour'].map((str, i) => ({ str, transform: [20, 0, 0, 20, 40, 535 - i * 30], width: str.length * 11, fontName: 'a', hasEOL: true, dir: 'ltr' })), styles: { a: { ascent: 0.9 } } }),
    getAnnotations: async () => [],
  }),
  getPageIndex: async (ref: any) => ref.num - 1,
  loadingTask: { destroy: () => {} },
}) as unknown as GlassPdfDocument
const openIt = async () => (await wait(20), paper(9))
const reader = { detect: async () => ((window as any).codes ?? []).map((rawValue: string) => ({ rawValue, format: 'qr_code', boundingBox: { x: 200, y: 160, width: 120, height: 120 } })) }

/** All the page knows, above all of it: whatever a part tells is kept here, so that all is drawn anew. */
const first = {
  address: { country: 'US' } as Partial<GlassAddress>, plan: 'solo', period: 'month', page: 1,
  cart: [{ id: 'pack', title: 'Ridge backpack', price: 84 }, { id: 'mug', title: 'Tin mug', price: 12, quantity: 2 }, { id: 'rope', title: 'Rope', price: 30 }] as GlassShoppingCartItem[],
  cell: null as any, day: null as any, flow: null as any, scan: false, code: '', length: null as number | null, gone: 0, got: 0, tax: '', tabs: [{ value: 'a', label: 'Trip notes' }, { value: 'b', label: 'Budget' }, { value: 'c', label: 'Photos' }, { value: 'd', label: 'Letters' }] as GlassBrowserTab[], tab: 'a' as string | null, laps: [] as number[], runs: false, cards: ['One', 'Two', 'Three', 'Four', 'Five', 'Six'],
}
type S = typeof first
type P = { s: S; put: (what: Partial<S> | ((s: S) => Partial<S>)) => void }

const find = async (query: string) => (await wait(60), [{ value: '1', label: `${query} Market Street`, description: 'San Francisco, CA 94104', address: { line1: '548 Market Street', city: 'San Francisco', region: 'CA', postalCode: '94104' } }, { value: '2', label: `${query} Mission Street`, address: { line1: '9 Mission Street', city: 'Oakland', region: 'CA', postalCode: '94601' } }])
const plans = [{ value: 'solo', title: 'Solo', price: 0, features: ['1 seat', '3 notebooks'] }, { value: 'team', title: 'Team', price: { month: 15, year: 12 }, highlighted: true, features: ['10 seats'] }, { value: 'studio', title: 'Studio', price: { month: 45, year: 36 }, features: ['50 seats'] }]
export const PARTS: Record<string, (p: P) => ReactNode> = {
  'address-input': ({ s, put }) => <GlassAddressInput legend="Ship to" name="ship" autoComplete="shipping" required value={s.address} onValueChange={(address) => (say('address', address), put({ address }))} loadOptions={find} />,
  'pricing-table': ({ s, put }) => <GlassPricingTable plans={plans} periods={[{ value: 'month', label: 'Monthly' }, { value: 'year', label: 'Yearly' }]} period={s.period} onPeriodChange={(period) => (say('period', period), put({ period }))} currentPlan={s.plan} onChoose={async (plan) => (await wait(300), say('plan', plan), put({ plan }))} compare={[{ label: 'Seats', values: { solo: 1, team: 10, studio: 50 } }]} />,
  'pdf-viewer': ({ s, put }) => <GlassPdfViewer src="a" load={openIt} page={s.page} onPageChange={(page) => (say('page', page), put({ page }))} aria-label="The guide" className="h-96" />,
  'shopping-cart': ({ s, put }) => <GlassShoppingCart items={s.cart} onQuantityChange={(id, quantity) => (say('quantity', [id, quantity]), put((s) => ({ cart: s.cart.map((one) => (one.id === id ? { ...one, quantity } : one)) })))} onRemove={async (id) => (await wait(100), say('remove', id), put((s) => ({ cart: s.cart.filter((one) => one.id !== id) })))} onCheckout={async () => (await wait(300), say('paid', 1))} />,
  heatmap: ({ s, put }) => <><GlassHeatmap aria-label="Guests" rows={['Mon', 'Tue', 'Wed']} columns={['8', '9', '10', '11', '12', '13', '14', '15']} data={[[1, 2, 3, 4, 5, 6, 7, 8], [3, 4, 0, null, 6, 2, 1, 9], [2, 2, 5, 5, 3, 3, 8, 1]]} active={s.cell} onActiveChange={(cell) => (say('cell', cell), put({ cell }))} />
    <GlassHeatmapDays aria-label="Days" className="mt-4" from="2026-01-01" to="2026-12-28" missing={0} data={[{ date: '2026-02-03', value: 4 }, { date: '2026-12-10', value: 8 }]} active={s.day} onActiveChange={(day) => (say('day', day), put({ day }))} /></>,
  'barcode-scanner': ({ s, put }) => <GlassBarcodeScanner detector={reader as any} active={s.scan} onActiveChange={(scan) => (say('scan', scan), put({ scan }))} onScan={({ value }) => (say('code', value), put({ code: value }))} onProblem={(what) => say('problem', what)} />,
  'masonry-grid': ({ s, put }) => <GlassMasonryGrid columnWidth={120}>{s.cards.map((card, i) => <GlassPanel key={card} className="p-3" ><button type="button" style={{ height: 40 + card.length * 14 }} onClick={() => (say('card', card), put((s) => ({ cards: [card, ...s.cards.filter((one) => one !== card)] })))}>{card}</button></GlassPanel>)}</GlassMasonryGrid>,
  'scroll-progress': () => <><GlassScrollProgress className="absolute" /><p style={{ height: 300 }}>A text that is long. <button type="button">In it</button></p></>,
  'duration-picker': ({ s, put }) => <GlassField name="length"><GlassFieldLabel>Length</GlassFieldLabel><GlassDurationPicker required value={s.length} onValueChange={(length) => (say('length', length), put({ length }))} className="w-full" /><GlassFieldHint>How long it takes.</GlassFieldHint><GlassFieldError match="valueMissing">Say how long.</GlassFieldError><GlassFieldError /></GlassField>,
  'hold-button': ({ s, put }) => <GlassHoldButton duration={300} resetAfter={600} successLabel="Deleted" onConfirm={async () => (await wait(100), say('held', 1), put((s) => ({ gone: s.gone + 1 })))}>Hold to delete</GlassHoldButton>,
  'sankey-chart': ({ s, put }) => <GlassSankeyChart aria-label="Money" data={[{ from: 'Wages', to: 'Budget', value: 4000 }, { from: 'Shop', to: 'Budget', value: 900 }, { from: 'Budget', to: 'Rent', value: 1600 }, { from: 'Budget', to: 'Food', value: 800 }, { from: 'Budget', to: 'Saved', value: 2500 }]} active={s.flow} onActiveChange={(flow) => (say('flow', flow), put({ flow }))} />,
  'download-button': ({ s, put }) => <GlassDownloadButton filename="log.txt" onDownload={async ({ progress }) => { for (let i = 0; i <= 4; i++) { progress(i / 4); await wait(120) } return new Blob(['x']) }} onDownloaded={() => (say('got', 1), put((s) => ({ got: s.got + 1 })))} />,
  'masked-input': ({ s, put }) => <GlassField name="tax"><GlassFieldLabel>Tax number</GlassFieldLabel><GlassMaskedInput required mask="##-#######" value={s.tax} onValueChange={(tax) => (say('tax', tax), put({ tax }))} className="w-full" /><GlassFieldHint>Nine digits.</GlassFieldHint><GlassFieldError match="valueMissing">Enter it.</GlassFieldError><GlassFieldError match="customError">Nine digits.</GlassFieldError><GlassFieldError /></GlassField>,
  'browser-tabs': ({ s, put }) => <GlassBrowserTabs aria-label="Open files" items={s.tabs} onItemsChange={(tabs) => (say('tabs', tabs.map((t) => t.value).join()), put({ tabs }))} value={s.tab} onValueChange={(tab) => (say('tab', tab), put({ tab }))} onAdd={() => { const value = `n${s.tabs.length}`; put((s) => ({ tabs: [...s.tabs, { value, label: `New ${s.tabs.length}` }], tab: value })) }}>{s.tabs.map((t) => <GlassBrowserTabsPanel key={t.value} value={t.value} className="p-3">{t.label}: <button type="button">In {t.label}</button></GlassBrowserTabsPanel>)}</GlassBrowserTabs>,
  stopwatch: ({ s, put }) => <GlassStopwatch running={s.runs} onRunningChange={(runs) => (say('runs', runs), put({ runs }))} laps={s.laps} onLapsChange={(laps) => (say('laps', laps.length), put({ laps }))} onReset={() => say('reset', 1)} className="w-full" />,
}

const Before = () => <GlassInput aria-label="Before" className="w-full" clearable={false} />
const After = () => <GlassInput aria-label="After" className="w-full" clearable={false} />
const Long = ({ n = 12 }: { n?: number }) => <>{Array.from({ length: n }, (_, i) => <p key={i} className="py-2">Line {i}</p>)}</>
const Body = ({ children }: { children: ReactNode }) => <div className="flex flex-col gap-4"><Before /><div data-part="" className="relative min-w-0">{children}</div><After /></div>

const FRAMES: Record<string, (p: { children: ReactNode }) => ReactNode> = {
  Page: ({ children }) => <div className="p-4"><Body>{children}</Body></div>,
  Form: ({ children }) => {
    const [off, setOff] = useState(false)
    const [sent, setSent] = useState('')
    return <div className="p-4"><GlassForm onSubmit={async (values: Record<string, unknown>) => { say('sent', values); setSent(JSON.stringify(values)); setOff(true); await wait(300); setOff(false); const wrong = (window as any).wrong; if (wrong) return wrong }}>
      <GlassFieldset disabled={off} className="flex flex-col gap-4"><Before /><div data-part="" className="relative min-w-0">{children}</div><After /></GlassFieldset>
      <div className="flex gap-3"><GlassFormMessage sent="Saved." /><GlassFormReset>Reset</GlassFormReset><GlassFormSubmit>Save</GlassFormSubmit></div></GlassForm></div>
  },
  Bar: ({ children }) => <><GlassNavbar><GlassNavbarBrand href="#x">Wayfare</GlassNavbarBrand></GlassNavbar><div className="p-4"><Long n={20} /><Body>{children}</Body><Long n={20} /></div></>,
  Header: ({ children }) => <div className="p-4"><GlassPageHeader sticky title="Settings" actions={<GlassButton>Save</GlassButton>} /><Long n={20} /><Body>{children}</Body><Long n={20} /></div>,
  Sheet: ({ children }) => <div className="p-4"><GlassSheet side="right"><GlassSheetTrigger>Open</GlassSheetTrigger><GlassSheetContent><GlassSheetTitle>Title</GlassSheetTitle><GlassSheetBody><Long n={8} /><Body>{children}</Body><Long n={8} /></GlassSheetBody></GlassSheetContent></GlassSheet></div>,
  Drawer: ({ children }) => <div className="p-4"><GlassSheet><GlassSheetTrigger>Open</GlassSheetTrigger><GlassSheetContent><GlassSheetTitle>Title</GlassSheetTitle><GlassSheetBody><Body>{children}</Body></GlassSheetBody></GlassSheetContent></GlassSheet></div>,
  Dialog: ({ children }) => <div className="p-4"><GlassDialog><GlassDialogTrigger>Open</GlassDialogTrigger><GlassDialogContent><GlassDialogTitle>Title</GlassDialogTitle><Body>{children}</Body></GlassDialogContent></GlassDialog></div>,
  DialogBody: ({ children }) => <div className="p-4"><GlassDialog><GlassDialogTrigger>Open</GlassDialogTrigger><GlassDialogContent><GlassDialogTitle>Title</GlassDialogTitle><GlassScrollArea className="max-h-[60dvh]"><div className="p-2"><Body>{children}</Body></div></GlassScrollArea></GlassDialogContent></GlassDialog></div>,
  Popover: ({ children }) => <div className="flex justify-center p-4"><GlassPopover><GlassPopoverTrigger>Open</GlassPopoverTrigger><GlassPopoverContent className="w-96"><GlassPopoverTitle>Title</GlassPopoverTitle><Body>{children}</Body></GlassPopoverContent></GlassPopover></div>,
  Tab: ({ children }) => { const [at, set] = useState('a'); return <div className="flex flex-col gap-3 p-4"><GlassTabs aria-label="Parts" options={[{ value: 'a', label: 'First' }, { value: 'b', label: 'Second' }]} value={at} onValueChange={set} /><div hidden={at !== 'a'}><Body>{children}</Body></div><p hidden={at !== 'b'}>Second</p></div> },
  Accordion: ({ children }) => <div className="p-4"><GlassAccordion defaultValue={['a']}><GlassAccordionItem value="a"><GlassAccordionTrigger>Fold</GlassAccordionTrigger><GlassAccordionContent><Body>{children}</Body></GlassAccordionContent></GlassAccordionItem></GlassAccordion></div>,
  Collapsible: ({ children }) => <div className="p-4"><GlassPanel className="p-3"><GlassCollapsible defaultOpen><GlassCollapsibleTrigger>Fold</GlassCollapsibleTrigger><GlassCollapsibleContent><Body>{children}</Body></GlassCollapsibleContent></GlassCollapsible></GlassPanel></div>,
  Carousel: ({ children }) => <div className="p-4"><GlassCarousel aria-label="Steps" slideSize="min(80cqw, 480px)"><GlassCarouselSlides><GlassCarouselItem><GlassPanel className="p-4"><Body>{children}</Body></GlassPanel></GlassCarouselItem><GlassCarouselItem><GlassPanel className="p-4">Two</GlassPanel></GlassCarouselItem><GlassCarouselItem><GlassPanel className="p-4">Three</GlassPanel></GlassCarouselItem></GlassCarouselSlides><GlassCarouselControls /></GlassCarousel></div>,
  Panels: ({ children }) => <div className="p-4"><GlassResizablePanels className="h-[640px]"><GlassResizablePanel defaultSize={60}><div className="h-full overflow-auto p-3"><Body>{children}</Body></div></GlassResizablePanel><GlassResizableHandle /><GlassResizablePanel defaultSize={40}><p className="p-3">Beside</p></GlassResizablePanel></GlassResizablePanels></div>,
  Area: ({ children }) => <div className="p-4"><GlassScrollArea className="h-80"><div className="p-2"><Long n={6} /><Body>{children}</Body><Long n={12} /></div></GlassScrollArea></div>,
  Table: ({ children }) => <div className="p-4"><GlassTable><GlassTableHeader><GlassTableRow><GlassTableHead>What</GlassTableHead><GlassTableHead>It</GlassTableHead></GlassTableRow></GlassTableHeader><GlassTableBody><GlassTableRow><GlassTableCell>One</GlassTableCell><GlassTableCell><div className="w-80"><Body>{children}</Body></div></GlassTableCell></GlassTableRow></GlassTableBody></GlassTable></div>,
  Sortable: ({ children }) => { const [items, set] = useState([{ value: 'x', label: 'It' }, { value: 'y', label: 'Other' }]); return <div className="p-4"><GlassSortableList aria-label="Rows" items={items} onItemsChange={(next) => (say('sorted', next.map((one) => one.value).join()), set(next))} renderItem={(one) => (one.value === 'x' ? <div className="min-w-0 flex-1"><Body>{children}</Body></div> : <span>Other</span>)} /></div> },
  Link: ({ children }) => <div className="bg-[#0a84ff] p-6"><GlassCard className="relative p-5"><a href="#card" onClick={(e) => (e.preventDefault(), say('card-link', 1))} className="absolute inset-0" aria-label="The card" /><div className="pointer-events-none *:pointer-events-auto"><Body>{children}</Body></div></GlassCard></div>,
}


export const Scene = () => {
  const [part, frame, answer] = [q('part') ?? 'masked-input', q('frame') ?? 'Page', q('answer') ?? 'keep']
  const [s, set] = useState(first)
  const [turn, setTurn] = useState(0)
  const put: P['put'] = (what) => {
    set((now) => ({ ...now, ...(typeof what === 'function' ? what(now) : what) }))
    if (answer === 'toast') toast("Kept")
    if (answer === 'url') history.replaceState(null, '', `${location.search}#${Math.random().toString(36).slice(2, 6)}`)
    if (answer === 'key') setTurn((n) => n + 1)
    if (answer === 'lang') document.documentElement.lang = document.documentElement.lang === 'en' ? 'de' : 'en'
  }
  useEffect(() => { document.documentElement.classList.add('scroll-pt-20') }, [])
  ;(window as any).state = s
  const Frame = useMemo(() => FRAMES[frame], [frame])
  return <div className="text-neutral-900 dark:text-white"><Frame><div key={turn}>{PARTS[part]({ s, put })}</div></Frame><GlassToaster /></div>
}
