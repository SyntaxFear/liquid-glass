import { useMemo, useRef, useState } from 'react'
import { HugeiconsIcon } from '@hugeicons/react'
import { Calendar03Icon, Mail01Icon, MusicNote03Icon, Note01Icon, PlayIcon } from '@hugeicons/core-free-icons'
import { GlassAudioPlayer } from '@/components/liquid-glass/glass-audio-player'
import { GlassLyrics, parseLyrics } from '@/components/liquid-glass/glass-lyrics'
import { GlassTiltCard, GlassTiltLayer } from '@/components/liquid-glass/glass-tilt-card'
import { GlassDock, GlassDockItem, GlassDockSeparator } from '@/components/liquid-glass/glass-dock'
import { GlassSoftButton } from '@/components/liquid-glass/glass-soft-button'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassTabs } from '@/components/liquid-glass/glass-tabs'
import { GlassSheet, GlassSheetBody, GlassSheetContent, GlassSheetTitle, GlassSheetTrigger } from '@/components/liquid-glass/glass-sheet'
import { GlassDialog, GlassDialogContent, GlassDialogTitle, GlassDialogClose } from '@/components/liquid-glass/glass-dialog'
import { GlassPageHeader } from '@/components/liquid-glass/glass-page-header'
import { GlassUserMenu } from '@/components/liquid-glass/glass-user-menu'
import { GlassMenuItem } from '@/components/liquid-glass/glass-menu'
const four = (n: number) => [n & 255, (n >> 8) & 255, (n >> 16) & 255, (n >> 24) & 255]
const quiet = (seconds: number) => { const size = Math.round(seconds * 8000), b = [82, 73, 70, 70, ...four(36 + size), 87, 65, 86, 69, 102, 109, 116, 32, ...four(16), 1, 0, 1, 0, ...four(8000), ...four(8000), 1, 0, 8, 0, 100, 97, 116, 97, ...four(size), ...Array(size).fill(128)]; let s = ''; for (const c of b) s += String.fromCharCode(c); return `data:audio/wav;base64,${btoa(s)}` }
const words = ['The last tram leaves at two', 'With nobody but you', 'And all the lights along the river', 'Go out in ones and twos', '', 'I kept a seat beside the window', 'I kept the ticket too', 'The driver hums a tune from somewhere', 'That neither of us knew']
const lrc = (k: number) => Array.from({ length: 27 }, (_, i) => `[00:${String(i * k).padStart(5, '0')}]${words[i % 9]}`).join('\n')
const SONGS = [{ id: 'tram', title: 'Night Tram', artist: 'Loma & Co', len: 54, lrc: lrc(2), c: '#ff2d55' }, { id: 'rain', title: 'Rain on Rustaveli', artist: 'Loma & Co', len: 30, lrc: lrc(1), c: '#0088ff' }, { id: 'sea', title: 'Instrumental', artist: 'Loma', len: 20, lrc: '', c: '#34c759' }]
export const Room = () => {
  const audio = useRef<HTMLAudioElement>(null), [at, setAt] = useState(0), [view, setView] = useState('words'), [open, setOpen] = useState(['music']), [news, setNews] = useState(3), [mail, setMail] = useState(false)
  const src = useMemo(() => SONGS.map((s) => quiet(s.len)), []), song = SONGS[at], lines = useMemo(() => parseLyrics(song.lrc), [song])
  const step = (d: number) => setAt((n) => (n + d + 3) % 3)
  const pane = lines.length && song.lrc ? <GlassLyrics media={audio} lines={lines} className="h-96" /> : <p>No words</p>
  return <><main className="mx-auto flex max-w-4xl flex-col gap-6 px-4 pb-36">
    <GlassPageHeader title="Tonight" description="Three songs for the way home." actions={<GlassUserMenu size="lg" variant="plain" user={{ name: 'Mateo Silva' }}><GlassMenuItem>Settings</GlassMenuItem></GlassUserMenu>} />
    <GlassTabs aria-label="View" value={view} onValueChange={setView} options={[{ value: 'words', label: 'Words' }, { value: 'covers', label: 'Covers' }]} />
    <div className="grid items-start gap-6 md:grid-cols-2">
      <div className="flex flex-col gap-4">
        <GlassTiltCard variant="bare" className="h-64 w-full overflow-hidden" style={{ background: song.c }}><GlassTiltLayer depth={-60} className="absolute top-8 right-10 size-24 rounded-full bg-white/60" /><GlassTiltLayer depth={40} className="absolute bottom-5 left-5 text-white"><p className="text-2xl font-semibold">{song.title}</p><GlassSoftButton id="cover-play" size="lg" iconOnly aria-label="Play this" onClick={() => void audio.current?.play()}><HugeiconsIcon icon={PlayIcon} /></GlassSoftButton></GlassTiltLayer></GlassTiltCard>
        <GlassAudioPlayer ref={audio} variant="card" src={src[at]} title={song.title} artist={song.artist} onPrevious={() => step(-1)} onNext={() => step(1)} onEnded={() => step(1)} />
        <GlassSheet><GlassSheetTrigger>Words in full</GlassSheetTrigger><GlassSheetContent><GlassSheetTitle>{song.title}</GlassSheetTitle><GlassSheetBody><GlassLyrics media={audio} lines={lines} variant="bare" size="lg" className="h-[60vh]" /></GlassSheetBody></GlassSheetContent></GlassSheet>
      </div>
      {view === 'words' ? pane : <div className="grid grid-cols-2 gap-4">{SONGS.map((s, i) => <button key={s.id} onClick={() => { setAt(i); setView('words') }} className="text-start"><GlassTiltCard className="flex h-40 w-full flex-col justify-end p-4"><GlassTiltLayer depth={50} className="mb-auto size-10 rounded-full" style={{ background: s.c }} /><GlassTiltLayer>{s.title}</GlassTiltLayer></GlassTiltCard></button>)}</div>}
    </div></main>
    <GlassDock aria-label="Apps" className="fixed inset-x-0 bottom-4 mx-auto max-w-[calc(100%-2rem)]">
      <GlassDockItem label="Mail" icon={<HugeiconsIcon icon={Mail01Icon} />} badge={news} running={open.includes('mail')} onSelect={() => { setMail(true); setNews(0); setOpen((o) => [...o, 'mail']) }} />
      <GlassDockItem label="Calendar" icon={<HugeiconsIcon icon={Calendar03Icon} />} color="#df2530" />
      <GlassDockItem label="Notes" icon={<HugeiconsIcon icon={Note01Icon} />} running={open.includes('notes')} onSelect={async () => { await new Promise((r) => setTimeout(r, 900)); setOpen((o) => [...o, 'notes']) }} />
      <GlassDockItem label="Music" icon={<HugeiconsIcon icon={MusicNote03Icon} />} running onSelect={() => setView('words')} />
      <GlassDockSeparator /><GlassDockItem label="Site" icon={<HugeiconsIcon icon={Note01Icon} />} asChild><a href="#site" /></GlassDockItem></GlassDock>
    <GlassDialog open={mail} onOpenChange={setMail}><GlassDialogContent><GlassDialogTitle>Mail</GlassDialogTitle><p>The keys are with the neighbour.</p><GlassDialogClose>Close</GlassDialogClose></GlassDialogContent></GlassDialog>
  </>
}
