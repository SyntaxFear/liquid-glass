import { useEffect, useRef, useState } from 'react'
import { GlassLyrics, parseLyrics } from '@/components/liquid-glass/glass-lyrics'
import { GlassAudioPlayer } from '@/components/liquid-glass/glass-audio-player'
import { GlassCard } from '@/components/liquid-glass/glass-card'
const four = (n: number) => [n & 255, (n >> 8) & 255, (n >> 16) & 255, n >> 24]
const quiet = (seconds: number) => { const size = Math.round(seconds * 8000), b = [82, 73, 70, 70, ...four(36 + size), 87, 65, 86, 69, 102, 109, 116, 32, ...four(16), 1, 0, 1, 0, ...four(8000), ...four(8000), 1, 0, 8, 0, 100, 97, 116, 97, ...four(size), ...Array(size).fill(128)]; let s = ''; for (const c of b) s += String.fromCharCode(c); return `data:audio/wav;base64,${btoa(s)}` }
const lines = Array.from({ length: 30 }, (_, i) => ({ time: i, text: 'Line number ' + i }))
export const Song = () => { const a = useRef<HTMLAudioElement>(null); const [s, set] = useState(''); useEffect(() => set(quiet(30)), []); return <div className="flex max-w-sm flex-col gap-4 p-4"><GlassLyrics media={a} lines={lines} className="h-72" /><GlassAudioPlayer ref={a} src={s} label="x" className="w-full" /></div> }
export const Text = () => <div className="p-4"><GlassLyrics lines={parseLyrics('[ti:x]\nFirst\n\nSecond verse of it'.repeat(8))} className="h-60" /><GlassLyrics lines={[]} value={0} className="mt-4 h-24" /></div>
export const Bare = () => <div className="p-4"><GlassCard className="p-4"><GlassLyrics variant="bare" value={6} lines={lines} onValueChange={() => {}} className="h-60" /></GlassCard><GlassLyrics variant="bare" size="sm" value={6} lines={lines} className="mt-4 h-40" /></div>
export const Early = () => <div className="p-4"><GlassLyrics value={15} lines={lines} onValueChange={() => {}} className="h-60" /></div>
