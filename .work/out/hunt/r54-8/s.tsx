'use client'
import { useEffect, useRef, useState, type ReactNode } from 'react'
import { drawDom } from '@/components/liquid-glass/dom-snapshot'
const S = ({ children, className = 'size-16', ...r }: any) => <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...r}>{children}</svg>
export function Svg() {
  const box = useRef<HTMLDivElement>(null), cv = useRef<HTMLCanvasElement>(null)
  const [, up] = useState(0)
  useEffect(() => { (window as any).snap = () => { const el = box.current!, r = el.getBoundingClientRect(), c = cv.current!; c.width = r.width; c.height = r.height; const x = c.getContext('2d')!; let t = 0, n = 0; const go = () => { x.clearRect(0, 0, 9999, 9999); const a = performance.now(); drawDom(x, el, { origin: r, region: r, onStale: () => setTimeout(go, 20) } as any); (window as any).cost = [...((window as any).cost ?? []), Math.round(performance.now() - a)] }; go() }; up(1) }, [])
  const cell = (n: string, c: ReactNode) => <div data-c={n} className="relative grid size-24 place-items-center">{c}<b className="absolute bottom-0 text-[9px]">{n}</b></div>
  return <main className="bg-white p-0 text-black">
    <style>{`.sp-line{fill:none;stroke:currentColor;stroke-width:2}.stopc{stop-color:red}`}</style>
    <svg className="hidden"><defs><linearGradient id="brand"><stop offset="0" stopColor="orange" /><stop offset="1" stopColor="purple" /></linearGradient></defs>
      <symbol id="line" viewBox="0 0 24 24"><path className="sp-line" d="M4 4h16v16H4z" /></symbol>
      <symbol id="attr" viewBox="0 0 24 24"><path fill="none" stroke="currentColor" strokeWidth="2" d="M4 4h16v16H4z" /></symbol>
      <symbol id="two" viewBox="0 0 24 24"><use href="#attr" /><circle cx="12" cy="12" r="3" fill="red" /></symbol>
      <symbol id="logo" viewBox="0 0 24 24"><path stroke="none" fill="url(#brand)" d="M2 2h20v20H2z" /></symbol></svg>
    <svg width="0" height="0" className="absolute" aria-hidden><defs><linearGradient id="base"><stop offset="0" stopColor="red" /><stop offset="1" stopColor="blue" /></linearGradient><linearGradient id="turned" href="#base" gradientTransform="rotate(90)" />
      <linearGradient id=":r9:"><stop offset="0" stopColor="green" /><stop offset="1" stopColor="gold" /></linearGradient><linearGradient id="cls"><stop offset="0" className="stopc" /><stop offset="1" stopColor="blue" /></linearGradient>
      <filter id="shade"><feGaussianBlur stdDeviation="1" /></filter><mask id="hole"><rect width="24" height="24" fill="white" /><circle cx="12" cy="12" r="5" fill="black" /></mask><clipPath id="disc"><circle cx="12" cy="12" r="8" /></clipPath></defs></svg>
    <div ref={box} className="grid w-[960px] grid-cols-10" style={{ '--color-desktop': '#2a9d8f' } as any}>
      {cell('line', <S><use href="#line" /></S>)}
      {cell('attr', <S><use href="#attr" /></S>)}
      {cell('two', <S><use href="#two" /></S>)}
      {cell('logo', <S stroke="none"><use href="#logo" /></S>)}
      {cell('turned', <S stroke="none"><rect width="24" height="24" fill="url(#turned)" /></S>)}
      {cell('colon', <S stroke="none"><rect width="24" height="24" fill="url(#:r9:)" /></S>)}
      {cell('cls', <S stroke="none"><rect width="24" height="24" fill="url(#cls)" /></S>)}
      {cell('hole', <S stroke="none"><rect width="24" height="24" fill="teal" mask="url(#hole)" /></S>)}
      {cell('disc', <S stroke="none"><rect width="24" height="24" fill="teal" clipPath="url(#disc)" /></S>)}
      {cell('shade', <S stroke="none"><rect x="4" y="4" width="16" height="16" fill="teal" filter="url(#shade)" /></S>)}
      {cell('shadcn', <S stroke="none"><defs><linearGradient id="fillDesktop" x1="0" y1="0" x2="0" y2="1"><stop offset="5%" stopColor="var(--color-desktop)" stopOpacity={0.8} /><stop offset="95%" stopColor="var(--color-desktop)" stopOpacity={0.1} /></linearGradient></defs><path d="M0 24V10L8 4l8 8 8-6v18z" fill="url(#fillDesktop)" stroke="var(--color-desktop)" /></S>)}
      {cell('stopcls', <S stroke="none"><defs><linearGradient id="g1"><stop offset="0" className="[stop-color:red]" /><stop offset="1" stopColor="currentColor" /></linearGradient></defs><rect width="24" height="24" fill="url(#g1)" /></S>)}
      {cell('stoppl', <S stroke="none"><defs><linearGradient id="g2"><stop offset="0" stopColor="red" /><stop offset="1" stopColor="blue" stopOpacity="0" /></linearGradient></defs><rect width="24" height="24" fill="url(#g2)" /></S>)}
      {cell('turnstyle', <S style={{ transform: 'rotate(90deg)' }}><path d="M4 12h16M14 6l6 6-6 6" /></S>)}
      {cell('turnclass', <S className="size-16 rotate-90"><path d="M4 12h16M14 6l6 6-6 6" /></S>)}
      {cell('margin', <S style={{ margin: 12, width: 40, height: 40 }}><path d="M4 12h16M14 6l6 6-6 6" /></S>)}
      {cell('abs', <S className="size-10" style={{ position: 'absolute', left: 30, top: 10 }}><path d="M4 12h16M14 6l6 6-6 6" /></S>)}
      {cell('bg', <S style={{ background: 'gold', padding: 8, borderRadius: 12 }}><path d="M4 12h16M14 6l6 6-6 6" /></S>)}
      {cell('flip', <S style={{ transform: 'scaleX(-1)' }}><path d="M4 12h16M14 6l6 6-6 6" /></S>)}
      {cell('ext', <S stroke="none"><use href="/sprite.svg#icon" /></S>)}
      {cell('sized', <svg width="64" height="64" style={{ color: 'crimson', opacity: 0.5 }}><use href="#attr" width="32" height="32" /><use href="#logo" x="32" y="32" width="32" height="32" /></svg>)}
      {cell('attrop', <S opacity=".5"><use href="#attr" /></S>)}
    </div>
    <canvas ref={cv} className="mt-2 block border-t" />
    <div id="big" />
  </main>
}
export function Big() {
  const box = useRef<HTMLDivElement>(null)
  useEffect(() => { (window as any).run = () => { const el = box.current!, r = el.getBoundingClientRect(), c = document.createElement('canvas'); c.width = r.width; c.height = r.height; const x = c.getContext('2d')!; const a = performance.now(); drawDom(x, el, { origin: r, region: r } as any); return performance.now() - a } }, [])
  return <main><svg className="hidden">{Array.from({ length: 600 }, (_, i) => <symbol key={i} id={`i${i}`} viewBox="0 0 24 24"><path d={`M4 4h${i % 16}v16H4z`} /></symbol>)}</svg>
    <div ref={box} className="grid w-[960px] grid-cols-12 gap-2">{Array.from({ length: 60 }, (_, i) => <svg key={i} className="size-6"><use href={`#i${i * 9}`} /></svg>)}<svg className="col-span-12 h-60 w-full" viewBox="0 0 900 240">{Array.from({ length: 1500 }, (_, i) => <circle key={i} cx={(i * 37) % 900} cy={(i * 53) % 240} r="3" fill="teal" />)}</svg></div></main>
}
