import { useEffect, useLayoutEffect, useState, type ReactNode } from 'react'
type P = Record<string, any>
const w = () => window as any
/** The page around: width, something above that grows, a picture behind, hidden. All set from the test with put()/page(). */
export function Rig({ children, start = {}, page: first = {} }: { children: (o: P) => ReactNode; start?: P; page?: P }) {
  const [o, set] = useState<P>(() => (w().P ??= start))
  const [g, setG] = useState<P>(() => (w().G ??= first))
  useLayoutEffect(() => {
    w().put = (n: P) => { w().P = { ...w().P, ...n }; for (const k in w().P) if (w().P[k] === '__none') delete w().P[k]; set(w().P) }
    w().page = (n: P) => { w().G = { ...w().G, ...n }; setG(w().G) }
    w().told ??= []
  }, [])
  return (
    <div data-rig="" style={{ background: g.bg, padding: 12 }}>
      <div style={{ height: g.above ?? 0 }} />
      <div data-way="" dir={g.dir} style={{ width: g.width, display: g.hide ? 'none' : undefined, position: 'relative', opacity: g.fade }}>{children(o)}</div>
    </div>
  )
}
export const tell = (name: string) => (...a: any[]) => { (w().told ??= []).push([name, ...a.map((x) => (x instanceof Object && 'nativeEvent' in x ? 'event' : x))]) }
