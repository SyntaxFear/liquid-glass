import { useState, type ReactNode } from 'react'
import { GlassAccordion, GlassAccordionItem, GlassAccordionTrigger, GlassAccordionContent } from '@/components/liquid-glass/glass-accordion'
import { GlassBentoGrid, GlassBentoTile } from '@/components/liquid-glass/glass-bento-grid'
import { GlassCallAction, GlassCallControl, GlassCallControls } from '@/components/liquid-glass/glass-call-controls'
import { GlassCardStack } from '@/components/liquid-glass/glass-card-stack'
import { GlassCarousel, GlassCarouselControls, GlassCarouselItem, GlassCarouselNext, GlassCarouselSlides } from '@/components/liquid-glass/glass-carousel'
import { GlassCollapsible, GlassCollapsibleContent, GlassCollapsibleTrigger } from '@/components/liquid-glass/glass-collapsible'
import { GlassCommentThread, type GlassComment } from '@/components/liquid-glass/glass-comment-thread'
import { GlassDescriptionItem, GlassDescriptionList } from '@/components/liquid-glass/glass-description-list'
import { GlassDialog, GlassDialogContent, GlassDialogTitle, GlassDialogTrigger } from '@/components/liquid-glass/glass-dialog'
import { GlassDurationPicker } from '@/components/liquid-glass/glass-duration-picker'
import { GlassFollowButton } from '@/components/liquid-glass/glass-follow-button'
import { GlassIconPanel, GlassIconPicker, type GlassIcon } from '@/components/liquid-glass/glass-icon-picker'
import { GlassItem, GlassItemGroup } from '@/components/liquid-glass/glass-item'
import { GlassJsonViewer } from '@/components/liquid-glass/glass-json-viewer'
import { GlassLikeButton } from '@/components/liquid-glass/glass-like-button'
import { GlassLockScreen } from '@/components/liquid-glass/glass-lock-screen'
import { GlassNavbar, GlassNavbarBrand } from '@/components/liquid-glass/glass-navbar'
import { GlassPopover, GlassPopoverContent, GlassPopoverTitle, GlassPopoverTrigger } from '@/components/liquid-glass/glass-popover'
import { GlassRadialMenu } from '@/components/liquid-glass/glass-radial-menu'
import { GlassResultPage, GlassResultPageAction } from '@/components/liquid-glass/glass-result-page'
import { GlassSankeyChart } from '@/components/liquid-glass/glass-sankey-chart'
import { GlassScrollProgress } from '@/components/liquid-glass/glass-scroll-progress'
import { GlassSheet, GlassSheetBody, GlassSheetContent, GlassSheetTitle, GlassSheetTrigger } from '@/components/liquid-glass/glass-sheet'
import { GlassSpotlightCard, GlassSpotlightGroup } from '@/components/liquid-glass/glass-spotlight-card'
import { GlassTabs } from '@/components/liquid-glass/glass-tabs'

const q = new URLSearchParams(location.search)
const size = (q.get('size') ?? undefined) as any
const flows = [
  { from: 'Salary', to: 'Budget', value: 3200 }, { from: 'Garden flat', to: 'Budget', value: 900 }, { from: 'Budget', to: 'Home', value: 1750 },
  { from: 'Budget', to: 'Food', value: 780 }, { from: 'Budget', to: 'Savings', value: 1150 }, { from: 'Home', to: 'Rent', value: 1300 }, { from: 'Home', to: 'Power', value: 450 },
]
const order = { id: 4120, status: 'paid', customer: { name: 'Ana Beridze', email: 'ana@example.com' }, items: [{ sku: 'LAMP-02', price: 48.5 }, { sku: 'RUG-11', price: 120 }], tags: ['first order', 'fragile'], note: 'Please ring twice, the bell is quiet.' }
const dot = (n: number) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r={3 + (n % 7)} /><path d={`M4 ${4 + (n % 9)}h16`} /></svg>
export const ICONS: GlassIcon[] = Array.from({ length: 90 }, (_, i) => ({ name: `icon-${i}`, group: ['Places', 'Nature', 'Food'][Math.floor(i / 30)], icon: dot(i) }))
const acts = ['Photo', 'Note', 'Place', 'Voice', 'Link'].map((label, i) => ({ label, icon: dot(i), onSelect: () => {} }))
const NOW = Date.now()
export const talk: GlassComment[] = [
  { id: 'a', author: 'Ana Beridze', time: NOW - 7200000, body: 'The bridge is closed until May.', likes: 4, liked: true, mine: true, replies: [
    { id: 'b', author: 'Kwame Mensah', time: NOW - 3600000, body: 'Then we go round by the lake.', likes: 1, replies: [{ id: 'c', author: 'Yuki Ono', time: NOW - 60000, body: 'That is two hours more, and there is snow.' }] },
  ] },
  { id: 'd', author: 'Tomás Rivera', time: NOW - 100000, body: 'I can drive.' },
]
const Pic = ({ c = '#f6b48f' }) => <div className="absolute inset-0" style={{ background: c }}><span className="absolute bottom-0 inset-x-0 h-1/4 bg-[#24506e]" /></div>
const Details = ({ bare }: { bare?: boolean }) => <GlassDescriptionList variant={bare ? 'bare' : undefined}><GlassDescriptionItem label="Booking" copy>SV-2041</GlassDescriptionItem><GlassDescriptionItem label="Leaves">Friday 9 January, 07:40</GlassDescriptionItem></GlassDescriptionList>
export const C: Record<string, () => ReactNode> = {
  follow: () => <div className="flex flex-wrap gap-2"><GlassFollowButton size={size} aria-label="Follow A" /><GlassFollowButton size={size} defaultPressed aria-label="Follow B" /><GlassFollowButton size={size} variant="soft" aria-label="Follow C" /><GlassFollowButton size={size} iconOnly aria-label="Follow D" /></div>,
  like: () => <div className="flex flex-wrap gap-2"><GlassLikeButton size={size} count={1283} /><GlassLikeButton size={size} count={43} defaultPressed showLabel /><GlassLikeButton size={size} variant="soft" count={9} /><GlassLikeButton size={size} /></div>,
  sankey: () => <GlassSankeyChart aria-label="Money" data={flows} defaultActive="Budget" />,
  bento: () => <GlassBentoGrid><GlassBentoTile across={2} down={2} media={<Pic />} title="The house on the quay" description="Four rooms over the water." /><GlassBentoTile title="Tonight">75</GlassBentoTile><GlassBentoTile title="Rating">4.9</GlassBentoTile><GlassBentoTile across={2} title="Bookings" description="The last twelve weeks" /></GlassBentoGrid>,
  json: () => <GlassJsonViewer size={size} title="order.json" search="Search" data={order} defaultExpanded={2} />,
  lock: () => <div className="relative h-96 w-full overflow-hidden rounded-3xl"><button>Under</button><GlassLockScreen inline wallpaper={<Pic c="#445" />} check={(c) => c === '1234'} start={<GlassFollowButton iconOnly size="lg" />}><GlassItemGroup><GlassItem title="Ana Beridze" description="The jeep leaves at six" meta="2 min" /></GlassItemGroup></GlassLockScreen></div>,
  spot: () => <GlassSpotlightGroup className="grid grid-cols-2 gap-3"><GlassSpotlightCard className="p-5">Everywhere</GlassSpotlightCard><GlassSpotlightCard variant="glass" className="p-5">Locked</GlassSpotlightCard></GlassSpotlightGroup>,
  duration: () => <GlassDurationPicker aria-label="Cook for" step={5} defaultValue={45 * 60000} />,
  duration4: () => <GlassDurationPicker aria-label="Cook for" units={['days', 'hours', 'minutes', 'seconds']} defaultValue={45 * 60000} />,
  icons: () => <GlassIconPicker size={size} icons={ICONS} defaultValue="icon-70" />,
  iconpanel: () => <GlassIconPanel icons={ICONS} defaultValue="icon-70" />,
  radial: () => <div className="grid h-60 place-items-center"><GlassRadialMenu size={size} label="Insert" defaultOpen items={acts} /></div>,
  scroll: () => <div className="relative w-full overflow-hidden rounded-2xl bg-white text-black"><GlassScrollProgress className="absolute" /><div data-box="" className="h-52 overflow-y-auto p-4" ref={(el) => { if (el) el.scrollTop = 200 }}>{Array.from({ length: 12 }, (_, i) => <p key={i} className="py-4">The last ferry leaves at ten past eleven {i}</p>)}</div></div>,
  result: () => <GlassResultPage autoFocus size={(size ?? 'md') as any} kind="done" title="You are going to Svaneti" details={<Details bare />} actions={<><GlassResultPageAction>To my trips</GlassResultPageAction><GlassResultPageAction variant="quiet">Once more</GlassResultPageAction></>}>The tickets are on their way to mina@example.com.</GlassResultPage>,
  stack: () => <GlassCardStack aria-label="Tips">{['Pack the tent last', 'Eat before you are hungry', 'Turn back at two', 'Ask at the last house'].map((t) => <article key={t} className="h-28"><h3 className="font-semibold">{t}</h3><p className="text-sm">Whatever the top looks like by then.</p></article>)}</GlassCardStack>,
  call: () => <GlassCallControls size={size} startedAt={NOW - 724000}><GlassCallControl kind="microphone" level={0.7} /><GlassCallControl kind="camera" defaultPressed /><GlassCallControl kind="screen" /><GlassCallControl kind="hand" /><GlassCallAction kind="leave" /></GlassCallControls>,
  calls: () => <GlassCallControls size={size} showLabels status="Calling…"><GlassCallControl kind="microphone" level={0.7} /><GlassCallControl kind="camera" defaultPressed /><GlassCallControl kind="screen" /><GlassCallAction kind="leave" /></GlassCallControls>,
  talk: () => <GlassCommentThread aria-label="Comments" comments={talk} onSend={() => {}} onLike={() => {}} onEdit={() => {}} onRemove={() => {}} />,
}
const One = () => <>{(q.get('c') ?? 'follow').split(',').map((c) => { const X = C[c]; return <div key={c} data-one={c} className="min-w-0"><X /></div> })}</>
const Later = ({ children }: { children: (on: boolean) => ReactNode }) => { const [on, set] = useState(false); return <div className="p-4"><button data-go="" onClick={() => set(!on)}>go</button>{children(on)}</div> }
const P: Record<string, () => ReactNode> = {
  dialog: () => <GlassDialog><GlassDialogTrigger data-go="">go</GlassDialogTrigger><GlassDialogContent><GlassDialogTitle>Title</GlassDialogTitle><One /></GlassDialogContent></GlassDialog>,
  popover: () => <div className="grid h-[600px] place-items-center"><GlassPopover><GlassPopoverTrigger data-go="">go</GlassPopoverTrigger><GlassPopoverContent><GlassPopoverTitle>Title</GlassPopoverTitle><One /></GlassPopoverContent></GlassPopover></div>,
  tabs: () => { const [v, set] = useState('a'); return <div className="p-4"><GlassTabs aria-label="T" value={v} onValueChange={set} options={[{ value: 'a', label: 'A' }, { value: 'b', label: 'B' }]} /><div hidden={v !== 'b'} className="w-96 pt-4"><One /></div><button data-go="" onClick={() => set('b')}>go</button></div> },
  accordion: () => <div className="w-96 p-4"><GlassAccordion variant="tiles" className="w-full"><GlassAccordionItem value="a"><GlassAccordionTrigger data-go="">go</GlassAccordionTrigger><GlassAccordionContent><One /></GlassAccordionContent></GlassAccordionItem></GlassAccordion></div>,
  collapsible: () => <div className="w-96 p-4"><GlassCollapsible><GlassCollapsibleTrigger data-go="">go</GlassCollapsibleTrigger><GlassCollapsibleContent><One /></GlassCollapsibleContent></GlassCollapsible></div>,
  carousel: () => <GlassCarousel aria-label="Things" height="34rem" className="w-[640px]"><GlassCarouselSlides><GlassCarouselItem><p>First</p></GlassCarouselItem><GlassCarouselItem><div className="w-full p-6"><One /></div></GlassCarouselItem><GlassCarouselItem>Third</GlassCarouselItem></GlassCarouselSlides><GlassCarouselControls><GlassCarouselNext data-go="" /></GlassCarouselControls></GlassCarousel>,
  fixed: () => <Later>{(on) => on && <div className="fixed inset-x-10 bottom-4 h-80 overflow-y-auto rounded-3xl border bg-stage p-4"><p className="h-40">Before</p><One /><p className="h-96">After</p></div>}</Later>,
  navbar: () => <div className="h-[1600px]"><GlassNavbar><GlassNavbarBrand href="#">Way</GlassNavbarBrand></GlassNavbar><button data-go="" onClick={() => scrollTo(0, 60)}>go</button><div className="mt-20 w-96 p-4"><One /></div></div>,
}
for (const side of ['bottom', 'left', 'right', 'top'] as const) P[side] = () => <GlassSheet side={side}><GlassSheetTrigger data-go="">go</GlassSheetTrigger><GlassSheetContent><GlassSheetTitle>Title</GlassSheetTitle><GlassSheetBody><One /></GlassSheetBody></GlassSheetContent></GlassSheet>
export const Where = () => { const X = P[q.get('p') ?? 'dialog']; return <X /> }
export const Width = () => <div className="flex flex-wrap items-start gap-4 p-2">{(q.get('w') ?? '160,240,300').split(',').map((w) => <div key={w} data-w={w} style={{ width: +w }} className="border border-red-500"><One /></div>)}</div>
