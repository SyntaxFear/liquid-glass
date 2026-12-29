// Any part in any frame of the kit: ?part=…&f=… (put into the address by `lang`)
import { useEffect, useState, type ReactNode } from 'react'
import { GlassAccordion, GlassAccordionContent, GlassAccordionItem, GlassAccordionList, GlassAccordionTrigger } from '@/components/liquid-glass/glass-accordion'
import { GlassAppSwitcher } from '@/components/liquid-glass/glass-app-switcher'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassCard } from '@/components/liquid-glass/glass-card'
import { GlassCarousel, GlassCarouselControls, GlassCarouselItem, GlassCarouselSlides } from '@/components/liquid-glass/glass-carousel'
import { GlassCollapsible, GlassCollapsibleContent, GlassCollapsibleTrigger } from '@/components/liquid-glass/glass-collapsible'
import { GlassConfetti } from '@/components/liquid-glass/glass-confetti'
import { GlassDialog, GlassDialogContent, GlassDialogTitle, GlassDialogTrigger } from '@/components/liquid-glass/glass-dialog'
import { GlassField, GlassFieldError, GlassFieldHint, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { GlassForm, GlassFormMessage, GlassFormSubmit } from '@/components/liquid-glass/glass-form'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import { GlassJsonViewer } from '@/components/liquid-glass/glass-json-viewer'
import { GlassLanguageSwitcher } from '@/components/liquid-glass/glass-language-switcher'
import { GlassLockScreen } from '@/components/liquid-glass/glass-lock-screen'
import { GlassMenuItem, GlassMenuSeparator } from '@/components/liquid-glass/glass-menu'
import { GlassNavbar, GlassNavbarActions, GlassNavbarBrand } from '@/components/liquid-glass/glass-navbar'
import { GlassPanel } from '@/components/liquid-glass/glass-panel'
import { GlassPoll } from '@/components/liquid-glass/glass-poll'
import { GlassPopover, GlassPopoverContent, GlassPopoverTitle, GlassPopoverTrigger } from '@/components/liquid-glass/glass-popover'
import { GlassRadialMenu } from '@/components/liquid-glass/glass-radial-menu'
import { GlassReceipt } from '@/components/liquid-glass/glass-receipt'
import { GlassResizableHandle, GlassResizablePanel, GlassResizablePanels } from '@/components/liquid-glass/glass-resizable-panels'
import { GlassScrollArea } from '@/components/liquid-glass/glass-scroll-area'
import { GlassSheet, GlassSheetBody, GlassSheetClose, GlassSheetContent, GlassSheetFooter, GlassSheetTitle, GlassSheetTrigger } from '@/components/liquid-glass/glass-sheet'
import { GlassSidebar, GlassSidebarContent, GlassSidebarFooter, GlassSidebarInset, GlassSidebarProvider, GlassSidebarTrigger } from '@/components/liquid-glass/glass-sidebar'
import { GlassTable, GlassTableBody, GlassTableCell, GlassTableHead, GlassTableHeader, GlassTableRow } from '@/components/liquid-glass/glass-table'
import { GlassTiltCard, GlassTiltLayer } from '@/components/liquid-glass/glass-tilt-card'
import { GlassTransferList } from '@/components/liquid-glass/glass-transfer-list'
import { GlassUserMenu, GlassUserMenuAccounts } from '@/components/liquid-glass/glass-user-menu'
import { GlassWeatherCard } from '@/components/liquid-glass/glass-weather-card'
import { GlassWheel, GlassWheelPicker } from '@/components/liquid-glass/glass-wheel-picker'
import { GlassWorkspaceSwitcher } from '@/components/liquid-glass/glass-workspace-switcher'
import { GlassWorldClock } from '@/components/liquid-glass/glass-world-clock'

const q = new URLSearchParams(location.search)
const log = (...a: unknown[]) => void ((window as any).log ??= []).push(a.map((x) => (typeof x === 'string' ? x : JSON.stringify(x))).join(' '))
const Dot = () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="7" /></svg>
export const things = ['Projector', 'Whiteboard', 'Microphone', 'Camera', 'Coffee', 'Tea', 'Water', 'Fruit'].map((label) => ({ value: label, label }))
const order = { id: 4120, status: 'paid', customer: { name: 'Ana', address: { city: 'Tbilisi', zip: '0108' } }, items: [{ sku: 'LAMP-02', price: 48.5 }, { sku: 'RUG-11', price: 120 }], tags: ['first', 'fragile'], note: 'Ring twice.' }

import { GlassDurationPicker } from '@/components/liquid-glass/glass-duration-picker'
const parts: Record<string, () => ReactNode> = {
  radial: () => <GlassRadialMenu label="Add" items={['Photo', 'Note', 'Place', 'Date'].map((label) => ({ label, icon: <Dot />, onSelect: () => log('did', label) }))} />,
  clock: function Clock() {
    const [cities, set] = useState([{ timeZone: 'America/New_York' }, { timeZone: 'Asia/Kolkata', name: 'Mumbai' }, { timeZone: 'Asia/Tokyo' }])
    return <GlassWorldClock aria-label="Offices" cities={cities} onRemove={(gone) => (log('did', gone.timeZone), set((all) => all.filter((one) => one !== gone)))} />
  },
  tilt: () => <GlassTiltCard className="flex h-48 w-full max-w-72 flex-col justify-between p-5"><GlassTiltLayer depth={40}><h3>Night at the opera</h3></GlassTiltLayer><GlassButton size="sm" onClick={() => log('did', 'tilt')}>Tickets</GlassButton></GlassTiltCard>,
  user: () => <GlassUserMenu user={{ name: 'Ana Beridze', email: 'ana@example.com' }}><GlassMenuItem onSelect={() => log('did', 'Settings')}>Settings</GlassMenuItem><GlassMenuSeparator /><GlassMenuItem onSelect={() => log('did', 'out')}>Sign out</GlassMenuItem></GlassUserMenu>,
  wheel: () => <GlassWheelPicker aria-label="Minutes" options={[5, 10, 15, 20, 25, 30, 45, 60]} defaultValue={15} unit="min" onValueChange={(v) => log('did', v)} />,
  duration: () => <GlassDurationPicker aria-label="How long" defaultValue={900} />,
  confetti: function Conf() {
    const [on, set] = useState(false)
    return <GlassConfetti active={on} onEnd={() => log('end')}><GlassButton onClick={() => (log('did', 'throw'), set((was) => !was))}>Reach the goal</GlassButton></GlassConfetti>
  },
  transfer: function Tr() {
    const [value, set] = useState<string[]>([])
    return <GlassTransferList aria-label="For the room" options={things} value={value} onValueChange={(v) => (log('did', v), set(v))} filterable />
  },
  language: function La() {
    const [value, set] = useState('en')
    return <GlassLanguageSwitcher languages={['en', 'de', 'es', 'ka', 'ar']} value={value} onValueChange={(v) => (log('did', v), set(v))} />
  },
  receipt: () => <GlassReceipt title="North & Pine" details={[{ label: 'Order', value: 'NP-20417', copy: true }]} items={[{ id: 'mug', title: 'Enamel mug', price: 24, quantity: 2 }, { id: 'lamp', title: 'Reading lamp', price: 89.5 }]} adjustments={[{ label: 'Delivery', amount: 4.5 }]} payments={[{ label: 'Visa ending 4242', amount: 142 }]} code="https://northandpine.example/r/20417">Thank you.</GlassReceipt>,
  json: () => <GlassJsonViewer title="order.json" data={order} search="Find" />,
  lock: function Lo() {
    const [locked, set] = useState(false)
    return <><GlassButton onClick={() => set(true)}>Lock</GlassButton><GlassLockScreen locked={locked} onLockedChange={(v) => (log('did', v), set(v))} check={(code) => code === '2468'} /></>
  },
  apps: function Ap() {
    const [value, set] = useState('mail')
    return <GlassAppSwitcher value={value} onValueChange={(v) => (log('did', v), set(v))} apps={['mail', 'docs', 'photos', 'maps', 'notes'].map((v) => ({ value: v, label: v, icon: <Dot />, color: '#1e6ef4' }))} />
  },
  weather: () => <GlassWeatherCard place="Lisbon" temperature={16} condition="cloudy" high={19} low={12} hours={Array.from({ length: 12 }, (_, i) => ({ time: `2026-10-16T${String(i + 10).padStart(2, '0')}:00`, temperature: 15 + (i % 5), condition: 'rain' as const, rain: 0.4 }))} days={[17, 18, 19].map((d) => ({ date: `2026-10-${d}`, condition: 'clear' as const, high: 21, low: 13 }))} />,
  poll: () => <GlassPoll question="Where shall we meet?" options={[{ value: 'lake', label: 'At the lake', votes: 20 }, { value: 'park', label: 'In the park', votes: 13 }, { value: 'pier', label: 'On the pier', votes: 3 }]} onValueChange={(v) => log('did', v)} />,
  workspace: function Wo() {
    const [value, set] = useState('harbour')
    return <GlassWorkspaceSwitcher value={value} onValueChange={(v) => (log('did', v), set(v))} onAdd={() => log('did', 'add')} workspaces={[{ value: 'harbour', name: 'Harbour', detail: '24 members' }, { value: 'home', name: 'Personal', detail: 'Just you' }, { value: 'club', name: 'Rowing Club', detail: '8 members' }]} />
  },
}
const Before = () => <GlassInput aria-label="Before" className="w-full" />
const After = () => <GlassInput aria-label="After" className="w-full" />
const Fill = ({ n = 6 }: { n?: number }) => <>{Array.from({ length: n }, (_, i) => <p key={i} className="text-sm leading-6">Line {i + 1} of the page that goes on for a while and has nothing to press.</p>)}</>
const Between = ({ children }: { children: ReactNode }) => <div className="flex flex-col gap-4"><Before /><div data-part="">{children}</div><After /></div>

const frames: Record<string, (p: { children: ReactNode }) => ReactNode> = {
  Page: ({ children }) => <main className="mx-auto max-w-xl p-6"><Between>{children}</Between></main>,
  Bar: ({ children }) => <><style>{'html{scroll-padding-top:5rem}'}</style><GlassNavbar><GlassNavbarBrand href="#">Harbour</GlassNavbarBrand><GlassNavbarActions><span /></GlassNavbarActions></GlassNavbar><main className="mx-auto max-w-xl p-6"><Fill n={12} /><Between>{children}</Between><Fill n={40} /></main></>,
  InBar: ({ children }) => <><GlassNavbar><GlassNavbarBrand href="#">Harbour</GlassNavbarBrand><GlassNavbarActions><div data-part="">{children}</div></GlassNavbarActions></GlassNavbar><main className="mx-auto max-w-xl p-6"><Before /><Fill n={40} /><After /></main></>,
  Sheet: ({ children }) => <main className="p-6"><GlassSheet><GlassSheetTrigger>Open</GlassSheetTrigger><GlassSheetContent><GlassSheetTitle>Sheet</GlassSheetTitle><GlassSheetBody><Between>{children}</Between><Fill n={20} /></GlassSheetBody><GlassSheetFooter><GlassSheetClose>Done</GlassSheetClose></GlassSheetFooter></GlassSheetContent></GlassSheet><Fill n={40} /></main>,
  Side: ({ children }) => <main className="p-6"><GlassSheet side="right"><GlassSheetTrigger>Open</GlassSheetTrigger><GlassSheetContent><GlassSheetTitle>Sheet</GlassSheetTitle><GlassSheetBody><Between>{children}</Between><Fill n={20} /></GlassSheetBody></GlassSheetContent></GlassSheet><Fill n={40} /></main>,
  Dialog: ({ children }) => <main className="p-6"><GlassDialog><GlassDialogTrigger>Open</GlassDialogTrigger><GlassDialogContent><GlassDialogTitle>Dialog</GlassDialogTitle><Between>{children}</Between></GlassDialogContent></GlassDialog><Fill n={40} /></main>,
  Accordion: ({ children }) => <main className="mx-auto max-w-xl p-6"><GlassAccordion><GlassAccordionList><GlassAccordionItem value="a"><GlassAccordionTrigger>Open</GlassAccordionTrigger><GlassAccordionContent><Between>{children}</Between></GlassAccordionContent></GlassAccordionItem><GlassAccordionItem value="b"><GlassAccordionTrigger>Other</GlassAccordionTrigger><GlassAccordionContent>Nothing here</GlassAccordionContent></GlassAccordionItem></GlassAccordionList></GlassAccordion></main>,
  Collapsible: ({ children }) => <main className="mx-auto max-w-xl p-6"><GlassCollapsible><GlassCollapsibleTrigger>Open</GlassCollapsibleTrigger><GlassCollapsibleContent><Between>{children}</Between></GlassCollapsibleContent></GlassCollapsible><p>Below</p></main>,
  Popover: ({ children }) => <main className="p-6"><GlassPopover><GlassPopoverTrigger>Open</GlassPopoverTrigger><GlassPopoverContent className="w-80"><GlassPopoverTitle>Popover</GlassPopoverTitle><Between>{children}</Between></GlassPopoverContent></GlassPopover><Fill n={40} /></main>,
  Carousel: ({ children }) => <main className="p-6"><GlassCarousel aria-label="Slides" slideSize="min(80cqw, 360px)"><GlassCarouselSlides><GlassCarouselItem><Between>{children}</Between></GlassCarouselItem><GlassCarouselItem><p>Second</p></GlassCarouselItem><GlassCarouselItem><p>Third</p></GlassCarouselItem></GlassCarouselSlides><GlassCarouselControls /></GlassCarousel></main>,
  Resizable: ({ children }) => <main className="p-6"><GlassPanel className="h-[600px] w-full max-w-3xl"><GlassResizablePanels><GlassResizablePanel defaultSize={60} minSize="200px"><GlassScrollArea aria-label="Left" className="h-full" contentClassName="p-4"><Between>{children}</Between><Fill n={20} /></GlassScrollArea></GlassResizablePanel><GlassResizableHandle label="Resize" /><GlassResizablePanel minSize={20}><p className="p-4">Right</p></GlassResizablePanel></GlassResizablePanels></GlassPanel></main>,
  Area: ({ children }) => <main className="mx-auto max-w-xl p-6"><GlassScrollArea aria-label="Box" className="h-96" contentClassName="p-4"><Fill n={4} /><Between>{children}</Between><Fill n={30} /></GlassScrollArea></main>,
  Sidebar: ({ children }) => <GlassSidebarProvider><GlassSidebar><GlassSidebarContent><Before /></GlassSidebarContent><GlassSidebarFooter><div data-part="">{children}</div></GlassSidebarFooter></GlassSidebar><GlassSidebarInset><div className="p-6"><GlassSidebarTrigger /><After /><Fill n={40} /></div></GlassSidebarInset></GlassSidebarProvider>,
  Table: ({ children }) => <main className="mx-auto max-w-2xl p-6"><Before /><GlassTable stickyHeader className="max-h-96"><GlassTableHeader><GlassTableRow><GlassTableHead>Guest</GlassTableHead><GlassTableHead>What</GlassTableHead></GlassTableRow></GlassTableHeader><GlassTableBody>{['Ana', 'Ben', 'Cleo', 'Dan', 'Eva', 'Finn', 'Gia', 'Hugo', 'Ida', 'Jon'].map((name, i) => <GlassTableRow key={name}><GlassTableCell>{name}</GlassTableCell><GlassTableCell>{i === 2 ? <div data-part="">{children}</div> : 'Nothing'}</GlassTableCell></GlassTableRow>)}</GlassTableBody></GlassTable><After /></main>,
  Card: ({ children }) => <main className="mx-auto max-w-xl p-6"><Before /><a href="#card" className="mt-4 block" onClick={() => log('LINK')}><GlassCard className="p-5"><p>A card that is a link</p><div data-part="">{children}</div></GlassCard></a><After /></main>,
  Form: ({ children }) => {
    const [off, setOff] = useState(false)
    useEffect(() => { (window as any).off = setOff }, [])
    return <main className="mx-auto max-w-xl p-6"><GlassForm onSubmit={(v) => { log('sent', v); return { what: 'The server says no.' } }}><fieldset disabled={off} className="contents"><GlassField name="before"><GlassFieldLabel>Before</GlassFieldLabel><GlassInput className="w-full" /></GlassField><GlassField name="what"><GlassFieldLabel>What</GlassFieldLabel><div data-part="" className="contents">{children}</div><GlassFieldHint>Take your time.</GlassFieldHint><GlassFieldError match="valueMissing">Please choose.</GlassFieldError></GlassField><GlassField name="after"><GlassFieldLabel>After</GlassFieldLabel><GlassInput className="w-full" /></GlassField></fieldset><GlassFormMessage sent="Thank you" /><GlassButton type="reset">Reset</GlassButton><GlassFormSubmit>Send</GlassFormSubmit></GlassForm></main>
  },
}
export const All = () => {
  const [Part, Frame] = [parts[q.get('part')!], frames[q.get('f')!]]
  return <Frame><Part /></Frame>
}
