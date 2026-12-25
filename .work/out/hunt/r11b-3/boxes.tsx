// @ts-nocheck
import * as React from 'react'
import * as K from './things'
const { THINGS } = K
const hit = (n) => () => { (window.__hits ??= []).push(n) }
const Slides = ({ children }) => <K.GlassCarousel aria-label="C" className="w-full"><K.GlassCarouselSlides><K.GlassCarouselItem><div className="p-2">{children}</div></K.GlassCarouselItem><K.GlassCarouselItem><p className="p-6">Two</p></K.GlassCarouselItem></K.GlassCarouselSlides><K.GlassCarouselControls className="justify-center"><K.GlassCarouselPrevious /><K.GlassCarouselIndicators /><K.GlassCarouselNext /></K.GlassCarouselControls></K.GlassCarousel>
const Tabbed = ({ children }) => { const [v, s] = React.useState('a'); return <div className="flex w-full flex-col gap-4"><K.GlassTabs aria-label="Views" size="sm" value={v} onValueChange={s} options={[{ value: 'a', label: 'One' }, { value: 'b', label: 'Two' }]} /><div role="tabpanel" aria-label="p">{v === 'a' ? children : 'Two'}</div></div> }
/** What stands around: [the box, may it hold a large one] */
export const INLINE = {
  plain: ({ children }) => <div className="w-full">{children}</div>,
  card: ({ children }) => <K.GlassCard className="w-full p-5">{children}</K.GlassCard>,
  panel: ({ children }) => <K.GlassPanel className="w-full p-5">{children}</K.GlassPanel>,
  pills: ({ children }) => <K.GlassAccordion defaultValue="a" className="w-full"><K.GlassAccordionList aria-label="A"><K.GlassAccordionItem value="a"><K.GlassAccordionTrigger>Head</K.GlassAccordionTrigger><K.GlassAccordionContent>{children}</K.GlassAccordionContent></K.GlassAccordionItem></K.GlassAccordionList></K.GlassAccordion>,
  tiles: ({ children }) => <K.GlassAccordion variant="tiles" defaultValue="a" className="w-full"><K.GlassAccordionItem value="a"><K.GlassAccordionTrigger>Head</K.GlassAccordionTrigger><K.GlassAccordionContent>{children}</K.GlassAccordionContent></K.GlassAccordionItem></K.GlassAccordion>,
  collapsible: ({ children }) => <K.GlassPanel className="w-full p-1.5"><K.GlassCollapsible defaultOpen><K.GlassCollapsibleTrigger>Head</K.GlassCollapsibleTrigger><K.GlassCollapsibleContent>{children}</K.GlassCollapsibleContent></K.GlassCollapsible></K.GlassPanel>,
  tabs: Tabbed,
  table: ({ children }) => <K.GlassTable aria-label="T"><K.GlassTableHeader><K.GlassTableRow><K.GlassTableHead>Name</K.GlassTableHead><K.GlassTableHead>What</K.GlassTableHead></K.GlassTableRow></K.GlassTableHeader><K.GlassTableBody><K.GlassTableRow onClick={hit('row')}><K.GlassTableCell>Ana</K.GlassTableCell><K.GlassTableCell className="w-full min-w-40">{children}</K.GlassTableCell></K.GlassTableRow><K.GlassTableRow selected><K.GlassTableCell>Kofi</K.GlassTableCell><K.GlassTableCell>–</K.GlassTableCell></K.GlassTableRow></K.GlassTableBody></K.GlassTable>,
  itemactions: ({ children }) => <K.GlassItemGroup aria-label="I" className="w-full"><K.GlassItem title="Row" description="With words" onClick={hit('item')} actions={children} /><K.GlassItem title="Other" onClick={() => {}} /></K.GlassItemGroup>,
  itemmedia: ({ children }) => <K.GlassItemGroup aria-label="I" className="w-full"><K.GlassItem title="Row" description="With words" onClick={hit('item')} media={children} /></K.GlassItemGroup>,
  itemmeta: ({ children }) => <K.GlassItemGroup aria-label="I" className="w-full"><K.GlassItem title="Row" description="With words" onClick={hit('item')} meta={children} /></K.GlassItemGroup>,
  iteminside: ({ children }) => <K.GlassItemGroup aria-label="I" className="w-full"><K.GlassItem title="Row" description="With words" onClick={hit('item')} selected>{children}</K.GlassItem></K.GlassItemGroup>,
  dl: ({ children }) => <K.GlassDescriptionList className="w-full"><K.GlassDescriptionItem label="Label">{children}</K.GlassDescriptionItem><K.GlassDescriptionItem label="Other">Words</K.GlassDescriptionItem></K.GlassDescriptionList>,
  alert: ({ children }) => <K.GlassAlert tone="blue" title="Title">{children}</K.GlassAlert>,
  alertglass: ({ children }) => <K.GlassAlert variant="glass" tone="orange" title="Title">{children}</K.GlassAlert>,
  banner: ({ children }) => <K.GlassBanner dismissible tone="blue">{children}</K.GlassBanner>,
  empty: ({ children }) => <K.GlassEmptyState title="Nothing" actions={children} />,
  toolbar: ({ children }) => <K.GlassToolbar aria-label="T"><K.GlassToolbarButton label="Pin" icon={K.I(K.PinIcon)} />{children}<K.GlassToolbarButton label="Pin2" icon={K.I(K.PinIcon)} /></K.GlassToolbar>,
  sidebar: ({ children }) => <K.GlassSidebarProvider storageKey="b" className="h-60"><K.GlassSidebar variant="glass" className="w-full h-60!"><K.GlassSidebarContent><K.GlassSidebarGroup><K.GlassSidebarGroupLabel>Office</K.GlassSidebarGroupLabel><K.GlassSidebarGroupContent><div className="px-3">{children}</div></K.GlassSidebarGroupContent></K.GlassSidebarGroup></K.GlassSidebarContent><K.GlassSidebarFooter><K.GlassSidebarMenuButton>Ines</K.GlassSidebarMenuButton></K.GlassSidebarFooter></K.GlassSidebar></K.GlassSidebarProvider>,
  navbar: ({ children }) => <K.GlassNavbar skipTo="#x"><K.GlassNavbarBrand href="#x">Way</K.GlassNavbarBrand><K.GlassNavbarActions>{children}</K.GlassNavbarActions></K.GlassNavbar>,
  scroll: ({ children }) => <K.GlassPanel className="w-full"><K.GlassScrollArea aria-label="S" className="max-h-96 w-full rounded-[20px]" contentClassName="p-4">{children}</K.GlassScrollArea></K.GlassPanel>,
  resizable: ({ children }) => <K.GlassPanel className="h-96 w-full"><K.GlassResizablePanels><K.GlassResizablePanel defaultSize={80}><div className="h-full overflow-auto p-4">{children}</div></K.GlassResizablePanel><K.GlassResizableHandle /><K.GlassResizablePanel><p className="p-2">R</p></K.GlassResizablePanel></K.GlassResizablePanels></K.GlassPanel>,
  carousel: Slides,
  stepper: ({ children }) => <K.GlassStepper aria-label="C" steps={[{ value: 'a', label: 'Cart' }, { value: 'b', label: 'Pay' }]} defaultValue="a" className="w-full"><K.GlassStepperPanel value="a">{children}</K.GlassStepperPanel><K.GlassStepperPanel value="b">Pay</K.GlassStepperPanel><div className="mt-4 flex gap-2"><K.GlassStepperNext /></div></K.GlassStepper>,
  them: ({ children }) => <div className="w-full"><K.GlassMessage name="Mei Chen">{children}</K.GlassMessage></div>,
  me: ({ children }) => <div className="w-full"><K.GlassMessage from="me">{children}</K.GlassMessage></div>,
  window: ({ children }) => <div className="relative h-[26rem] w-full"><K.GlassFloatingWindow inline title="Win" corner="top-start" width={380} height={390}>{children}</K.GlassFloatingWindow></div>,
  kanban: ({ children }) => <K.GlassKanban aria-label="K" className="h-80" defaultColumns={[{ value: 'a', label: 'To do' }]} defaultCards={[{ value: '1', label: 'Card', column: 'a' }, { value: '2', label: 'Two', column: 'a' }]} onCardsChange={hit('card')} onMove={hit('move')} renderCard={(c) => c.value === '1' ? <div className="p-3">{children}</div> : <p className="p-3">Two</p>} />,
  prose: ({ children }) => <K.GlassProse><h3>Heading</h3><p>Before it.</p>{children}<p>After it.</p></K.GlassProse>,
}
const Stack = ({ of }) => <div className="flex flex-col gap-5">{of.map(([n, el]) => <div key={n} data-cell={n} className="min-w-0">{el}</div>)}</div>
export const OVER = {
  dialog: ({ of }) => <K.GlassDialog defaultOpen onOpenChange={hit('box')}><K.GlassDialogTrigger>Open</K.GlassDialogTrigger><K.GlassDialogContent className="max-w-lg"><K.GlassDialogTitle>Title</K.GlassDialogTitle><Stack of={of} /><K.GlassDialogFooter><K.GlassDialogClose>Cancel</K.GlassDialogClose><K.GlassDialogClose variant="solid">Save</K.GlassDialogClose></K.GlassDialogFooter></K.GlassDialogContent></K.GlassDialog>,
  sheet: ({ of }) => <K.GlassSheet side="right" defaultOpen onOpenChange={hit('box')}><K.GlassSheetTrigger>Open</K.GlassSheetTrigger><K.GlassSheetContent><K.GlassSheetTitle>Title</K.GlassSheetTitle><K.GlassSheetBody><Stack of={of} /></K.GlassSheetBody><K.GlassSheetClose>Close</K.GlassSheetClose></K.GlassSheetContent></K.GlassSheet>,
  popover: ({ of }) => <K.GlassPopover defaultOpen onOpenChange={hit('box')}><K.GlassPopoverTrigger>Open</K.GlassPopoverTrigger><K.GlassPopoverContent className="w-96"><K.GlassPopoverTitle>Title</K.GlassPopoverTitle><Stack of={of} /></K.GlassPopoverContent></K.GlassPopover>,
  hover: ({ of }) => <K.GlassHoverCard delay={50} onOpenChange={hit('box')}><p>With <K.GlassHoverCardTrigger href="#a" id="hc">Ana</K.GlassHoverCardTrigger></p><K.GlassHoverCardContent className="w-96"><Stack of={of} /></K.GlassHoverCardContent></K.GlassHoverCard>,
  event: ({ of }) => <div style={{ width: 800 }}><K.GlassEventCalendar defaultEvents={[{ value: 'e', label: 'Boat', start: '2026-10-14T10:00', end: '2026-10-14T12:00' }]} view="day" views={['day']} date="2026-10-14" from="08:00" to="18:00" now="2026-10-14T09:40" renderEvent={() => <Stack of={of} />} /></div>,
}
const q = new URLSearchParams(location.search)
const pick = () => { const t = q.get('at')?.split('|')[1]; if (!t) return THINGS; const n = t.split('.'); return n.map((x) => THINGS.find((o) => o[0] === x)) }
const CSS = `[data-cell] [aria-hidden].absolute.-z-10{display:none} [data-cell] .isolate[class*="h-["]{height:auto!important;padding:0!important} [data-cell] .isolate[class*="h-96"]{height:auto!important} body{background:#ececee} [data-theme=dark] body{background:#131416}`
// (body, div) of the page: words as a page has them
export const Box = () => { const [c, , w = '420', cols = '3'] = q.get('at').split('|'); const of = pick(), O = OVER[c], B = INLINE[c]
  return <main className="p-5 text-[15px] text-neutral-900 dark:text-white"><style>{CSS}</style>{O ? <O of={of} /> : <div style={{ display: 'grid', gridTemplateColumns: `repeat(${cols},${w}px)`, gap: 22, alignItems: 'start' }}>{of.map(([n, el]) => <section key={n} data-of={n} style={{ minWidth: 0 }}><div style={{ font: '10px sans-serif', color: '#e0e' }}>{c} › {n}</div><B><div data-cell={n} style={{ display: 'contents' }}>{el}</div></B></section>)}</div>}<K.GlassToaster toaster={K.toaster} /></main> }
const Al = ({ children, ...p }) => <K.GlassAlert tone="blue" title="Uploading the trip" {...p}>{children}</K.GlassAlert>
const One = (n) => THINGS.find((x) => x[0] === n)[1]
export const Shrinks = () => <main className="p-6 text-[15px] text-neutral-900 dark:text-white" style={{ width: 560 }}><style>{CSS}</style><div className="flex flex-col gap-6">
  <Al>{One('progress')}</Al><Al variant="glass">{One('slider')}</Al><div><Al>{One('progress')}</Al></div>
  <K.GlassAccordion defaultValue={['a']}><K.GlassAccordionList><K.GlassAccordionItem value="a"><K.GlassAccordionTrigger>Prices</K.GlassAccordionTrigger><K.GlassAccordionContent><p>All with breakfast.</p>{One('table')}</K.GlassAccordionContent></K.GlassAccordionItem></K.GlassAccordionList></K.GlassAccordion>
  <K.GlassAccordion defaultValue={['a']}><K.GlassAccordionList><K.GlassAccordionItem value="a"><K.GlassAccordionTrigger>Sound</K.GlassAccordionTrigger><K.GlassAccordionContent><p>How loud.</p>{One('slider')}{One('search')}{One('description-list')}{One('progress')}</K.GlassAccordionContent></K.GlassAccordionItem></K.GlassAccordionList></K.GlassAccordion>
  <K.GlassHoverCard delay={50}><p>With <K.GlassHoverCardTrigger href="#a" id="hc">Ana</K.GlassHoverCardTrigger></p><K.GlassHoverCardContent><p className="font-semibold">Ana Beridze</p>{One('progress')}{One('description-list')}</K.GlassHoverCardContent></K.GlassHoverCard>
</div></main>
export const Bubble = () => <main className="p-6 text-[15px] text-neutral-900 dark:text-white" style={{ width: 480 }}><style>{CSS}</style>{['video-player', 'aspect-ratio', 'audio-player', 'progress', 'table', 'code-block'].map((n) => <React.Fragment key={n}><K.GlassMessage name="Mei Chen">{One(n)}</K.GlassMessage><K.GlassMessage from="me">{One(n)}</K.GlassMessage></React.Fragment>)}</main>
export const Others = () => { React.useEffect(() => { K.toaster('Uploading', { description: One('progress'), duration: 99999 }) }, []); return <main className="flex flex-col gap-6 p-6 text-[15px] text-neutral-900 dark:text-white" style={{ width: 480 }}><style>{CSS}</style>
  <K.GlassTimeline aria-label="t" items={[{ value: 'a', title: 'Packed', time: 'today', description: One('progress'), children: One('progress') }]} />
  <K.GlassTrace steps={[{ value: 'a', title: 'Read', detail: One('progress') }]} defaultOpen running={false} />
  <K.GlassChoiceCardGroup aria-label="x"><K.GlassChoiceCard value="a" title="A" description="Words">{One('progress')}</K.GlassChoiceCard></K.GlassChoiceCardGroup>
  <K.GlassEmptyState size="sm" title="Nothing">{One('progress')}</K.GlassEmptyState><K.GlassEmptyState title="Nothing">{One('search')}</K.GlassEmptyState>
  <K.GlassToaster toaster={K.toaster} /></main> }
