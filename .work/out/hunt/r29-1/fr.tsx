// Any part of list 1 in any frame of the kit: ?part=&frame= ; one button before it, one after.
import { useMemo, useState, type ReactNode } from 'react'
import { GlassAccordion, GlassAccordionContent, GlassAccordionItem, GlassAccordionTrigger } from '@/components/liquid-glass/glass-accordion'
import { GlassBentoGrid, GlassBentoTile } from '@/components/liquid-glass/glass-bento-grid'
import { GlassBookingSlots } from '@/components/liquid-glass/glass-booking-slots'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassCard } from '@/components/liquid-glass/glass-card'
import { GlassCarousel, GlassCarouselControls, GlassCarouselItem, GlassCarouselSlides } from '@/components/liquid-glass/glass-carousel'
import { GlassCollapsible, GlassCollapsibleContent, GlassCollapsibleTrigger } from '@/components/liquid-glass/glass-collapsible'
import { GlassCookieConsent, useCookieConsent } from '@/components/liquid-glass/glass-cookie-consent'
import { GlassCountryPicker } from '@/components/liquid-glass/glass-country-picker'
import { GlassDialog, GlassDialogContent, GlassDialogTitle, GlassDialogTrigger } from '@/components/liquid-glass/glass-dialog'
import { GlassField, GlassFieldHint, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { GlassFlipCard } from '@/components/liquid-glass/glass-flip-card'
import { GlassFlowDiagram } from '@/components/liquid-glass/glass-flow-diagram'
import { GlassFollowButton } from '@/components/liquid-glass/glass-follow-button'
import { GlassForm, GlassFormSubmit } from '@/components/liquid-glass/glass-form'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import { GlassItem } from '@/components/liquid-glass/glass-item'
import { GlassJoystick } from '@/components/liquid-glass/glass-joystick'
import { GlassNavbar, GlassNavbarAction, GlassNavbarActions, GlassNavbarBrand } from '@/components/liquid-glass/glass-navbar'
import { GlassOnboardingChecklist } from '@/components/liquid-glass/glass-onboarding-checklist'
import { GlassPageHeader } from '@/components/liquid-glass/glass-page-header'
import { GlassPanel } from '@/components/liquid-glass/glass-panel'
import { GlassPopover, GlassPopoverContent, GlassPopoverTitle, GlassPopoverTrigger } from '@/components/liquid-glass/glass-popover'
import { GlassResizableHandle, GlassResizablePanel, GlassResizablePanels } from '@/components/liquid-glass/glass-resizable-panels'
import { GlassScatterPlot } from '@/components/liquid-glass/glass-scatter-plot'
import { GlassScrollArea } from '@/components/liquid-glass/glass-scroll-area'
import { GlassShareSheet, GlassShareSheetAction, GlassShareSheetActions, GlassShareSheetContent, GlassShareSheetCopy, GlassShareSheetRow, GlassShareSheetTarget, GlassShareSheetTrigger } from '@/components/liquid-glass/glass-share-sheet'
import { GlassSheet, GlassSheetBody, GlassSheetContent, GlassSheetTitle, GlassSheetTrigger } from '@/components/liquid-glass/glass-sheet'
import { GlassSidebar, GlassSidebarContent, GlassSidebarInset, GlassSidebarProvider } from '@/components/liquid-glass/glass-sidebar'
import { GlassSoftButton } from '@/components/liquid-glass/glass-soft-button'
import { GlassStoryViewer } from '@/components/liquid-glass/glass-story-viewer'
import { GlassTable, GlassTableBody, GlassTableCell, GlassTableRow } from '@/components/liquid-glass/glass-table'
import { GlassTicket } from '@/components/liquid-glass/glass-ticket'
import { toast, GlassToaster } from '@/components/liquid-glass/glass-toast'
import { GlassTreeTable } from '@/components/liquid-glass/glass-tree-table'
import { GlassVirtualList } from '@/components/liquid-glass/glass-virtual-list'
const w = globalThis as any; w.log = []
const q = new URLSearchParams(globalThis.location?.search ?? '')
export const pic = (c: string, d = '#fff') => `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="720" height="1280" viewBox="0 0 90 160"><path fill="${c}" d="M0 0h90v160H0z"/><circle cx="45" cy="70" r="20" fill="${d}"/></svg>`)}`
type T = (name: string, v?: unknown) => void
const COLS = [{ accessor: 'name', header: 'Name' }, { accessor: 'spent', header: 'Spent', align: 'end' }] as any
const TREE = [{ id: 'travel', name: 'Travel', spent: 3910, children: [{ id: 'flights', name: 'Flights', spent: 2380 }, { id: 'trains', name: 'Trains', spent: 540, children: [{ id: 'night', name: 'Night train', spent: 300 }] }] }, { id: 'food', name: 'Food', spent: 1120, children: [{ id: 'cafe', name: 'Cafe', spent: 20 }] }, { id: 'gifts', name: 'Gifts', spent: 80 }]
const HOUSES = Array.from({ length: 16 }, (_, i) => ({ name: `House ${i}`, km: 1 + ((i * 7) % 13), price: 60 + ((i * 31) % 90), place: i % 2 ? 'Town' : 'Hill' }))
const SLOTS = ['2026-10-16T09:00', '2026-10-16T09:30', '2026-10-16T14:00', '2026-10-19T10:00', '2026-10-19T17:30', '2026-11-03T11:00']
const Cookies = ({ t }: { t: T }) => { const { choice, ask } = useCookieConsent({ storageKey: 'fr' }); return <><GlassSoftButton data-main="" onClick={ask}>Cookies {choice ? String(!!choice.stat) : 'none'}</GlassSoftButton><GlassCookieConsent storageKey="fr" categories={[{ id: 'need', label: 'Necessary', required: true, description: 'Your basket.' }, { id: 'stat', label: 'Statistics', description: 'Which pages are read.' }]} onConsent={(c) => t('consent', c)} /></> }
const PARTS: Record<string, (t: T) => ReactNode> = {
  'flip-card': (t) => <GlassFlipCard aria-label="Porto" className="h-56 w-64 p-5" front={<h3 className="pe-8">Porto</h3>} back={<div><p className="pe-8">Three nights.</p><GlassSoftButton onClick={() => t('book')}>Book it</GlassSoftButton></div>} onFlippedChange={(f) => t('flipped', f)} />,
  'bento-grid': (t) => <GlassBentoGrid><GlassBentoTile across={2} down={2} title={<h3>Trips</h3>} media={<div className="absolute inset-0 bg-orange-300" />} description="Four rooms" /><GlassBentoTile title="Tonight"><GlassSoftButton onClick={() => t('tile')}>Open</GlassSoftButton></GlassBentoTile><GlassBentoTile title="Rating" /><GlassBentoTile across={2} title="Bookings" /></GlassBentoGrid>,
  'onboarding-checklist': (t) => <GlassOnboardingChecklist title="Get started" defaultValue={['a']} onDismiss={() => t('dismiss')} onOpenChange={(o) => t('open', o)} onValueChange={(v) => t('value', v)} steps={[{ value: 'a', label: 'Make an account', description: 'Kept there' }, { value: 'b', label: 'Bring your friends', description: 'Better with them', action: <GlassSoftButton onClick={() => t('invite')}>Invite</GlassSoftButton> }, { value: 'c', label: 'Plan a trip', description: 'Two days', action: <GlassSoftButton>New trip</GlassSoftButton> }]} />,
  'scatter-plot': (t) => <GlassScatterPlot aria-label="Houses" data={HOUSES} x="km" y="price" label="name" group="place" xLabel="Distance" yLabel="Price" onActiveChange={(a) => t('active', a)} />,
  joystick: (t) => <GlassJoystick label="Camera" onValueChange={(v) => t('stick', v)} />,
  'country-picker': (t) => <GlassCountryPicker aria-label="Country" suggested={['GE', 'TR']} onValueChange={(v) => t('country', v)} className="w-full" />,
  'story-viewer': (t) => <GlassStoryViewer duration={60} people={['Ana', 'Ben', 'Cleo'].map((name, i) => ({ id: name, name, stories: [0, 1].map((n) => ({ id: name + n, src: pic(['#276', '#a53', '#339'][i], n ? '#fd0' : '#fff'), alt: `${name} ${n}`, caption: 'By the sea', when: '2h' })) }))} onSeen={(s, p) => t('seen', p.id + s.id)} onOpenChange={(o) => t('open', o)} onPersonChange={(p) => t('person', p)} />,
  'flow-diagram': (t) => <GlassFlowDiagram aria-label="An order" data={[{ from: 'Order', to: 'In stock?' }, { from: 'In stock?', to: 'Pack', label: 'Yes' }, { from: 'In stock?', to: 'Reorder', label: 'No' }, { from: 'Reorder', to: 'In stock?' }]} onActiveChange={(a) => t('active', a)} />,
  'cookie-consent': (t) => <Cookies t={t} />,
  'booking-slots': (t) => <GlassBookingSlots aria-label="Visit" today="2026-10-15" slots={SLOTS} onValueChange={(v) => t('slot', v)} />,
  'share-sheet': (t) => <GlassShareSheet onOpenChange={(o) => t('open', o)}><GlassShareSheetTrigger>Share</GlassShareSheetTrigger><GlassShareSheetContent title="Harbour walk" url="/walks/harbour"><GlassShareSheetRow label="People">{['Ana Beridze', 'Ben Okoro', 'Cleo Roy', 'Dan Li', 'Eva Novak', 'Finn Berg'].map((n) => <GlassShareSheetTarget key={n} label={n} shape="circle" onSelect={() => t('send', n)} />)}</GlassShareSheetRow><GlassShareSheetActions><GlassShareSheetCopy /><GlassShareSheetAction label="Print" onSelect={() => t('print')} /></GlassShareSheetActions></GlassShareSheetContent></GlassShareSheet>,
  'virtual-list': (t) => <GlassVirtualList aria-label="Orders" items={useMemo(() => Array.from({ length: 5000 }, (_, i) => ({ id: i, name: `Order ${i}` })), [])} itemKey={(o: any) => o.id} className="h-72 w-full">{(o: any) => <GlassItem title={o.name} meta="2 h" onClick={() => t('order', o.id)} />}</GlassVirtualList>,
  'tree-table': (t) => <GlassTreeTable aria-label="Budget" columns={COLS} data={TREE as any} defaultExpanded={['travel']} selectable onExpandedChange={(e) => t('expanded', e)} onSelectedChange={(s) => t('selected', s)} />,
  ticket: (t) => <GlassTicket title="Night of the Tides" description="Harbour Hall" details={[{ label: 'Date', value: '14 Feb' }, { label: 'Doors', value: '19:30' }, { label: 'Seat', value: 'C 12' }]} code="https://h.example/t/48213" number="NT-48213"><GlassSoftButton onClick={() => t('wallet')}>Add to wallet</GlassSoftButton></GlassTicket>,
  'follow-button': (t) => <GlassFollowButton variant={['nav', 'plain', 'column'].includes(q.get('frame')!) ? 'glass' : 'soft'} aria-label="Follow Ana" onPressedChange={(o) => t('follow', o)} />,
}
const long = (s: string, n = 6) => <>{Array.from({ length: n }, (_, i) => <p key={i} className="py-3 text-sm">{s} {i + 1}: some words of the page that is around it.</p>)}</>
const FRAMES: Record<string, (c: ReactNode) => ReactNode> = {
  plain: (c) => <main className="mx-auto flex max-w-2xl flex-col gap-4 p-4">{c}</main>,
  nav: (c) => <><GlassNavbar><GlassNavbarBrand href="#x">Wayfare</GlassNavbarBrand><GlassNavbarActions><GlassNavbarAction>Book</GlassNavbarAction></GlassNavbarActions></GlassNavbar><main className="mx-auto max-w-2xl px-4 pb-40">{long('Before', 14)}{c}{long('After', 14)}</main></>,
  head: (c) => <main className="mx-auto max-w-2xl px-4 pb-40"><GlassPageHeader title="Svaneti" actions={<GlassSoftButton>Book</GlassSoftButton>} />{long('Before', 14)}{c}{long('After', 14)}</main>,
  sheet: (c) => <main className="p-4"><GlassSheet><GlassSheetTrigger>Open frame</GlassSheetTrigger><GlassSheetContent><GlassSheetTitle>Frame</GlassSheetTitle><GlassSheetBody>{long('Before', 4)}{c}{long('After', 8)}</GlassSheetBody></GlassSheetContent></GlassSheet></main>,
  side: (c) => <main className="p-4"><GlassSheet side="right"><GlassSheetTrigger>Open frame</GlassSheetTrigger><GlassSheetContent><GlassSheetTitle>Frame</GlassSheetTitle><GlassSheetBody>{long('Before', 2)}{c}{long('After', 8)}</GlassSheetBody></GlassSheetContent></GlassSheet></main>,
  dialog: (c) => <main className="p-4"><GlassDialog><GlassDialogTrigger>Open frame</GlassDialogTrigger><GlassDialogContent><GlassDialogTitle>Frame</GlassDialogTitle><div className="flex flex-col gap-3">{c}</div></GlassDialogContent></GlassDialog></main>,
  popover: (c) => <main className="p-4"><GlassPopover><GlassPopoverTrigger>Open frame</GlassPopoverTrigger><GlassPopoverContent><GlassPopoverTitle>Frame</GlassPopoverTitle><div className="flex w-80 max-w-full flex-col gap-3">{c}</div></GlassPopoverContent></GlassPopover></main>,
  accordion: (c) => <main className="mx-auto max-w-xl p-4"><GlassAccordion variant="tiles"><GlassAccordionItem value="a"><GlassAccordionTrigger>Open frame</GlassAccordionTrigger><GlassAccordionContent><div className="flex flex-col gap-3">{c}</div></GlassAccordionContent></GlassAccordionItem><GlassAccordionItem value="b"><GlassAccordionTrigger>Other</GlassAccordionTrigger><GlassAccordionContent>Words</GlassAccordionContent></GlassAccordionItem></GlassAccordion></main>,
  collapsible: (c) => <main className="mx-auto max-w-xl p-4"><GlassPanel><GlassCollapsible><GlassCollapsibleTrigger>Open frame</GlassCollapsibleTrigger><GlassCollapsibleContent><div className="flex flex-col gap-3">{c}</div></GlassCollapsibleContent></GlassCollapsible></GlassPanel></main>,
  carousel: (c) => <main className="p-4"><GlassCarousel aria-label="New" slideSize="min(90cqw, 420px)"><GlassCarouselSlides><GlassCarouselItem><div className="flex flex-col gap-3 p-3">{c}</div></GlassCarouselItem><GlassCarouselItem><div className="h-60 bg-sky-200">two</div></GlassCarouselItem><GlassCarouselItem><div className="h-60 bg-sky-300">three</div></GlassCarouselItem></GlassCarouselSlides><GlassCarouselControls /></GlassCarousel></main>,
  resizable: (c) => <main className="p-4"><GlassPanel className="h-[560px] w-full max-w-3xl"><GlassResizablePanels><GlassResizablePanel defaultSize={60} minSize="200px"><GlassScrollArea aria-label="Left" className="h-full" contentClassName="flex flex-col gap-3 p-4">{c}</GlassScrollArea></GlassResizablePanel><GlassResizableHandle label="Resize" /><GlassResizablePanel minSize={20}>Right</GlassResizablePanel></GlassResizablePanels></GlassPanel></main>,
  scroll: (c) => <main className="p-4"><GlassScrollArea aria-label="Box" className="h-96 max-w-xl" contentClassName="flex flex-col gap-3 p-4">{long('Before', 5)}{c}{long('After', 9)}</GlassScrollArea></main>,
  sidebar: (c) => <GlassSidebarProvider className="h-[720px]"><GlassSidebar className="w-72"><GlassSidebarContent aria-label="Side"><div className="flex flex-col gap-3 p-2">{c}</div></GlassSidebarContent></GlassSidebar><GlassSidebarInset>Page</GlassSidebarInset></GlassSidebarProvider>,
  table: (c) => <main className="p-4"><GlassTable stickyHeader className="max-h-[500px]"><GlassTableBody>{[0, 1, 2, 3].map((i) => <GlassTableRow key={i}><GlassTableCell>Row {i}</GlassTableCell><GlassTableCell>{i === 1 ? <div className="flex flex-col gap-2">{c}</div> : 'x'}</GlassTableCell></GlassTableRow>)}</GlassTableBody></GlassTable></main>,
  cardlink: (c) => <main className="p-4"><GlassCard className="max-w-xl p-5" role="link" tabIndex={0} onClick={() => w.log.push("CARD")}><div className="flex flex-col gap-3">{c}</div></GlassCard></main>,
  form: (c) => <main className="mx-auto max-w-xl p-4"><GlassForm onSubmit={(v: any) => { w.log.push('sent ' + JSON.stringify(v)) }}><GlassField name="first"><GlassFieldLabel>First</GlassFieldLabel><GlassInput className="w-full" /></GlassField>{c}<GlassField name="last"><GlassFieldLabel>Last</GlassFieldLabel><GlassInput className="w-full" /><GlassFieldHint>Hint</GlassFieldHint></GlassField><GlassFormSubmit>Send</GlassFormSubmit></GlassForm></main>,
}
// The page answers every callback: state above all (drawn anew), a toast, the address; `lang` with &also=lang.
export const All = () => {
  const [n, setN] = useState(0), part = q.get('part')!, frame = q.get('frame') ?? 'plain'
  const t: T = (name, v) => { w.log.push(`${name}${v === undefined ? '' : ' ' + JSON.stringify(v)}`); setN((x) => x + 1); if (q.get('also') !== 'quiet') { if (name !== 'stick' && name !== 'active') toast(name); history.replaceState(null, '', '#' + name) } }
  const Part = PARTS[part]
  return <><div data-n={n}>{FRAMES[frame](<><GlassSoftButton data-b="before" onClick={() => w.log.push('before')}>before</GlassSoftButton><div data-part="" className="min-w-0">{Part(t)}</div><GlassSoftButton data-b="after" onClick={() => w.log.push('after')}>after</GlassSoftButton></>)}</div><GlassToaster /></>
}
export { PARTS, FRAMES }
