import { useState, useEffect, type ReactNode } from 'react'
const w = window as any, q = new URLSearchParams(location.search)
const DEF = { s: q.get('s') ?? '', above: 0, w: +(q.get('w') ?? 0), hide: false, ver: 0 }
export function live(states: Record<string, any>, draw: (props: any) => ReactNode, plain = false) {
  return function Live() {
    const [c, set] = useState<any>(() => w.cur ?? { ...DEF, s: DEF.s || Object.keys(states)[0] })
    useEffect(() => { w.cur ??= c; w.put = (o: any) => { w.cur = { ...w.cur, ...o }; set(w.cur) } }, [])
    return (
      <div className="relative isolate">
        {!plain && <div aria-hidden className="absolute inset-0 -z-1 overflow-clip" style={{ height: 520 }}>
          <div className="absolute size-40 rounded-full bg-[#ff9f0a]" style={{ left: 40, top: 60 }} /><div className="absolute h-60 w-24 bg-[#0a84ff]" style={{ left: 260, top: 20 }} /><div className="absolute size-32 bg-[#30d158]" style={{ left: 420, top: 190 }} />
        </div>}
        <div style={{ height: c.above }} />
        <div style={{ display: c.hide ? 'none' : 'block', width: c.w || undefined }}>{draw(states[c.s])}</div>
        <p data-after="">after</p>
      </div>
    )
  }
}
export const None = () => null
