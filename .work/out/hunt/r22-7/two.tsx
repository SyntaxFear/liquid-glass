import { useRef, useState } from 'react'
import { GlassPlaylist, type GlassPlaylistTrack } from '@/components/liquid-glass/glass-playlist'
import { GlassLyrics } from '@/components/liquid-glass/glass-lyrics'
import { GlassAudioPlayer } from '@/components/liquid-glass/glass-audio-player'
import { GlassCallAction, GlassCallControl, GlassCallControls } from '@/components/liquid-glass/glass-call-controls'
import { GlassStoryViewer, type GlassStoryPerson } from '@/components/liquid-glass/glass-story-viewer'
const w = (typeof window === 'undefined' ? {} : window) as any
const log = (n: string, ...v: unknown[]) => void (w[n] = [...(w[n] ?? []), v.length > 1 ? v : v[0]])
const form = { onSubmit: (e: any) => { e.preventDefault(); log('form', [...new FormData(e.currentTarget)].length) } }
const four = (n: number) => [n & 255, (n >> 8) & 255, (n >> 16) & 255, n >> 24]
const quiet = (seconds: number, mark = 0) => { const size = Math.round(seconds * 8000), b = [82, 73, 70, 70, ...four(36 + size), 87, 65, 86, 69, 102, 109, 116, 32, ...four(16), 1, 0, 1, 0, ...four(8000), ...four(8000), 1, 0, 8, 0, 100, 97, 116, 97, ...four(size), ...Array(size).fill(128)]; b[44] = 128 + mark; let s = ''; for (const c of b) s += String.fromCharCode(c); return `data:audio/wav;base64,${btoa(s)}` }
const song = (id: string, i: number, s = 10): GlassPlaylistTrack => ({ id, title: `Song ${id}`, artist: 'X', src: quiet(s, i), duration: s, peaks: [0.2, 0.8, 0.5, 1] })
const A = ['a', 'b', 'c'].map((x, i) => song(x, i)), B = ['d', 'e'].map((x, i) => song(x, i + 3))
export const Lists = () => { const [t, set] = useState<GlassPlaylistTrack[]>([]); w.tracks = (k: string) => set(k === 'A' ? A : k === 'B' ? B : []); return <form {...form}><GlassPlaylist tracks={t} defaultValue="b" title="One" onValueChange={(id) => log('one', id)} /><GlassPlaylist tracks={A} title="Two" onValueChange={(id) => log('two', id)} /></form> }
const words = (n: string, k: number, each = 1) => Array.from({ length: k }, (_, i) => ({ time: i * each, text: `${n} ${i}` }))
export const Words = () => { const [k, set] = useState(0); const r = useRef<HTMLAudioElement>(null); w.song = set; return <form {...form} className="w-80"><GlassLyrics media={r} lines={k ? words('second', 30) : words('first', 30)} className="h-60" /><GlassAudioPlayer ref={r} src={quiet(20, k)} peaks={[1, 0.5]} /></form> }
export const Call = () => { const [m, set] = useState(false); const [on, go] = useState(true); return <form {...form}><GlassCallControls startedAt={1}><GlassCallControl kind="microphone" pressed={m} onPressedChange={(v) => { log('mic', v); setTimeout(() => set(v), 60) }} /><GlassCallControl kind="camera" /><GlassCallAction onAction={async () => { log('leave', 1); await new Promise((r) => setTimeout(r, 200)); go(false) }} /></GlassCallControls>{on ? <p>on</p> : <p>left</p>}<button type="reset">Reset</button></form> }
export const CallNarrow = () => <div className="flex"><GlassCallControls showLabels startedAt={1}>{(['microphone', 'camera', 'speaker', 'screen', 'hand', 'captions'] as const).map((k) => <GlassCallControl key={k} kind={k} />)}<GlassCallAction /></GlassCallControls></div>
const pic = (c: string) => `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="720" height="1280"><path fill="${c}" d="M0 0h720v1280H0z"/></svg>`)}`
const P: GlassStoryPerson[] = [{ id: 'a', name: 'Ana', stories: [{ id: 'a1', src: pic('#c96f4a'), alt: 'one' }, { id: 'a2', src: pic('#2f6f8f'), alt: 'two' }] }, { id: 'b', name: 'Bo', stories: [{ id: 'b1', src: pic('#3f7a62'), alt: 'three' }] }]
export const Stories = () => { const [p, set] = useState<GlassStoryPerson[]>([]); w.people = (k: string) => set(k === 'P' ? P : k === 'one' ? [{ ...P[0], stories: P[0].stories.slice(1) }, P[1]] : k === 'b' ? [P[1]] : []); return <div><GlassStoryViewer people={p} duration={20} onSeen={(s) => log('seen', s.id)} onOpenChange={(o) => log('told', o)} /><GlassStoryViewer people={P} duration={20} onSeen={(s) => log('seen2', s.id)} /></div> }
export const LateOpen = () => { const [p, set] = useState<GlassStoryPerson[]>([]); const [open, setOpen] = useState(true); w.people = () => set(P); return <GlassStoryViewer people={p} open={open} onOpenChange={(o) => { log('told', o); setOpen(o) }} duration={20} /> }
