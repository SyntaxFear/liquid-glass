// Things not seen tried: Scroll Progress: the text is in a tab that is hidden at first; an accordion in the text folds out while one reads; jump by an anchor link; printed.
// Word Cloud: a word that is chosen by the page's own list (active controlled); words copied to a Dialog that opens; the phone turned.
// Playlist: more songs come at the end (load more), sorted by name while one plays, reload of the list while a song plays, volume of the page's own; a playlist in a Sheet that is shut: goes on?
import { useRef, useState } from 'react'
import { GlassAccordion, GlassAccordionContent, GlassAccordionItem, GlassAccordionTrigger } from '@/components/liquid-glass/glass-accordion'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassChip } from '@/components/liquid-glass/glass-chip'
import { GlassDialog, GlassDialogContent, GlassDialogTitle, GlassDialogTrigger } from '@/components/liquid-glass/glass-dialog'
import { GlassPlaylist, type GlassPlaylistTrack } from '@/components/liquid-glass/glass-playlist'
import { GlassScrollProgress } from '@/components/liquid-glass/glass-scroll-progress'
import { GlassTabs } from '@/components/liquid-glass/glass-tabs'
import { GlassWordCloud } from '@/components/liquid-glass/glass-word-cloud'
const w = () => (typeof window === 'undefined' ? {} : window) as any
const para = 'It is a quiet house, and the stairs are old. Whoever comes late takes off their shoes at the door and leaves the light on for the next one. '
export function Guide() {
  const [tab, set] = useState('shop')
  return (
    <div>
      <GlassScrollProgress from="#guide" />
      <GlassTabs aria-label="Page" value={tab} onValueChange={set} options={[{ value: 'shop', label: 'Shop' }, { value: 'guide', label: 'Guide' }]} />
      <div hidden={tab !== 'shop'}>{Array.from({ length: 20 }, (_, i) => <p key={i} className="py-6">Thing {i}</p>)}</div>
      <article id="guide" hidden={tab !== 'guide'}><a href="#end">To the end</a>{Array.from({ length: 14 }, (_, i) => <p key={i} className="py-4">{i} {para}</p>)}
        <GlassAccordion><GlassAccordionItem value="a"><GlassAccordionTrigger>More about bolts</GlassAccordionTrigger><GlassAccordionContent><div className="h-[600px]">{para}</div></GlassAccordionContent></GlassAccordionItem></GlassAccordion>
        <h2 id="end">The end</h2></article>
    </div>
  )
}
const WORDS = [['quiet', 64], ['breakfast', 41], ['garden', 33], ['the view', 27], ['friendly', 25], ['apricot jam', 19], ['swallows', 13]] as const
export function Chosen() {
  const [at, set] = useState<number | null>(null)
  const data = WORDS.map(([label, value]) => ({ label, value }))
  return (
    <div>
      <div className="flex flex-wrap gap-2">{data.map((word, i) => <GlassButton key={word.label} size="sm" onClick={() => set(at === i ? null : i)}>{word.label}</GlassButton>)}</div>
      <GlassWordCloud aria-label="Guests" data={data} active={at} onActiveChange={set} height={220} />
      <p data-at="">{at === null ? 'none' : data[at].label}</p>
      <GlassDialog><GlassDialogTrigger>Large</GlassDialogTrigger><GlassDialogContent className="w-[34rem] max-w-full"><GlassDialogTitle>Words</GlassDialogTitle><GlassWordCloud aria-label="Guests large" data={data} height={300} /></GlassDialogContent></GlassDialog>
    </div>
  )
}
const four = (n: number) => [n & 255, (n >> 8) & 255, (n >> 16) & 255, n >> 24]
const quiet = (seconds: number, mark = 0) => { const size = Math.round(seconds * 8000), b = [82, 73, 70, 70, ...four(36 + size), 87, 65, 86, 69, 102, 109, 116, 32, ...four(16), 1, 0, 1, 0, ...four(8000), ...four(8000), 1, 0, 8, 0, 100, 97, 116, 97, ...four(size), ...Array(size).fill(128)]; b[44] = 128 + mark; let s = ''; for (const c of b) s += String.fromCharCode(c); return `data:audio/wav;base64,${btoa(s)}` }
const make = (names: string[]): GlassPlaylistTrack[] => names.map((title, i) => ({ id: title, title, src: quiet(8, i), duration: 8, peaks: [0.4, 0.9] }))
const first = make(['Walk', 'Hill', 'Bridge']), more = make(['Alley', 'Sprint', 'Cool down'])
export function Run() {
  const [tracks, set] = useState(first)
  const audio = useRef<HTMLAudioElement>(null)
  return (
    <div className="flex flex-col gap-2">
      <GlassPlaylist ref={audio} tracks={tracks} title="Morning run" className="w-full" trackActions={(track) => [{ label: 'Remove', icon: <i>x</i>, tone: 'red', onSelect: () => set((all) => all.filter((one) => one.id !== track.id)) }]} />
      <GlassButton onClick={() => set((all) => [...all, ...more])}>More songs</GlassButton>
      <GlassButton onClick={() => set((all) => [...all].sort((a, b) => a.title.localeCompare(b.title)))}>By name</GlassButton>
      <GlassButton onClick={() => { audio.current!.volume = 0.3 }}>Quieter</GlassButton>
    </div>
  )
}
