import { useEffect, useRef, useState } from 'react'
import { createDrawerController, GlassSheet, GlassSheetBody, GlassSheetContent, GlassSheetTitle, GlassSheetTrigger } from '@/components/liquid-glass/glass-sheet'
import { GlassShareSheet, GlassShareSheetActions, GlassShareSheetContent, GlassShareSheetCopy, GlassShareSheetRow, GlassShareSheetTarget } from '@/components/liquid-glass/glass-share-sheet'
import { GlassPlaylist, type GlassPlaylistTrack } from '@/components/liquid-glass/glass-playlist'
import { GlassLyrics, parseLyrics, type GlassLyricsLine } from '@/components/liquid-glass/glass-lyrics'
import { GlassEqualizer } from '@/components/liquid-glass/glass-equalizer'
import { GlassLikeButton } from '@/components/liquid-glass/glass-like-button'
import { GlassNavbar, GlassNavbarBrand } from '@/components/liquid-glass/glass-navbar'
import { GlassTabs } from '@/components/liquid-glass/glass-tabs'
import { GlassNativeSelect } from '@/components/liquid-glass/glass-native-select'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import { GlassDialog, GlassDialogClose, GlassDialogContent, GlassDialogTitle, GlassDialogTrigger } from '@/components/liquid-glass/glass-dialog'
import { Glyph } from '@/components/liquid-glass/glass-parts'
const w = () => (typeof window === 'undefined' ? {} : window) as any
const say = (x: unknown) => { (w().said ??= []).push(x) }
const wait = (ms: number) => new Promise<void>((r) => setTimeout(r, ms))
const four = (n: number) => [n & 255, (n >> 8) & 255, (n >> 16) & 255, n >> 24]
const quiet = (seconds: number, mark = 0) => { const size = Math.round(seconds * 8000), b = [82, 73, 70, 70, ...four(36 + size), 87, 65, 86, 69, 102, 109, 116, 32, ...four(16), 1, 0, 1, 0, ...four(8000), ...four(8000), 1, 0, 8, 0, 100, 97, 116, 97, ...four(size), ...Array(size).fill(128)]; b[44] = 128 + mark; let s = ''; for (const c of b) s += String.fromCharCode(c); return `data:audio/wav;base64,${btoa(s)}` }
const TITLES = ['Night Tram', 'Rain on Rustaveli', 'The Long Way Home Along the River', 'Lamps Go On', 'Salt', 'Harbour', 'Ferry', 'Slow Bells', 'Glass']
const Cover = ({ i }: { i: number }) => <svg viewBox="0 0 8 8"><path d="M0 0h8v8H0z" fill={`hsl(${i * 47} 50% 40%)`} /><circle cx="5" cy="3" r="1.5" fill="#f7c873" /></svg>
const make = (): (GlassPlaylistTrack & { likes: number })[] => TITLES.map((title, i) => ({ id: 's' + i, title, artist: i % 2 ? 'Loma & Co' : 'The Harbour Clerks', src: quiet(i === 3 ? 1.5 : 30, i), cover: <Cover i={i} />, duration: i === 3 ? 1.5 : 30, likes: i * 12, disabled: i === 6 }))
const words = (i: number): GlassLyricsLine[] => i === 1 ? [] : i === 4 ? parseLyrics('Just words\nwithout a time\nto read') : Array.from({ length: 14 }, (_, k) => ({ time: k * 2 + 0.5, text: k === 5 ? '' : `${TITLES[i]} line ${k + 1}` }))
const PRESETS: Record<string, number[]> = { Flat: [0, 0, 0, 0, 0, 0], Bass: [7, 5, 2, 0, 0, 0], Voice: [-5, -2, 1, 4, 3, -1] }
export const Music = () => {
  const [all, setAll] = useState<(GlassPlaylistTrack & { likes: number })[]>([]), [ids, setIds] = useState<string[]>([]), [song, setSong] = useState<string | null>(null)
  const [lines, setLines] = useState<GlassLyricsLine[] | null>(null), [gains, setGains] = useState(PRESETS.Flat!), [tab, setTab] = useState('queue'), [q, setQ] = useState('')
  const audio = useRef<HTMLAudioElement>(null), [share] = useState(createDrawerController), [of, setOf] = useState<GlassPlaylistTrack>()
  const [mine, setMine] = useState<Record<string, boolean>>({})
  useEffect(() => { wait(800).then(() => { const t = make(); setAll(t); setIds(t.map((x) => x.id)) }) }, [])
  useEffect(() => { if (!all.length) return; let on = true; setLines(null); wait(500).then(() => on && setLines(words(Math.max(0, all.findIndex((t) => t.id === (song ?? 's0')))))); return () => void (on = false) }, [song, all.length])
  const at = all.find((t) => t.id === (song ?? 's0'))
  const tracks = ids.flatMap((id) => all.find((t) => t.id === id) ?? []).filter((t) => t.title.toLowerCase().includes(q.toLowerCase()))
  Object.assign(w(), { refetch: () => setAll(make()), audio, setIds })
  const name = Object.keys(PRESETS).find((n) => PRESETS[n]!.join() === gains.join())
  return <div className="min-h-screen pb-16"><GlassNavbar className="sticky top-0 z-10"><GlassNavbarBrand href="#">Harbour FM</GlassNavbarBrand></GlassNavbar>
    <main className="mx-auto grid max-w-5xl gap-6 px-4 pt-6 md:grid-cols-[22rem_1fr]">
      <div className="flex min-w-0 flex-col gap-3"><GlassInput aria-label="Find a song" value={q} onValueChange={(v: string) => setQ(v)} className="w-full" />
        <GlassPlaylist ref={audio} tracks={tracks} value={song} onValueChange={(id) => { say(id); setSong(id) }} title="Up next" className="w-full" trackActions={(t) => [{ label: 'Remove', icon: <Glyph name="trash" />, tone: 'red', onSelect: () => setIds((x) => x.filter((id) => id !== t.id)) }, { label: 'Share', icon: <Glyph name="more" />, onSelect: () => { setOf(t); void share.open() } }]} /></div>
      <div className="flex min-w-0 flex-col gap-4"><div className="flex flex-wrap items-center gap-3"><h1 className="me-auto text-2xl font-semibold">{at?.title ?? ' '}</h1>
        {at && <GlassLikeButton key={at.id} count={(at as any).likes + (mine[at.id] ? 1 : 0)} pressed={!!mine[at.id]} onPressedChange={async (on) => { setMine((m) => ({ ...m, [at.id]: on })); await wait(300) }} />}
        <GlassSheet><GlassSheetTrigger>Sound</GlassSheetTrigger><GlassSheetContent><GlassSheetTitle>Sound</GlassSheetTitle><GlassSheetBody className="flex flex-col items-center gap-4"><GlassNativeSelect aria-label="Preset" value={name ?? 'Own'} onChange={(e: any) => PRESETS[e.target.value] && setGains(PRESETS[e.target.value]!)}>{[...Object.keys(PRESETS), ...(name ? [] : ['Own'])].map((n) => <option key={n}>{n}</option>)}</GlassNativeSelect><GlassEqualizer aria-label="Equalizer" value={gains} onValueChange={setGains} onValueCommit={(v) => say(['eq', v.join()])} className="w-full" /></GlassSheetBody></GlassSheetContent></GlassSheet>
        <GlassDialog><GlassDialogTrigger>Large words</GlassDialogTrigger><GlassDialogContent><GlassDialogTitle>{at?.title}</GlassDialogTitle><GlassLyrics id="large" variant="bare" size="lg" media={audio} lines={lines ?? []} /><GlassDialogClose>Done</GlassDialogClose></GlassDialogContent></GlassDialog></div>
        <GlassTabs aria-label="Show" value={tab} onValueChange={setTab} options={[{ value: 'queue', label: 'Words' }, { value: 'about', label: 'About' }]} />
        <div hidden={tab !== 'queue'}>{lines && !lines.length ? <p>No words for this one.</p> : <GlassLyrics id="words" media={audio} lines={lines ?? []} className="h-96" />}</div><p hidden={tab !== 'about'}>About the song.</p></div>
    </main>
    <GlassShareSheet controller={share}><GlassShareSheetContent title={of?.title ?? ''} url={'/songs/' + of?.id}><GlassShareSheetRow label="People">{['Ana', 'Bo', 'Cy'].map((n) => <GlassShareSheetTarget key={n} label={n} onSelect={() => say(['to', of?.id, n])} />)}</GlassShareSheetRow><GlassShareSheetActions><GlassShareSheetCopy /></GlassShareSheetActions></GlassShareSheetContent></GlassShareSheet>
  </div>
}
