import { useEffect, useRef, useState } from 'react'
import { GlassAudioPlayer } from '@/components/liquid-glass/glass-audio-player'
import { GlassCard } from '@/components/liquid-glass/glass-card'
import { GlassCountryPicker, useCountryOptions } from '@/components/liquid-glass/glass-country-picker'
import { GlassField, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { GlassFlipClock } from '@/components/liquid-glass/glass-flip-clock'
import { GlassLyrics, parseLyrics } from '@/components/liquid-glass/glass-lyrics'
import { GlassMultiSelect } from '@/components/liquid-glass/glass-multi-select'
import { GlassWorldClock } from '@/components/liquid-glass/glass-world-clock'
const w = (typeof window === 'undefined' ? {} : window) as any
const log = (n: string) => (v: unknown) => void (w[n] = [...(w[n] ?? []), v])
const LRC = `[ar:Someone]\n[ti:Tram]\n[00:05.00]Second line\n[00:01.50]First line\n[00:09.25][00:30.00]Chorus twice\n[00:12.00]\n[00:16.00]After the pause\n` + Array.from({ length: 12 }, (_, i) => `[00:${40 + i}.00]Line ${i}`).join('\n')
const silent = () => { const r = 8000, n = r * 70, b = new DataView(new ArrayBuffer(44 + n)); const s = (o: number, t: string) => [...t].forEach((c, i) => b.setUint8(o + i, c.charCodeAt(0))); s(0, 'RIFF'); b.setUint32(4, 36 + n, true); s(8, 'WAVEfmt '); b.setUint32(16, 16, true); b.setUint16(20, 1, true); b.setUint16(22, 1, true); b.setUint32(24, r, true); b.setUint32(28, r, true); b.setUint16(32, 1, true); b.setUint16(34, 8, true); s(36, 'data'); b.setUint32(40, n, true); for (let i = 0; i < n; i++) b.setUint8(44 + i, 128); return URL.createObjectURL(new Blob([b], { type: 'audio/wav' })) }
export function LMedia() { const audio = useRef<HTMLAudioElement>(null); const [src, setSrc] = useState<string>(); const [late, setLate] = useState(false); useEffect(() => { setSrc(silent()); setTimeout(() => setLate(true), 300) }, []); w.audio = audio
  return <div className="grid max-w-md gap-4">{late && <GlassAudioPlayer ref={audio} variant="card" src={src} title="Night Tram" muted />}<GlassLyrics media={audio} lines={parseLyrics(LRC)} /></div> }
export function LValue() { const [t, setT] = useState(0); w.setT = setT; return <div className="grid max-w-md gap-4"><GlassLyrics value={t} onValueChange={(x) => { log('t')(x); setT(x) }} lines={[{ time: 0.5, text: 'Der letzte', translation: 'The last' }, { time: 4.2, text: 'Mit niemand' }, { time: 9, text: '' }]} size="lg" label="Worte" pauseLabel="Musik" /><GlassLyrics variant="bare" className="h-40" label="Read" lines={[{ text: 'One' }, { text: 'Two' }]} /></div> }

const F = ({ children }: any) => <form className="grid max-w-md gap-4" onSubmit={(e) => { e.preventDefault(); log('form')([...new FormData(e.currentTarget)]) }}>{children}<button>Send</button></form>
export function CUsage() { const [country, setCountry] = useState<string | null>(null); return <F><GlassField name="country"><GlassFieldLabel>Country</GlassFieldLabel><GlassCountryPicker value={country} onValueChange={(v) => { log('c')(v); setCountry(v) }} suggested={['GE', 'TR']} required autoComplete="country" className="w-full" /></GlassField><button type="button">next</button></F> }
export function CFew() { const [v, s] = useState<string[]>(['FR']); const o = useCountryOptions({ chosen: v, suggested: ['GE'] }); return <F><GlassCountryPicker aria-label="Few" name="few" countries={['DE', 'fr', 'XX', 'IT']} defaultValue="gb" /><GlassMultiSelect aria-label="Several" value={v} onValueChange={s} {...o} /></F> }

const SUM = '2026-07-01T09:00Z', ODD = '2026-10-27T12:00Z'
export function WAll() { const [c, setC] = useState([{ timeZone: 'America/New_York' }, { timeZone: 'Asia/Kolkata', name: 'Mumbai' }, { timeZone: 'Pacific/Auckland' }, { timeZone: 'Mars/Base' }, { timeZone: 'Europe/London' }]); return <div className="grid max-w-md gap-4"><GlassWorldClock aria-label="Sum" at={SUM} home="Europe/London" cities={c} onRemove={(x) => setC(c.filter((y) => y !== x))} /><GlassWorldClock aria-label="Odd" at={ODD} home="Europe/London" cities={c.slice(0, 1)} hour12={false} size="lg" /><GlassWorldClock aria-label="Now" seconds variant="bare" cities={[{ timeZone: 'America/Los_Angeles' }, { timeZone: 'Asia/Tokyo' }]} /><GlassWorldClock aria-label="Leer" cities={[]} emptyLabel="Keine" /></div> }
export const FAll = () => <div className="grid gap-4"><GlassFlipClock seconds aria-label="Local time" /><GlassFlipClock label="Tokyo" timeZone="Asia/Tokyo" hour12={false} at="2026-10-16T09:00Z" /><GlassFlipClock data-t="w" className="w-full" at="2026-10-16T09:00Z" timeZone="Europe/London" /><GlassFlipClock size="sm" at="nonsense" emptyLabel="Keine Zeit" /><GlassFlipClock size="lg" at="2026-10-16T09:00Z" timeZone="Mars/Base" /></div>
export const FCard = () => <div className="p-6" style={{ background: 'linear-gradient(120deg,#063,#fa0)' }}><GlassCard className="p-6"><GlassFlipClock size="sm" seconds label="Tbilisi" timeZone="Asia/Tbilisi" at="2026-10-16T09:00Z" /></GlassCard></div>
