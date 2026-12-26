import { useEffect, useRef, useState } from 'react'
import { GlassAudioPlayer } from '@/components/liquid-glass/glass-audio-player'
import { GlassDialog, GlassDialogContent, GlassDialogTitle } from '@/components/liquid-glass/glass-dialog'
import { GlassLyrics, parseLyrics, type GlassLyricsLine } from '@/components/liquid-glass/glass-lyrics'
const w = () => (typeof window === 'undefined' ? {} : window) as any
const say = (x: unknown) => { (w().said ??= []).push(x) }
const four = (n: number) => [n & 255, (n >> 8) & 255, (n >> 16) & 255, n >> 24]
const quiet = (seconds: number) => { const size = Math.round(seconds * 8000), b = [82, 73, 70, 70, ...four(36 + size), 87, 65, 86, 69, 102, 109, 116, 32, ...four(16), 1, 0, 1, 0, ...four(8000), ...four(8000), 1, 0, 8, 0, 100, 97, 116, 97, ...four(size), ...Array(size).fill(128)]; let s = ''; for (const c of b) s += String.fromCharCode(c); return `data:audio/wav;base64,${btoa(s)}` }
const lines = (n: number, each = 2): GlassLyricsLine[] => Array.from({ length: n }, (_, i) => ({ time: 1 + i * each, text: `Line ${i} of the song` }))
w().parse = parseLyrics
/** window.at(seconds) */
export const Basic = () => { const [at, set] = useState(0); w().at = set; return <GlassLyrics lines={lines(20)} value={at} onValueChange={(t) => { say(t); set(t) }} /> }
export const Many = () => { const [at, set] = useState(1001); w().at = set; return <GlassLyrics lines={lines(1000)} value={at} onValueChange={set} /> }
export const Empty = () => <GlassLyrics lines={[]} value={3} />
export const Long = () => <GlassLyrics size="lg" value={3} onValueChange={() => {}} lines={[{ time: 0, text: 'Rindfleischetikettierungsüberwachungsaufgabenübertragungsgesetz' }, { time: 2, text: 'წვიმა წერს ყველა ფანჯარაზე და მერე ისევ ქუჩაში', translation: 'المطر يكتب على كل نافذة' }, { time: 5, text: '' }, { time: 9, text: '🎻🎻🎻' }]} />
export const Song = () => { const r = useRef<HTMLAudioElement>(null); return <div className="w-80"><GlassLyrics media={r} lines={lines(20, 0.5)} onValueChange={say} className="h-60" /><GlassAudioPlayer ref={r} src={quiet(12)} peaks={[1, 0.5]} /></div> }
/** The player comes later than the words. window.come() */
export const Later = () => { const r = useRef<HTMLAudioElement>(null); const [there, set] = useState(false); w().come = set; return <><GlassLyrics media={r} lines={lines(20, 0.5)} className="h-60" />{there && <audio ref={r} src={quiet(12)} />}</> }
export const Text = () => <GlassLyrics lines={parseLyrics('First verse\nSecond verse\n\nThird'.repeat(9))} label="The words" />
export const Read = () => <GlassLyrics lines={lines(20)} value={5} />
export const Together = () => { const [at, set] = useState(5); w().at = set; return <GlassLyrics lines={[{ time: 1, text: 'One' }, { time: 4, text: '' }, { time: 1, text: 'Two' }, { time: 9, text: 'Three' }]} value={at} onValueChange={say} /> }
export const Refusing = () => <GlassLyrics lines={lines(20)} value={0} onValueChange={say} />
export const Own = () => <GlassLyrics id="own" data-x="1" className="h-40 w-64 rounded-xl" lines={lines(9)} value={2} onValueChange={say} />
export const Bare = () => <GlassLyrics variant="bare" size="sm" className="h-40" lines={lines(9)} value={2} onValueChange={say} />
export const InForm = () => <form onSubmit={(e) => { e.preventDefault(); say('sent') }}><GlassLyrics lines={lines(9)} value={2} onValueChange={() => {}} /></form>
export const InDialog = () => <GlassDialog defaultOpen><GlassDialogContent><GlassDialogTitle>Title</GlassDialogTitle><GlassLyrics lines={lines(9)} value={2} onValueChange={() => {}} /></GlassDialogContent></GlassDialog>
export const Again = () => { const [n, set] = useState(0); useEffect(() => { const t = setInterval(() => set((x) => x + 1), 40); return () => clearInterval(t) }, []); return <div data-draws={n}><GlassLyrics lines={lines(20)} value={21} onValueChange={() => {}} /></div> }
/** The player comes by a state of its own: the words are not drawn again. window.come() */
const Alone = ({ r }: { r: React.RefObject<HTMLAudioElement | null> }) => { const [there, set] = useState(0); w().come = set; return there ? <audio key={there} ref={r} src={quiet(12)} /> : null }
export const Apart = () => { const r = useRef<HTMLAudioElement>(null); return <><GlassLyrics media={r} lines={lines(20, 0.5)} className="h-60" /><Alone r={r} /></> }
export const Lower = () => { const [h, set] = useState('h-[400px]'); w().lower = () => set('h-[140px]'); return <GlassLyrics lines={lines(20)} value={15} className={`${h} w-72`} onValueChange={() => {}} /> }
export const Ways = () => <GlassLyrics lines={[{ time: 0, text: 'المطر يكتب', translation: 'Rain writes' }, { time: 1, text: 'Rain writes', translation: 'المطر يكتب' }]} value={1} className="w-80" />
