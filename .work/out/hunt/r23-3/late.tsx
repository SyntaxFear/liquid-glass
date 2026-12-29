import { useEffect, useRef, useState } from 'react'
import { GlassActivityFeed } from '@/components/liquid-glass/glass-activity-feed'
import { GlassMap, type GlassMapHandle } from '@/components/liquid-glass/glass-map'
const w = globalThis as any
export function Feed() {
  const [items, set] = useState<any[]>([1, 2, 3].map((i) => ({ id: `${i}`, people: [{ name: `P${i}` }], action: 'did' }))); useEffect(() => { w.items = set }, [])
  return <GlassActivityFeed aria-label="A" items={items} />
}
const places = [{ label: 'A', lat: 41.6, lng: 44.6 }, { label: 'B', lat: 41.8, lng: 45 }]
/** A panel at the side that opens by its width, with a map that fills it. */
export function Side() {
  const [o, set] = useState(false); const ref = useRef<GlassMapHandle>(null); useEffect(() => { w.map = ref; w.size = set }, [])
  return <><button onClick={() => set(!o)}>Map</button><div style={{ width: o ? 420 : 0, height: 400, transition: 'width .3s', overflow: 'hidden' }}><GlassMap ref={ref} aria-label="Shops" className="size-full" places={places} /></div></>
}
export function Grow({ start = 0 }) {
  const [h, set] = useState(start); const ref = useRef<GlassMapHandle>(null)
  useEffect(() => { w.map = ref; w.size = set; let n = 0; const t = setInterval(() => { n += 20; set(Math.min(n, 400)); if (n >= 400) clearInterval(t) }, 16); return () => clearInterval(t) }, [])
  return <div style={{ height: h, width: 500 }}><GlassMap ref={ref} aria-label="Shops" className="h-full" places={places} /></div>
}
