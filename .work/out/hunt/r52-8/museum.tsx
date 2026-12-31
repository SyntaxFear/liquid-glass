'use client'
// A museum's guide: search, rooms, a picture up close, a film, before and after, a round of works put together, tickets.
import { useEffect, useState } from 'react'
import { GlassActionBar } from '@/components/liquid-glass/glass-action-bar'
import { GlassAspectRatio } from '@/components/liquid-glass/glass-aspect-ratio'
import { GlassAudioPlayer } from '@/components/liquid-glass/glass-audio-player'
import { GlassBanner } from '@/components/liquid-glass/glass-banner'
import { GlassBadge } from '@/components/liquid-glass/glass-badge'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassCarousel, GlassCarouselControls, GlassCarouselIndicators, GlassCarouselItem, GlassCarouselSlides } from '@/components/liquid-glass/glass-carousel'
import { GlassChip, GlassChipGroup } from '@/components/liquid-glass/glass-chip'
import { GlassCompareSlider } from '@/components/liquid-glass/glass-compare-slider'
import { GlassContextMenu, GlassContextMenuContent, GlassContextMenuTrigger } from '@/components/liquid-glass/glass-context-menu'
import { GlassEmptyState } from '@/components/liquid-glass/glass-empty-state'
import { GlassFloatingActionButton } from '@/components/liquid-glass/glass-floating-action-button'
import { GlassItem, GlassItemGroup } from '@/components/liquid-glass/glass-item'
import { GlassLightbox, GlassLightboxImage } from '@/components/liquid-glass/glass-lightbox'
import { GlassMarquee } from '@/components/liquid-glass/glass-marquee'
import { GlassMasonryGrid } from '@/components/liquid-glass/glass-masonry-grid'
import { GlassMenuItem } from '@/components/liquid-glass/glass-menu'
import { GlassNavbar, GlassNavbarBrand } from '@/components/liquid-glass/glass-navbar'
import { GlassNumberInput } from '@/components/liquid-glass/glass-number-input'
import { GlassOtpInput } from '@/components/liquid-glass/glass-otp-input'
import { GlassSearch } from '@/components/liquid-glass/glass-search'
import { GlassSheet, GlassSheetBody, GlassSheetContent, GlassSheetTitle } from '@/components/liquid-glass/glass-sheet'
import { GlassSkeleton } from '@/components/liquid-glass/glass-skeleton'
import { GlassTabs } from '@/components/liquid-glass/glass-tabs'
import { GlassToaster, toast } from '@/components/liquid-glass/glass-toast'
import { GlassToolbarButton } from '@/components/liquid-glass/glass-toolbar'
import { GlassVideoPlayer } from '@/components/liquid-glass/glass-video-player'
const wait = (ms: number) => new Promise((r) => setTimeout(r, ms))
const C = ['#c8553d', '#2f6f8f', '#4f9d69', '#e9b44c', '#5d4777', '#8d5a3b']
const pic = (i: number, w = 800, h = 600) => `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}"><rect width="${w}" height="${h}" fill="${C[i % 6]}"/><circle cx="${w / 2}" cy="${h / 2}" r="${120 + i * 8}" fill="#fff8e8"/></svg>`)}`
const works = Array.from({ length: 14 }, (_, i) => ({ id: `w${i}`, name: `Work ${i + 1}`, room: ['Sea', 'Town', 'Night'][i % 3], h: [600, 1000, 700][i % 3] }))
export function App() {
  const [all, setAll] = useState<typeof works | null>(null)
  const [room, setRoom] = useState('All')
  const [tab, setTab] = useState('works')
  const [tour, setTour] = useState<string[]>([])
  const [picked, setPicked] = useState<string[]>([])
  const [sheet, setSheet] = useState(false)
  const [n, setN] = useState<number | null>(2)
  const [bad, setBad] = useState(false)
  const [sea, setSea] = useState('')
  useEffect(() => { const t = setTimeout(() => setAll(works), 700); return () => clearTimeout(t) }, [])
  const shown = (all ?? []).filter((w) => room === 'All' || w.room === room)
  const add = (id: string) => { setTour((t) => (t.includes(id) ? t : [...t, id])); toast('In your round', { action: { label: 'Undo', onAction: () => setTour((t) => t.filter((x) => x !== id)) } }) }
  const name = (id: string) => works.find((w) => w.id === id)!.name
  return <>
    <GlassNavbar><GlassNavbarBrand href="#">Harbour Museum</GlassNavbarBrand></GlassNavbar>
    <main className="relative isolate overflow-hidden"><div aria-hidden className="absolute -end-40 top-20 -z-1 size-[420px] rounded-full bg-amber-200/60" />
      <div className="mx-auto grid max-w-5xl grid-cols-[minmax(0,1fr)] gap-6 p-4 pb-32">
        <GlassBanner dismissible>Open till nine on Fridays.</GlassBanner>
        <GlassSearch label="Search the museum" placeholder={sea || 'Search'} className="w-full max-w-md" onAction={(i) => { setSea(i.label); setTab('works'); setRoom(works.find((w) => w.name === i.label)?.room ?? 'All') }} layers={[{ value: 'works', label: 'Works', icon: <i />, items: works.map((w) => ({ value: w.id, label: w.name })) }, { value: 'late', label: 'Library', icon: <i />, search: async (q: string) => { await wait(400); if (q === 'x') throw new Error('down'); return [{ value: 'b' + q, label: `Book on ${q}` }] } }]} />
        <GlassCarousel aria-label="Now on"><GlassCarouselSlides>{[0, 1, 2].map((i) => <GlassCarouselItem key={i}><GlassAspectRatio ratio={21 / 9}><img src={pic(i, 1600, 680)} alt={`Show ${i + 1}`} /></GlassAspectRatio></GlassCarouselItem>)}</GlassCarouselSlides><GlassCarouselControls /><GlassCarouselIndicators /></GlassCarousel>
        <GlassTabs aria-label="Parts" value={tab} onValueChange={setTab} options={[{ value: 'works', label: 'Works' }, { value: 'film', label: 'Film' }, { value: 'round', label: `Round ${tour.length || ''}`.trim() }]} />
        {tab === 'works' && <>
          <GlassChipGroup aria-label="Rooms">{['All', 'Sea', 'Town', 'Night'].map((r) => <GlassChip key={r} pressed={room === r} onPressedChange={() => setRoom(r)}>{r}</GlassChip>)}</GlassChipGroup>
          {!all ? <GlassSkeleton shape="block" className="h-64" /> : <GlassLightbox><GlassMasonryGrid columns={3}>{shown.map((w) => <GlassContextMenu key={w.id}><GlassContextMenuTrigger><GlassLightboxImage src={pic(+w.id.slice(1), 800, w.h)} alt={w.name} caption={`Room ${w.room}`} width={800} height={w.h} className="rounded-2xl" /></GlassContextMenuTrigger><GlassContextMenuContent aria-label={w.name}><GlassMenuItem onSelect={() => add(w.id)}>Add to my round</GlassMenuItem></GlassContextMenuContent></GlassContextMenu>)}</GlassMasonryGrid></GlassLightbox>}
        </>}
        {tab === 'film' && <><GlassVideoPlayer label="The harbour in 1920" poster={pic(3, 1600, 900)} src="data:video/webm;base64,AAAA" /><GlassCompareSlider before={<img src={pic(1)} alt="Before" />} after={<img src={pic(4)} alt="After" />} beforeLabel="1920" afterLabel="Now" className="aspect-[3/2] max-w-xl" /><GlassAudioPlayer label="The keeper speaks" src="data:audio/wav;base64,AAAA" /></>}
        {tab === 'round' && (tour.length ? <><GlassItemGroup aria-label="My round">{tour.map((id) => <GlassItem key={id} title={name(id)} description="Two minutes" actions={<GlassButton size="sm" onClick={() => setPicked((p) => (p.includes(id) ? p.filter((x) => x !== id) : [...p, id]))}>{picked.includes(id) ? 'Let go' : 'Choose'}</GlassButton>} />)}</GlassItemGroup></> : <GlassEmptyState title="No works yet" />)}
        <GlassMarquee aria-label="Friends"><span>Harbourline</span><span>Night Rail</span><span>Old Bridge</span></GlassMarquee>
        <p>Works <GlassBadge>{String(shown.length)}</GlassBadge></p>
      </div>
    </main>
    <GlassActionBar count={picked.length} onClear={() => setPicked([])}><GlassToolbarButton label="Take out" onSelect={() => { setTour(tour.filter((t) => !picked.includes(t))); setPicked([]) }} /></GlassActionBar>
    <GlassFloatingActionButton label="Tickets" onClick={() => setSheet(true)} icon={<svg viewBox="0 0 24 24" fill="currentColor"><path d="M4 7h16v10H4z" /></svg>} />
    <GlassSheet open={sheet} onOpenChange={setSheet}><GlassSheetContent><GlassSheetTitle>Tickets</GlassSheetTitle><GlassSheetBody><div className="grid justify-items-start gap-4"><GlassNumberInput aria-label="How many" value={n} onValueChange={setN} min={1} max={9} /><p>Code from your letter</p><GlassOtpInput aria-label="Code" length={4} invalid={bad} onValueChange={() => setBad(false)} onComplete={async (c: string) => { await wait(300); if (c !== '1234') { setBad(true); return } setSheet(false); toast.success(`${n} tickets`) }} /></div></GlassSheetBody></GlassSheetContent></GlassSheet>
    <output data-state="" className="hidden">{JSON.stringify({ room, tab, tour, picked, sheet, n, bad, sea, shown: shown.length })}</output>
    <GlassToaster />
  </>
}
