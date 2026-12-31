import { useRef, useState } from 'react'
import { GlassJoystick } from '@/components/liquid-glass/glass-joystick'
import { GlassPlaylist } from '@/components/liquid-glass/glass-playlist'
import { GlassField, GlassFieldLabel, GlassFieldHint } from '@/components/liquid-glass/glass-field'
import { GlassPanel } from '@/components/liquid-glass/glass-panel'
import A1 from '@/docs/demos/glass-joystick-basic'
import A2 from '@/docs/demos/glass-joystick-two'
import A3 from '@/docs/demos/glass-joystick-directions'
import B1 from '@/docs/demos/glass-playlist-basic'
import B2 from '@/docs/demos/glass-playlist-queue'
const W = window as any
const log = (...a: any[]) => (W.log ??= []).push(JSON.stringify(a))
const useP = () => { const [p, set] = useState<any>({}); W.set = (x: any) => set((o: any) => ({ ...o, ...x })); return p }
export const Demos = () => <main className="flex flex-col items-center gap-10 p-4"><A1 /><A2 /><A3 /></main>
export const Demos2 = () => <main className="flex flex-col items-center gap-10 p-4"><B1 /><B2 /></main>
export const Joy = () => { const p = useP(); const ref = useRef<HTMLDivElement>(null); W.ref = ref; return <main className="p-10"><button>x</button><GlassJoystick key={p.k} id="k" ref={ref} label="Camera" onValueChange={(v) => log(v.x, v.y)} onHold={(v, s) => { W.holds = (W.holds ?? 0) + 1; W.sum = (W.sum ?? 0) + s }} {...p} /><GlassField><GlassFieldLabel>Crane</GlassFieldLabel><GlassJoystick size="sm" axis="x" /><GlassFieldHint>Slow</GlassFieldHint></GlassField></main> }
const quiet = (s: number) => { const n = Math.round(s * 8000), v = new DataView(new ArrayBuffer(44 + n)); [0x52494646, 36 + n, 0x57415645, 0x666d7420, 16, 0x10001, 8000, 8000, 0x80001, 0x64617461, n].forEach((w, i) => v.setUint32(i * 4, w, w < 0x50000000)); for (let i = 0; i < n; i++) v.setUint8(44 + i, 128); return URL.createObjectURL(new Blob([v], { type: 'audio/wav' })) }
const src = quiet(1), long = quiet(3725)
const songs = [{ id: 'a', title: 'One', artist: 'Loma', src, duration: 1 }, { id: 'b', title: 'Two', src, duration: 1, peaks: [0.1, 1, 0.4] }, { id: 'c', title: '', src: long, duration: 3725 }]
export const Play = () => { const p = useP(); const ref = useRef<HTMLAudioElement>(null); W.audio = ref; return <main className="p-4"><GlassPlaylist key={p.k} id="k" ref={ref} tracks={songs} onValueChange={(i) => log(i)} onShuffleChange={(s) => log('sh', s)} onRepeatChange={(r) => log('re', r)} {...p} /></main> }
export const Pics = () => <main className="flex flex-wrap items-start justify-center gap-8 p-4"><GlassJoystick size="lg" label="Right to left, a long name for it" color="hotpink" /><GlassPanel className="p-6"><GlassJoystick size="sm" axis="y" aria-label="up" directions={4} /></GlassPanel><GlassJoystick disabled label="Off" size="md" axis="x" />
  <GlassPlaylist tracks={songs} defaultValue="b" defaultShuffle defaultRepeat="one" tone="green" speeds={[1, 1.5, 2]} title={<em>Mine</em>} trackActions={() => [{ label: 'Remove', onSelect: () => {} }]} className="h-80 w-72 rounded-xl" /></main>
