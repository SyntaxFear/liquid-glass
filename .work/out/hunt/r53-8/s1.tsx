'use client'
import { useEffect, useRef, useState, type ReactNode } from 'react'
import { drawDom } from '@/components/liquid-glass/dom-snapshot'
import { Glyph } from '@/components/liquid-glass/glass-parts'
const S = ({ children, className = 'size-16', ...r }: any) => <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...r}>{children}</svg>
export function Svg() {
  const box = useRef<HTMLDivElement>(null), cv = useRef<HTMLCanvasElement>(null)
  const [on, set] = useState(false)
  const [, up] = useState(0)
  useEffect(() => { (window as any).snap = () => { const el = box.current!, r = el.getBoundingClientRect(), c = cv.current!; c.width = r.width; c.height = r.height; const x = c.getContext('2d')!; const go = () => { x.clearRect(0, 0, 9999, 9999); drawDom(x, el, { origin: r, region: r, onStale: () => setTimeout(go, 20) } as any) }; go() } ; up(1) }, [])
  const cell = (n: string, c: ReactNode) => <div data-c={n} className="grid size-24 place-items-center">{c}</div>
  return <main className="bg-white p-0 text-black dark:bg-black dark:text-white">
    <svg className="hidden"><symbol id="outer" viewBox="0 0 24 24"><path d="M4 4h16v16H4z" /><circle cx="12" cy="12" r="4" fill="white" /></symbol></svg>
    <svg width="0" height="0" className="absolute"><defs><linearGradient id="pageg"><stop offset="0" stopColor="red" /><stop offset="1" stopColor="blue" /></linearGradient></defs></svg>
    <button onClick={() => set(!on)}>swap</button>
    <div ref={box} data-on={on || undefined} className="group grid w-[960px] grid-cols-10">
      {cell('lucide', <S><path d="M3 12h18M12 3v18" /></S>)}
      {cell('stroke1.5', <S><path d="M4 4l16 16" className="stroke-[4] stroke-red-500" /></S>)}
      {cell('insymbol', <S><defs><symbol id="in1" viewBox="0 0 24 24"><path d="M4 4h16v16H4z" /></symbol></defs><use href="#in1" className="text-blue-500" /></S>)}
      {cell('inuse', <S><defs><path id="p1" d="M2 2h8v8H2z" /></defs><use href="#p1" fill="green" /><use href="#p1" x="11" y="11" fill="red" /></S>)}
      {cell('outer', <S><use href="#outer" /></S>)}
      {cell('mask', <S stroke="none"><mask id="m1"><rect width="24" height="24" fill="white" /><circle cx="12" cy="12" r="5" fill="black" /></mask><rect width="24" height="24" fill="orange" mask="url(#m1)" /></S>)}
      {cell('grad', <S stroke="none"><defs><linearGradient id="g1"><stop offset="0" className="[stop-color:red]" /><stop offset="1" stopColor="currentColor" /></linearGradient></defs><rect width="24" height="24" fill="url(#g1)" /></S>)}
      {cell('pagegrad', <S stroke="none"><rect width="24" height="24" fill="url(#pageg)" /></S>)}
      {cell('clip', <S stroke="none"><clipPath id="c1"><circle cx="12" cy="12" r="8" /></clipPath><rect width="24" height="24" fill="teal" clipPath="url(#c1)" /></S>)}
      {cell('nested', <S><svg x="2" y="2" width="10" height="10" viewBox="0 0 10 10"><rect width="10" height="10" fill="purple" /></svg></S>)}
      {cell('swapvis', <S><path d="M4 12h16" className="group-data-on:hidden" /><path d="M4 12h16M12 4v16" className="hidden group-data-on:inline" /></S>)}
      {cell('swaptrans', <S><path d="M4 12h16" className="transition-opacity duration-300 group-data-on:opacity-0" /><path d="M12 4v16" className="opacity-0 transition-opacity duration-300 group-data-on:opacity-100" /></S>)}
      {cell('rot', <S><path d="M6 9l6 6 6-6" className="origin-center transition-[rotate] duration-300 group-data-on:rotate-180" /></S>)}
      {cell('rotbox', <S><path d="M6 9l6 6 6-6" className="origin-center rotate-90 [transform-box:fill-box]" /></S>)}
      {cell('rotattr', <S><g transform="rotate(45 12 12)"><path d="M4 12h16" /></g></S>)}
      {cell('scale', <S stroke="none"><circle cx="12" cy="12" r="10" fill="crimson" className="origin-center scale-50" /></S>)}
      {cell('dash', <S strokeDasharray="4 4"><circle cx="12" cy="12" r="9" /></S>)}
      {cell('pathlen', <S><circle cx="12" cy="12" r="9" pathLength={100} strokeDasharray="30 100" strokeDashoffset={-20} /></S>)}
      {cell('ring', <S><circle cx="12" cy="12" r="9" className="[stroke-dasharray:56] [stroke-dashoffset:28]" /></S>)}
      {cell('nonscale', <S viewBox="0 0 240 240"><path d="M40 40h160v160" vectorEffect="non-scaling-stroke" /></S>)}
      {cell('text', <S stroke="none" fill="currentColor"><text x="12" y="12" className="text-[8px] font-bold" textAnchor="middle" dominantBaseline="middle">Ab</text></S>)}
      {cell('textattr', <S stroke="none" fill="currentColor"><text x="2" y="12" fontSize="6" fontFamily="monospace">code<tspan x="2" dy="7" fontWeight="700">bold</tspan></text></S>)}
      {cell('foreign', <S stroke="none"><foreignObject width="24" height="24"><div style={{ background: 'gold', width: 20, height: 12, fontSize: 6 }}>html</div></foreignObject></S>)}
      {cell('ping', <S><circle cx="12" cy="12" r="4" fill="red" className="animate-ping" /><circle cx="12" cy="12" r="9" /></S>)}
      {cell('opgroup', <S opacity=".5"><g opacity=".5"><path d="M4 12h16" /></g><path d="M12 4v16" strokeOpacity=".3" /></S>)}
      {cell('fillop', <S stroke="none"><rect width="20" height="20" fill="blue" fillOpacity=".3" /><rect x="8" y="8" width="16" height="16" className="fill-red-500/40" /></S>)}
      {cell('marker', <S><defs><marker id="ar" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="4" markerHeight="4"><path d="M0 0L10 5L0 10z" fill="red" stroke="none" /></marker></defs><path d="M3 12h14" markerEnd="url(#ar)" /></S>)}
      {cell('pattern', <S stroke="none"><pattern id="pt" width="6" height="6" patternUnits="userSpaceOnUse"><circle cx="3" cy="3" r="2" fill="navy" /></pattern><rect width="24" height="24" fill="url(#pt)" /></S>)}
      {cell('glyph', <Glyph name="search" className="size-12" />)}
      {cell('switch', <S stroke="none"><switch><text systemLanguage="xx" x="2" y="10" fontSize="8" fill="red">xx</text><text x="2" y="10" fontSize="8" fill="green">ok</text></switch></S>)}
      {cell('paint', <S><path d="M4 4h16v16H4z" fill="orange" className="[paint-order:stroke]" /></S>)}
      {cell('var', <S style={{ '--c': 'magenta' } as any}><path d="M4 4h16v16H4z" fill="var(--c)" stroke="none" /></S>)}
      {cell('inherits', <S stroke="none"><g className="text-emerald-500"><path d="M4 4h16v16H4z" fill="currentColor" /></g></S>)}
      {cell('evenodd', <S stroke="none"><path fill="black" className="[fill-rule:evenodd]" d="M2 2h20v20H2zM7 7h10v10H7z" /></S>)}
      {cell('blend', <S stroke="none"><circle cx="9" cy="12" r="7" fill="red" /><circle cx="15" cy="12" r="7" fill="cyan" className="mix-blend-multiply" /></S>)}
      {cell('twrap', <S className="size-16 rotate-45"><path d="M4 12h16" /></S>)}
      {cell('filt', <S stroke="none"><circle cx="12" cy="12" r="7" fill="red" className="blur-[2px]" /></S>)}
      {cell('animdraw', <S><path d="M4 12h16" pathLength={1} strokeDasharray="1" className="[animation:glass-draw_1s_forwards]" /></S>)}
      {cell('spin', <S className="size-16 animate-spin"><path d="M12 3a9 9 0 1 0 9 9" /></S>)}
      {cell('usecolor', <S stroke="none"><defs><symbol id="cc"><path d="M4 4h16v16H4z" fill="currentColor" /></symbol></defs><use href="#cc" className="text-pink-500" /></S>)}
    </div>
    <canvas ref={cv} className="mt-2 block border-t" />
  </main>
}
