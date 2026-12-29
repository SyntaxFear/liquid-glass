import { useState } from 'react'
import { Everywhere, LaterTab } from './kit'
import { GlassViewer360 } from '@/components/liquid-glass/glass-viewer-360'
const img = (hue: number, n = 24) => Array.from({ length: n }, (_, i) => `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="400" height="300" viewBox="0 0 400 300"><rect width="400" height="300" fill="hsl(${hue} 40% 85%)"/><g transform="translate(200 150)"><rect x="${-100 * Math.cos((i / n) * 6.283)}" y="-40" width="40" height="80" fill="hsl(${hue} 70% 40%)"/><text y="90" font-size="40" text-anchor="middle">${i}</text></g></svg>`)}`)
const A = img(200)
export const Places = () => <Everywhere of={(c, i) => <GlassViewer360 key={i} alt="Chair" images={A} ratio="4/3" className={c} />} />
export const One = () => <GlassViewer360 alt="Chair" images={A} ratio={4 / 3} />
export const Later = () => <LaterTab><GlassViewer360 alt="Chair" images={A} ratio={4 / 3} autoPlay duration={3} /></LaterTab>
// A shop: the colour is chosen, whose photos come from the server later; the angle stays; the angle goes in the address
export function Shop() {
  const [c, setC] = useState(200), [v, setV] = useState(90), [im, setIm] = useState(A), [n, setN] = useState(0), [last, setLast] = useState(-1)
  const pick = (h: number) => { setC(h); setIm([]); setTimeout(() => setIm(img(h, 36)), 400) }
  return <div className="flex w-80 flex-col gap-3"><GlassViewer360 alt={`Chair ${c}`} images={im} value={v} onValueChange={(x) => { setV(x); setN((n) => n + 1) }} onValueCommit={setLast} /><button onClick={() => pick(20)}>Red</button><button onClick={() => setV(270)}>Side</button><p data-v="">{v} {last} {im.length}</p></div>
}
