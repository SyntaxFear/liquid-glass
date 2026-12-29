import { useRef, useState, type ReactNode } from 'react'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassAccordion, GlassAccordionContent, GlassAccordionItem, GlassAccordionTrigger } from '@/components/liquid-glass/glass-accordion'
import { GlassCollapsible, GlassCollapsibleContent, GlassCollapsibleTrigger } from '@/components/liquid-glass/glass-collapsible'
import { GlassField, GlassFieldError, GlassFieldHint, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { GlassForm, GlassFormMessage, GlassFormReset, GlassFormSubmit } from '@/components/liquid-glass/glass-form'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import { GlassNavbar, GlassNavbarBrand } from '@/components/liquid-glass/glass-navbar'
import { GlassPanel } from '@/components/liquid-glass/glass-panel'
import { GlassPopover, GlassPopoverContent, GlassPopoverTitle, GlassPopoverTrigger } from '@/components/liquid-glass/glass-popover'
import { GlassDialog, GlassDialogContent, GlassDialogTitle, GlassDialogTrigger } from '@/components/liquid-glass/glass-dialog'
import { GlassSheet, GlassSheetBody, GlassSheetContent, GlassSheetTitle, GlassSheetTrigger } from '@/components/liquid-glass/glass-sheet'
import { GlassCarousel, GlassCarouselControls, GlassCarouselItem, GlassCarouselSlides } from '@/components/liquid-glass/glass-carousel'
import { GlassResizableHandle, GlassResizablePanel, GlassResizablePanels } from '@/components/liquid-glass/glass-resizable-panels'
import { GlassScrollArea } from '@/components/liquid-glass/glass-scroll-area'
import { GlassTable, GlassTableBody, GlassTableCell, GlassTableHead, GlassTableHeader, GlassTableRow } from '@/components/liquid-glass/glass-table'
import { GlassResultPage, GlassResultPageAction } from '@/components/liquid-glass/glass-result-page'
import { GlassGauge } from '@/components/liquid-glass/glass-gauge'
import { GlassCallAction, GlassCallControl, GlassCallControls } from '@/components/liquid-glass/glass-call-controls'
import { GlassFooter, GlassFooterBrand, GlassFooterEnd, GlassFooterGroup, GlassFooterLink, GlassFooterLinks } from '@/components/liquid-glass/glass-footer'
import { GlassLyrics } from '@/components/liquid-glass/glass-lyrics'
import { GlassViewer360 } from '@/components/liquid-glass/glass-viewer-360'
import { GlassCandlestickChart } from '@/components/liquid-glass/glass-candlestick-chart'
import { GlassNumberKeypad } from '@/components/liquid-glass/glass-number-keypad'
import { GlassTreemap } from '@/components/liquid-glass/glass-treemap'
import { GlassActivityFeed } from '@/components/liquid-glass/glass-activity-feed'
import { GlassBattery } from '@/components/liquid-glass/glass-battery'
import { GlassMonthPicker } from '@/components/liquid-glass/glass-month-picker'
import { GlassControlCenter, GlassControlGroup, GlassControlSlider, GlassControlToggle } from '@/components/liquid-glass/glass-control-center'
import { GlassCodeEditor } from '@/components/liquid-glass/glass-code-editor'
type P = { children: ReactNode }
const w = window as any
w.log = []
const log = (...a: any[]) => w.log.push(a)
const Icon = () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><circle cx="12" cy="12" r="8" /></svg>
const Before = () => <GlassButton data-before="">Before</GlassButton>
const After = () => <GlassButton data-after="" onClick={() => log('after')}>After</GlassButton>
const Around = ({ children }: P) => <div className="flex flex-col items-start gap-4"><Before /><div data-part="" className="w-full min-w-0">{children}</div><After /></div>
const Lorem = ({ n = 12 }) => <>{Array.from({ length: n }, (_, i) => <p key={i} className="py-1">Every stop, and the first tram of the day, number {i}.</p>)}</>

const Form = ({ children }: P) => { const [bad, setBad] = useState(true); return <main className="p-4"><GlassForm className="max-w-lg" onSubmit={async (values: any) => { log('sent', values); if (bad) { setBad(false); return { part: 'The server says no.' } } }}>
  <GlassField name="first"><GlassFieldLabel>First</GlassFieldLabel><GlassInput defaultValue="a" className="w-full" data-before="" /></GlassField>
  <GlassField name="part"><GlassFieldLabel>The part</GlassFieldLabel><div data-part="">{children}</div><GlassFieldHint>A hint.</GlassFieldHint><GlassFieldError match="valueMissing">It is missing.</GlassFieldError><GlassFieldError /></GlassField>
  <GlassField name="last"><GlassFieldLabel>Last</GlassFieldLabel><GlassInput defaultValue="z" className="w-full" data-after="" /></GlassField>
  <div className="flex gap-3"><GlassFormMessage /><GlassFormReset /><GlassFormSubmit>Send</GlassFormSubmit></div></GlassForm></main> }
const Bar = ({ children }: P) => <><style>{'html{scroll-padding-top:5rem!important}'}</style><GlassNavbar><GlassNavbarBrand href="#">Harbour</GlassNavbarBrand></GlassNavbar><main className="p-4"><Lorem n={20} /><Around>{children}</Around><Lorem n={40} /></main></>
const Side = ({ children }: P) => <main className="p-4"><GlassSheet side={innerWidth < 500 ? 'bottom' : 'right'}><GlassSheetTrigger data-open="">Open</GlassSheetTrigger><GlassSheetContent><GlassSheetTitle>Sheet</GlassSheetTitle><GlassSheetBody data-body=""><Lorem n={8} /><Around>{children}</Around><Lorem n={16} /></GlassSheetBody></GlassSheetContent></GlassSheet></main>
const Dlg = ({ children }: P) => <main className="p-4"><GlassDialog><GlassDialogTrigger data-open="">Open</GlassDialogTrigger><GlassDialogContent><GlassDialogTitle>Dialog</GlassDialogTitle><Around>{children}</Around></GlassDialogContent></GlassDialog></main>
const Fold = ({ children }: P) => <main className="p-4"><GlassPanel className="max-w-lg p-2"><GlassCollapsible><GlassCollapsibleTrigger data-open="">Open</GlassCollapsibleTrigger><GlassCollapsibleContent><Around>{children}</Around></GlassCollapsibleContent></GlassCollapsible></GlassPanel></main>
const Item = ({ children }: P) => <main className="p-4"><GlassAccordion className="max-w-lg"><GlassAccordionItem value="a"><GlassAccordionTrigger data-open="">Open</GlassAccordionTrigger><GlassAccordionContent><Around>{children}</Around></GlassAccordionContent></GlassAccordionItem><GlassAccordionItem value="b"><GlassAccordionTrigger>Other</GlassAccordionTrigger><GlassAccordionContent>Other</GlassAccordionContent></GlassAccordionItem></GlassAccordion></main>
const Pop = ({ children }: P) => <main className="p-4"><GlassPopover><GlassPopoverTrigger data-open="">Open</GlassPopoverTrigger><GlassPopoverContent className="w-[min(22rem,calc(100vw-2rem))]"><GlassPopoverTitle>Popover</GlassPopoverTitle><Around>{children}</Around></GlassPopoverContent></GlassPopover></main>
const Slides = ({ children }: P) => <main className="p-4"><GlassCarousel aria-label="Slides" slideSize="20rem"><GlassCarouselSlides><GlassCarouselItem><div className="p-4"><Around>{children}</Around></div></GlassCarouselItem><GlassCarouselItem><div className="h-60">Two</div></GlassCarouselItem><GlassCarouselItem><div className="h-60">Three</div></GlassCarouselItem></GlassCarouselSlides><GlassCarouselControls /></GlassCarousel></main>
const Split = ({ children }: P) => <main className="p-4"><GlassPanel className="h-[34rem] w-full max-w-3xl"><GlassResizablePanels><GlassResizablePanel defaultSize={60} minSize={30}><GlassScrollArea aria-label="Left" className="h-full" contentClassName="p-4"><Around>{children}</Around><Lorem n={10} /></GlassScrollArea></GlassResizablePanel><GlassResizableHandle label="Resize" /><GlassResizablePanel minSize={20}><p className="p-4">Right</p></GlassResizablePanel></GlassResizablePanels></GlassPanel></main>
const Box = ({ children }: P) => <main className="p-4"><GlassPanel className="max-w-lg"><GlassScrollArea aria-label="Box" className="h-96" contentClassName="p-4"><Lorem n={6} /><Around>{children}</Around><Lorem n={20} /></GlassScrollArea></GlassPanel></main>
const Cell = ({ children }: P) => <main className="p-4"><GlassTable stickyHeader className="max-h-[34rem] max-w-3xl" aria-label="Rows"><GlassTableHeader><GlassTableRow><GlassTableHead>Name</GlassTableHead><GlassTableHead>What</GlassTableHead></GlassTableRow></GlassTableHeader><GlassTableBody>{['a', 'b', 'c'].map((r) => <GlassTableRow key={r}><GlassTableCell>{r}</GlassTableCell><GlassTableCell>{r === 'b' ? <div className="w-80"><Around>{children}</Around></div> : r}</GlassTableCell></GlassTableRow>)}</GlassTableBody></GlassTable></main>

const Result = () => { const [kind, setKind] = useState<any>('error'); return <GlassResultPage size="md" kind={kind} title={kind === 'done' ? 'Paid' : 'Refused'} actions={<><GlassResultPageAction type="button" onClick={() => { log('again'); setKind('pending'); setTimeout(() => setKind('done'), 400) }}>Try again</GlassResultPageAction><GlassResultPageAction variant="quiet" asChild><a href="#x">Close</a></GlassResultPageAction></>}>Nothing was paid.</GlassResultPage> }
const Gauge = () => { const [v, set] = useState(20); w.set = set; return <GlassGauge label="Load" value={v} zones={[{ from: 0, label: 'Normal' }, { from: 60, label: 'Hot', tone: 'red' }]} showRange /> }
const Calls = () => { const [m, setM] = useState(false); return <GlassCallControls startedAt={1e12}><GlassCallControl kind="microphone" pressed={m} onPressedChange={(v) => { log('mute', v); setM(v) }} /><GlassCallControl kind="camera" /><GlassCallAction kind="leave" onAction={() => { log('leave') }} /></GlassCallControls> }
const Foot = () => <GlassFooter><GlassFooterBrand href="#h">Harbour House</GlassFooterBrand><GlassFooterLinks><GlassFooterGroup title="Stay"><GlassFooterLink href="#rooms">Rooms</GlassFooterLink><GlassFooterLink href="#br">Breakfast</GlassFooterLink></GlassFooterGroup><GlassFooterGroup title="Around"><GlassFooterLink href="#port">The old port</GlassFooterLink></GlassFooterGroup></GlassFooterLinks><GlassFooterEnd>© 2026<GlassFooterLink href="#legal">Legal</GlassFooterLink></GlassFooterEnd></GlassFooter>
const LINES = Array.from({ length: 30 }, (_, i) => ({ time: i * 3, text: `Line number ${i} of the song` }))
const Words = () => { const [t, setT] = useState(31); w.set = setT; return <GlassLyrics value={t} onValueChange={(v) => { log('line', v); setT(v) }} lines={LINES} className="h-64" /> }
const shot = (i: number) => `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="300" height="300"><rect width="300" height="300" fill="#eee"/><circle cx="${150 + 100 * Math.sin(i / 24 * 6.283)}" cy="150" r="40" fill="#1f5f7a"/></svg>`)}`
const SHOTS = Array.from({ length: 24 }, (_, i) => shot(i))
const Turn = () => { const [a, setA] = useState(0); w.angle = a; return <GlassViewer360 alt="A chair" images={SHOTS} value={a} onValueChange={(v) => { log('turn', v); setA(v) }} onValueCommit={(v) => log('commit', v)} className="max-w-56" /> }
const TR = Array.from({ length: 24 }, (_, i) => ({ day: new Date(Date.UTC(2026, 8, 1 + i)).toISOString().slice(0, 10), open: 80 + (i * 7) % 11, high: 95, low: 74, close: 80 + (i * 5) % 13 }))
const Candles = () => { const [at, setAt] = useState<number | null>(null); return <><GlassCandlestickChart aria-label="Price" data={TR.map((r) => ({ ...r }))} x="day" active={at} onActiveChange={(v) => { log('candle', v); setAt(v) }} /><p data-read="">{at === null ? 'none' : TR[at].day}</p></> }
const Pad = () => { const [v, setV] = useState(''); return <><output data-read="">{v}</output><GlassNumberKeypad required maxLength={4} value={v} onValueChange={(n) => { log('pad', n); setV(n) }} onComplete={(n) => log('complete', n)} /></> }
const Tree = () => { const [at, setAt] = useState<number | null>(null); return <><GlassTreemap aria-label="Spent" data={[{ label: 'Rent', value: 1150 }, { label: 'Food', value: 420 }, { label: 'Trains', value: 180 }, { label: 'Books', value: 52 }]} active={at} onActiveChange={(v) => { log('tile', v); setAt(v) }} /><p data-read="">{at}</p></> }
const Feed = () => { const [items, set] = useState(() => Array.from({ length: 6 }, (_, i) => ({ id: `${i}`, people: ['Ana', 'Ben', 'Cy', 'Dee', 'Eve'].slice(0, i === 1 ? 5 : 1).map((name) => ({ name, href: '#' + name })), action: 'fed the otters', time: Date.UTC(2026, 11, 28 - i) }))); w.more = () => set((a) => [{ ...a[0], id: 'n' + a.length }, ...a]); return <GlassActivityFeed aria-label="Activity" hold items={items} onLoadMore={async () => { await new Promise((r) => setTimeout(r, 200)); set((a) => [...a, { ...a[0], id: 'o' + a.length, time: Date.UTC(2026, 10, 1) }]) }} /> }
const Charge = () => { const [v, set] = useState(30); w.set = set; return <div className="flex flex-col gap-3"><GlassBattery value={v} label="Phone" /><GlassBattery size="lg" value={v} charging label="Case" /></div> }
const Month = () => { const [m, setM] = useState<string | null>(null); return <GlassMonthPicker required className="w-full" today="2026-10-16" value={m} onValueChange={(v) => { log('month', v); setM(v) }} /> }
const Center = () => { const [v, setV] = useState(40); const [on, setOn] = useState(false); return <GlassControlCenter aria-label="Home" className="w-full"><GlassControlGroup label="Net"><GlassControlToggle label="Wi-Fi" icon={<Icon />} defaultPressed /><GlassControlToggle label="Blue" icon={<Icon />} /></GlassControlGroup><GlassControlSlider label="Light" icon={<Icon />} value={v} onValueChange={(n) => { log('light', n); setV(n) }} onValueCommit={(n) => log('lit', n)} /><GlassControlToggle label="Night" icon={<Icon />} pressed={on} onPressedChange={(p) => { log('night', p); setOn(p) }} /></GlassControlCenter> }
const Code = () => { const [t, setT] = useState('{\n  "a": 1,\n  "b": 2\n}'); w.text = t; return <GlassCodeEditor title="a.json" lang="json" required value={t} onValueChange={(v) => { log('code', v); setT(v) }} problems={t.includes('"b"') ? [] : [{ line: 2, message: 'b is gone' }]} /> }
