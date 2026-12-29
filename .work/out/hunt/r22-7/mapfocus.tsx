import { useEffect, useRef, useState } from 'react'
import { GlassMap, type GlassMapHandle, type GlassMapPlace, type GlassMapTile } from '@/components/liquid-glass/glass-map'
const svg = (c: string) => `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="256" height="256"><path fill="${c}" d="M0 0h256v256H0z"/><path stroke="#fff" stroke-width="8" d="M0 128h256M128 0v256"/></svg>`)}`
const w = () => window as any
const streets = (_: GlassMapTile) => svg('#e9e4d8')
const sat = (_: GlassMapTile) => svg('#224422')
const places: GlassMapPlace[] = [
  { id: 'a', label: 'Old Town', lat: 41.6934, lng: 44.8015, detail: 'Open' },
  { id: 'b', label: 'City Park', lat: 41.712, lng: 44.78 },
  { id: 'c', label: 'Vienna', lat: 48.2, lng: 16.37 },
]
export const Switch = () => { const [s, set] = useState(false); return <div className="w-96"><GlassMap aria-label="M" tiles={s ? sat : streets} places={places.slice(0, 2)} /><button type="button" onClick={() => set(!s)}>Satellite</button></div> }
export const Inline = () => { const [n, set] = useState(0); return <div className="w-96"><GlassMap aria-label="M" tiles={(t) => { w().asked = (w().asked ?? 0) + 1; return streets(t) }} places={places.slice(0, 2)} /><button type="button" onClick={() => set(n + 1)}>Again {n}</button></div> }
export const FitMount = () => { const m = useRef<GlassMapHandle>(null); useEffect(() => { m.current?.fit(['a', 'b']) }, []); return <div className="w-96"><GlassMap ref={m} aria-label="M" tiles={streets} places={places} onValueCommit={(v) => (w().view = v)} /></div> }
export const GoMount = () => { const m = useRef<GlassMapHandle>(null); useEffect(() => { m.current?.goTo({ lat: 48.2, lng: 16.37, zoom: 12 }) }, []); return <div className="w-96"><GlassMap ref={m} aria-label="M" tiles={streets} places={places} onValueCommit={(v) => (w().view = v)} /></div> }
export const Late = () => { const [p, set] = useState<GlassMapPlace[]>([]); return <div className="w-96"><GlassMap aria-label="M" tiles={streets} places={p} /><button type="button" onClick={() => set(places.slice(0, 2))}>Load</button><button type="button" onClick={() => set([])}>None</button></div> }
export const Spot = () => <div className="w-96"><GlassMap aria-label="M" tiles={streets} places={[{ id: 'a', label: 'Dentist', lat: 41.7, lng: 44.8, detail: 'First' }, { id: 'b', label: 'Lawyer', lat: 41.7, lng: 44.8, detail: 'Second' }]} /></div>
export const Form = () => <form className="w-96" onSubmit={(e) => { e.preventDefault(); w().sent = (w().sent ?? 0) + 1; w().data = [...new FormData(e.currentTarget)].length }}><GlassMap aria-label="M" tiles={streets} places={places.slice(0, 2)} /><GlassMap aria-label="N" tiles={sat} places={places.slice(0, 2)} /><input name="x" /></form>
export const Basic = () => <GlassMap aria-label="M" tiles={streets} darkTiles={sat} places={places.slice(0, 2)} defaultSelected="a" attribution="Drawn here" />
