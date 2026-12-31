import { Suspense, lazy, startTransition, useDeferredValue, useEffect, useState } from 'react'
import { GlassMap, type GlassMapView, type GlassMapPlace } from '@/components/liquid-glass/glass-map'
function useLate<T>(first: T, how: string): [T, (v: T) => void] {
  const [v, set] = useState(first), d = useDeferredValue(v)
  return [how === 'deferred' ? d : v, (n) => how === 'raf' ? void requestAnimationFrame(() => set(n)) : how === 'transition' ? startTransition(() => set(n)) : how === 'late' ? void setTimeout(() => set(n), 150) : set(n)]
}
const W = () => (typeof window === 'undefined' ? {} : window) as any
const log = (k: string, v: unknown) => void (W()[k] = [...(W()[k] ?? []), v])
const tiles = ({ z, x, y, dark }: any) => { const f = dark ? '#26282c' : (x + y) % 2 ? '#dfe9d8' : '#e9e4d8'; return `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="256" height="256"><path fill="${f}" d="M0 0h256v256H0z"/><path stroke="${dark ? '#4a4e57' : '#fff'}" stroke-width="10" d="M0 128h256M128 0v256"/></svg>`)}` }
const places: GlassMapPlace[] = [
  { id: 'old', label: 'Old Town', lat: 41.6934, lng: 44.8015, detail: 'Open until 20:00' },
  { id: 'park', label: 'City Park', lat: 41.712, lng: 44.78, color: '#1f9d55' },
  { id: 'station', label: 'Main Station', lat: 41.7215, lng: 44.7985 },
]
const HOME = { lat: 41.71, lng: 44.79, zoom: 13 }
const M = ({ how, own }: { how: string; own?: boolean }) => { const [v, set] = useLate<GlassMapView>(HOME, how); W().view = v; W().set = set; const [sel, setSel] = useLate<string | null>(null, how); W().sel = sel
  return <><GlassMap ref={(m) => void (W().map = m)} aria-label="Shops" tiles={tiles} places={places} {...(own ? { defaultValue: HOME } : { value: v, selected: sel, onSelectedChange: setSel })} onValueChange={(x) => { W().n = (W().n ?? 0) + 1; W().last = x; if (!own) set(x) }} onValueCommit={(x) => log('commit', x)} /><button id="home" onClick={() => set(HOME)}>Home</button></> }
export const Own = () => <M how="" own />
export const Now = () => <M how="" />
export const Raf = () => <M how="raf" />
export const Transition = () => <M how="transition" />
export const Deferred = () => <M how="deferred" />
export const Late = () => <M how="late" />
export const Commit = () => { const [v, set] = useState<GlassMapView>(HOME); W().view = v; return <><GlassMap aria-label="Shops" tiles={tiles} places={places} value={v} onValueCommit={set} onValueChange={(x) => { W().last = x }} /><button id="home" onClick={() => set(HOME)}>Home</button></> }
export const Parts = () => { const [p, set] = useState<GlassMapPlace[]>([]); useEffect(() => { const a = setTimeout(() => set(places.slice(0, 1)), 1000), b = setTimeout(() => startTransition(() => set(places)), 1800); return () => { clearTimeout(a); clearTimeout(b) } }, []); return <GlassMap aria-label="Shops" tiles={tiles} places={p} onValueChange={(x) => { W().last = x }} /> }
const L = lazy(() => new Promise<{ default: typeof GlassMap }>((r) => setTimeout(() => r({ default: GlassMap }), 700)))
export const Lazy = () => <Suspense fallback="wait"><L aria-label="Shops" tiles={tiles} places={places} defaultSelected="old" /></Suspense>
