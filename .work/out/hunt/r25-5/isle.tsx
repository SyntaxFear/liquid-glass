import { GlassDynamicIsland } from '@/components/liquid-glass/glass-dynamic-island'
import { GlassTransferList } from '@/components/liquid-glass/glass-transfer-list'
import { GlassLeaderboard } from '@/components/liquid-glass/glass-leaderboard'
import { GlassRadarChart } from '@/components/liquid-glass/glass-radar-chart'
const acts = [{ id: 'a', label: 'Timer', leading: <b>T</b>, trailing: '8 min', content: <p>Story</p> }, { id: 'b', label: 'Song', leading: <b>S</b>, trailing: 'Side B', content: <p>Song</p> }]
export const Centred = () => <div style={{ height: 300 }}><div className="fixed top-4 left-1/2 -translate-x-1/2"><GlassDynamicIsland activities={acts} /></div><div className="fixed top-24 left-1/2 flex -translate-x-1/2 items-center gap-3"><span>Logo</span><GlassDynamicIsland activities={acts} /></div></div>
export const Lead = () => { const n = ['Maximilian Schwarzenberger', 'ანასტასია ჩოლოყაშვილი', 'Annegret Müller-Lüdenscheidt', 'ნიკა ჯავახიშვილი', 'Ana Beridze']; return <GlassLeaderboard podium aria-label="w" items={n.map((name, i) => ({ id: name, name, score: 1200 - i * 30 }))} /> }
export const Lead2 = () => { const n = ['ხვიჩა კვარაცხელია', 'გიორგი მამარდაშვილი', 'Trent Alexander-Arnold', 'Bastian Schweinsteiger', 'Ana Beridze']; return <GlassLeaderboard podium aria-label="w" items={n.map((name, i) => ({ id: name, name, score: 1200 - i * 30 }))} /> }
export const Trans = () => <div className="flex justify-center"><div><GlassTransferList aria-label="t" options={['Coffee', 'Tea', 'Projector'].map((v) => ({ value: v, label: v }))} /></div></div>
const row = (k: string, a: number, b: number) => ({ k, a, b })
export const Rad = () => <GlassRadarChart aria-label="r" max={10} defaultActive={0 as any} x="k" data={[row('Quiet', 8, 6), row('Kitchen', 7, 8), row('Beds', 9, 4), row('Garden', 6, 7), row('Way there', 5, 6), row('Hosts', 9, 8)]} series={[{ key: 'a', label: 'Lake house' }, { key: 'b', label: 'City apartment' }]} />
