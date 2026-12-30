import { useEffect, useRef, useState } from 'react'
import { GlassMap, type GlassMapHandle } from '@/components/liquid-glass/glass-map'
import { GlassButtonGroupItem } from '@/components/liquid-glass/glass-button-group'
const w = () => window as any
const useDrive = (first: any = {}) => { const [o, set] = useState<any>(first); useEffect(() => { w().told ??= []; w().use = set }, []); return o }
const tell = (name: string) => (...a: any[]) => w().told.push([name, ...a.map((x) => (x && typeof x === 'object' ? { ...x } : x))])
const places = [
  { id: 'old-town', label: 'Old Town', lat: 41.6934, lng: 44.8015, detail: 'Open until 20:00' },
  { id: 'station', label: 'Main Station', lat: 41.7215, lng: 44.7985, detail: 'Open day and night' },
  { id: 'near', label: 'Near', lat: 41.6935, lng: 44.8016 },
  { id: 'far', label: 'Batumi', lat: 41.64, lng: 41.63 },
]
export const Map1 = () => { const o = useDrive(); const ref = useRef<GlassMapHandle>(null); useEffect(() => void (w().map = ref.current)); return <GlassMap ref={ref} id="m" aria-label="Our shops" places={places} onValueChange={tell('v')} onValueCommit={tell('c')} onSelectedChange={tell('s')} className="h-96" {...o} /> }
export const Doc = () => { const map = useRef<GlassMapHandle>(null); const [view, setView] = useState({ lat: 41.7, lng: 44.8, zoom: 13 }); useEffect(() => { w().map = map.current; w().view = view; w().setView = setView }); return <GlassMap ref={map} value={view} onValueChange={setView} places={places} /> }
export const NoId = () => <GlassMap aria-label="No id" places={places.map(({ id: _, ...p }) => p)} defaultSelected="1" onSelectedChange={(s) => { (w().told ??= []).push(s) }} />
export const Act = () => <GlassMap aria-label="Act" controls={false} actions={<GlassButtonGroupItem aria-label="Where I am" onClick={() => { (w().told ??= []).push('me') }}>o</GlassButtonGroupItem>} places={places} className="h-60 rounded-none" />
export const Shapes = () => <GlassMap aria-label="Walk" shapes={[{ kind: 'area', color: 'rgb(0,128,0)', label: 'Island', points: [[41, 44], [42, 44], [42, 45], [41, 45]] }, { label: 'Way', points: [[41.2, 44.2], [41.8, 44.8]], width: 12, color: 'rgb(255,0,0)' }]} />
export const Long = () => <div><Map1 /><div style={{ height: 2000 }} /></div>
