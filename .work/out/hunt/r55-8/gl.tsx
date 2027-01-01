'use client'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassNavbar, GlassNavbarBrand } from '@/components/liquid-glass/glass-navbar'
const Page = ({ shared }: { shared?: boolean }) => { const g = <linearGradient id="fill" x1="0" y1="0" x2="0" y2="1"><stop offset="5%" style={{ stopColor: 'var(--chart)', stopOpacity: 0.9 }} /><stop offset="95%" style={{ stopColor: 'var(--chart)', stopOpacity: 0.3 }} /></linearGradient>
  return <main style={{ '--chart': '#ff7a00' } as any} className="min-h-screen bg-white">{shared && <svg width="0" height="0" className="absolute" aria-hidden><defs>{g}</defs></svg>}<GlassNavbar><GlassNavbarBrand href="#">Figures</GlassNavbarBrand></GlassNavbar><div className="relative -mt-14 p-4"><svg viewBox="0 0 900 400" className="w-full">{!shared && <defs>{g}</defs>}<path d="M0 400V20L200 10l200 20 200-20 300 20v370z" fill="url(#fill)" /></svg><GlassButton size="lg" className="absolute start-40 top-60">All of the year</GlassButton></div></main> }
export const Own = () => <Page />
export const Shared = () => <Page shared />
