import { useState } from 'react'
import { GlassWeatherCard } from '@/components/liquid-glass/glass-weather-card'
import { GlassTiltCard, GlassTiltLayer } from '@/components/liquid-glass/glass-tilt-card'
import { GlassScrollProgress } from '@/components/liquid-glass/glass-scroll-progress'
import { GlassBackToTop } from '@/components/liquid-glass/glass-back-to-top'
import { GlassPricingTable } from '@/components/liquid-glass/glass-pricing-table'
import { GlassTabs } from '@/components/liquid-glass/glass-tabs'
import { GlassDialog, GlassDialogContent, GlassDialogTitle, GlassDialogTrigger } from '@/components/liquid-glass/glass-dialog'
import { GlassInput } from '@/components/liquid-glass/glass-input'
// A cave one can visit: a picture, its weather on glass, its tickets on glass, the guides' cards, the visitors' book in a box of its own.
export function Cave() {
  const [t, setT] = useState('book'), [q, setQ] = useState(''), rows = Array.from({ length: 60 }, (_, i) => `${i + 1}. ${['Dark and lovely', 'Too many steps', 'The bats were asleep'][i % 3]}`).filter((r) => r.toLowerCase().includes(q.toLowerCase()))
  return <main className="p-5 text-neutral-900 dark:text-white"><div className="relative grid gap-5 overflow-hidden rounded-3xl bg-[#2b5d74] p-5 sm:grid-cols-[14rem_1fr]"><div className="absolute top-10 left-40 size-60 rounded-full bg-[#e9b44c]" /><div className="absolute right-10 bottom-4 size-72 rounded-full bg-[#9b2915]" /><GlassWeatherCard variant="glass" place="In the cave" temperature={11.4} condition="fog" night note="It is always so" />
    <GlassPricingTable variant="glass" currency="GEL" plans={[{ value: 'day', title: 'A visit', price: 15, features: ['One hour', 'A lamp'] }, { value: 'night', title: 'A night', price: 120, highlighted: true, badge: 'Rare', features: ['Until morning', 'A lamp and soup'] }]} onChoose={() => new Promise((_, no) => setTimeout(() => no(new Error('x')), 500))} /></div>
    <div className="mt-5 flex gap-4">{['Nino', 'Levan', 'Salome'].map((n, i) => <GlassTiltCard key={n} variant="bare" className="h-36 flex-1 overflow-hidden rounded-2xl"><GlassTiltLayer depth={-20} className="absolute -inset-3"><div className="size-full" style={{ background: ['#3a7d44', '#8a3b8f', '#b5651d'][i] }} /></GlassTiltLayer><GlassTiltLayer depth={40} className="absolute bottom-3 left-4 text-white">{n}<br /><button onClick={() => setQ(n === 'Nino' ? 'bats' : '')}>Ask {n}</button></GlassTiltLayer></GlassTiltCard>)}</div>
    <div className="mt-5 flex items-center gap-3"><GlassTabs aria-label="Books" value={t} onValueChange={setT} options={[{ value: 'book', label: 'Book' }, { value: 'rules', label: 'Rules' }]} /><GlassInput aria-label="Find" value={q} onValueChange={setQ} /><GlassDialog><GlassDialogTrigger>Large</GlassDialogTrigger><GlassDialogContent><GlassDialogTitle>The book</GlassDialogTitle><div className="relative"><div className="h-60 overflow-y-auto" data-inner="">{rows.map((r) => <p key={r} className="py-2">{r}</p>)}</div><GlassScrollProgress className="absolute" color="#c2410c" /><GlassBackToTop className="absolute" after={100} /></div></GlassDialogContent></GlassDialog></div>
    <div className="relative mt-4"><div className="h-52 overflow-y-auto" data-box="">{t === 'book' ? rows.map((r) => <p key={r} className="py-2">{r}</p>) : <p>Hold the rope.</p>}</div><GlassScrollProgress className="absolute" /><GlassBackToTop className="absolute" after={200} extended position="center" /></div></main>
}
