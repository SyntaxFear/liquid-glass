// A sound archive: recordings of a region on a wall of cards, each opens beside it with its player, its words and its papers.
import { useEffect, useMemo, useRef, useState } from 'react'
import { GlassSidebar, GlassSidebarContent, GlassSidebarInset, GlassSidebarMenu, GlassSidebarMenuBadge, GlassSidebarMenuButton, GlassSidebarMenuItem, GlassSidebarProvider, GlassSidebarTrigger } from '@/components/liquid-glass/glass-sidebar'
import { GlassMasonryGrid } from '@/components/liquid-glass/glass-masonry-grid'
import { GlassLikeButton } from '@/components/liquid-glass/glass-like-button'
import { GlassLyrics } from '@/components/liquid-glass/glass-lyrics'
import { GlassJsonViewer } from '@/components/liquid-glass/glass-json-viewer'
import { GlassFlipCard } from '@/components/liquid-glass/glass-flip-card'
import { GlassAudioPlayer } from '@/components/liquid-glass/glass-audio-player'
import { GlassPanel } from '@/components/liquid-glass/glass-panel'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassSoftButton } from '@/components/liquid-glass/glass-soft-button'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import { GlassEmptyState, GlassEmptyStateAction } from '@/components/liquid-glass/glass-empty-state'
import { GlassSkeleton } from '@/components/liquid-glass/glass-skeleton'
import { GlassTabs } from '@/components/liquid-glass/glass-tabs'
import { GlassSheet, GlassSheetBody, GlassSheetContent, GlassSheetTitle } from '@/components/liquid-glass/glass-sheet'
import { GlassToaster, toast } from '@/components/liquid-glass/glass-toast'
const say = (s: string) => ((window as any).said ??= []).push(s)
const wait = (ms: number) => new Promise<void>((d) => setTimeout(d, ms))
const I = ({ d }: { d: string }) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="size-5"><path d={d} /></svg>
function silence(seconds: number) { const rate = 8000, size = seconds * rate, wav = new DataView(new ArrayBuffer(44 + size)); [0x52494646, 36 + size, 0x57415645, 0x666d7420, 16, 0x10001, rate, rate, 0x80001, 0x64617461, size].forEach((w, i) => wav.setUint32(i * 4, w, w < 0x50000000)); for (let i = 0; i < size; i++) wav.setUint8(44 + i, 128); return URL.createObjectURL(new Blob([wav], { type: 'audio/wav' })) }
type Rec = { id: string; title: string; place: string; year: number; text: string; likes: number; liked?: boolean; sleeve?: string; lines?: { time: number; text: string; translation?: string }[]; secs: number }
const LONG = 'Two brothers sing at the edge of the field. You hear the wind in the microphone, a dog that wants to go home, and after the second verse the bell of the church on the other side of the valley. '
const FIRST: Rec[] = [
  { id: 'mill', title: 'The mill song', place: 'Upper valley', year: 1958, text: LONG + LONG, likes: 128, secs: 24, lines: [{ time: 0, text: 'Turn, old stone, turn round', translation: 'Dreh dich, alter Stein' }, { time: 4, text: 'The river has the time' }, { time: 8, text: '' }, { time: 12, text: 'Flour on the window sill' }, { time: 15, text: 'And nobody at home' }, { time: 18, text: 'Turn, old stone, turn round' }, { time: 21, text: 'The river has the time' }] },
  { id: 'ferry', title: 'A ferryman tells of the flood', place: 'Harbour', year: 1961, text: 'He was nine that night.', likes: 9, secs: 12, lines: [{ time: 0, text: 'The water came at four in the morning, and my father said nothing at all.' }, { time: 5, text: 'We sat on the roof of the school.' }, { time: 9, text: 'Then the boats came.' }] },
  { id: 'sleeve', title: 'Lullabies of the coast', place: 'Harbour', year: 1972, text: '', likes: 43, liked: true, sleeve: '#f2b5a7', secs: 8 },
  { id: 'smith', title: 'Hammer and bellows', place: 'Old forge', year: 1949, text: LONG, likes: 999, secs: 8 },
  { id: 'loom', title: 'Nine looms', place: 'Upper valley', year: 1966, text: 'A factory hall at noon.', likes: 0, secs: 8 },
]
const MORE: Rec[] = [{ id: 'wed', title: 'Wedding at the lake', place: 'Lake', year: 1981, text: LONG, likes: 12, secs: 8 }, { id: 'sleeve2', title: 'Market cries', place: 'Old town', year: 1955, text: '', likes: 5, sleeve: '#8ec5e8', secs: 8 }, { id: 'bell', title: 'The cracked bell', place: 'Upper valley', year: 1939, text: 'Recorded three days before it was melted down.', likes: 77, secs: 8 }]
function Tile({ rec, open, like }: { rec: Rec; open: () => void; like: (on: boolean) => Promise<void> }) {
  const [all, setAll] = useState(false)
  const heart = <GlassLikeButton variant="soft" size="sm" label={`Like ${rec.title}`} count={rec.likes} pressed={rec.liked ?? false} onPressedChange={like} onPressError={() => toast.error('Not saved', { description: 'You are offline.' })} />
  if (rec.sleeve) return <GlassFlipCard variant="bare" aria-label={rec.title} toggleLabel="Turn the sleeve" className="h-52 w-full" front={<div className="flex size-full flex-col justify-end rounded-[20px] p-5 text-black" style={{ background: rec.sleeve }}><p className="font-semibold">{rec.title}</p><p className="text-sm">{rec.place}, {rec.year}</p></div>} back={<div className="flex size-full flex-col justify-between rounded-[20px] bg-neutral-800 p-5 text-white"><p className="pe-8 text-sm">Side A: four songs. Side B: the sea.</p><div className="flex items-center gap-2"><GlassSoftButton size="sm" onClick={open}>Listen</GlassSoftButton>{heart}</div></div>} />
  return <GlassPanel className="flex flex-col gap-2 p-5"><h2 className="font-semibold">{rec.title}</h2><p className="text-sm opacity-70">{rec.place}, {rec.year}</p><p className={`text-sm ${all ? '' : 'line-clamp-3'}`}>{rec.text}</p><div className="flex flex-wrap items-center gap-2"><GlassSoftButton size="sm" onClick={open}>Listen</GlassSoftButton>{rec.text.length > 100 && <GlassSoftButton size="sm" variant="bare" aria-expanded={all} onClick={() => setAll(!all)}>{all ? 'Less' : 'More'}</GlassSoftButton>}<span className="flex-1" />{heart}</div></GlassPanel>
}
export function App() {
  const [recs, setRecs] = useState<Rec[] | null>(null), [view, setView] = useState<'all' | 'liked'>('all'), [q, setQ] = useState(''), [loading, setLoading] = useState(false), [id, setId] = useState<string | null>(null), [open, setOpen] = useState(false), [tab, setTab] = useState('words'), [data, setData] = useState<unknown>(null)
  const audio = useRef<HTMLAudioElement>(null), fails = useRef(0), list = recs ?? [], rec = list.find((r) => r.id === id)
  useEffect(() => { const t = setTimeout(() => setRecs(FIRST), 1000); return () => clearTimeout(t) }, [])
  const src = useMemo(() => (rec ? silence(rec.secs) : ''), [rec?.id])
  useEffect(() => { setData(null); if (!rec) return; const t = setTimeout(() => setData({ id: rec.id, title: rec.title, recorded: { place: rec.place, year: rec.year, by: 'H. Lindqvist', tape: null }, rights: ['singers', 'archive'], file: { rate: 8000, seconds: rec.secs, checksum: 'a91f'.repeat(12) } }), 700); return () => clearTimeout(t) }, [rec?.id])
  const like = (r: Rec) => async (on: boolean) => { say(`like ${r.id} ${on}`); setRecs((all) => all!.map((x) => (x.id === r.id ? { ...x, liked: on, likes: x.likes + (on ? 1 : -1) } : x))); await wait(600); if (r.id === 'ferry' && !fails.current++) { setRecs((all) => all!.map((x) => (x.id === r.id ? r : x))); throw new Error('offline') } }
  const shown = list.filter((r) => (view === 'all' || r.liked) && (r.title + r.place).toLowerCase().includes(q.toLowerCase())), at = list.indexOf(rec!)
  const listen = (i: string) => { setId(i); setTab('words'); setOpen(true) }
  return (
    <GlassSidebarProvider storageKey={null} className="min-h-dvh text-neutral-900 dark:text-white">
      <GlassSidebar><GlassSidebarContent aria-label="Archive"><GlassSidebarMenu>{([['all', 'All recordings', 'M4 6h16M4 12h16M4 18h16'], ['liked', 'Liked', 'M12 20 4 12a5 5 0 0 1 8-6 5 5 0 0 1 8 6z']] as const).map(([v, l, d]) => <GlassSidebarMenuItem key={v}><GlassSidebarMenuButton current={view === v} onClick={() => setView(v)}><I d={d} />{l}</GlassSidebarMenuButton><GlassSidebarMenuBadge>{v === 'all' ? list.length : list.filter((r) => r.liked).length}</GlassSidebarMenuBadge></GlassSidebarMenuItem>)}</GlassSidebarMenu></GlassSidebarContent></GlassSidebar>
      <GlassSidebarInset className="min-w-0 p-4"><div className="mb-4 flex items-center gap-3"><GlassSidebarTrigger /><h1 className="text-2xl font-semibold">{view === 'all' ? 'Recordings' : 'Liked'}</h1><div className="flex-1" /><GlassInput aria-label="Find" placeholder="Find" value={q} onChange={(e) => setQ(e.target.value)} className="w-40 md:w-64" /></div>
        {!recs ? <GlassMasonryGrid aria-busy>{[160, 90, 208, 140].map((h, i) => <GlassSkeleton shape="block" key={i} className="w-full rounded-[20px]" style={{ height: h }} />)}</GlassMasonryGrid>
          : shown.length ? <><GlassMasonryGrid role="list" columnWidth={250}>{shown.map((r) => <div role="listitem" key={r.id}><Tile rec={r} open={() => listen(r.id)} like={like(r)} /></div>)}</GlassMasonryGrid>{view === 'all' && !q && list.length < 8 && <div className="mt-5 flex justify-center"><GlassButton pending={loading} onClick={async () => { setLoading(true); await wait(900); setRecs([...list, ...MORE]); setLoading(false) }}>More</GlassButton></div>}</>
          : <GlassEmptyState title={q ? 'Nothing by that name' : 'Nothing liked yet'} actions={<GlassEmptyStateAction onClick={() => { setQ(''); setView('all') }}>All recordings</GlassEmptyStateAction>} />}
      </GlassSidebarInset>
      <GlassSheet side="end" open={open} onOpenChange={setOpen}><GlassSheetContent>{rec && <><GlassSheetTitle>{rec.title}</GlassSheetTitle><GlassSheetBody><div className="flex flex-col gap-4">
        <GlassAudioPlayer ref={audio} variant="card" src={src} title={rec.title} artist={rec.place} className="w-full" onPrevious={at > 0 ? () => setId(list[at - 1].id) : undefined} onNext={at < list.length - 1 ? () => setId(list[at + 1].id) : undefined} />
        <GlassTabs aria-label="About it" value={tab} onValueChange={setTab} options={[{ value: 'words', label: 'Words' }, { value: 'papers', label: 'Papers' }]} />
        {tab === 'words' ? (rec.lines ? <GlassLyrics media={audio} lines={rec.lines} variant="bare" className="h-72" /> : <GlassEmptyState size="sm" title="Nobody has written it down" />) : data ? <GlassJsonViewer variant="bare" aria-label="Papers" data={data} search="Find in the papers" size="sm" className="max-h-80" /> : <GlassSkeleton className="h-40 w-full" />}
      <div className="flex"><GlassLikeButton variant="soft" showLabel count={rec.likes} pressed={rec.liked ?? false} onPressedChange={like(rec)} /></div></div></GlassSheetBody></>}</GlassSheetContent></GlassSheet>
      <GlassToaster />
    </GlassSidebarProvider>
  )
}
