// A tailor's counter: the price of a coat reckoned in German, orders through the steps, what happened in the shop.
import { useState } from 'react'
import { GlassCalculator } from '@/components/liquid-glass/glass-calculator'
import { GlassFunnelChart } from '@/components/liquid-glass/glass-funnel-chart'
import { GlassActivityFeed, type GlassActivityEntry } from '@/components/liquid-glass/glass-activity-feed'
import { GlassSoftButton } from '@/components/liquid-glass/glass-soft-button'
import { GlassTabs } from '@/components/liquid-glass/glass-tabs'
import { GlassPanel } from '@/components/liquid-glass/glass-panel'
const say = (s: string) => ((window as any).heard ??= []).push(s), T0 = Date.now()
const E0: GlassActivityEntry[] = Array.from({ length: 30 }, (_, i) => ({ id: 'e' + i, people: [{ name: i % 2 ? 'Uta Kern' : 'Ben Arslan' }], action: i % 2 ? 'hat ein Maß genommen' : 'hat zugeschnitten', time: T0 - i * 50 * 6e4, unread: i < 2 }))
export function App() {
  const [n, setN] = useState(4), [feed, setFeed] = useState(E0), [who, setWho] = useState('all'), [price, setPrice] = useState<number | null>(1249.5), [k, setK] = useState(0)
  const shown = feed.filter((e) => who === 'all' || e.people[0]!.name === who)
  ;(window as any).add = (name = 'Uta Kern') => setFeed((f) => [{ id: 'x' + f.length + Math.random(), people: [{ name }], action: 'hat geliefert', time: Date.now() }, ...f]); (window as any).drop = () => setFeed((f) => f.slice(1)); (window as any).read = () => setFeed((f) => f.map((e) => ({ ...e, unread: false })))
  return <div className="grid grid-cols-1 gap-4 p-4 text-neutral-900 md:grid-cols-3 dark:text-white">
    <GlassPanel className="p-4"><GlassCalculator className="w-full" value={price} onValueChange={(v) => { setPrice(v); say('v ' + v) }} onResult={(r, s) => say(s + ' = ' + r)} /><p>{price === null ? '?' : price.toLocaleString('de', { style: 'currency', currency: 'EUR' })}</p></GlassPanel>
    <GlassPanel className="p-4"><GlassFunnelChart aria-label="Aufträge" height={260} onActiveChange={(i) => say('step ' + i)} data={['Maß', 'Schnitt', 'Anprobe', 'Abgeholt'].slice(0, n).map((label, i) => ({ label, value: k ? 0 : [40, 31, 12, 9][i]! }))} /><GlassSoftButton onClick={() => setN(n === 4 ? 2 : 4)}>Schritte</GlassSoftButton><GlassSoftButton onClick={() => setK(1 - k)}>Null</GlassSoftButton></GlassPanel>
    <GlassPanel className="p-4"><GlassTabs aria-label="Wer" value={who} onValueChange={setWho} options={[{ value: 'all', label: 'Alle' }, { value: 'Uta Kern', label: 'Uta' }]} /><GlassActivityFeed className="mt-4" key={who} hold aria-label="Laden" items={shown} labels={{ fresh: (c) => `${c} neu`, unread: 'Neu' }} /></GlassPanel></div>
}
