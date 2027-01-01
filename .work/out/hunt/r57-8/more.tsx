'use client'
import { useEffect, useRef, useState, type ReactNode } from 'react'
import { drawDom } from '@/components/liquid-glass/dom-snapshot'
const S = ({ children, className = 'size-16', ...r }: any) => <svg viewBox="0 0 24 24" className={className} {...r}>{children}</svg>
const B = (p: any) => <rect x="2" y="2" width="20" height="20" fill="red" {...p} />
export function Svg() {
  const box = useRef<HTMLDivElement>(null), cv = useRef<HTMLCanvasElement>(null); const [on, set] = useState(false)
  useEffect(() => { const w = window as any; w.turn = () => set(true); w.snap = () => { const el = box.current!, r = el.getBoundingClientRect(), c = cv.current!; c.width = r.width; c.height = r.height; const x = c.getContext('2d')!; const go = () => { x.clearRect(0, 0, 9999, 9999); drawDom(x, el, { origin: r, region: r, onStale: () => setTimeout(go, 20) } as any) }; go() } }, [])
  const cell = (n: string, c: ReactNode) => <div key={n} data-c={n} className="relative grid size-24 place-items-center">{c}</div>
  return <main className="bg-white p-0 text-black">
    <svg width="0" height="0" className="absolute" aria-hidden><symbol id="sf" viewBox="0 0 24 24"><path d="M2 2h20v20H2z" /></symbol></svg>
    <div ref={box} data-on={on ? '' : undefined} className="group grid w-[960px] grid-cols-10">
      {cell('inlinepad', <S style={{ padding: 16 }}><B /></S>)}{cell('inlineborder', <S style={{ border: '8px solid black' }}><B /></S>)}
      {cell('usecls', <S><use href="#sf" width="12" height="12" className="fill-red-600" /></S>)}{cell('usexy', <S><use href="#sf" x="8" y="8" width="12" height="12" className="text-red-600" fill="currentColor" /></S>)}
      {cell('nested', <S><svg x="4" y="4" width="12" height="12" viewBox="0 0 24 24" className="text-red-600"><path d="M2 2h20v20H2z" fill="currentColor" /></svg></S>)}
      {cell('textxy', <S><text x="4" y="12" dx="2" fontSize="8" className="fill-red-600 uppercase">ab</text></S>)}{cell('tspan', <S><text fontSize="8" className="fill-red-600"><tspan x="2" y="8" className="font-bold">ab</tspan><tspan x="2" dy="9">cd</tspan></text></S>)}
      {cell('rx', <S><B className="fill-red-600" rx="6" /></S>)}{cell('percent', <svg className="size-16"><rect x="10%" y="10%" width="50%" height="80%" rx="10%" className="fill-red-600" /></svg>)}{cell('circle', <svg className="size-16"><circle cx="50%" cy="50%" r="40%" className="fill-red-600" /></svg>)}
      {cell('scaledpad', <div className="scale-75"><S className="size-20 p-4 bg-amber-200"><B /></S></div>)}{cell('rotpad', <div className="rotate-45"><S className="size-14 p-3"><B /></S></div>)}{cell('selfscale', <S className="size-16 scale-50 p-3"><B /></S>)}{cell('selfrot', <S className="size-16 rotate-45 p-3"><B /></S>)}
      {cell('box-content', <S className="box-content size-10 p-3"><B /></S>)}{cell('wauto', <S className="h-10 w-auto p-2"><B /></S>)}{cell('zero', <S className="size-5 p-4"><B /></S>)}
      {cell('swap', <S><B className="group-data-on:hidden" /><circle cx="12" cy="12" r="9" fill="blue" className="hidden group-data-on:block" /></S>)}{cell('turnpart', <S><path d="M12 2v10" stroke="red" strokeWidth="3" className="origin-center group-data-on:rotate-90" /></S>)}{cell('swapop', <S><B className="group-data-on:opacity-0" /><circle cx="12" cy="12" r="9" fill="blue" className="opacity-0 group-data-on:opacity-100" /></S>)}
      {cell('wide', <S className="h-8 w-20 p-1" preserveAspectRatio="xMinYMid"><B /></S>)}{cell('shadow', <S className="size-16 p-2 drop-shadow-lg"><B /></S>)}{cell('clipcls', <S><B className="[clip-path:circle(40%)]" /></S>)}{cell('filtercls', <S><B className="grayscale" /></S>)}{cell('dcls', <S><path d="M2 2h20v20H2z" className="fill-red-600" /></S>)}{cell('imgclass', <S><image href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='10' height='10'%3E%3Crect width='10' height='10' fill='orange'/%3E%3C/svg%3E" x="2" y="2" width="20" height="20" className="opacity-90" /></S>)}{cell('maskcls', <S><mask id="mm" className="x" x="0" y="0" width="24" height="24" maskUnits="userSpaceOnUse"><rect width="24" height="24" fill="white" className="y" /><circle cx="12" cy="12" r="5" fill="black" className="y" /></mask><B mask="url(#mm)" /></S>)}{cell('dashcls', <S><path d="M2 12H22" stroke="red" strokeWidth="4" className="[stroke-dasharray:4] [stroke-dashoffset:2]" /></S>)}{cell('gdash', <S><g className="[stroke-dasharray:4] [stroke-dashoffset:2]"><path d="M2 12H22" stroke="red" strokeWidth="4" /></g></S>)}{cell('rootdash', <S className="size-16 [stroke-dasharray:4] [stroke-dashoffset:2]"><path d="M2 12H22" stroke="red" strokeWidth="4" /></S>)}
    </div>
    <canvas ref={cv} className="block" /></main>
}
