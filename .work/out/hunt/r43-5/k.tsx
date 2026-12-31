import { useRef, useState } from 'react'
import { GlassLyrics, parseLyrics } from '@/components/liquid-glass/glass-lyrics'
import Basic from '@/docs/demos/glass-lyrics-basic'
import Translation from '@/docs/demos/glass-lyrics-translation'
const W = window as any
W.parse = parseLyrics
const lines = [{ time: 2, text: 'One' }, { time: 4, text: 'Two', translation: 'Zwei' }, { time: 4, text: 'Two too' }, { time: 6, text: '' }, { text: 'No time' }, ...Array.from({ length: 20 }, (_, i) => ({ time: 12 + 2 * i, text: `Line ${i} ${i % 3 ? '' : 'with a good many words that will not all go on one line of the box'}` }))]
export function Ends() {
  const [{ k, held, ...o }, set] = useState<any>({}); const [v, go] = useState(0); W.set = set; W.go = go
  return <div style={{ width: 400 }}><GlassLyrics key={k} data-testid="l" lines={lines} value={v} onValueChange={held ? undefined : (t) => { (W.v ??= []).push(t); go(t) }} {...o} /></div>
}
function wav(sec: number) { const n = 8000 * sec, b = new DataView(new ArrayBuffer(44 + n)); const s = (o: number, t: string) => [...t].forEach((c, i) => b.setUint8(o + i, c.charCodeAt(0))); s(0, 'RIFF'); b.setUint32(4, 36 + n, true); s(8, 'WAVEfmt '); b.setUint32(16, 16, true); b.setUint16(20, 1, true); b.setUint16(22, 1, true); b.setUint32(24, 8000, true); b.setUint32(28, 8000, true); b.setUint16(32, 1, true); b.setUint16(34, 8, true); s(36, 'data'); b.setUint32(40, n, true); for (let i = 0; i < n; i++) b.setUint8(44 + i, 128); return URL.createObjectURL(new Blob([b.buffer], { type: 'audio/wav' })) }
export function Media() {
  const ref = useRef<HTMLAudioElement>(null); const [there, set] = useState(false); const [src] = useState(() => wav(60))
  return <div style={{ width: 400 }}><GlassLyrics media={ref} lines={lines} /><button onClick={() => set(true)}>come</button>{there && <audio ref={ref} src={src} muted />}</div>
}
export const Demos = () => <div className="grid gap-8"><Basic /><Translation /></div>
