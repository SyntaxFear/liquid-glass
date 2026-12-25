// @ts-nocheck
import { useState } from 'react'
import { GlassSortableList } from '@/components/liquid-glass/glass-sortable-list'
import { GlassListbox } from '@/components/liquid-glass/glass-listbox'
import { GlassTreeView } from '@/components/liquid-glass/glass-tree-view'
import { GlassItem, GlassItemGroup } from '@/components/liquid-glass/glass-item'
import { GlassChip, GlassChipGroup } from '@/components/liquid-glass/glass-chip'
import { GlassKanban } from '@/components/liquid-glass/glass-kanban'
import { GlassMarquee } from '@/components/liquid-glass/glass-marquee'
import { GlassEventCalendar } from '@/components/liquid-glass/glass-event-calendar'
import { GlassNavigationMenu, GlassNavigationMenuItem, GlassNavigationMenuLink } from '@/components/liquid-glass/glass-navigation-menu'
import { GlassScrollArea } from '@/components/liquid-glass/glass-scroll-area'
import { GlassSoftButton } from '@/components/liquid-glass/glass-soft-button'
import { GlassImage } from '@/components/liquid-glass/glass-aspect-ratio'
import { GlassStat, GlassStatGroup } from '@/components/liquid-glass/glass-stat'
import { GlassPromptInput } from '@/components/liquid-glass/glass-prompt-input'
import { GlassNativeSelect } from '@/components/liquid-glass/glass-native-select'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import { GlassSelect } from '@/components/liquid-glass/glass-select'
import { GlassSearch } from '@/components/liquid-glass/glass-search'
import { GlassStepper } from '@/components/liquid-glass/glass-stepper'
import { GlassTrace } from '@/components/liquid-glass/glass-trace'
import { GlassDateReel } from '@/components/liquid-glass/glass-date-reel'
import { GlassQuestionnaire } from '@/components/liquid-glass/glass-questionnaire'
import { GlassCommand } from '@/components/liquid-glass/glass-command'
import { GlassDialog, GlassDialogContent, GlassDialogTitle, GlassDialogFooter, GlassDialogClose } from '@/components/liquid-glass/glass-dialog'
import { GlassSheet, GlassSheetContent, GlassSheetTitle, GlassSheetFooter, GlassSheetClose } from '@/components/liquid-glass/glass-sheet'
import { GlassPopover, GlassPopoverTrigger, GlassPopoverContent, GlassPopoverTitle } from '@/components/liquid-glass/glass-popover'
import { GlassTooltip, GlassTooltipTrigger, GlassTooltipContent } from '@/components/liquid-glass/glass-tooltip'
import { GlassHoverCard, GlassHoverCardTrigger, GlassHoverCardContent } from '@/components/liquid-glass/glass-hover-card'
import { GlassAvatar } from '@/components/liquid-glass/glass-avatar'
import { GlassSparkline } from '@/components/liquid-glass/glass-chart'
const long = 'Uluslararası Karadeniz Kıyı Taşımacılığı ve Lojistik Hizmetleri Anonim Şirketi'
const o = [long, 'Two with a longer name', 'c'].map((label, i) => ({ value: 'v' + i, label }))
const colsK = [{ value: 'a', label: 'To do' }, { value: 'b', label: 'Doing', limit: 1 }, { value: 'c', label: 'Empty' }]
const cards = Array.from({ length: 9 }, (_, i) => ({ value: 'w' + i, label: 'Card ' + i, column: i % 3 === 2 ? 'b' : 'a' }))
const events = [{ value: 'x', label: 'Dentist', start: '2026-10-14T09:00', end: '2026-10-14T10:30' }, { value: 'y', label: 'n', start: '2026-10-14T09:15', tone: 'neutral' }, { value: 'z', label: 'Off', start: '2026-10-15' }]
const Side = () => <nav className="w-32 shrink-0 rounded-xl bg-current/5 p-4">Menu<br />Trips<br />People</nav>
const KB = (p) => <GlassKanban aria-label="k" defaultColumns={colsK} defaultCards={cards} {...p} />, EV = (p) => <GlassEventCalendar defaultEvents={events} defaultDate="2026-10-14" today="2026-10-14" {...p} />
const MQ = (p) => <GlassMarquee orientation="vertical" aria-label="m" {...p}><b>Tide</b><b>Wayfare</b><b>Nordwind</b></GlassMarquee>
const kinds = { kanban: KB, events: EV, marquee: MQ }
export const boards = () => { const q = new URLSearchParams(location.search), ks = (q.get('k') || 'kanban,events,marquee').split(','); return <div className="flex w-full flex-col gap-4">{ks.map((k) => { const C = kinds[k]; return <div key={k} className="flex flex-col gap-4">
  <div data-b={k + ' none'}><C /></div>
  <div data-b={k + ' flex-1 beside a menu'} className="flex gap-4"><Side /><C className="min-w-0 flex-1" /></div>
  <div data-b={k + ' flex-1 items-start'} className="flex items-start gap-4"><Side /><C className="flex-1" /></div>
  <div data-b={k + ' max-h-72'}><C className="max-h-72" /></div>
  <div data-b={k + ' flex-1 in a column of 300'} className="flex h-[300px] flex-col"><p>Head</p><C className="min-h-0 flex-1" /></div>
  <div data-b={k + ' flex-1 in a column of 300, no min-h-0'} className="flex h-[300px] flex-col"><p>Head</p><C className="flex-1" /></div>
  <div data-b={k + ' flex-1 in a row of 300'} className="flex h-[300px]"><Side /><C className="min-w-0 flex-1" /></div>
  <div data-b={k + ' flex-1 in a column'} className="flex flex-col"><p>Head</p><C className="flex-1" /></div>
  <div data-b={k + ' sm:h-60'}><C className="sm:h-60" /></div>
  <div data-b={k + ' lg:h-60'}><C className="2xl:h-60" /></div>
  <div data-b={k + ' h-60 w-80'}><C className="h-60 w-80" /></div>
  <div data-b={k + ' grid'} className="grid grid-cols-[auto_1fr] gap-4"><Side /><C /></div></div> })}</div> }
export const pic2 = () => <div className="flex w-full flex-col gap-4"><div className="flex gap-4"><Side /><KB className="min-w-0 flex-1" /></div><div className="flex gap-4"><Side /><EV className="min-w-0 flex-1" /></div></div>
export const pic2b = () => <div className="flex w-full flex-col gap-4"><KB className="max-h-72" /><EV className="max-h-72" /></div>
const P = { sortable: (c) => <GlassSortableList defaultItems={o} className={c} />, listbox: (c) => <GlassListbox aria-label="l" options={o} defaultValue="v1" className={c} />, tree: (c) => <GlassTreeView aria-label="t" items={[{ ...o[0], children: o.slice(1) }]} defaultExpanded={['v0']} className={c} />, chips: (c) => <GlassChipGroup aria-label="c" className={c}>{o.map((x) => <GlassChip key={x.value} onRemove={() => {}}>{x.label}</GlassChip>)}</GlassChipGroup> }
export const two = () => <div className="flex w-[560px] max-w-full flex-col gap-4">{Object.keys(P).map((k) => <div key={k} data-b={k} className="flex gap-4 rounded border border-dashed border-current/20 p-2">{P[k]('flex-1')}{P[k]('flex-1')}</div>)}
  <div className="flex items-start gap-4 rounded border border-dashed border-current/20 p-2">{P.listbox()}<p className="shrink-0">Beside it</p></div></div>
export const empty = () => <div className="flex w-[560px] max-w-full flex-col items-start gap-4"><GlassSortableList aria-label="e" items={[]} className="w-fit" /><GlassSortableList aria-label="f" items={[]} className="w-fit" empty={<b>Mine</b>} /><GlassSortableList aria-label="g" items={[]} /><GlassSortableList aria-label="h" items={[]} className="h-40 w-60" empty={long} /></div>
const One = ({ id, ...p }) => { const [v, s] = useState(p.mode === 'time' ? '08:00' : '2026-05-05T08:00'); return <div data-r={id}><GlassDateReel aria-label={id} value={v} onValueChange={s} intro={false} {...p} /><output>{v}</output></div> }
export const reels = () => <div className="flex flex-col gap-4"><One id="s1" locale="en-US" /><One id="s5" locale="en-US" minuteStep={5} /><One id="s15" locale="en-US" minuteStep={15} mode="time" /><One id="h24" locale="tr" minuteStep={5} mode="time" /></div>
export const nav = () => { const m = (c) => <GlassNavigationMenu aria-label="Main" className={c}>{['Travel', 'Guides', 'Prices', 'Journal', 'Partners', 'Company'].map((x) => <GlassNavigationMenuItem key={x}><GlassNavigationMenuLink href="#">{x}</GlassNavigationMenuLink></GlassNavigationMenuItem>)}</GlassNavigationMenu>; const strip = <GlassScrollArea orientation="horizontal" aria-label="s" contentClassName="gap-2 p-2">{'abcdefgh'.split('').map((c) => <GlassSoftButton key={c}>Button {c}</GlassSoftButton>)}</GlassScrollArea>
  return <div className="flex w-[430px] max-w-full flex-col gap-4 overflow-visible"><div data-b="nav row" className="flex items-center gap-4 border border-dashed border-current/20 p-2"><b>Wayfare</b>{m()}</div><div data-b="nav centred" className="grid place-items-center border border-dashed border-current/20 p-2">{m()}</div><div data-b="strip items-start" className="flex flex-col items-start border border-dashed border-current/20 p-2">{strip}</div></div> }
const PIC = 'data:image/svg+xml,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="900" height="600"><rect width="900" height="600" fill="#f6b38b"/><circle cx="620" cy="220" r="110" fill="#e24"/><rect y="420" width="900" height="180" fill="#168"/></svg>')
export const size = () => <div className="flex w-full flex-col items-stretch gap-4"><div className="flex gap-3"><GlassImage src={PIC} alt="Bay" className="size-24" /><p>{long} {long} {long}</p></div><GlassStatGroup aria-label="s" className="w-60"><GlassStat label="Nights" value={962} /></GlassStatGroup><GlassPromptInput placeholder="Ask" onSend={() => {}} className="w-60" /><GlassStepper aria-label="s" steps={[{ value: 'a', label: 'Address' }, { value: 'b', label: 'Pay' }]} className="w-60" /><GlassTrace className="w-60" defaultOpen steps={[{ id: 'a', kind: 'think', title: 'Thought about it' }]} />
  <GlassNativeSelect aria-label="n" options={o} className="max-w-40" /><GlassInput aria-label="i" placeholder="max-w-40" className="max-w-40" /><GlassSearch label="S" placeholder="w-56" layers={[]} className="w-56" /><div className="w-52 border border-dashed border-current/20 p-2"><GlassSelect label="Pay to" options={o} defaultValue="v0" /></div><GlassSelect label="w-36" options={o} defaultValue="v0" className="w-36" /></div>
export const nested = () => <div className="flex w-full flex-col items-center gap-4"><GlassCommand items={[{ value: 'x', label: 'New trip' }]} className="max-w-sm" /><GlassQuestionnaire aria-label="q" className="max-w-sm" questions={[{ id: 'a', title: 'Who?', options: [{ value: '1', label: 'Me' }] }]} onComplete={() => {}} /></div>

export const reelsU = () => <form id="f" className="flex flex-col gap-4" onSubmit={(e) => { e.preventDefault(); document.title = new FormData(e.currentTarget).get('t') }}><div data-r="s5"><GlassDateReel aria-label="u" name="t" mode="time" defaultValue="08:00" locale="en-US" minuteStep={5} intro={false} onValueChange={(v) => { document.querySelector('#o').textContent = v }} /><output id="o" /></div><button>Send</button></form>

// w-60 w-12 h-12 max-w-40 max-h-32 rounded-xl p-8 px-4 pt-10 w-full h-6 sm:w-80
export const over = () => { const q = new URLSearchParams(location.search), c = q.get('cls') ?? '', side = q.get('side') || 'bottom'; const W = <>{long} {long}</>; return <div>{{ dialog: <GlassDialog defaultOpen><GlassDialogContent data-x="" className={c}><GlassDialogTitle>Archive?</GlassDialogTitle>{W}<GlassDialogFooter><GlassDialogClose>No</GlassDialogClose><GlassDialogClose variant="solid">Yes</GlassDialogClose></GlassDialogFooter></GlassDialogContent></GlassDialog>,
  sheet: <GlassSheet defaultOpen side={side}><GlassSheetContent data-x="" className={c}><GlassSheetTitle>Filters</GlassSheetTitle>{W}<GlassSheetFooter><GlassSheetClose>No</GlassSheetClose></GlassSheetFooter></GlassSheetContent></GlassSheet>,
  popover: <GlassPopover defaultOpen><GlassPopoverTrigger>Open</GlassPopoverTrigger><GlassPopoverContent data-x="" className={c}><GlassPopoverTitle>Remind</GlassPopoverTitle>{W}</GlassPopoverContent></GlassPopover>,
  tooltip: <GlassTooltip defaultOpen><GlassTooltipTrigger>T</GlassTooltipTrigger><GlassTooltipContent data-x="" className={c}>{W}</GlassTooltipContent></GlassTooltip>,
  hover: <GlassHoverCard defaultOpen><GlassHoverCardTrigger href="#">T</GlassHoverCardTrigger><GlassHoverCardContent data-x="" className={c}>{W}</GlassHoverCardContent></GlassHoverCard>,
  small: <div className="flex flex-col gap-3"><GlassAvatar name="Ana B" className="w-12" data-x="" /><GlassAvatar name="Ana B" className="h-12" data-x="" /><GlassSparkline data={[1, 3, 2]} className="w-full" data-x="" /><GlassSparkline data={[1, 3, 2]} className="h-6" data-x="" /></div> }[q.get('o')]}</div> }
export const pic3 = () => <div className="flex w-full gap-4"><Side /><div className="min-w-0 flex-1"><EV /></div></div>
