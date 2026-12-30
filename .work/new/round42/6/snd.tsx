import { useEffect, useRef, useState } from 'react'
import { GlassPlaylist } from '@/components/liquid-glass/glass-playlist'
import { GlassLyrics } from '@/components/liquid-glass/glass-lyrics'
import { GlassAudioPlayer } from '@/components/liquid-glass/glass-audio-player'
import { GlassEqualizer } from '@/components/liquid-glass/glass-equalizer'
import { GlassField, GlassFieldHint, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { GlassForm, GlassFormSubmit } from '@/components/liquid-glass/glass-form'
import { GlassDialog, GlassDialogContent, GlassDialogTitle, GlassDialogTrigger } from '@/components/liquid-glass/glass-dialog'
import { GlassSoftButton } from '@/components/liquid-glass/glass-soft-button'
import { GlassTabs } from '@/components/liquid-glass/glass-tabs'
const w = () => (typeof window === 'undefined' ? {} : window) as any
const say = (x: unknown) => { (w().said ??= []).push(x) }
const four = (n: number) => [n & 255, (n >> 8) & 255, (n >> 16) & 255, n >> 24]
const quiet = (seconds: number, mark = 0) => { const size = Math.round(seconds * 8000), b = [82, 73, 70, 70, ...four(36 + size), 87, 65, 86, 69, 102, 109, 116, 32, ...four(16), 1, 0, 1, 0, ...four(8000), ...four(8000), 1, 0, 8, 0, 100, 97, 116, 97, ...four(size), ...Array(size).fill(128)]; b[44] = 128 + mark; let s = ''; for (const c of b) s += String.fromCharCode(c); return `data:audio/wav;base64,${btoa(s)}` }
const A = ['One', 'Two', 'Three'].map((t, i) => ({ id: 'a' + i, title: t, src: quiet(20, i), duration: 20 })), B = ['Eins', 'Zwei'].map((t, i) => ({ id: 'b' + i, title: t, src: quiet(20, i + 5), duration: 20 }))
const words = (n: string) => Array.from({ length: 10 }, (_, k) => ({ time: k * 2, text: `${n} ${k + 1}` }))
/** Two albums; each with its words; one more player in a dialog. */
export const Albums = () => { const a = useRef<HTMLAudioElement>(null), b = useRef<HTMLAudioElement>(null), c = useRef<HTMLAudioElement>(null), [ta, setA] = useState(A), [there, setThere] = useState(true); Object.assign(w(), { a, b, c, setA, A, setThere })
  return <main className="grid gap-4 p-4 md:grid-cols-2"><div id="pa"><GlassPlaylist ref={a} tracks={ta} title="First" speeds={[1, 2]} className="h-96 w-full" /></div><div id="pb">{there && <GlassPlaylist ref={b} tracks={B} title="Second" defaultRepeat="one" className="w-full" />}</div><GlassLyrics id="la" label="A" media={a} lines={words('A')} className="h-60" /><GlassLyrics id="lb" label="B" media={b} lines={words('B')} className="h-60" size="sm" />
    <GlassDialog><GlassDialogTrigger>Podcast</GlassDialogTrigger><GlassDialogContent><GlassDialogTitle>Podcast</GlassDialogTitle><GlassAudioPlayer ref={c} src={A[0]!.src} label="Talk" className="w-full" /><GlassLyrics id="lc" label="C" variant="bare" media={c} lines={words('C')} className="h-48" /></GlassDialogContent></GlassDialog></main> }
const DEV = { Kitchen: [3, 0, -2, 1, 0, 4], Bath: [0, 0, 0, 6, 6, 6] } as Record<string, number[]>
/** The sound of each room, sent with a form; the levels of a mixer; one by a room's tab. */
export const Rooms = () => { const [room, setRoom] = useState('Kitchen'), [v, setV] = useState(DEV), [ro, setRo] = useState(false), [n, setN] = useState(3); Object.assign(w(), { setRo, setN, setV })
  return <main className="p-4"><GlassTabs aria-label="Room" value={room} onValueChange={setRoom} options={['Kitchen', 'Bath'].map((x) => ({ value: x, label: x }))} /><GlassForm onSubmit={async (d: any) => say(d)} className="max-w-md"><GlassField name="gain"><GlassFieldLabel>Sound of {room}</GlassFieldLabel><GlassEqualizer id="eq" value={v[room]} onValueChange={(x) => setV((o) => ({ ...o, [room]: x }))} onValueCommit={(x) => { say(['c', room, x.join()]); setTimeout(() => setV((o) => ({ ...o, [room]: [...x] })), 400) }} readOnly={ro} className="w-full" /><GlassFieldHint>Double press puts back</GlassFieldHint></GlassField>
    <GlassField name="mix"><GlassFieldLabel>Mixer</GlassFieldLabel><GlassEqualizer id="mix" bands={['Voice', 'Music', 'Room', 'Hall'].slice(0, n)} min={0} max={1} step={0.05} format={{ style: 'percent' }} curve={false} defaultValue={[0.8, 0.45, 0.2, 0.5]} className="h-56 w-48" /></GlassField><GlassSoftButton type="reset">Reset</GlassSoftButton><GlassFormSubmit>Save</GlassFormSubmit></GlassForm></main> }
