import { Suspense, lazy, startTransition, useDeferredValue, useEffect, useMemo, useState } from 'react'
import { GlassRadarChart } from '@/components/liquid-glass/glass-radar-chart'
import { GlassFunnelChart } from '@/components/liquid-glass/glass-funnel-chart'
import { GlassScatterPlot } from '@/components/liquid-glass/glass-scatter-plot'
const W = () => (typeof window === 'undefined' ? {} : window) as any
function useLate<T>(first: T, how: string): [T, (v: T) => void] {
  const [v, set] = useState(first), d = useDeferredValue(v)
  return [how === 'deferred' ? d : v, (n) => how === 'raf' ? void requestAnimationFrame(() => set(n)) : how === 'transition' ? startTransition(() => set(n)) : how === 'late' ? void setTimeout(() => set(n), 150) : set(n)]
}
const R = [{ s: 'Speed', a: 90, b: 40 }, { s: 'Comfort', a: 40, b: 80 }, { s: 'Price', a: 60, b: 70 }, { s: 'Range', a: 30, b: 95 }, { s: 'Safety', a: 80, b: 60 }]
const F = [{ label: 'Visits', value: 12000 }, { label: 'Baskets', value: 4200 }, { label: 'Checkouts', value: 1900 }, { label: 'Orders', value: 1200 }]
const S = Array.from({ length: 24 }, (_, i) => ({ name: `Shop ${i}`, km: (i * 37) % 100, sales: (i * 53) % 90, g: i % 2 ? 'City' : 'Village', m: 1 + (i % 7) }))
const All = ({ how, which }: { how: string; which?: string }) => {
  const [step, setStep] = useState(0); const [a, setA] = useLate<number | null>(null, how), [b, setB] = useLate<number | null>(null, how), [c, setC] = useLate<number | null>(null, how)
  W().act = [a, b, c]; W().step = (n: number) => startTransition(() => setStep(n))
  const k = [1, 0.4, 1.3, 0.8][step % 4]
  const r = useMemo(() => R.map((x) => ({ ...x, a: x.a * k })), [k]), f = useMemo(() => F.map((x, i) => ({ ...x, value: Math.round(x.value * (i ? k * 0.7 : 1)) })), [k]), s = useMemo(() => S.map((x) => ({ ...x, sales: x.sales * k })).slice(0, step === 3 ? 10 : 24), [k, step])
  return <div className="flex w-full flex-col gap-8">
    {which !== 'b' && which !== 'c' && <GlassRadarChart aria-label="Radar" data={r} x="s" series={[{ key: 'a', label: 'Ours' }, { key: 'b', label: 'Theirs' }]} active={how === 'own' ? undefined : a} onActiveChange={(i) => { W().ra = i; setA(i) }} />}
    {which !== 'a' && which !== 'c' && <GlassFunnelChart aria-label="Funnel" data={f} active={how === 'own' ? undefined : b} onActiveChange={(i) => { W().rb = i; setB(i) }} />}
    {which !== 'a' && which !== 'b' && <GlassScatterPlot aria-label="Plot" data={s} x="km" y="sales" label="name" group="g" size="m" xLabel="Distance" yLabel="Sales" active={how === 'own' ? undefined : c} onActiveChange={(i) => { W().rc = i; setC(i) }} />}
  </div> }
export const Now = () => <All how="" />
export const Own = () => <All how="own" />
export const Transition = () => <All how="transition" />
export const Deferred = () => <All how="deferred" />
export const Late = () => <All how="late" />
export const Raf = () => <All how="raf" />
export const Radar = () => <All how="transition" which="a" />
export const Funnel = () => <All how="transition" which="b" />
export const Plot = () => <All how="transition" which="c" />
const L = lazy(() => new Promise<{ default: typeof GlassRadarChart }>((r) => setTimeout(() => r({ default: GlassRadarChart }), 500)))
export const Parts = () => { const [n, set] = useState(0); useEffect(() => { const a = setTimeout(() => set(1), 1000), b = setTimeout(() => startTransition(() => set(2)), 1500); return () => { clearTimeout(a); clearTimeout(b) } }, []); return <div className="flex w-full flex-col gap-8"><Suspense fallback="wait"><L aria-label="Radar" data={n === 0 ? [] : n === 1 ? R.slice(0, 3) : R} x="s" series={[{ key: 'a' }, { key: 'b' }]} /></Suspense><GlassFunnelChart aria-label="Funnel" data={n === 0 ? [] : n === 1 ? F.slice(0, 2) : F} /><GlassScatterPlot aria-label="Plot" data={n === 0 ? [] : n === 1 ? S.slice(0, 6) : S} x="km" y="sales" label="name" group="g" /></div> }
