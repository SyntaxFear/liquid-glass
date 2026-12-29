import { useState } from 'react'
import { GlassPlaylist, type GlassPlaylistRepeat } from '@/components/liquid-glass/glass-playlist'
import { GlassHotspot, GlassHotspots } from '@/components/liquid-glass/glass-hotspot'
import { GlassSoftButton } from '@/components/liquid-glass/glass-soft-button'
import { GlassDialog, GlassDialogContent, GlassDialogTitle } from '@/components/liquid-glass/glass-dialog'
import { GlassNavbar, GlassNavbarBrand } from '@/components/liquid-glass/glass-navbar'
const four = (n: number) => [n & 255, (n >> 8) & 255, (n >> 16) & 255, (n >> 24) & 255]
const quiet = (seconds: number) => { const size = Math.round(seconds * 8000), b = [82, 73, 70, 70, ...four(36 + size), 87, 65, 86, 69, 102, 109, 116, 32, ...four(16), 1, 0, 1, 0, ...four(8000), ...four(8000), 1, 0, 8, 0, 100, 97, 116, 97, ...four(size), ...Array(size).fill(128)]; let s = ''; for (const c of b) s += String.fromCharCode(c); return `data:audio/wav;base64,${btoa(s)}` }
const T = ['Tram', 'Rain', 'River', 'Lamps'].map((title, i) => ({ id: `t${i}`, title, artist: i < 2 ? 'Loma' : 'Clerks', src: quiet(i === 1 ? 2 : 20 + i), duration: 20 }))
export const Music = () => {
  const [tracks, set] = useState(T), [song, setSong] = useState<string | null>(null), [find, setFind] = useState(''), [mix, setMix] = useState(false), [rep, setRep] = useState<GlassPlaylistRepeat>('off'), [de, setDe] = useState(false), [liked, like] = useState<string[]>([]), [drop, setDrop] = useState(false), [dlg, setDlg] = useState(false), [ask, setAsk] = useState(false), [open, setOpen] = useState(true)
  return <main className="flex flex-col gap-2 p-4"><div className="flex flex-wrap gap-2"><input id="find" aria-label="Find" value={find} onChange={(e) => setFind(e.target.value)} className="border" />
    <button id="clear" onClick={() => set([])}>clear</button><button id="fill" onClick={() => set(T)}>fill</button><button id="de" onClick={() => setDe(!de)}>de</button><button id="drop" onClick={() => setDrop(!drop)}>drop</button><button id="ask" onClick={() => setAsk(!ask)}>ask</button><button id="hide" onClick={() => setOpen(!open)}>hide</button></div>
    <output>{song} {String(mix)} {rep} {liked.join()}</output>
    <div hidden={!open}><GlassPlaylist tracks={tracks.filter((t) => t.title.toLowerCase().includes(find))} value={song} onValueChange={(id) => { setSong(id); if (drop) set((all) => all.filter((t) => t.id !== song)); if (ask) setDlg(true) }} shuffle={mix} onShuffleChange={setMix} repeat={rep} onRepeatChange={setRep} labels={de ? { shuffle: 'Zufall', repeat: 'Wiederholen' } : undefined} locale={de ? 'de' : 'en'} title={de ? 'Lieder' : 'Songs'}
      trackActions={({ id }) => [{ label: liked.includes(id) ? 'Unlike' : 'Like', onSelect: () => like((l) => (l.includes(id) ? l.filter((x) => x !== id) : [...l, id])) }, { label: 'Remove', onSelect: () => set((all) => all.filter((t) => t.id !== id)) }]} /></div>
    <GlassDialog open={dlg} onOpenChange={setDlg}><GlassDialogContent><GlassDialogTitle>Now playing {song}</GlassDialogTitle></GlassDialogContent></GlassDialog></main>
}
export const Notes = () => {
  const [pts, set] = useState<{ id: number; x: number; y: number }[]>([{ id: 1, x: 20, y: 30 }]), [open, setOpen] = useState<number | null>(null), [on, setOn] = useState(0)
  return <><GlassNavbar><GlassNavbarBrand href="#x">Plan</GlassNavbarBrand></GlassNavbar><main className="p-4"><output>{JSON.stringify([open, pts.length, on])}</output><GlassHotspots aria-label="Plan" className="max-w-xl" onClick={(e) => { if ((e.target as Element).id !== 'plan') return; const r = e.currentTarget.getBoundingClientRect(), id = Date.now(); set((all) => [...all, { id, x: ((e.clientX - r.left) / r.width) * 100, y: ((e.clientY - r.top) / r.height) * 100 }]); setOpen(id) }}>
    <div id="plan" className="h-96 w-full rounded-3xl bg-[#a9d6e5]" />
    {pts.map((p, i) => <GlassHotspot key={p.id} x={p.x} y={p.y} mark={i + 1} label={`Note ${i + 1}`} open={open === p.id} onOpenChange={(o) => setOpen((n) => (o ? p.id : n === p.id ? null : n))}><input aria-label="Text" className="border" /><GlassSoftButton onClick={() => { set((all) => all.filter((x) => x.id !== p.id)); setOpen(null) }}>Delete</GlassSoftButton></GlassHotspot>)}
    <GlassHotspot x={90} y={90} label="Go on" pulse={false} onClick={() => setOn(on + 1)} /></GlassHotspots><div style={{ height: 1200 }} /></main></>
}
