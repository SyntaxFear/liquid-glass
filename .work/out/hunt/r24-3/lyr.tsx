import { useEffect, useRef, useState } from 'react'
import { GlassLyrics, parseLyrics } from '@/components/liquid-glass/glass-lyrics'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassAudioPlayer } from '@/components/liquid-glass/glass-audio-player'
import { GlassSheet, GlassSheetContent, GlassSheetTitle, GlassSheetTrigger } from '@/components/liquid-glass/glass-sheet'
import { GlassSankeyChart } from '@/components/liquid-glass/glass-sankey-chart'
import { GlassCard } from '@/components/liquid-glass/glass-card'
import { GlassTabs } from '@/components/liquid-glass/glass-tabs'
const w = globalThis as any
const say = (x: any) => (w.told ??= []).push(x)
const wait = (ms: number) => new Promise((r) => setTimeout(r, ms))
const L = Array.from({ length: 16 }, (_, i) => ({ time: i * 2.4 + 0.4, text: i % 5 === 4 ? '' : `Line ${i} of the song that is sung` }))
function wav(sec: number) { const n = 8000 * sec, d = new DataView(new ArrayBuffer(44 + n)); [0x52494646, 36 + n, 0x57415645, 0x666d7420, 16, 0x10001, 8000, 8000, 0x80001, 0x64617461, n].forEach((x, i) => d.setUint32(i * 4, x, x < 0x50000000)); for (let i = 0; i < n; i++) d.setUint8(44 + i, 128); return URL.createObjectURL(new Blob([d], { type: 'audio/wav' })) }
// The player on the page, the words in a sheet; two songs, the words of each fetched
export function Songs() {
  const audio = useRef<HTMLAudioElement>(null); const [n, set] = useState(0); const [src, setSrc] = useState(''); const [lines, setLines] = useState<any[]>([])
  useEffect(() => { setSrc(wav(40)); setLines([]); let on = true; void wait(200).then(() => on && setLines(n ? parseLyrics('[00:00.00]Second song\n[00:03.00]Its second line\n[00:06]Its third') : L)); return () => { on = false } }, [n])
  return <div className="flex flex-col gap-3"><GlassAudioPlayer ref={audio} src={src} label="Song" onEnded={() => set(1)} /><GlassButton id="next" onClick={() => set((n) => 1 - n)}>Next</GlassButton><GlassSheet><GlassSheetTrigger>Words</GlassSheetTrigger><GlassSheetContent><GlassSheetTitle>Words</GlassSheetTitle><GlassLyrics media={audio} lines={lines} variant="bare" className="h-72" /></GlassSheetContent></GlassSheet><GlassLyrics id="page" media={audio} lines={lines} className="h-60" /></div>
}
const M = [{ from: 'Salary', to: 'Budget', value: 3200 }, { from: 'Side work', to: 'Budget', value: 300 }, { from: 'Budget', to: 'Rent', value: 1400 }, { from: 'Budget', to: 'Food', value: 620 }, { from: 'Budget', to: 'Savings', value: 900 }, { from: 'Food', to: 'Market', value: 400 }, { from: 'Food', to: 'Eating out', value: 220 }]
export function Money() {
  const [m, set] = useState('nov'); const [d, setD] = useState<any[]>([]); const [a, setA] = useState<any>(null); const [open, setOpen] = useState('')
  useEffect(() => { let on = true; void wait(200).then(() => on && setD(m === 'nov' ? M : [...M.slice(1).map((x) => ({ ...x, value: x.value * 1.3 })), { from: 'Budget', to: 'Travel', value: 800 }])); return () => { on = false } }, [m])
  return <div className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,22rem),1fr))] gap-4"><GlassCard className="p-5"><GlassTabs aria-label="Month" size="sm" value={m} onValueChange={set} options={[{ value: 'nov', label: 'November' }, { value: 'dec', label: 'December' }]} /><div onClick={() => setOpen(String(a))}><GlassSankeyChart aria-label="Money" data={d} format={{ style: 'currency', currency: 'EUR', maximumFractionDigits: 0 }} active={a} onActiveChange={(x) => { say(x); setA(x) }} /></div><p id="a">{String(a)} / {open}</p></GlassCard><div>Beside</div></div>
}
