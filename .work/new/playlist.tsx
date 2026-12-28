import { useEffect, useRef, useState } from 'react'
import { GlassDialog, GlassDialogContent, GlassDialogTitle } from '@/components/liquid-glass/glass-dialog'
import { GlassPlaylist, type GlassPlaylistTrack } from '@/components/liquid-glass/glass-playlist'
const w = () => (typeof window === 'undefined' ? {} : window) as any
const say = (x: unknown) => { (w().said ??= []).push(x) }
/** Silence, so many seconds long, as the address of a file. */
const quiet = (seconds: number, mark = 0) => { const size = Math.round(seconds * 8000), b = [82, 73, 70, 70, ...four(36 + size), 87, 65, 86, 69, 102, 109, 116, 32, ...four(16), 1, 0, 1, 0, ...four(8000), ...four(8000), 1, 0, 8, 0, 100, 97, 116, 97, ...four(size), ...Array(size).fill(128)]; b[44] = 128 + mark; let s = ''; for (const c of b) s += String.fromCharCode(c); return `data:audio/wav;base64,${btoa(s)}` }
const four = (n: number) => [n & 255, (n >> 8) & 255, (n >> 16) & 255, n >> 24]
const PEAKS = [0.2, 0.8, 0.5, 1, 0.3]
const song = (id: string, seconds = 20, more: Partial<GlassPlaylistTrack> = {}, i = 0): GlassPlaylistTrack => ({ id, title: `Song ${id}`, artist: 'Loma & Co', src: quiet(seconds, i), duration: seconds, peaks: PEAKS, ...more })
const Cover = () => <svg viewBox="0 0 8 8"><path d="M0 0h8v8H0z" fill="#24304f" /></svg>
const four_ = ['a', 'b', 'c', 'd'].map((id, i) => song(id, 20, { cover: <Cover /> }, i))
const brief = ['a', 'b', 'c'].map((id, i) => song(id, 0.4, {}, i))
const told = { onValueChange: (id: string) => say(id), onShuffleChange: (on: boolean) => say(`shuffle ${on}`), onRepeatChange: (to: string) => say(`repeat ${to}`) }

export const Basic = () => <GlassPlaylist tracks={four_} {...told} />
export const Many = () => <GlassPlaylist tracks={Array.from({ length: 1000 }, (_, i) => ({ id: `n${i}`, title: `Song ${i}`, src: four_[0].src, duration: 200, peaks: PEAKS }))} {...told} defaultValue="n500" />
export const Empty = () => <GlassPlaylist tracks={[]} defaultShuffle repeat="all" />
export const Long = () => <GlassPlaylist title="Donaudampfschifffahrtsgesellschaftskapitänslieder" tracks={[song('a', 4000, { title: 'Rindfleischetikettierungsüberwachungsaufgabenübertragungsgesetz', artist: 'საქართველოს სახელმწიფო სიმებიანი კვარტეტი', src: '' }), song('b', 20, { title: 'أغنية المساء', artist: '' }), song('c', 20, { title: '', artist: '🎻🎻🎻' })]} trackActions={() => [{ label: 'Remove', icon: <i>x</i>, onSelect: () => {} }]} />
export const Brief = () => <GlassPlaylist tracks={brief} {...told} />
export const BriefAll = () => <GlassPlaylist tracks={brief} defaultRepeat="all" defaultValue="c" {...told} />
export const Lone = () => <GlassPlaylist tracks={[brief[0]]} defaultRepeat="all" {...told} />
/** The same file three times. */
export const Twice = () => <GlassPlaylist tracks={['a', 'b', 'c'].map((id) => ({ ...four_[0], id }))} {...told} />
export const Off = () => <GlassPlaylist tracks={four_.map((t) => ({ ...t, disabled: t.id === 'a' || t.id === 'c' }))} {...told} />
export const Broken = () => <GlassPlaylist tracks={[{ ...four_[0], src: 'data:audio/wav;base64,AAAA' }, four_[1]]} {...told} />
export const Refusing = () => <GlassPlaylist tracks={four_} value="a" {...told} />
export const Late = () => { const [at, set] = useState<string | null>('a'); return <GlassPlaylist tracks={[...four_, ...['e', 'f'].map((id, i) => song(id, 20, {}, i + 4))]} value={at} onValueChange={(id) => { say(id); setTimeout(set, 80, id) }} /> }
/** window.tracks(ids), window.song(id) */
export const Yours = () => { const [ids, set] = useState(['a', 'b', 'c', 'd']); const [at, put] = useState<string | null>('b'); w().tracks = set; w().song = put; return <GlassPlaylist tracks={ids.map((id) => four_.find((t) => t.id === id)!)} value={at} onValueChange={(id) => { say(id); put(id) }} trackActions={({ id }) => [{ label: 'Remove', icon: <i>x</i>, tone: 'red', onSelect: () => set((all) => all.filter((one) => one !== id)) }]} /> }
export const Own = () => { const r = useRef<HTMLAudioElement>(null); w().ref = r; return <GlassPlaylist ref={r} tracks={four_} title="Mine" id="own" data-x="1" className="h-[30rem] w-96 rounded-xl" defaultRepeat="one" labels={{ shuffle: 'Mischen', play: 'Los' }} speeds={[1, 2]} tone="green" /> }
export const InDialog = () => <GlassDialog defaultOpen><GlassDialogContent><GlassDialogTitle>Title</GlassDialogTitle><GlassPlaylist tracks={four_} className="w-full" trackActions={() => [{ label: 'Remove', icon: <i>x</i>, onSelect: () => {} }]} /></GlassDialogContent></GlassDialog>
export const InForm = () => <form onSubmit={(e) => { e.preventDefault(); say(`sent ${[...new FormData(e.currentTarget).keys()].join() || 'none'}`) }}><GlassPlaylist tracks={four_} /></form>
export const Again = () => { const [n, set] = useState(0); useEffect(() => { const t = setInterval(() => set((x) => x + 1), 40); return () => clearInterval(t) }, []); return <div data-draws={n}><GlassPlaylist tracks={four_.map((t) => ({ ...t, cover: <Cover /> }))} onValueChange={() => {}} /></div> }
export const Leaves = () => { const [there, set] = useState(true); w().leave = () => set(false); return there ? <GlassPlaylist tracks={four_} /> : null }
export const Mixed = () => <GlassPlaylist tracks={four_} defaultShuffle {...told} />
const bad = 'data:audio/wav;base64,AAAA'
export const Gap = () => <GlassPlaylist tracks={[brief[0], { ...brief[1], src: bad }, { ...brief[2], id: 'x', src: bad }, song('d', 20)]} {...told} />
export const Gone = () => <GlassPlaylist tracks={[brief[0], { ...brief[1], src: bad }, { ...brief[2], src: bad }]} defaultRepeat="all" {...told} />
export const Dead = () => <GlassPlaylist tracks={['a', 'b', 'c', 'd'].map((id, i) => song(id, 1, { src: bad + i }))} defaultRepeat="all" {...told} />
