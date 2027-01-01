'use client'
import { useEffect, useRef, useState } from 'react'
import { GlassAudioPlayer } from '@/components/liquid-glass/glass-audio-player'
import { GlassLyrics, parseLyrics, type GlassLyricsLine } from '@/components/liquid-glass/glass-lyrics'
import { GlassDialog, GlassDialogContent, GlassDialogTitle } from '@/components/liquid-glass/glass-dialog'
import { GlassSheet, GlassSheetBody, GlassSheetContent, GlassSheetTitle } from '@/components/liquid-glass/glass-sheet'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassTabs } from '@/components/liquid-glass/glass-tabs'
import { GlassAnalogClock } from '@/components/liquid-glass/glass-analog-clock'
import { GlassBattery } from '@/components/liquid-glass/glass-battery'
import { GlassDock, GlassDockItem } from '@/components/liquid-glass/glass-dock'
const W = globalThis as any
const log = (s: string) => (W.L ??= []).push(s)
const four = (n: number) => [n & 255, (n >> 8) & 255, (n >> 16) & 255, n >> 24]
const quiet = (seconds: number) => { const size = Math.round(seconds * 8000), b = [82, 73, 70, 70, ...four(36 + size), 87, 65, 86, 69, 102, 109, 116, 32, ...four(16), 1, 0, 1, 0, ...four(8000), ...four(8000), 1, 0, 8, 0, 100, 97, 116, 97, ...four(size), ...Array(size).fill(128)]; let s = ''; for (const c of b) s += String.fromCharCode(c); return `data:audio/wav;base64,${btoa(s)}` }
const SONGS: Record<string, string> = { boat: Array.from({ length: 30 }, (_, i) => `[00:${String(i * 2).padStart(2, '0')}.00]The boat line ${i}`).join('\n'), tram: Array.from({ length: 12 }, (_, i) => `[00:${String(i * 3).padStart(2, '0')}.50]The tram line ${i}`).join('\n') }
/** A mountain hut's evening: songs for everybody, words that come late, in a page and in a sheet. */
export const Songs = () => {
  const [song, setSong] = useState('boat')
  const [lines, setLines] = useState<GlassLyricsLine[]>([])
  const [big, setBig] = useState(false)
  const [src, setSrc] = useState('')
  const [n, setN] = useState(4)
  const [power, setPower] = useState<number | null>(null)
  const a = useRef<HTMLAudioElement>(null)
  useEffect(() => { setLines([]); setSrc(quiet(song === 'boat' ? 62 : 40)); const t = setTimeout(() => { setLines(parseLyrics(SONGS[song])); setPower(0.64) }, 1000); return () => clearTimeout(t) }, [song])
  const rooms = ['Kitchen', 'Beds', 'Stove', 'Weather', 'Bell', 'Books', 'Skis', 'Dog', 'Roof', 'Bath']
  return <main className="mx-auto max-w-md space-y-4 p-4 pb-28"><div className="flex items-center gap-4"><GlassAnalogClock label="Hut" size="md" seconds /><GlassAnalogClock label="Breakfast" at="2027-01-02T07:30" size="md" variant="bare" /><GlassBattery size="lg" value={power} max={1} label="On the roof" /></div>
    <GlassTabs aria-label="Song" value={song} onValueChange={setSong} options={[{ value: 'boat', label: 'The boat' }, { value: 'tram', label: 'The tram' }]} />
    <GlassLyrics media={a} lines={lines} className="h-64" /><GlassAudioPlayer ref={a} src={src} label={song} className="w-full" /><div className="flex gap-2"><GlassButton onClick={() => setBig(true)}>Large</GlassButton><GlassButton onClick={() => setN((x) => x + 1)}>A room</GlassButton><GlassButton onClick={() => setN((x) => x - 1)}>Less</GlassButton><GlassButton onClick={() => setPower((x) => (x === null ? 0.1 : x - 0.25))}>Use</GlassButton></div>
    <GlassSheet open={big} onOpenChange={setBig}><GlassSheetContent><GlassSheetTitle>{song}</GlassSheetTitle><GlassLyrics media={a} variant="bare" size="lg" lines={lines} className="h-96" /></GlassSheetContent></GlassSheet>
    {n > 0 && <GlassDock aria-label="Rooms" size="md" className="fixed inset-x-0 bottom-4 mx-auto max-w-[calc(100%-2rem)]">{rooms.slice(0, n).map((r, i) => <GlassDockItem key={r} label={r} color={i % 2 ? '#0f766e' : undefined} icon={<b>{r[0]}</b>} badge={i === 1 ? 'new' : 0} asChild={i === 0}>{i === 0 ? <a href="#kitchen" /> : undefined}</GlassDockItem>)}</GlassDock>}
  </main>
}
