import { useState } from 'react'
import { Everywhere, LaterTab } from './kit'
import { GlassHeatmap, GlassHeatmapDays } from '@/components/liquid-glass/glass-heatmap'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassLikeButton } from '@/components/liquid-glass/glass-like-button'
const L = () => document.documentElement.lang
const R: any = { en: ['Monday', 'Tuesday', 'Wednesday', 'Thursday'], de: ['Montag', 'Dienstag', 'Donnerstagabend', 'Sonn- und Feiertage'], ka: ['ორშაბათი', 'სამშაბათი', 'ოთხშაბათი', 'ხუთშაბათი'], ar: ['الاثنين', 'الثلاثاء', 'الأربعاء', 'الخميس'] }
const H = Array.from({ length: 12 }, (_, i) => `${String(i + 8).padStart(2, '0')}:00`)
const D = R.en.map((_: any, r: number) => H.map((_, c) => (r === 1 && c === 3 ? null : (r * 37 + c * 53) % 1900)))
const days = Array.from({ length: 200 }, (_, i) => ({ date: new Date(Date.UTC(2026, 2, 1 + i)).toISOString().slice(0, 10), value: (i * 7) % 11 }))
const Grid = ({ c = '' }) => <GlassHeatmap aria-label="V" rows={R[L()] ?? R.en} columns={H} data={D} className={c} />
export const Grids = () => <Everywhere of={(c, i) => <Grid key={i} c={c} />} />
export const Days = () => <Everywhere of={(c, i) => <GlassHeatmapDays key={i} aria-label="Runs" data={days} className={c} />} />
export const All = () => <div className="flex flex-col gap-6"><Grid /><GlassHeatmapDays aria-label="Runs" data={days} /></div>
export const Later = () => <LaterTab><All /></LaterTab>
export const Row = () => <div><div className="flex gap-3" data-a=""><b>Acme</b><GlassButton className="w-full">Send</GlassButton></div><div className="flex gap-3" data-b=""><b>Acme</b><GlassLikeButton count={12} className="w-full" /></div></div>
// Traffic of a shop: a week is fetched, one is empty, one fails; the cell pointed at stays right as the numbers change
export function Shop() {
  const [w, setW] = useState(0), [data, setData] = useState<any>(D), [busy, setBusy] = useState(false)
  const go = (n: number) => { setBusy(true); setTimeout(() => { setW(n); setData(n === 2 ? D.map((r: any) => r.map(() => null)) : D.map((r: any) => r.map((v: any) => (v === null ? 5 : v + n * 1000)))); setBusy(false) }, 200) }
  return <div className="flex max-w-xl flex-col gap-4"><p>Week {w}{busy && ' …'}</p><GlassHeatmap aria-label="Visitors" rows={R.en} columns={H} data={data} empty="No visitors yet" /><div className="flex gap-2">{[0, 1, 2].map((n) => <GlassButton key={n} onClick={() => go(n)}>Week {n}</GlassButton>)}</div></div>
}
