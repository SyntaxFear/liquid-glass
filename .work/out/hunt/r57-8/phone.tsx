'use client'
import { useEffect, useState } from 'react'
import { GlassTabBar, GlassTabBarPanel } from '@/components/liquid-glass/glass-tab-bar'
import { GlassProgressCircle } from '@/components/liquid-glass/glass-progress-circle'
import { GlassButton } from '@/components/liquid-glass/glass-button'
const I = () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}><circle cx="12" cy="12" r="8" /></svg>
const items = [{ value: 'a', label: 'Today', icon: <I /> }, { value: 'b', label: 'Week', icon: <I /> }, { value: 'c', label: 'You', icon: <I /> }]
/** A phone's page: the sales line draws itself in as the page comes, its end lies under the bar at the foot. */
export function Phone() {
  return <main className="min-h-dvh bg-white p-4 text-black">
    <style>{`@keyframes draw{from{stroke-dashoffset:1}}.line{stroke-dasharray:1;animation:draw 1.4s ease-out both}`}</style>
    <h1 className="text-2xl font-bold">Sales</h1><p>Today 1,204</p>
    <svg viewBox="0 0 360 700" className="mt-2 w-full"><path d="M0 60H360M0 160H360M0 260H360M0 360H360M0 460H360M0 560H360" stroke="#ddd" /><path className="line" pathLength={1} d="M10 100C40 300 60 640 130 645S250 600 350 655" fill="none" stroke="#0a8f3c" strokeWidth="6" /></svg>
    <div className="fixed inset-x-0 bottom-6 flex justify-center"><GlassTabBar items={items} aria-label="App">{items.map((i) => <GlassTabBarPanel key={i.value} value={i.value} tabIndex={-1} className="sr-only">{i.label}</GlassTabBarPanel>)}</GlassTabBar></div>
  </main>
}
/** An upload that gets done under a button that floats. */
export function Upload() {
  const [v, set] = useState(20)
  useEffect(() => { const t = setTimeout(() => set(100), 2500); return () => clearTimeout(t) }, [])
  return <main className="min-h-dvh bg-white p-4 text-black"><div className="relative w-fit"><GlassProgressCircle value={v} size="lg" label="Uploading" /><GlassButton aria-label="x" className="absolute! inset-x-0 top-1 h-20 w-full">{' '}</GlassButton></div></main>
}

/** Further down the page: it draws itself in as it comes in sight, at the foot, where the bar is. */
export function Later() {
  const [seen, set] = useState(false); const [el, ref] = useState<Element | null>(null)
  useEffect(() => { if (!el) return; const o = new IntersectionObserver(([e]) => e.isIntersecting && set(true)); o.observe(el); return () => o.disconnect() }, [el])
  return <main className="min-h-[200vh] bg-white p-4 text-black">
    <style>{`@keyframes draw{from{stroke-dashoffset:1}}.line{stroke-dasharray:1;stroke-dashoffset:1}.run{animation:draw 1.4s ease-out forwards;stroke-dashoffset:0}`}</style>
    <div style={{ height: 820 }}>Scroll</div>
    <svg ref={ref} viewBox="0 0 360 100" className="w-full"><path className={`line ${seen ? 'run' : ''}`} pathLength={1} d="M10 50C80 10 120 90 180 50S300 20 350 50" fill="none" stroke="#0a8f3c" strokeWidth="10" /></svg>
    <div className="fixed inset-x-0 bottom-6 flex justify-center"><GlassTabBar items={items} aria-label="App">{items.map((i) => <GlassTabBarPanel key={i.value} value={i.value} tabIndex={-1} className="sr-only">{i.label}</GlassTabBarPanel>)}</GlassTabBar></div>
  </main>
}
