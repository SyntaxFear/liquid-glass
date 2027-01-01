'use client'
import { useEffect, useRef, useState, type ReactNode } from 'react'
import { drawDom } from '@/components/liquid-glass/dom-snapshot'
const S = ({ children, className = 'size-16', ...r }: any) => <svg viewBox="0 0 24 24" className={className} {...r}>{children}</svg>
const B = (p: any) => <rect x="2" y="2" width="20" height="20" {...p} />
const PNG = 'data:image/svg+xml;utf8,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="10" height="10"><rect width="10" height="10" fill="orange"/></svg>')
export function Svg() {
  const box = useRef<HTMLDivElement>(null), cv = useRef<HTMLCanvasElement>(null)
  const [brand, setBrand] = useState('#2a9d8f')
  useEffect(() => { const w = window as any; w.brand = setBrand; w.snap = () => { const el = box.current!, r = el.getBoundingClientRect(), c = cv.current!; c.width = r.width; c.height = r.height; const x = c.getContext('2d')!; const go = () => { x.clearRect(0, 0, 9999, 9999); drawDom(x, el, { origin: r, region: r, onStale: () => setTimeout(go, 20) } as any) }; go() } }, [])
  let n = 0
  const cell = (n: string, c: ReactNode) => <div key={n} data-c={n} className="relative grid size-24 place-items-center">{c}</div>
  const T = (p: any) => <text x="12" y="15" fontSize="8" textAnchor="middle" fill="black" {...p} />
  return <main className="bg-white p-0 text-black dark:bg-neutral-900 dark:text-white" style={{ '--teal': brand, '--two': 'var(--teal)' } as any}>
    <style>{`.sh{fill:var(--teal)}.ring1{fill:none;stroke:red;stroke-width:4;stroke-dasharray:62;stroke-dashoffset:30}.thm{--t:#08f}[data-theme=dark] .thm{--t:#f80}.miter{stroke-linejoin:miter;stroke-miterlimit:1}`}</style>
    <svg width="0" height="0" className="absolute" aria-hidden>
      <symbol id="sym" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3"><path d="M4 4l16 16M4 20L20 4" /></symbol>
      <symbol id="symf" viewBox="0 0 24 24"><path d="M2 2h20v20H2z" /></symbol>
      <symbol id="symvar" viewBox="0 0 24 24" fill="var(--teal)"><path d="M2 2h20v20H2z" /><circle cx="12" cy="12" r="5" style={{ fill: 'var(--sec, gold)' }} /></symbol>
      <symbol id="symin" viewBox="0 0 24 24"><use href="#symf" fill="red" /></symbol>
      <symbol id="symgr" viewBox="0 0 24 24"><path d="M2 2h20v20H2z" fill="url(#shg)" /></symbol>
      <linearGradient id="shg"><stop offset="0" stopColor="var(--two)" /><stop offset="1" stopColor="red" /></linearGradient>
      <clipPath id="shclip"><circle cx="12" cy="12" r="8" /></clipPath><clipPath id="obb" clipPathUnits="objectBoundingBox"><circle cx=".5" cy=".5" r=".5" /></clipPath>
      <mask id="shmask"><rect width="24" height="24" fill="white" /><circle cx="12" cy="12" r="6" fill="black" /></mask>
      <marker id="arr" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="3" markerHeight="3" orient="auto"><path d="M0 0L10 5L0 10z" fill="context-stroke" /></marker>
      <pattern id="shpat" width="6" height="6" patternUnits="userSpaceOnUse"><rect width="3" height="6" fill="var(--teal)" /></pattern>
      <filter id="fl"><feFlood floodColor="var(--teal)" /><feComposite in2="SourceGraphic" operator="in" /></filter>
    </svg>
    <div ref={box} className="grid w-[960px] grid-cols-10">
      {cell('attr', <S><B fill="red" /></S>)}{cell('attrvar', <S><B fill="var(--teal)" /></S>)}{cell('two', <S><B fill="var(--two)" /></S>)}
      {cell('cur', <S className="size-16 text-blue-600"><B fill="currentColor" /></S>)}{cell('gcur', <S><g className="text-red-600"><B fill="currentColor" /></g></S>)}
      {cell('cls', <S><B className="fill-sky-500 stroke-black stroke-2" /></S>)}{cell('opcls', <S><B className="fill-sky-500/40" /></S>)}{cell('fb', <S><B fill="var(--none, hotpink)" /></S>)}
      {cell('innervar', <S><g style={{ '--teal': 'purple' } as any}><B fill="var(--teal)" /></g></S>)}{cell('innercls', <S><g className="[--teal:purple]"><B fill="var(--teal)" /></g></S>)}
      {cell('use', <S className="size-16 text-red-600"><use href="#sym" /></S>)}{cell('usecls', <S><use href="#sym" className="text-red-600" /></S>)}{cell('gusecls', <S><g className="text-red-600"><use href="#sym" /></g></S>)}
      {cell('usefill', <S><use href="#symf" className="fill-red-600" /></S>)}{cell('symvar', <S><use href="#symvar" /></S>)}{cell('symvarown', <S style={{ '--teal': 'purple', '--sec': 'red' } as any}><use href="#symvar" /></S>)}
      {cell('usevar', <S><use href="#symvar" style={{ '--sec': 'red' } as any} /></S>)}{cell('symin', <S><use href="#symin" /></S>)}{cell('symgr', <S><use href="#symgr" /></S>)}{cell('usexy', <S><use href="#symf" x="4" y="4" width="8" height="8" /></S>)}
      {cell('clip', <S><B fill="red" clipPath="url(#shclip)" /></S>)}{cell('clipcls', <S><B fill="red" className="[clip-path:url(#shclip)]" /></S>)}{cell('clipobb', <S><B fill="red" style={{ clipPath: 'url(#obb)' }} /></S>)}{cell('clipcss', <S><B fill="red" className="[clip-path:circle(30%)]" /></S>)}
      {cell('mask', <S><B fill="red" mask="url(#shmask)" /></S>)}{cell('marker', <S><path d="M4 12H18" stroke="var(--teal)" strokeWidth="2" markerEnd="url(#arr)" /></S>)}{cell('pat', <S><B fill="url(#shpat)" /></S>)}{cell('filter', <S><B fill="red" filter="url(#fl)" /></S>)}
      {cell('dropsh', <S><circle cx="12" cy="12" r="6" fill="red" style={{ filter: 'drop-shadow(2px 2px 0 var(--teal))' }} /></S>)}{cell('dropcls', <S><circle cx="12" cy="12" r="6" fill="red" className="[filter:drop-shadow(2px_2px_0_black)]" /></S>)}
      {cell('ringcls', <S><circle cx="12" cy="12" r="10" className="ring1" /></S>)}{cell('ringsty', <S><circle cx="12" cy="12" r="10" fill="none" stroke="red" strokeWidth="4" style={{ strokeDasharray: 62, strokeDashoffset: 30 }} /></S>)}{cell('miter', <S><path d="M4 20L12 6L20 20" fill="none" stroke="red" strokeWidth="6" className="miter" /></S>)}
      {cell('text', <S><T>Mon</T></S>)}{cell('textcls', <S><text x="12" y="15" textAnchor="middle" className="fill-red-600 text-[8px] font-bold">Mon</text></S>)}{cell('textup', <S><T className="uppercase">mon</T></S>)}{cell('textpaint', <S><T className="stroke-white stroke-2 [paint-order:stroke]">Mon</T></S>)}
      {cell('textund', <S><T className="underline">Mon</T></S>)}{cell('tspan', <S><text x="2" y="10" fontSize="6">a<tspan className="fill-red-600 font-bold">bc</tspan></text></S>)}{cell('inhtext', <S><g className="text-[6px] font-bold"><text x="2" y="10">Mon</text></g></S>)}
      {cell('nest', <S><svg x="6" y="6" width="12" height="12" viewBox="0 0 24 24"><B fill="red" /></svg></S>)}{cell('nestcls', <S viewBox="0 0 64 64"><svg x="20" y="20" className="size-6" viewBox="0 0 24 24"><B fill="red" /></svg></S>)}{cell('rectcls', <S><rect className="h-3 w-5 fill-red-600" x="2" y="2" /></S>)}{cell('circcls', <S><circle className="[cx:12px] [cy:12px] [r:6px]" /></S>)}
      {cell('image', <S><image href={PNG} x="2" y="2" width="20" height="20" /></S>)}{cell('imageurl', <S><image href="./media/pic.svg" x="2" y="2" width="20" height="20" /></S>)}{cell('patimg', <S><defs><pattern id="pi" width="1" height="1"><image href="./media/pic.svg" width="24" height="24" /></pattern></defs><circle cx="12" cy="12" r="10" fill="url(#pi)" /></S>)}
      {cell('fo', <S viewBox="0 0 64 64"><foreignObject width="64" height="64"><div className="grid h-full place-items-center bg-amber-300 text-sm font-bold text-blue-700">Mon</div></foreignObject></S>)}{cell('foplain', <S viewBox="0 0 64 64"><foreignObject width="64" height="64"><p style={{ fontSize: 14 }}>Monday</p></foreignObject></S>)}
      {cell('thm', <span className="thm text-black"><S><B fill="var(--t)" /></S></span>)}{cell('dark', <S><B className="fill-red-600 dark:fill-green-500" /></S>)}{cell('onlyvar', <S className="size-16 text-black"><B fill="var(--teal)" /></S>)}{cell('shg', <S><B fill="url(#shg)" /></S>)}{cell('gradcls', <S><defs><linearGradient id="gc" className="text-red-600"><stop offset="0" stopColor="currentColor" /><stop offset="1" stopColor="currentColor" stopOpacity="0" /></linearGradient></defs><B fill="url(#gc)" /></S>)}
      {cell('lightdark', <S><B fill="light-dark(red, lime)" /></S>)}{cell('oklch', <S><B fill="color-mix(in oklab, var(--teal), white 50%)" /></S>)}{cell('styletag', <S><style>{`.zz{fill:red}`}</style><B className="zz" /></S>)}{cell('evenodd', <S><path fillRule="evenodd" d="M2 2h20v20H2zM8 8h8v8H8z" fill="red" /></S>)}
      {cell('preserve', <S className="h-10 w-20" preserveAspectRatio="none"><B fill="red" /></S>)}{cell('noview', <svg width="64" height="64"><circle cx="32" cy="32" r="20" fill="red" /></svg>)}{cell('percent', <svg className="size-16"><rect width="50%" height="100%" fill="red" /></svg>)}{cell('overflow', <S className="size-10 overflow-visible"><circle cx="24" cy="12" r="8" fill="red" /></S>)}{cell('pad', <S className="size-16 p-4"><B fill="red" /></S>)}{cell('bord', <S className="size-16 rounded-full border-4 border-black bg-amber-200"><B fill="red" /></S>)}
      {cell('hiddeng', <S><g className="hidden"><B fill="red" /></g></S>)}{cell('opg', <S><g className="opacity-30"><B fill="red" /></g></S>)}{cell('vec', <S><path d="M2 12H22" stroke="red" strokeWidth="4" className="[vector-effect:non-scaling-stroke]" /></S>)}
    </div>
    <canvas ref={cv} className="block" /></main>
}
