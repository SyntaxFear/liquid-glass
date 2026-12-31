'use client'
import { useEffect, useState } from 'react'
import { RangeSlider } from '@/components/liquid-glass/controls/RangeSlider'
import { GlassAccordion, GlassAccordionContent, GlassAccordionItem, GlassAccordionTrigger } from '@/components/liquid-glass/glass-accordion'
import { GlassBreadcrumb, GlassBreadcrumbItem } from '@/components/liquid-glass/glass-breadcrumb'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassCard } from '@/components/liquid-glass/glass-card'
import { GlassCarousel, GlassCarouselControls, GlassCarouselItem, GlassCarouselSlides } from '@/components/liquid-glass/glass-carousel'
import { GlassCombobox } from '@/components/liquid-glass/glass-combobox'
import { GlassDialog, GlassDialogContent, GlassDialogTitle, GlassDialogTrigger } from '@/components/liquid-glass/glass-dialog'
import { GlassEmptyState, GlassEmptyStateAction } from '@/components/liquid-glass/glass-empty-state'
import { GlassField, GlassFieldError, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { GlassForm, GlassFormMessage, GlassFormSubmit } from '@/components/liquid-glass/glass-form'
import { GlassLightbox, GlassLightboxImage } from '@/components/liquid-glass/glass-lightbox'
import { GlassNumberInput } from '@/components/liquid-glass/glass-number-input'
import { GlassPagination } from '@/components/liquid-glass/glass-pagination'
import { GlassRating } from '@/components/liquid-glass/glass-rating'
import { GlassSkeleton } from '@/components/liquid-glass/glass-skeleton'
import { GlassTabBar } from '@/components/liquid-glass/glass-tab-bar'
import { GlassTextarea } from '@/components/liquid-glass/glass-textarea'
import { GlassToaster, toast } from '@/components/liquid-glass/glass-toast'
import { GlassToggleGroup, GlassToggleGroupItem } from '@/components/liquid-glass/glass-toggle-group'
import { GlassFileUpload } from '@/components/liquid-glass/glass-file-upload'
const wait = (ms: number) => new Promise((r) => setTimeout(r, ms))
const pic = (c: string) => `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="800" height="600"><rect width="800" height="600" fill="${c}"/><circle cx="400" cy="300" r="180" fill="white"/></svg>`)}`
const C = ['#0a84ff', '#34c759', '#ff9f0a', '#ff375f', '#5e5ce6', '#64d2ff']
const trips = Array.from({ length: 23 }, (_, i) => ({ id: i, name: `Trip ${i + 1}`, price: 20 + ((i * 37) % 180), kind: ['sea', 'hills', 'town'][i % 3], colour: C[i % 6] }))
const Dot = () => <svg viewBox="0 0 24 24" className="size-5" fill="currentColor"><circle cx="12" cy="12" r="6" /></svg>
export function App() {
  const [tab, setTab] = useState('trips')
  const [kind, setKind] = useState<string[]>([])
  const [max, setMax] = useState(200)
  const [page, setPage] = useState(1)
  const [open, setOpen] = useState<number | null>(null)
  const [busy, setBusy] = useState(false)
  const [saved, setSaved] = useState<number[]>([])
  const [review, setReview] = useState(false)
  const [reviews, setReviews] = useState<{ stars: number; text: string }[]>([])
  const [broken, setBroken] = useState(true)
  useEffect(() => { setBusy(true); const t = setTimeout(() => setBusy(false), 500); return () => clearTimeout(t) }, [page, kind, max])
  const found = trips.filter((t) => (!kind.length || kind.includes(t.kind)) && t.price <= max)
  const shown = found.slice((page - 1) * 6, page * 6)
  const t = open === null ? null : trips[open]
  const tile = (x: (typeof trips)[number]) => <li key={x.id}><GlassCard className="w-full p-4"><button className="block w-full text-start" onClick={() => setOpen(x.id)}><span className="block h-20 rounded-2xl" style={{ background: x.colour }} />{x.name}, ${x.price}</button></GlassCard></li>
  return (<>
    <main className="mx-auto max-w-4xl p-4 pb-32">
      {t ? <article key={t.id}>
        <GlassBreadcrumb><GlassBreadcrumbItem asChild><button onClick={() => setOpen(null)}>Trips</button></GlassBreadcrumbItem><GlassBreadcrumbItem>{t.kind}</GlassBreadcrumbItem><GlassBreadcrumbItem>{t.name}</GlassBreadcrumbItem></GlassBreadcrumb>
        <GlassLightbox><GlassCarousel aria-label="Pictures" interval={4000} className="my-4"><GlassCarouselSlides>{C.slice(0, 5).map((c, i) => <GlassCarouselItem key={c}><GlassLightboxImage src={pic(c)} alt={`View ${i + 1}`} width={800} height={600} className="aspect-[4/3] w-full rounded-[20px]" /></GlassCarouselItem>)}</GlassCarouselSlides><GlassCarouselControls /></GlassCarousel></GlassLightbox>
        <div className="flex flex-wrap items-center gap-3"><GlassButton onClick={() => { const had = saved.includes(t.id); setSaved(had ? saved.filter((x) => x !== t.id) : [...saved, t.id]); toast(had ? 'Not saved any more' : 'Saved', { action: { label: 'Undo', onAction: () => setSaved(saved) } }) }}>{saved.includes(t.id) ? 'Saved' : 'Save'}</GlassButton>
          <GlassNumberInput aria-label="Seats" defaultValue={1} min={1} max={8} format={{ style: 'unit', unit: 'day' }} />
          {reviews.length > 0 && <GlassRating readOnly value={reviews.reduce((a, r) => a + r.stars, 0) / reviews.length} count={reviews.length} />}
          <GlassDialog open={review} onOpenChange={setReview}><GlassDialogTrigger>Review</GlassDialogTrigger><GlassDialogContent><GlassDialogTitle>How was it?</GlassDialogTitle>
            <GlassForm onSubmit={async (v: any) => { await wait(400); if (/bad/.test(v.text)) throw new Error('no'); setReviews([...reviews, { stars: +v.stars, text: v.text }]); setReview(false); toast.success('Thank you') }}>
              <GlassField name="stars"><GlassFieldLabel>Stars</GlassFieldLabel><GlassRating required /><GlassFieldError match="valueMissing">Give it stars.</GlassFieldError></GlassField>
              <GlassField name="guide"><GlassFieldLabel>Guide</GlassFieldLabel><GlassCombobox loadOptions={async (q) => { await wait(200); if (broken) { setBroken(false); throw new Error('net') } return ['Ana', 'Luka', 'Nino'].filter((x) => x.toLowerCase().includes(q.toLowerCase())).map((x) => ({ value: x, label: x })) }} allowCustom className="w-full" /></GlassField>
              <GlassField name="text"><GlassFieldLabel>Words</GlassFieldLabel><GlassTextarea required maxLength={80} className="w-full" /><GlassFieldError match="valueMissing">Say a word.</GlassFieldError></GlassField>
              <GlassField name="files"><GlassFieldLabel>Pictures</GlassFieldLabel><GlassFileUpload multiple accept="image/*" /></GlassField>
              <GlassFormMessage /><GlassFormSubmit>Send</GlassFormSubmit>
            </GlassForm></GlassDialogContent></GlassDialog></div>
        <GlassAccordion variant="tiles" multiple className="mt-6 w-full"><GlassAccordionItem value="q"><GlassAccordionTrigger>What is in it?</GlassAccordionTrigger><GlassAccordionContent>A bus, a guide and lunch.</GlassAccordionContent></GlassAccordionItem><GlassAccordionItem value="r"><GlassAccordionTrigger>{`Reviews (${reviews.length})`}</GlassAccordionTrigger><GlassAccordionContent>{reviews.map((r, i) => <p key={i}><GlassRating size="sm" readOnly value={r.stars} /> {r.text}</p>)}</GlassAccordionContent></GlassAccordionItem></GlassAccordion>
      </article> : tab === 'trips' ? <>
        <div className="mb-4 flex flex-wrap items-center gap-6"><GlassToggleGroup multiple aria-label="Kind" value={kind} onValueChange={(k) => { setKind(k); setPage(1) }}>{['sea', 'hills', 'town'].map((k) => <GlassToggleGroupItem key={k} value={k}>{k}</GlassToggleGroupItem>)}</GlassToggleGroup><div className="w-60"><RangeSlider label="Up to" min={10} max={200} value={max} onChange={(m) => { setMax(m); setPage(1) }} /></div></div>
        {found.length ? <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3">{busy ? Array.from({ length: Math.min(6, shown.length) }, (_, i) => <li key={i}><GlassSkeleton shape="block" className="h-36" /></li>) : shown.map(tile)}</ul> : <GlassEmptyState kind="search" title="Nothing so cheap" actions={<GlassEmptyStateAction onClick={() => { setMax(200); setKind([]) }}>Clear</GlassEmptyStateAction>} />}
        <GlassPagination className="mt-6" total={found.length} pageSize={6} page={page} onPageChange={setPage} />
      </> : saved.length ? <ul className="grid grid-cols-2 gap-3">{saved.map((i) => tile(trips[i]))}</ul> : <GlassEmptyState title="Nothing saved" actions={<GlassEmptyStateAction onClick={() => setTab('trips')}>Find a trip</GlassEmptyStateAction>} />}
    </main>
    <GlassTabBar aria-label="Sections" value={tab} onValueChange={(x) => { setTab(x); setOpen(null) }} items={[{ value: 'trips', label: 'Trips', icon: <Dot /> }, { value: 'saved', label: 'Saved', icon: <Dot /> }]} className="fixed bottom-6 left-1/2 -translate-x-1/2" />
    <output data-state="" className="hidden">{JSON.stringify({ tab, page, kind, max, open, saved, n: found.length, reviews })}</output>
    <GlassToaster />
  </>)
}
