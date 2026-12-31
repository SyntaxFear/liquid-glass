import { Suspense, lazy, startTransition, useDeferredValue, useEffect, useState } from 'react'
import { GlassVirtualList, createVirtualListController } from '@/components/liquid-glass/glass-virtual-list'
import { GlassItem } from '@/components/liquid-glass/glass-item'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassConfetti, throwConfetti } from '@/components/liquid-glass/glass-confetti'
import { GlassPricingTable } from '@/components/liquid-glass/glass-pricing-table'
import { GlassActivityFeed, type GlassActivityEntry } from '@/components/liquid-glass/glass-activity-feed'
import { GlassTestimonial } from '@/components/liquid-glass/glass-testimonial'
import { GlassBattery } from '@/components/liquid-glass/glass-battery'
const W = () => (typeof window === 'undefined' ? {} : window) as any
const log = (k: string, v: unknown) => void (W()[k] = [...(W()[k] ?? []), v])
function useLate<T>(first: T, how: string): [T, (v: T) => void] {
  const [v, set] = useState(first), d = useDeferredValue(v)
  return [how === 'deferred' ? d : v, (n) => how === 'raf' ? void requestAnimationFrame(() => set(n)) : how === 'transition' ? startTransition(() => set(n)) : how === 'late' ? void setTimeout(() => set(n), 150) : set(n)]
}
const G = (from: number, n: number) => Array.from({ length: n }, (_, i) => ({ id: from + i, name: `Guest ${from + i}` }))
// pages of 40 that come after 700 ms, the refresh puts newer ones on top
const List = ({ how }: { how: string }) => {
  const [items, set] = useState<{ id: number; name: string }[]>([]); const [q, setQ] = useState(''); const dq = useDeferredValue(q); const [c] = useState(createVirtualListController); W().c = c; W().n = items.length
  const more = () => new Promise<void>((r) => setTimeout(() => { log('asked', 1); const add = () => set((a) => [...a, ...G(1000 + a.filter((x) => x.id >= 1000).length, 40)]); how === 'transition' ? startTransition(add) : add(); r() }, 700))
  W().addTop = (k: number) => startTransition(() => set((a) => [...G((a[0]?.id ?? 1000) - k, k), ...a]))
  const shown = items.filter((i) => i.name.includes(dq))
  return <><input aria-label="Find" value={q} onChange={(e) => setQ(e.target.value)} /><GlassVirtualList aria-label="Guests" items={shown} itemKey={(g) => g.id} controller={c} onReachEnd={items.length < 400 && !dq ? more : undefined} className="h-96">{(g) => <GlassItem title={g.name} meta={g.id} description={g.id % 3 ? undefined : 'Comes with two children and a dog that is quite large'} onClick={() => log('pressed', g.id)} />}</GlassVirtualList></>
}
export const ListNow = () => <List how="" />
export const ListTransition = () => <List how="transition" />
export const Conf = () => { const [on, set] = useLate(false, 'transition'); return <><GlassConfetti active={on} onEnd={() => log('end', 1)}><GlassButton onClick={() => { log('p', 1); set(!on) }}>Finish</GlassButton></GlassConfetti><button id="t" onClick={(e) => void throwConfetti(e.currentTarget).then(() => log('threw', 1))}>throw</button></> }
export const Send = () => { const [on, set] = useState(false); return <GlassConfetti active={on} onEnd={() => { log('end', 1); set(false) }}><GlassButton onClick={() => new Promise<void>((r) => setTimeout(() => { set(true); r() }, 500))}>Send</GlassButton></GlassConfetti> }
const plans = [{ value: 'solo', title: 'Solo', description: 'One person', price: { month: 10, year: 8 }, features: ['One seat', { label: 'Calls', included: false }] }, { value: 'team', title: 'Team', badge: 'Most taken', highlighted: true, price: { month: 1250, year: 990 }, originalPrice: { month: 1500, year: 1250 }, features: ['Ten seats', 'Calls'] }]
const Price = ({ how, variant }: { how: string; variant?: 'glass' }) => { const [period, set] = useLate('month', how); W().period = period; return <GlassPricingTable variant={variant} plans={plans} periods={[{ value: 'month', label: 'Monthly', unit: 'a month' }, { value: 'year', label: 'Yearly', unit: 'a month, paid yearly' }]} period={period} onPeriodChange={(p) => { log('per', p); set(p) }} compare={[{ label: 'Seats', values: { solo: 1, team: 10 } }]} onChoose={(plan, period) => { log('chose', [plan, period]); return new Promise((ok, no) => setTimeout(() => (plan === 'solo' ? no(new Error('x')) : ok(1)), 900)) }} /> }
export const PriceTransition = () => <Price how="transition" />
export const PriceDeferred = () => <Price how="deferred" />
export const PriceLate = () => <Price how="late" />
export const PriceLoads = () => { const [p, set] = useState<typeof plans>([]); useEffect(() => { const a = setTimeout(() => set(plans.slice(0, 1)), 700), b = setTimeout(() => startTransition(() => set(plans)), 1300); return () => { clearTimeout(a); clearTimeout(b) } }, []); return <GlassPricingTable variant="glass" plans={p} periods={[{ value: 'month', label: 'Monthly' }, { value: 'year', label: 'Yearly' }]} onChoose={(a, b) => log('chose', [a, b])} /> }
const E = (id: number, more: Partial<GlassActivityEntry> = {}): GlassActivityEntry => ({ id: `e${id}`, people: [{ name: `Person ${id}` }], action: `liked plan ${id}`, time: Date.now() - (100 - id) * 3600000, ...more })
const Feed = ({ how }: { how: string }) => { const [items, set] = useState<GlassActivityEntry[]>([]); W().add = (n: number) => { const f = () => set((a) => { const m = Math.max(0, ...a.map((x) => +x.id.slice(1))); return [...Array.from({ length: n }, (_, i) => E(m + n - i, { group: 'g', unread: true })), ...a] }); how ? startTransition(f) : f() }
  useEffect(() => { const t = setTimeout(() => set(Array.from({ length: 12 }, (_, i) => E(50 - i))), 800); return () => clearTimeout(t) }, [])
  return <GlassActivityFeed hold items={items} onLoadMore={() => new Promise<void>((r) => setTimeout(() => { startTransition(() => set((a) => [...a, ...Array.from({ length: 6 }, (_, i) => E(+a.at(-1)!.id.slice(1) - 1 - i))])); r() }, 700))} /> }
export const FeedNow = () => <Feed how="" />
export const FeedTransition = () => <Feed how="t" />
const Quote = lazy(() => new Promise<{ default: typeof GlassTestimonial }>((r) => setTimeout(() => r({ default: GlassTestimonial }), 600)))
export const Said = () => { const [src, set] = useState<string>(); const [t, setT] = useState('Short.'); useEffect(() => { const a = setTimeout(() => set('data:image/svg+xml,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="90" height="90"><rect width="90" height="90" fill="#c33"/></svg>')), 1200), b = setTimeout(() => startTransition(() => setT('We moved all our orders over in one afternoon, and nobody at the counter noticed until we told them. '.repeat(5))), 1500); return () => { clearTimeout(a); clearTimeout(b) } }, []); return <div className="w-full max-w-md"><Suspense fallback="wait"><Quote name="Ana Beridze" description="Baker" src={src} rating={5} lines={3}>{t}</Quote></Suspense></div> }
export const Bat = () => { const [v, set] = useState<{ v: number | null; c: boolean }>({ v: null, c: false }); W().bat = (v: number | null, c: boolean) => startTransition(() => set({ v, c })); return <div className="flex flex-wrap items-start gap-4"><GlassBattery aria-label="b" size="lg" value={v.v} charging={v.c} label="Phone" /><GlassBattery size="md" value={v.v} charging={v.c} label="Watch" /><GlassBattery aria-label="s" value={v.v} charging={v.c} /></div> }
