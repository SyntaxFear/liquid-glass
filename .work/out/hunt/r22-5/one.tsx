import { useState, useEffect } from 'react'
import { GlassCardStack } from '@/components/liquid-glass/glass-card-stack'
import { GlassFlipCard } from '@/components/liquid-glass/glass-flip-card'
import { GlassTiltCard, GlassTiltLayer } from '@/components/liquid-glass/glass-tilt-card'
import { GlassSpotlightCard, GlassSpotlightGroup } from '@/components/liquid-glass/glass-spotlight-card'
import { GlassBentoGrid, GlassBentoTile } from '@/components/liquid-glass/glass-bento-grid'
import { GlassMasonryGrid } from '@/components/liquid-glass/glass-masonry-grid'
import { GlassCard } from '@/components/liquid-glass/glass-card'
import { GlassPanel } from '@/components/liquid-glass/glass-panel'
import { GlassImage } from '@/components/liquid-glass/glass-aspect-ratio'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassSelect } from '@/components/liquid-glass/glass-select'
import { GlassDialog, GlassDialogTrigger, GlassDialogContent, GlassDialogTitle, GlassDialogDescription } from '@/components/liquid-glass/glass-dialog'
import { GlassMenu, GlassMenuTrigger, GlassMenuContent, GlassMenuItem } from '@/components/liquid-glass/glass-menu'
import { GlassReadMore } from '@/components/liquid-glass/glass-collapsible'
import { GlassStat } from '@/components/liquid-glass/glass-stat'
import { GlassSparkline } from '@/components/liquid-glass/glass-chart'
import { GlassTestimonial } from '@/components/liquid-glass/glass-testimonial'
import { GlassTicket } from '@/components/liquid-glass/glass-ticket'
import { GlassProductCard } from '@/components/liquid-glass/glass-product-card'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import { GlassTabs } from '@/components/liquid-glass/glass-tabs'
const w = (typeof window === 'undefined' ? {} : window) as any
const PIC = `data:image/svg+xml,${encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" width="640" height="640"><path fill="#2b7a99" d="M0 0h64v64H0z"/><circle cx="32" cy="32" r="16" fill="#f0b429"/></svg>')}`
const LONG = 'The oven went at six in the morning, and by noon we were open again, with bread on every shelf and a queue to the corner. Nobody noticed a thing but the baker. '
const tips = [{ id: 'a', title: 'Swipe', text: 'Flick a card away.' }, { id: 'b', title: 'Keys', text: LONG }, { id: 'c', title: 'Third', text: LONG + LONG + LONG }, { id: 'd', title: 'Four', text: 'Short' }]

export const StackUsage = () => { const [t, set] = useState<any[]>([]); useEffect(() => { w.put = set }, []); return <div className="flex flex-col gap-4"><GlassCardStack aria-label="Tips" className="max-w-72" onValueChange={(v) => (w.told ??= []).push(v)}>{t.map((tip) => <article key={tip.id}><h3>{tip.title}</h3><p>{tip.text}</p></article>)}</GlassCardStack><p id="under">Under it</p></div> }
export const Stack2 = () => <div className="grid grid-cols-2 gap-6"><GlassCardStack aria-label="A" className="max-w-72">{tips.map((tip) => <article key={tip.id}><h3>{tip.title}</h3><GlassReadMore lines={2}>{tip.text}</GlassReadMore><GlassButton onClick={() => (w.pressed = tip.id)}>Go {tip.id}</GlassButton></article>)}</GlassCardStack>
  <GlassCardStack variant="bare" aria-label="Tickets" className="w-80">{[1, 2, 3].map((n) => <GlassTicket key={n} title={`Night ${n}`} description="Hall" number={`N-${n}`} details={[{ label: 'Seat', value: `C ${n}` }]} />)}</GlassCardStack></div>
export const StackControls = () => { const [k, set] = useState(0); const [a, sa] = useState('one'); return <GlassCardStack aria-label="Q" className="w-80" value={k} onValueChange={set}>{['x', 'y', 'z'].map((n) => <div key={n} className="flex flex-col gap-3"><h3>Question {n}</h3><GlassSelect value={a} onValueChange={(v: any) => sa(v)} label={`Pick ${n}`} options={[{ value: 'one', label: 'One' }, { value: 'two', label: 'Two' }]} /><GlassTabs aria-label="T" options={[{ value: 'l', label: 'Left' }, { value: 'r', label: 'Right' }]} defaultValue="l" /></div>)}</GlassCardStack> }

export const Flip = () => <div className="flex flex-wrap gap-4"><GlassFlipCard aria-label="Porto" className="h-56 w-72 p-5" onFlippedChange={(f) => (w.told ??= []).push(f)} front={<div><h3 className="pe-8">Porto</h3>
  <GlassSelect defaultValue="one" label="Pick" options={[{ value: 'one', label: 'One' }, { value: 'two', label: 'Two' }]} />
  <GlassMenu><GlassMenuTrigger>Menu</GlassMenuTrigger><GlassMenuContent><GlassMenuItem>First</GlassMenuItem></GlassMenuContent></GlassMenu>
  <GlassDialog><GlassDialogTrigger>Ask</GlassDialogTrigger><GlassDialogContent><GlassDialogTitle>Sure?</GlassDialogTitle><GlassDialogDescription>Words in it</GlassDialogDescription></GlassDialogContent></GlassDialog></div>} back={<p className="pe-8">Three nights, two trains, one long lunch.</p>} />
  <GlassFlipCard aria-label="Two" className="w-72 p-5" front={<h3 className="pe-8">Question</h3>} back={<p className="pe-8">{LONG}{LONG}</p>} /></div>
export const FlipList = () => { const [on, set] = useState(0); return <div><GlassButton onClick={() => set(on + 1)}>Next word</GlassButton><GlassFlipCard key={on} aria-label={`Word ${on}`} className="h-40 w-full p-5" front={<h3>front {on}</h3>} back={<p>back {on}</p>} /></div> }

export const Tilt = () => <div className="flex gap-4"><GlassTiltCard className="w-72 p-5"><GlassTiltLayer depth={40}><h3>Night at the opera</h3></GlassTiltLayer><p>Row 4, seat 12</p><GlassMenu><GlassMenuTrigger>Menu</GlassMenuTrigger><GlassMenuContent><GlassMenuItem onSelect={() => (w.picked = 1)}>First</GlassMenuItem><GlassMenuItem>Second</GlassMenuItem></GlassMenuContent></GlassMenu><GlassInput aria-label="Name" /></GlassTiltCard>
  <a href="#x" className="block" id="link"><GlassTiltCard variant="bare" className="w-60 overflow-hidden rounded-[28px]"><GlassTiltLayer depth={-20}><img src={PIC} alt="" className="size-60" /></GlassTiltLayer></GlassTiltCard></a><GlassTiltCard variant="bare" className="w-80"><GlassTicket title="Night" description="Hall" number="N-1" code="https://x.example/1" /></GlassTiltCard></div>

export const Spot = () => <div><GlassSpotlightGroup className="grid grid-cols-2 gap-3"><GlassSpotlightCard className="p-5">Everywhere</GlassSpotlightCard><GlassSpotlightCard className="p-5">Locked</GlassSpotlightCard><GlassSpotlightCard className="flex flex-col gap-3 p-5"><h3>With things</h3><GlassMenu><GlassMenuTrigger>Menu</GlassMenuTrigger><GlassMenuContent><GlassMenuItem>First</GlassMenuItem></GlassMenuContent></GlassMenu><GlassInput aria-label="Name" /></GlassSpotlightCard><GlassSpotlightCard className="grid grid-cols-2 p-5"><span id="c1">one</span><span id="c2">two</span></GlassSpotlightCard></GlassSpotlightGroup></div>

export const Bento = () => <GlassBentoGrid columns={4}>
  <GlassBentoTile across={2} down={2} title={<h3>The house</h3>} media={<img src={PIC} alt="" />} />
  <GlassBentoTile title={<h3>Tonight</h3>}>…</GlassBentoTile>
  <GlassBentoTile title={<h3>Rating</h3>}>…</GlassBentoTile>
  <GlassBentoTile across={2} title={<h3>Bookings</h3>}>…</GlassBentoTile></GlassBentoGrid>
export const BentoKit = () => <GlassBentoGrid columns={3}>
  <GlassBentoTile across={2} title="Picture of the kit" media={<GlassImage src={PIC} alt="" id="gi" />} />
  <GlassBentoTile title="Sales" description="This week"><GlassSparkline aria-label="s" data={[3, 5, 2, 8, 6, 9]} className="h-16 w-full" /></GlassBentoTile>
  <GlassBentoTile><GlassStat label="Visitors" value={1204} /></GlassBentoTile>
  <GlassBentoTile across={2} media={<a href="#pic"><img src={PIC} alt="in a link" id="linked" /></a>} title="Linked" />
  <GlassBentoTile className="p-0"><button className="size-full" id="full">All of it</button></GlassBentoTile></GlassBentoGrid>

const letters = Array.from({ length: 9 }, (_, i) => ({ id: i, text: LONG.repeat(1 + (i * 7) % 4), kind: i % 3 }))
export const Masonry = () => { const [f, set] = useState(-1); const [n, sn] = useState(9); return <div className="flex flex-col gap-4"><div className="flex gap-2"><GlassButton onClick={() => set(0)}>Only 0</GlassButton><GlassButton onClick={() => set(-1)}>All</GlassButton><GlassButton onClick={() => sn(3)}>Three</GlassButton></div><GlassMasonryGrid>{letters.slice(0, n).filter((l) => f < 0 || l.kind === f).map((l) => <GlassPanel key={l.id} className="p-5"><GlassReadMore lines={3}>{l.text}</GlassReadMore></GlassPanel>)}</GlassMasonryGrid><p id="under">Under it</p></div> }
export const MasonryKit = () => <GlassMasonryGrid columnWidth={240}>{letters.map((l) => l.kind === 0 ? <GlassTestimonial key={l.id} name="Ana Beridze" description="Baker" rating={4}>{l.text}</GlassTestimonial> : l.kind === 1 ? <GlassProductCard key={l.id} title="Mug" price={24} originalPrice={30} media={<GlassImage src={PIC} alt="" />} onAdd={() => {}} /> : <GlassImage key={l.id} src={PIC} alt="" className="rounded-[20px]" />)}</GlassMasonryGrid>
