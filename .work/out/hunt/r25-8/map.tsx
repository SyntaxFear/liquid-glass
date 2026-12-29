import { useEffect, useRef, useState } from 'react'
import { GlassMap, type GlassMapHandle } from '@/components/liquid-glass/glass-map'
const w = globalThis as any
const shops = [{ id: 'a', label: 'Rustaveli', lat: 41.6, lng: 44.6 }, { id: 'b', label: 'Sagarejo', lat: 41.8, lng: 45 }, { id: 'c', label: 'Kutaisi', lat: 42.3, lng: 42.7 }]
function useMap() { const ref = useRef<GlassMapHandle>(null); useEffect(() => { w.map = ref }, []); return ref }
function useState2(first: any, name: string) { const [v, set] = useState<any>(first); useEffect(() => { w['set_' + name] = set }, []); w[name] = v; return v }
/** Everything set from the test: size, places, chosen, value. */
export function Free() {
  const ref = useMap(), size = useState2([600, 400], 'size'), places = useState2(shops, 'places'), id = useState2(null, 'id'), value = useState2(undefined, 'value')
  return <div style={{ width: size[0], height: size[1], transition: 'width .3s' }}><GlassMap ref={ref} aria-label="Shops" className="size-full" places={places} selected={id} onSelectedChange={(x) => w.set_id(x)} {...(value && { value, onValueChange: w.set_value })} /></div>
}
/** The panel opens by width; the shops and the chosen one come while it opens. */
export function Late() {
  const ref = useMap(), open = useState2(false, 'open'), places = useState2([], 'places')
  return <div style={{ width: open ? 420 : 0, height: 400, transition: 'width .3s', overflow: 'hidden' }}><GlassMap ref={ref} aria-label="Shops" className="size-full" places={places} defaultSelected="b" /></div>
}
/** goTo or fit in the first effect, the shops a moment later. */
export function First() {
  const ref = useMap(), places = useState2([], 'places')
  useEffect(() => { ref.current!.goTo({ lat: 42.3, lng: 42.7, zoom: 12 }) }, [])
  return <div style={{ height: 400 }}><GlassMap ref={ref} aria-label="Shops" className="size-full" places={places} /></div>
}
export function FitFirst() {
  const ref = useMap(), places = useState2([], 'places')
  useEffect(() => { if (places.length) ref.current!.fit(['a', 'b']) }, [places])
  return <div style={{ height: 400, width: useState2(600, 'wide') }}><GlassMap ref={ref} aria-label="Shops" className="size-full" places={places} /></div>
}
