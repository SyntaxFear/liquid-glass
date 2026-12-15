import { useState } from 'react'
import * as Pop from '@/components/liquid-glass/glass-popover'
import * as Di from '@/components/liquid-glass/glass-dialog'
import * as Sh from '@/components/liquid-glass/glass-sheet'
import * as Hc from '@/components/liquid-glass/glass-hover-card'
import * as Cc from '@/components/liquid-glass/glass-choice-card'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassCopyButton } from '@/components/liquid-glass/glass-copy-button'
import { GlassItem, GlassItemGroup } from '@/components/liquid-glass/glass-item'
import { GlassChip, GlassChipGroup } from '@/components/liquid-glass/glass-chip'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import { GlassQuestionnaire } from '@/components/liquid-glass/glass-questionnaire'
import { GlassAccordion, GlassAccordionItem, GlassAccordionTrigger, GlassAccordionContent } from '@/components/liquid-glass/glass-accordion'
import { GlassFloatingWindow } from '@/components/liquid-glass/glass-floating-window'
import { GlassCarousel, GlassCarouselSlides, GlassCarouselItem, GlassCarouselControls } from '@/components/liquid-glass/glass-carousel'
import { GlassCollapsible, GlassCollapsibleTrigger, GlassCollapsibleContent } from '@/components/liquid-glass/glass-collapsible'
import { GlassCalendar } from '@/components/liquid-glass/glass-calendar'
import { GlassProse } from '@/components/liquid-glass/glass-typography'
import { GlassTabs } from '@/components/liquid-glass/glass-tabs'
import { GlassTimePicker } from '@/components/liquid-glass/glass-time-picker'
import { GlassDatePicker } from '@/components/liquid-glass/glass-date-picker'
import { GlassAlert } from '@/components/liquid-glass/glass-alert'
import { GlassSortableList } from '@/components/liquid-glass/glass-sortable-list'
import { GlassTreeView } from '@/components/liquid-glass/glass-tree-view'
import { createToaster, GlassToaster } from '@/components/liquid-glass/glass-toast'
import { GlassVideoPlayer } from '@/components/liquid-glass/glass-video-player'
import { GlassCommandDialog } from '@/components/liquid-glass/glass-command'
const w: any = typeof window === 'undefined' ? {} : window
const say = (k: string, v: any) => (w.log ??= []).push(k + ':' + JSON.stringify(v))
const outer: Record<string, any> = {
  dialog: (c: any) => <Di.GlassDialog onOpenChange={(o) => say('outer', o)}><Di.GlassDialogTrigger data-t="">T</Di.GlassDialogTrigger><Di.GlassDialogContent><Di.GlassDialogTitle>Outer</Di.GlassDialogTitle>{c}</Di.GlassDialogContent></Di.GlassDialog>,
  popover: (c: any) => <Pop.GlassPopover onOpenChange={(o) => say('outer', o)}><Pop.GlassPopoverTrigger data-t="">T</Pop.GlassPopoverTrigger><Pop.GlassPopoverContent><button>first</button>{c}</Pop.GlassPopoverContent></Pop.GlassPopover>,
  sheet: (c: any) => <Sh.GlassSheet onOpenChange={(o) => say('outer', o)}><Sh.GlassSheetTrigger data-t="">T</Sh.GlassSheetTrigger><Sh.GlassSheetContent><Sh.GlassSheetTitle>Outer</Sh.GlassSheetTitle>{c}</Sh.GlassSheetContent></Sh.GlassSheet>,
}
const inner: Record<string, any> = {
  dialog: (p: any) => <Di.GlassDialog {...p}><Di.GlassDialogContent><Di.GlassDialogTitle>INNER</Di.GlassDialogTitle></Di.GlassDialogContent></Di.GlassDialog>,
  sheet: (p: any) => <Sh.GlassSheet {...p}><Sh.GlassSheetContent><Sh.GlassSheetTitle>INNER</Sh.GlassSheetTitle></Sh.GlassSheetContent></Sh.GlassSheet>,
  popover: (p: any) => <Pop.GlassPopover {...p}><Pop.GlassPopoverTrigger>IT</Pop.GlassPopoverTrigger><Pop.GlassPopoverContent>INNER</Pop.GlassPopoverContent></Pop.GlassPopover>,
  window: (p: any) => <GlassFloatingWindow title="W" {...p}>INNER</GlassFloatingWindow>,
}
const Ctl = ({ k }: any) => { const [o, s] = useState(true); return inner[k]({ open: o, onOpenChange: (x: boolean) => { say('in', x); s(x) } }) }
const nest: Record<string, any> = {}
for (const o of Object.keys(outer)) for (const i of Object.keys(inner)) {
  nest[`nd-${o}-${i}`] = () => outer[o](inner[i]({ defaultOpen: true, onOpenChange: (x: boolean) => say('in', x) }))
  nest[`nc-${o}-${i}`] = () => outer[o](<Ctl k={i} />)
}
const formIn = (Close: any) => <form method="dialog" onSubmit={(e) => { say('submit', Object.fromEntries(new FormData(e.currentTarget))) }}><GlassInput name="n" aria-label="n" required /><Close type="submit" variant="solid" value="sv">Save</Close></form>
const car = (c: string, o?: any) => <GlassCarousel aria-label="c" data-p={c} className={c} {...o}><GlassCarouselSlides>{Array.from({ length: 4 }, (_, i) => <GlassCarouselItem key={i}><div className="h-20 rounded-xl bg-blue-500">{i}</div></GlassCarouselItem>)}</GlassCarouselSlides><GlassCarouselControls /></GlassCarousel>
const poster = 'data:image/svg+xml,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="80" height="80"><path fill="red" d="M0 0h80v80H0z"/></svg>')
const wide = ['w-160', 'w-[640px]', 'w-[40rem] p-0 rounded-2xl', 'max-w-160', 'w-160 max-w-full', 'w-full']
const dl: Record<string, any> = {}
wide.forEach((c, i) => { dl['dw-' + i] = () => <Di.GlassDialog defaultOpen><Di.GlassDialogContent className={c}><Di.GlassDialogTitle>D</Di.GlassDialogTitle><p>{'words '.repeat(60)}</p></Di.GlassDialogContent></Di.GlassDialog>; dl['sw-' + i] = () => <Sh.GlassSheet defaultOpen><Sh.GlassSheetContent className={c}><Sh.GlassSheetTitle>D</Sh.GlassSheetTitle><p>{'words '.repeat(60)}</p></Sh.GlassSheetContent></Sh.GlassSheet>; dl['ew-' + i] = () => <Sh.GlassSheet side="end" defaultOpen><Sh.GlassSheetContent className={c}><Sh.GlassSheetTitle>D</Sh.GlassSheetTitle><p>{'words '.repeat(60)}</p></Sh.GlassSheetContent></Sh.GlassSheet>; dl['cw-' + i] = () => <GlassCommandDialog defaultOpen className={c} items={[{ value: 'a', label: 'A' }]} /> })
export default {
  ...dl,
  auto: () => <GlassVideoPlayer label="v" src="m.webm" poster={poster} autoPlay muted loop />,
  noauto: () => <GlassVideoPlayer label="v" src="m.webm" poster={poster} />,
  toastpop: () => { const [toast] = useState(() => createToaster()); return <><Pop.GlassPopover onOpenChange={(o, d: any) => say('pop', [o, d?.reason])}><Pop.GlassPopoverTrigger data-t="">T</Pop.GlassPopoverTrigger><Pop.GlassPopoverContent><button onClick={() => toast('Booked', { description: <>Code <GlassCopyButton variant="text" value="NX-4821" /></>, action: { label: 'Open' }, duration: 60000 } as any)}>notify</button><GlassInput aria-label="n" /></Pop.GlassPopoverContent></Pop.GlassPopover><GlassToaster toaster={toast} title="N" /></> },
  widths: () => <div className="grid w-full gap-4">{['w-60', 'w-[300px]', 'max-w-60', 'size-60'].map((c) => <div key={c} data-row={c}>{car(c)}{car(c, { orientation: 'vertical', height: '200px' })}<GlassCollapsible><GlassCollapsibleTrigger data-p={c} className={c}>Tr</GlassCollapsibleTrigger><GlassCollapsibleContent>x</GlassCollapsibleContent></GlassCollapsible><GlassProse data-p={c} className={c}><p>Prose of some length that would be wide, so wide that it has to wrap.</p></GlassProse><GlassAlert data-p={c} className={c} title="Alert title" /></div>)}</div>,
  ...nest,
  fpop: () => <Pop.GlassPopover onOpenChange={(o, d: any) => say('pop', [o, d?.reason, d?.returnValue])}><Pop.GlassPopoverTrigger data-t="">T</Pop.GlassPopoverTrigger><Pop.GlassPopoverContent>{formIn(Pop.GlassPopoverClose)}</Pop.GlassPopoverContent></Pop.GlassPopover>,
  fsheet: () => <Sh.GlassSheet onOpenChange={(o, d: any) => say('sheet', [o, d?.reason, d?.returnValue])}><Sh.GlassSheetTrigger data-t="">T</Sh.GlassSheetTrigger><Sh.GlassSheetContent><Sh.GlassSheetTitle>S</Sh.GlassSheetTitle>{formIn(Sh.GlassSheetClose)}</Sh.GlassSheetContent></Sh.GlassSheet>,
  cchoice: () => <Cc.GlassChoiceCardGroup aria-label="g" onValueChange={(v: any) => say('v', v)}>{['a', 'b'].map((v) => <Cc.GlassChoiceCard key={v} value={v} title={'Plan ' + v}><span>Code <GlassCopyButton variant="text" value={'CODE-' + v} /></span></Cc.GlassChoiceCard>)}</Cc.GlassChoiceCardGroup>,
  cquest: () => <GlassQuestionnaire onComplete={(a: any) => say('done', a)} questions={[{ id: 'q', type: 'single', title: 'Q1', description: <>See <GlassCopyButton variant="text" value="DOC-1" /></>, options: [{ value: 'a', label: 'A' }, { value: 'b', label: 'B' }], optional: true }, { id: 'r', type: 'text', title: 'Q2' }] as any} />,
  cquestback: () => null,
  items: () => { const [r, s] = useState(['a', 'b', 'c', 'd']); const [ask, setAsk] = useState<string | null>(null); return <><GlassItemGroup aria-label="l" className="w-80">{r.map((x) => <GlassItem key={x} title={'Row ' + x} description="more" onClick={() => say('press', x)} swipeActions={[{ label: 'Delete', tone: 'red', onSelect: () => { say('del', x); s((l) => l.filter((y) => y !== x)) } }, { label: 'Ask', tone: 'red', onSelect: () => { say('ask', x); setAsk(x) } }, { label: 'Pin', onSelect: () => say('pin', x) }]} />)}</GlassItemGroup><Di.GlassDialog alert open={ask !== null} onOpenChange={(o) => { say('dlg', o); if (!o) setAsk(null) }}><Di.GlassDialogContent><Di.GlassDialogTitle>Delete {ask}?</Di.GlassDialogTitle><Di.GlassDialogClose>Cancel</Di.GlassDialogClose></Di.GlassDialogContent></Di.GlassDialog></> },
  chips: () => { const [r, s] = useState(Array.from({ length: 12 }, (_, i) => 'Chip number ' + i)); w.set = s; return <div className="w-96"><GlassChipGroup aria-label="c">{r.map((x) => <GlassChip key={x} onRemove={() => s((l) => l.filter((y) => y !== x))}>{x}</GlassChip>)}</GlassChipGroup><p id="under">under</p></div> },
  offs: () => { const [d, s] = useState(false); w.set = s; return <div className="flex gap-2"><GlassButton asChild disabled={d} onClick={() => say('rest', 1)}><a href="#x" onClick={() => say('own', 1)}>Link</a></GlassButton><GlassButton asChild disabled={d}><Pop.GlassPopoverTrigger>nope</Pop.GlassPopoverTrigger></GlassButton></div> },
  acc: () => <GlassAccordion defaultValue={['v2']} multiple>{[1, 2, 3].map((i) => <GlassAccordionItem key={i} value={'v' + i}><GlassAccordionTrigger>{`A rather long question number ${i} that has to take two lines on a phone?`}</GlassAccordionTrigger><GlassAccordionContent>Answer {i}. Some text of it that is long enough to wrap in the card for a while.</GlassAccordionContent></GlassAccordionItem>)}</GlassAccordion>,
} as Record<string, any>
