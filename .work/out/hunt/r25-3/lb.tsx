import { useState } from 'react'
import { Everywhere, LaterTab } from './kit'
import { GlassLikeButton } from '@/components/liquid-glass/glass-like-button'
import { GlassWheelPicker, GlassWheel } from '@/components/liquid-glass/glass-wheel-picker'
import { GlassTiltCard, GlassTiltLayer } from '@/components/liquid-glass/glass-tilt-card'
import { GlassPanel } from '@/components/liquid-glass/glass-panel'
import { GlassButton } from '@/components/liquid-glass/glass-button'
const L = () => document.documentElement.lang
const H: any = { en: 'Helpful', de: 'Hilfreich gefunden', ka: 'სასარგებლოა', ar: 'مفيد' }
export const Likes = () => <Everywhere of={(c, i) => <GlassLikeButton key={i} count={[1283, 999, 0, 12_345_678][i % 4]} label={H[L()]} showLabel={i % 2 === 0} size={(['md', 'lg', 'sm'] as const)[i % 3]} variant={i === 9 ? 'soft' : 'glass'} className={c} />} />
const F: any = { en: ['Vanilla', 'Chocolate', 'Strawberry'], de: ['Bourbon-Vanille', 'Zartbitterschokolade', 'Erdbeer-Rhabarber', 'Haselnusskrokant'], ka: ['ვანილი', 'შოკოლადი', 'მარწყვი და რევანდი', 'თხილი'], ar: ['فانيليا', 'شوكولاتة', 'فراولة'] }
export const Wheels = () => <Everywhere of={(c, i) => <GlassWheelPicker key={i} aria-label="F" options={F[L()]} defaultValue={F[L()][1]} className={c} />} />
export const Two = () => <GlassWheelPicker aria-label="Order" className="w-full"><GlassWheel aria-label="How many" options={[1, 2, 3, 4]} unit={L() === 'de' ? 'Kugeln' : 'x'} /><GlassWheel aria-label="What" options={F[L()]} /></GlassWheelPicker>
const C: any = { en: ['Night at the opera', 'Row 4, seat 12'], de: ['Weihnachtsoratorium im Konzerthaus', 'Reihe 4, Platz 12, Zuschauerraum links'], ka: ['საღამო ოპერაში', 'რიგი 4, ადგილი 12, მარცხენა მხარე'], ar: ['ليلة في الأوبرا', 'الصف 4'] }
const Card = ({ c = '' }) => <GlassTiltCard className={`flex min-h-40 flex-col justify-between p-5 ${c}`}><GlassTiltLayer depth={60} className="size-10 rounded-xl bg-current/10" /><GlassTiltLayer depth={30}><p className="text-xl font-semibold">{C[L()][0]}</p><p className="text-sm opacity-70">{C[L()][1]}</p></GlassTiltLayer></GlassTiltCard>
export const Cards = () => <Everywhere of={(c, i) => <Card key={i} c={c} />} />
export const All = () => <div className="flex flex-col gap-4"><GlassLikeButton count={1283} label={H[L()]} showLabel /><Two /><Card c="w-full" /></div>
export const Later = () => <LaterTab><All /></LaterTab>
// Voting for a dish: like answers from a server which gives the real count back; one fails; the wheel says how many; a card with a like in it, links under
export function Dish() {
  const [p, setP] = useState(false), [n, setN] = useState(999), [e, setE] = useState(''), [log, setLog] = useState(''), [opts, setOpts] = useState([1, 2, 3])
  return <form onSubmit={(ev) => { ev.preventDefault(); setLog([...new FormData(ev.currentTarget)].join('|')) }} className="flex max-w-xs flex-col gap-4"><GlassTiltCard className="flex flex-col gap-3 p-5" onClick={() => setLog('card')}><a href="#recipe" className="font-semibold underline">Khachapuri</a><GlassTiltLayer depth={50}><GlassLikeButton variant="soft" pressed={p} count={n} onClick={(ev: any) => ev.stopPropagation()} onPressedChange={(x) => new Promise<void>((r, j) => setTimeout(() => { if (e === 'off') return j(new Error('Offline')); setP(x); setN((k) => k + (x ? 4 : -1)); r() }, 200))} onPressError={() => setLog('failed')} /></GlassTiltLayer></GlassTiltCard>
    <GlassPanel className="p-3"><GlassWheelPicker aria-label="Portions" name="n" options={opts} defaultValue={2} /></GlassPanel><button type="button" onClick={() => setE('off')}>offline</button><button type="button" onClick={() => setOpts([1, 2, 3, 4, 5, 6])}>more</button><GlassButton type="submit">Order</GlassButton><p data-log="">{log}</p></form>
}
