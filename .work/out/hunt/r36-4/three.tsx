import { useState } from 'react'
import { GlassMap } from '@/components/liquid-glass/glass-map'
import { GlassPlaylist } from '@/components/liquid-glass/glass-playlist'
import { GlassActivityFeed } from '@/components/liquid-glass/glass-activity-feed'
import { GlassSheet, GlassSheetContent, GlassSheetTitle } from '@/components/liquid-glass/glass-sheet'
import { log, places, tile, acts } from './parts'
const w = () => window as any
export function MapT() {
  const [ps, set] = useState<any[]>(places); const [on, show] = useState(true); const [k, key] = useState(0); const [view, setView] = useState<any>({ lat: 38.2, lng: -33, zoom: 12 }); const [sheet, setSheet] = useState(false); const [sel, setSel] = useState<any>('cafe')
  Object.assign(w(), { set, show, key, setView, setSheet, setSel, places })
  return <div key={k} className="grid gap-4 p-3">{on && <><section><GlassMap aria-label="One" tiles={tile} places={ps} className="h-72" onSelectedChange={log('sel')} onValueCommit={log('commit')} /></section>
    <section><GlassMap aria-label="Two" tiles={tile} places={ps} className="h-72" value={view} onValueChange={(v) => { log('view')('v'); setView(v) }} selected={sel} onSelectedChange={(s) => { log('sel2')(s); setSel(s) }} /></section></>}
    <GlassSheet open={sheet} onOpenChange={setSheet}><GlassSheetContent><GlassSheetTitle>Where</GlassSheetTitle><GlassMap aria-label="Three" tiles={tile} places={ps} defaultSelected="lib" className="h-72" /></GlassSheetContent></GlassSheet></div> }
const wav = (s: number) => { const r = 8000, n = Math.round(r * s), b = new DataView(new ArrayBuffer(44 + n)); const t = (o: number, x: string) => [...x].forEach((c, i) => b.setUint8(o + i, c.charCodeAt(0))); t(0, 'RIFF'); b.setUint32(4, 36 + n, true); t(8, 'WAVEfmt '); b.setUint32(16, 16, true); b.setUint16(20, 1, true); b.setUint16(22, 1, true); b.setUint32(24, r, true); b.setUint32(28, r, true); b.setUint16(32, 1, true); b.setUint16(34, 8, true); t(36, 'data'); b.setUint32(40, n, true); for (let i = 0; i < n; i++) b.setUint8(44 + i, 128); return URL.createObjectURL(new Blob([b.buffer], { type: 'audio/wav' })) }
export const songs = ['Night Tram', 'Rain on Rustaveli', 'Long Way Home', 'Small Hours'].map((title, i) => ({ id: 's' + i, title, artist: 'Loma', src: wav(i === 0 ? 1.2 : 20 + i), duration: 20 + i, peaks: [0.2, 0.6, 0.4, 0.9] }))
export function Play() {
  const [ts, set] = useState<any[]>(songs); const [on, show] = useState(true); const [k, key] = useState(0); const [v, setV] = useState<string | null>('s1')
  Object.assign(w(), { set, show, key, setV, songs })
  return <div key={k} className="flex gap-4 p-3">{on && <><section className="w-80"><GlassPlaylist tracks={ts} title="One" onValueChange={log('song')} onShuffleChange={log('shuf')} onRepeatChange={log('rep')} trackActions={(t) => [{ label: 'Remove', onSelect: () => { log('rm')(t.id); set((a) => a.filter((x) => x.id !== t.id)) } }]} /></section>
    <section className="w-80"><GlassPlaylist tracks={ts} title="Two" value={v} onValueChange={(x) => { log('two')(x); setTimeout(() => setV(x), 150) }} /></section></>}</div> }
export function Feed() {
  const now = Date.now(); const base = acts.map((a, i) => ({ ...a, time: now - (i * 26 + 1) * 36e5 })); const [its, set] = useState<any[]>(base); const [on, show] = useState(true); const [k, key] = useState(0); const [more, setMore] = useState(true)
  Object.assign(w(), { set, show, key, base, setMore })
  return <div key={k} className="grid grid-cols-2 gap-6 p-3">{on && <><section><GlassActivityFeed aria-label="One" items={its} hold onLoadMore={more ? () => { log('more')(); return new Promise<void>((r) => setTimeout(() => { set((a) => [...a, { id: 'old' + a.length, people: [{ name: 'Old ' + a.length }], action: 'left', time: now - 90 * 36e5 }]); r() }, 200)) } : undefined} /></section>
    <section><GlassActivityFeed aria-label="Two" items={its} /></section></>}</div> }
