'use client'
import { useState } from 'react'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassNavbar, GlassNavbarBrand } from '@/components/liquid-glass/glass-navbar'
const Area = ({ id, fill, cls }: any) => <svg viewBox="0 0 900 200" className="w-full"><path d="M0 200V20L200 10l200 20 200-20 300 20v170z" fill={fill} className={cls} /></svg>
export function Brand() { const [b, set] = useState('#ff7a00'), [on, setOn] = useState(false)
  return <main style={{ '--brand': b } as any} data-on={on || undefined} className="group/p min-h-[200vh] bg-white pt-16"><GlassNavbar><GlassNavbarBrand href="#">Figures</GlassNavbarBrand></GlassNavbar>
    <div className="relative"><Area fill="var(--brand)" /><GlassButton size="lg" className="absolute start-10 top-16">Brand of the year so far</GlassButton></div>
    <div className="relative mt-4"><Area cls="fill-(--brand)" /><GlassButton size="lg" className="absolute start-10 top-16">By a class of Tailwind</GlassButton></div>
    <div className="relative mt-4"><Area cls="fill-blue-600 group-data-on/p:fill-red-600" /><GlassButton size="lg" className="absolute start-10 top-16">By the state of a parent</GlassButton></div>
    <div className="fixed end-4 bottom-4 flex gap-2"><button onClick={() => set('#0a8f3c')}>Green</button><button onClick={() => setOn(!on)}>State</button></div></main> }
export function Root() { return <main className="min-h-screen bg-white pt-16"><div className="relative"><Area fill="var(--brand, #ff7a00)" /><GlassButton size="lg" className="absolute start-10 top-16">Brand on the root element</GlassButton></div><button onClick={() => document.documentElement.style.setProperty('--brand', '#0a8f3c')}>Green</button></main> }
export function Pic() { return <main className="min-h-screen bg-white pt-16"><div className="relative"><svg viewBox="0 0 900 260" className="w-full"><defs><clipPath id="blob"><path d="M0 0H900V200Q450 300 0 200z" /></clipPath></defs><image href="./photo.svg" width="900" height="260" preserveAspectRatio="xMidYMid slice" clipPath="url(#blob)" /></svg><GlassButton size="lg" className="absolute start-10 top-16">Book the hut</GlassButton></div>
  <div className="relative mt-4 flex gap-6 p-6">{[0, 1, 2].map((i) => <svg key={i} viewBox="0 0 24 24" className="size-20 rounded-full bg-emerald-200 p-5 text-emerald-800" fill="none" stroke="currentColor" strokeWidth="2"><path d="M4 4h16v16H4zM4 12h16" /></svg>)}<GlassButton size="lg" material="clear" className="absolute start-4 top-10 w-80">.</GlassButton></div></main> }
