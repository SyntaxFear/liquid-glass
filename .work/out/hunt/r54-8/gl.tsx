'use client'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassNavbar, GlassNavbarBrand } from '@/components/liquid-glass/glass-navbar'
export { App as Rent } from '/home/user/liquid-glass/.work/out/hunt/r54-8/rent'
export { App as Fest } from '/home/user/liquid-glass/.work/out/hunt/r54-8/fest'
export { App as Pod } from '/home/user/liquid-glass/.work/out/hunt/r54-8/pod'
export function Area() {
  return <main style={{ '--color-desktop': '#ff7a00' } as any} className="min-h-screen bg-white"><GlassNavbar><GlassNavbarBrand href="#">Figures</GlassNavbarBrand></GlassNavbar><div className="relative -mt-14 p-4"><svg viewBox="0 0 900 400" className="w-full"><defs><linearGradient id="fill" x1="0" y1="0" x2="0" y2="1"><stop offset="5%" stopColor="var(--color-desktop)" stopOpacity={0.9} /><stop offset="95%" stopColor="var(--color-desktop)" stopOpacity={0.3} /></linearGradient></defs><path d="M0 400V20L200 10l200 20 200-20 300 20v370z" fill="url(#fill)" /></svg><GlassButton size="lg" className="absolute start-40 top-60">All of the year</GlassButton></div></main>
}
