'use client'
import { useEffect, useRef, useState, type ReactNode } from 'react'
import { drawDom } from '@/components/liquid-glass/dom-snapshot'
const S = ({ children, className = 'size-16', ...r }: any) => <svg viewBox="0 0 24 24" className={className} fill="none" {...r}>{children}</svg>
const R = (id: string) => <rect width="24" height="24" fill={`url(#${id})`} />
export function Svg() {
  const box = useRef<HTMLDivElement>(null), cv = useRef<HTMLCanvasElement>(null)
  const [, up] = useState(0)
  useEffect(() => { (window as any).snap = () => { const el = box.current!, r = el.getBoundingClientRect(), c = cv.current!; c.width = r.width; c.height = r.height; const x = c.getContext('2d')!; const go = () => { x.clearRect(0, 0, 9999, 9999); drawDom(x, el, { origin: r, region: r, onStale: () => setTimeout(go, 20) } as any) }; go() }; up(1) }, [])
  const cell = (n: string, c: ReactNode) => <div data-c={n} className="relative grid size-24 place-items-center">{c}<b className="absolute bottom-0 text-[9px]">{n}</b></div>
  return <main className="bg-white p-0 text-black" style={{ '--teal': '#2a9d8f' } as any}>
    <style>{`.stopc{stop-color:red}.sh{fill:var(--teal)}.ring1{fill:none;stroke:red;stroke-width:4}`}</style>
    <svg width="0" height="0" className="absolute" aria-hidden><defs>
      <linearGradient id="shvar"><stop offset="0" stopColor="var(--teal)" /><stop offset="1" stopColor="var(--teal)" /></linearGradient>
      <linearGradient id="shsty"><stop offset="0" style={{ stopColor: 'var(--teal)' }} /><stop offset="1" style={{ stopColor: 'var(--teal)' }} /></linearGradient>
      <linearGradient id="shcls"><stop offset="0" className="stopc" /><stop offset="1" className="stopc" /></linearGradient>
      <linearGradient id="shtw"><stop offset="0" className="[stop-color:red]" /><stop offset="1" className="[stop-color:red]" /></linearGradient>
      <linearGradient id="shcur" color="red"><stop offset="0" stopColor="currentColor" /><stop offset="1" stopColor="currentColor" /></linearGradient>
      <linearGradient id="ringa" href="#ringb"><stop offset="0" stopColor="red" /></linearGradient><linearGradient id="ringb" href="#ringa" />
      <pattern id="shpat" width="6" height="6" patternUnits="userSpaceOnUse"><rect width="6" height="6" fill="var(--teal)" /></pattern></defs>
      <symbol id="symvar" viewBox="0 0 24 24"><path d="M0 0h24v24H0z" fill="var(--teal)" /></symbol>
      <symbol id="symcls" viewBox="0 0 24 24"><path className="sh" d="M0 0h24v24H0z" /></symbol></svg>
    <div ref={box} className="grid w-[960px] grid-cols-10">
      {cell('insty', <S><defs><linearGradient id="a1"><stop offset="0" style={{ stopColor: 'var(--teal)' }} /><stop offset="1" style={{ stopColor: 'var(--teal)' }} /></linearGradient></defs>{R('a1')}</S>)}
      {cell('instyop', <S><defs><linearGradient id="a2"><stop offset="0" style={{ stopColor: 'var(--teal)', stopOpacity: 'var(--o)', ['--o' as any]: 0.9 }} /><stop offset="1" style={{ stopColor: 'var(--teal)' }} /></linearGradient></defs>{R('a2')}</S>)}
      {['shvar', 'shsty', 'shcls', 'shtw', 'shcur', 'ringa', 'shpat'].map((n) => cell(n, <S>{R(n)}</S>))}
      {cell('symvar', <S><use href="#symvar" /></S>)}{cell('symcls', <S><use href="#symcls" /></S>)}
      {cell('styw', <S><path d="M0 12h24" stroke="red" style={{ strokeWidth: 'var(--w)', ['--w' as any]: 20 }} /></S>)}
      {cell('styop', <S><path d="M0 0h24v24H0z" fill="red" style={{ opacity: 'var(--w)', ['--w' as any]: 0.2 }} /></S>)}
    </div>
    <canvas ref={cv} className="mt-2 block border-t" /></main>
}
