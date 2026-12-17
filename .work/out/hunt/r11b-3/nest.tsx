// @ts-nocheck
import * as React from 'react'
import * as T from './things'
import { KINDS } from '../../src/docs/kinds'
export * from './boxes'
export const Check = () => { const all = KINDS.flatMap((k) => k.pages), mine = T.THINGS.map((x) => x[0]); window.__things = T.THINGS.map((x) => [x[0], x[2]]); return <pre id="chk">{JSON.stringify({ all: all.length, mine: mine.length, missing: all.filter((x) => !mine.includes(x)), extra: mine.filter((x) => !all.includes(x)) })}</pre> }
const Few = () => <><T.GlassButton size="sm">Move</T.GlassButton><T.GlassInput aria-label="n" className="w-32" defaultValue="Lisbon" /><T.GlassSoftButton>Soft</T.GlassSoftButton></>
export const Plates = () => <main className="flex flex-col gap-4 bg-[#ececee] p-5 text-[15px] text-neutral-900 dark:bg-[#131416] dark:text-white" style={{ width: 460 }}>
  <div data-g="page" className="flex gap-2"><Few /></div>
  <div data-g="your own box, white 5%" className="flex gap-2 rounded-2xl bg-black/5 p-3 dark:bg-white/5"><Few /></div>
  <T.GlassAlert tone="blue" title="Alert"><div data-g="alert" className="flex gap-2"><Few /></div></T.GlassAlert>
  <T.GlassMessage name="Mei"><div data-g="message" className="flex gap-2"><Few /></div></T.GlassMessage>
  <T.GlassPanel className="p-3"><div data-g="panel" className="flex gap-2"><Few /></div><T.GlassPanel className="mt-2 p-3"><div data-g="panel in panel" className="flex gap-2"><Few /></div></T.GlassPanel></T.GlassPanel>
  <T.GlassItemGroup aria-label="I"><T.GlassItem title="Row" selected onClick={() => {}} actions={<div data-g="chosen item" className="flex gap-2"><Few /></div>} /></T.GlassItemGroup>
  <T.GlassKanban aria-label="K" className="h-40" defaultColumns={[{ value: 'a', label: 'To do' }]} defaultCards={[{ value: '1', label: 'C', column: 'a' }]} renderCard={() => <div data-g="kanban card" className="flex gap-2 p-3"><Few /></div>} />
</main>
export const Prosed = () => <main className="p-5 text-neutral-900 dark:text-white" style={{ width: 460 }}><T.GlassProse><h3>Heading</h3><p>Before it.</p><T.GlassButton size="sm">Go</T.GlassButton><p>After it.</p><T.GlassInput aria-label="x" className="w-full" /><p>After</p><T.GlassAlert tone="blue" title="A">Text</T.GlassAlert><p>After</p><T.GlassSkeleton className="h-10 w-full" /><p>After</p><T.GlassTable aria-label="T"><T.GlassTableBody><T.GlassTableRow><T.GlassTableCell>Ana</T.GlassTableCell></T.GlassTableRow></T.GlassTableBody></T.GlassTable><p>After</p></T.GlassProse></main>
const Bd = ({ children }) => <T.GlassKanban aria-label="K" className="h-64" defaultColumns={[{ value: 'a', label: 'To do' }, { value: 'b', label: 'Done' }]} defaultCards={[{ value: '1', label: 'C', column: 'a' }, { value: '2', label: 'Two', column: 'a' }]} onCardsChange={() => { window.moved = (window.moved ?? 0) + 1 }} renderCard={(c) => c.value === '1' ? <div className="p-3">{children}</div> : <p className="p-3">Two</p>} />
export const SlideCard = () => <main className="p-5" style={{ width: 640 }}><Bd><T.GlassSlideToConfirm onConfirm={() => { window.done = 1 }}>Slide to approve</T.GlassSlideToConfirm></Bd></main>
export const Pages = () => <main className="flex flex-col gap-4 p-5" style={{ width: 640 }}>
  <T.GlassNavbar><T.GlassNavbarBrand href="#x">Way</T.GlassNavbarBrand><T.GlassNavbarActions><T.GlassPagination size="sm" pages={5} defaultPage={2} /></T.GlassNavbarActions></T.GlassNavbar>
  <T.GlassItemGroup aria-label="I"><T.GlassItem title="Row" onClick={() => {}} actions={<T.GlassPagination size="sm" pages={5} defaultPage={2} />} /></T.GlassItemGroup>
  <T.GlassToolbar aria-label="T"><T.GlassToolbarButton label="Pin" icon={T.I(T.PinIcon)} /><T.GlassPagination size="sm" pages={5} defaultPage={2} /></T.GlassToolbar>
  <div className="flex items-center justify-between gap-4"><p>1–10 of 48 guests</p><div className="flex items-center gap-2"><T.GlassSoftButton>Export</T.GlassSoftButton><T.GlassPagination size="sm" pages={5} defaultPage={2} /></div></div>
  <div className="flex items-center justify-between gap-4"><p className="shrink-0">1–10 of 48 guests</p><T.GlassPagination size="sm" pages={5} defaultPage={2} /></div>
  <T.GlassPagination size="sm" pages={5} defaultPage={2} />
  <div style={{ width: 120 }}><T.GlassPagination size="sm" pages={5} defaultPage={2} /></div>
</main>
const Sh = ({ side, snap, children }) => <T.GlassSheet side={side} snapPoints={snap} defaultOpen onOpenChange={(o) => { window.sheet = o }}><T.GlassSheetTrigger>Open</T.GlassSheetTrigger><T.GlassSheetContent><T.GlassSheetTitle>Filter</T.GlassSheetTitle><T.GlassSheetBody>{children}</T.GlassSheetBody></T.GlassSheetContent></T.GlassSheet>
const In = () => <div className="flex flex-col gap-6"><T.RangeSlider label="Price" value={40} /><T.GlassKnob aria-label="Bass" defaultValue={40} /><T.GlassSlideToConfirm onConfirm={() => { window.done = 1 }}>Slide to pay</T.GlassSlideToConfirm><T.DCompareSlider /></div>
export const SheetRight = () => <Sh side="right"><In /></Sh>
export const SheetLeft = () => <Sh side="left"><In /></Sh>
export const SheetBottom = () => <Sh side="bottom"><In /></Sh>
export const SheetTop = () => <Sh side="right"><div className="flex flex-col gap-3"><T.GlassSoftButton>All rooms</T.GlassSoftButton><T.Checkbox label="Breakfast" /></div></Sh>
import DColor from '../../src/docs/demos/glass-color-picker-basic'
export const Pull = () => { const [side, n] = new URLSearchParams(location.search).get('at').split('~'); const [v, set] = React.useState(false); const what = n.startsWith('x-') ? null : T.THINGS.find((x) => x[0] === n)[1]; return <Sh side={side}><div data-cell="" className="pb-40">{n === 'switch' ? <T.Switch label="Notify" checked={v} onChange={set} /> : what}</div></Sh> }
const Set = () => <div className="flex flex-col items-start gap-3"><T.GlassButton size="sm">Change</T.GlassButton><T.Checkbox label="By mail" checked /></div>
export const Tiles = () => <main className="p-5" style={{ width: 460 }}><T.GlassAccordion variant="tiles" defaultValue={['a']} className="w-full"><T.GlassAccordionItem value="a"><T.GlassAccordionTrigger>Password</T.GlassAccordionTrigger><T.GlassAccordionContent><Set /></T.GlassAccordionContent></T.GlassAccordionItem><T.GlassAccordionItem value="b"><T.GlassAccordionTrigger>Mail</T.GlassAccordionTrigger><T.GlassAccordionContent><Set /></T.GlassAccordionContent></T.GlassAccordionItem></T.GlassAccordion></main>
export const Pop = () => <main className="p-5"><T.GlassPopover defaultOpen><T.GlassPopoverTrigger>Open</T.GlassPopoverTrigger><T.GlassPopoverContent className="w-80"><T.GlassPopoverTitle>Title</T.GlassPopoverTitle><Set /></T.GlassPopoverContent></T.GlassPopover></main>
export const Event = () => { const [side, n] = new URLSearchParams(location.search).get('at').split('~'); return <main className="p-5 text-neutral-900 dark:text-white" style={{ width: 860 }}><T.GlassEventCalendar defaultEvents={[{ value: 'e', label: 'Boat', start: '2026-10-14T10:00', end: '2026-10-14T12:00' }]} view="day" views={['day']} date="2026-10-14" from="08:00" to="18:00" now="2026-10-14T09:40" onEventChange={() => { window.__hits = (window.__hits ?? []).concat('moved') }} renderEvent={() => <div data-cell={n} className="flex w-80 flex-col gap-4 p-4">{T.THINGS.find((x) => x[0] === n)[1]}</div>} /></main> }
export const CarSlide = () => <main className="p-5" style={{ width: 460 }}><T.GlassCarousel aria-label="C" className="w-full"><T.GlassCarouselSlides><T.GlassCarouselItem><div className="flex h-60 flex-col gap-4 rounded-3xl bg-white p-10"><T.RangeSlider label="Size" value={40} /><T.GlassKnob aria-label="Bass" defaultValue={40} /></div></T.GlassCarouselItem><T.GlassCarouselItem><div className="h-60 rounded-3xl bg-white p-10">Two</div></T.GlassCarouselItem></T.GlassCarouselSlides></T.GlassCarousel></main>
