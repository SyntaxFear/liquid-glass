import { useState } from 'react'
import { GlassLeaderboard } from '@/components/liquid-glass/glass-leaderboard'
import { People } from './parts'
const log = (...a: any[]) => void ((window as any).log = [...((window as any).log ?? []), a.join(':')])
const ppl = People.map((p) => ({ ...p, href: undefined, onSelect: () => log(p.id) }))
export const Life = () => { const [items, set] = useState<any[]>(ppl), [o, setO] = useState<any>({}), [on, show] = useState(true); Object.assign(window as any, { set, setO, show, ppl }); return <div className="grid w-[800px] grid-cols-2 gap-6">{on && <GlassLeaderboard aria-label="A" podium items={items} {...o} />}<GlassLeaderboard aria-label="B" items={items} locale="de" labels={{ me: 'Du' }} /></div> }
export const Prices = () => <div className="flex flex-col gap-4">{['de', 'ja', 'ar', 'hi'].map((l) => <GlassLeaderboard key={l} aria-label={l} className="w-80" locale={l} podium format={{ style: 'currency', currency: l === 'ja' ? 'JPY' : 'EUR', maximumFractionDigits: 0 }} items={[{ id: '1', name: l === 'ar' ? 'محمد عبد الله' : l === 'ja' ? '佐藤 美奈' : 'Katharina Schäfer', score: 1249900, me: true }, { id: '2', name: 'Ben', score: 98000 }, { id: '3', name: 'Cleo', score: 98000 }, { id: '4', name: l === 'ar' ? 'فاطمة' : '田中', score: 1200, change: 12 }]} />)}</div>
export const Glass = () => <div className="grid w-[760px] grid-cols-2 gap-6 text-right italic"><GlassLeaderboard aria-label="g" podium items={ppl} /><GlassLeaderboard aria-label="n" items={[]} /></div>
