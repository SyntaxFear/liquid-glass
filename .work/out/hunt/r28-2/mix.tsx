import { useState } from 'react'
import { GlassSheet, GlassSheetBody, GlassSheetContent, GlassSheetTitle } from '@/components/liquid-glass/glass-sheet'
import { GlassMagnifier } from '@/components/liquid-glass/glass-magnifier'
import { GlassHeatmap, GlassHeatmapDays } from '@/components/liquid-glass/glass-heatmap'
import { GlassScatterPlot } from '@/components/liquid-glass/glass-scatter-plot'
import { GlassCardStack } from '@/components/liquid-glass/glass-card-stack'
import { GlassFlipCard } from '@/components/liquid-glass/glass-flip-card'
import { GlassTestimonial } from '@/components/liquid-glass/glass-testimonial'
import { GlassOnboardingChecklist } from '@/components/liquid-glass/glass-onboarding-checklist'
import { GlassPopover, GlassPopoverContent, GlassPopoverTrigger } from '@/components/liquid-glass/glass-popover'
import { GlassShoppingCart } from '@/components/liquid-glass/glass-shopping-cart'
import { GlassCarousel, GlassCarouselControls, GlassCarouselIndicators, GlassCarouselItem, GlassCarouselNext, GlassCarouselPrevious, GlassCarouselSlides } from '@/components/liquid-glass/glass-carousel'
const pic = `data:image/svg+xml,${encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="900" height="600"><path fill="#f3c9a5" d="M0 0h900v600H0z"/><circle cx="450" cy="300" r="90" fill="#1f5f7a"/></svg>')}`
const w = window as any
const year = Array.from({ length: 300 }, (_, i) => ({ date: new Date(Date.UTC(2026, 0, 1 + i)).toISOString().slice(0, 10), value: (i * 7) % 11 }))
export const InSheet = () => <main style={{ height: 1600 }}><GlassSheet side="right" defaultOpen><GlassSheetContent initialFocus="content"><GlassSheetTitle>Look</GlassSheetTitle><GlassSheetBody className="flex flex-col gap-5">
  <GlassMagnifier size="sm" className="aspect-[3/2]"><img src={pic} alt="A plate" /></GlassMagnifier>
  <GlassHeatmap aria-label="Hours" rows={['Mon', 'Tue', 'Wed']} columns={['9', '10', '11', '12', '13']} data={[[1, 2, 3, 4, 5], [4, 5, 6, 7, 8], [2, 4, 1, 3, 9]]} />
  <GlassHeatmapDays aria-label="Year" data={year} missing={0} />
  <GlassScatterPlot aria-label="Marks" height={200} data={[1, 2, 3, 4, 5].map((n) => ({ n, m: (n * 7) % 5, name: `No ${n}` }))} x="n" y="m" label="name" />
  <GlassCardStack aria-label="Tips">{['One', 'Two', 'Three'].map((t) => <p key={t} className="h-20">{t}</p>)}</GlassCardStack>
</GlassSheetBody></GlassSheetContent></GlassSheet></main>
export const Slides = () => { const [n, setN] = useState(0); w.n = n; return <main className="p-4"><GlassCarousel aria-label="Voices" slideSize="18rem"><GlassCarouselSlides>
  <GlassCarouselItem><GlassTestimonial name="Ana" lines={2} rating={5}>{'The oven went at six in the morning, and we were open again by noon. '.repeat(3)}</GlassTestimonial></GlassCarouselItem>
  <GlassCarouselItem><GlassFlipCard aria-label="Porto" className="h-56 p-5" onFlippedChange={() => setN((x) => x + 1)} front={<p>Porto</p>} back={<p>Three nights</p>} /></GlassCarouselItem>
  <GlassCarouselItem><GlassTestimonial name="Tom">Good.</GlassTestimonial></GlassCarouselItem></GlassCarouselSlides><GlassCarouselControls><GlassCarouselPrevious /><GlassCarouselIndicators /><GlassCarouselNext /></GlassCarouselControls></GlassCarousel></main> }
export const Popped = () => { const [items, set] = useState([{ id: 'a', title: 'Mug', price: 24, quantity: 1 }, { id: 'b', title: 'Lamp', price: 80, quantity: 1 }]); const [done, setDone] = useState(['a']); w.items = items; return <main className="flex gap-3 p-4"><GlassPopover><GlassPopoverTrigger>Cart</GlassPopoverTrigger><GlassPopoverContent className="w-80 p-4"><GlassShoppingCart variant="bare" items={items} onQuantityChange={(id, quantity) => set((l) => l.map((i) => i.id === id ? { ...i, quantity } : i))} onRemove={(id) => set((l) => l.filter((i) => i.id !== id))} onCheckout={() => {}} /></GlassPopoverContent></GlassPopover>
  <GlassPopover><GlassPopoverTrigger>First steps</GlassPopoverTrigger><GlassPopoverContent className="w-80 p-2"><GlassOnboardingChecklist variant="bare" title="Get ready" value={done} onValueChange={setDone} steps={[{ value: 'a', label: 'Account' }, { value: 'b', label: 'Station', description: 'Yours.', action: <button onClick={() => setDone((d) => [...d, 'b'])}>Do it</button> }, { value: 'c', label: 'Friends', description: 'Bring them.' }]} /></GlassPopoverContent></GlassPopover></main> }
