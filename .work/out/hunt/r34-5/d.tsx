import { useState } from 'react'
import { GlassLeaderboard } from '@/components/liquid-glass/glass-leaderboard'
import { GlassOrgChart } from '@/components/liquid-glass/glass-org-chart'
import { GlassStorageMeter } from '@/components/liquid-glass/glass-storage-meter'
import LBasic from '@/docs/demos/glass-leaderboard-basic'
import LTimes from '@/docs/demos/glass-leaderboard-times'
import OBasic from '@/docs/demos/glass-org-chart-basic'
import OTeams from '@/docs/demos/glass-org-chart-folded'
import SBasic from '@/docs/demos/glass-storage-meter-basic'
import SSeats from '@/docs/demos/glass-storage-meter-seats'
export { LBasic, LTimes, OBasic, OTeams, SBasic, SSeats }
const w = (typeof window === 'undefined' ? {} : window) as any
const items = [
  { id: 'e', name: 'Eva', score: null }, { id: 'c', name: 'Cid', score: 50, onSelect: () => (w.hit = 'c') }, { id: 'a', name: 'Ana', score: 90, change: 2, href: '#a' }, { id: 'b', name: 'Bo', score: 50, change: 0 }, { id: 'd', name: 'Dan', score: 10, change: -1 },
  { id: 'f', name: 'Fay', score: 5, me: true },
]
export const Board = () => { const [p, set] = useState<any>({}); w.use = (o: any) => set((x: any) => ({ ...x, ...o })); return <div id="L"><GlassLeaderboard aria-label="Week" items={items} {...p} /></div> }
export const Digits = () => <GlassLeaderboard podium items={[{ id: '1', name: 'Ana', score: 123456789 }, { id: '2', name: 'Bo', score: 122456789 }, { id: '3', name: 'Cid', score: 111456789 }]} />
const tree = [{ value: 'ana', label: 'Ana Beridze', description: 'Owner', children: [{ value: 'mateo', label: 'Mateo Silva', description: 'Kitchen', children: [{ value: 'x', label: 'Xenia', disabled: true }, { value: 'y', label: 'Yuki' }] }, { value: 'lena', label: 'Lena Vogt' }] }]
export const Org = () => <div className="grid gap-6"><div id="o1"><GlassOrgChart aria-label="House" items={tree} defaultValue="lena" onValueChange={(v) => (w.v = v)} defaultExpanded={['ana']} onExpandedChange={(e) => (w.e = e)} locale="ar-EG" /></div><div id="o2"><GlassOrgChart aria-label="None" items={[]} empty={<b>Leer</b>} /></div><div id="o3"><GlassOrgChart aria-label="Off" items={tree} disabled /></div></div>
export const Disk = () => { const [p, set] = useState<any>({}); w.use = (o: any) => set((x: any) => ({ ...x, ...o })); return <div id="S" className="w-96"><GlassStorageMeter label="iPhone" max={128e9} data={[{ label: 'Photos', value: 41.2e9 }, { label: 'Apps', value: 22.8e9 }, { label: 'Music', value: 6.1e9 }]} {...p} /></div> }
export const Tones = () => <div id="S" className="w-96"><GlassStorageMeter label="iPhone" max={128e9} data={[{ label: 'Photos', value: 41.2e9, tone: 'blue' }, { label: 'Apps', value: 22.8e9 }, { label: 'Music', value: 6.1e9 }]} />
  <GlassStorageMeter label="Mac" max={128e9} data={[{ label: 'System', value: 41.2e9, tone: 'neutral' }, { label: 'Apps', value: 22.8e9 }, { label: 'Films', value: 6.1e9, tone: 'orange' }, { label: 'Music', value: 6.1e9 }]} /></div>
