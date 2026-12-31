import { useRef, useState } from 'react'
import { GlassMap, type GlassMapHandle, type GlassMapView } from '@/components/liquid-glass/glass-map'
import { GlassButtonGroupItem } from '@/components/liquid-glass/glass-button-group'
import MA from '@/docs/demos/glass-map-basic'
import MB from '@/docs/demos/glass-map-list'
import MC from '@/docs/demos/glass-map-route'
const W = () => window as any
const svg = (t: string, c: string) => `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="256" height="256"><rect width="256" height="256" fill="${c}" stroke="#888"/><text x="20" y="40" font-size="20">${t}</text></svg>`)}`
export const Demos = () => <div className="flex flex-col gap-6"><MA /><MB /><MC /></div>
const places = [
  { id: 'old-town', label: 'Old Town', lat: 41.6934, lng: 44.8015, detail: 'Open until 20:00' },
  { id: 'station', label: 'Main Station', lat: 41.7215, lng: 44.7985, detail: <>Open <a href="#d">day</a></>, color: '#c81e2a', icon: 'S' },
  { label: 'No id', lat: 41.75, lng: 44.9 },
]
/** Every prop at once, and what changes. */
export function All() {
  const [o, set] = useState<any>({}); W().set = (n: any) => set((a: any) => ({ ...a, ...n })); W().log ??= []
  const say = (k: string) => (v: any) => W().log.push([k, v])
  const ref = useRef<GlassMapHandle>(null); W().map = ref
  return <GlassMap ref={ref} id="m" aria-label="Shops" places={places} tileSize={512} maxTileZoom={10} tiles={({ z, x, y, dark }) => { (W().asked ??= new Set()).add(z); return svg(`${z}/${x}/${y} ${dark}`, '#dde') }} darkTiles={({ z, x, y, dark }) => svg(`D${z}/${x}/${y} ${dark}`, '#334')}
    attribution={<a href="#c">© Example Maps</a>} actions={<><GlassButtonGroupItem aria-label="All" onClick={() => ref.current?.fit()}>A</GlassButtonGroupItem></>}
    shapes={[{ points: [[41.69, 44.8], [41.72, 44.79]], label: 'Way', width: 9, color: 'red' }, { kind: 'area', points: [[41.69, 44.8], [41.72, 44.79], [41.7, 44.9]] }]}
    onSelectedChange={say('sel')} onValueChange={say('v')} onValueCommit={say('c')} locale="de" labels={{ zoomIn: 'Näher', zoomOut: 'Weiter', close: 'Zu', cluster: (n) => `${n} Orte`, position: (z, p) => `Stufe ${z}, ${p}` }} {...o} />
}
/** The docs' second example of code. */
export function View() {
  const map = useRef<GlassMapHandle>(null); W().map = map
  const [view, setView] = useState<GlassMapView>({ lat: 41.7, lng: 44.8, zoom: 13 }); W().view = view; W().setView = setView
  return <GlassMap ref={map} value={view} onValueChange={setView} places={places} />
}
/** An address as text, with {r}; served by the test. */
export const Text = () => <GlassMap tiles="/t/{z}/{x}/{y}{r}.png" darkTiles="/d/{z}/{x}/{y}.png" defaultValue={{ lat: 41.7, lng: 44.8, zoom: 5 }} minZoom={4} maxZoom={6} controls={false} labels={{ error: 'Weg', retry: 'Nochmal' }} />
const many = Array.from({ length: 30 }, (_, i) => ({ label: `P${i}`, lat: 41.7 + (i % 6) * 1e-7, lng: 44.8 }))
export const Same = () => <div className="grid gap-4 md:grid-cols-2"><GlassMap places={many} labels={{ cluster: (n) => `${n} Orte` }} defaultSelected={null} /><GlassMap places={many.slice(0, 4).map((p, i) => ({ ...p, lat: 41.7 + i * 0.0006 }))} cluster={false} fixed defaultSelected="2" /></div>
export const Var = () => <div className="grid gap-4 md:grid-cols-2"><GlassMap places={places} defaultSelected="station" actions={<GlassButtonGroupItem aria-label="All">A</GlassButtonGroupItem>} attribution="© Example Maps and a rather long list of contributors" shapes={[{ points: [[41.69, 44.8], [41.72, 44.79]], width: 12, color: '#8e4ec6' }]} /><GlassMap places={many} controls={false} className="aspect-video rounded-xl" /></div>
