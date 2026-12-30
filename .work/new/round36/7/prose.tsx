import { GlassProse } from '@/components/liquid-glass/glass-typography'
import { GlassLyrics } from '@/components/liquid-glass/glass-lyrics'
import { GlassTiltCard } from '@/components/liquid-glass/glass-tilt-card'
import { GlassJsonViewer } from '@/components/liquid-glass/glass-json-viewer'
import { GlassLeaderboard } from '@/components/liquid-glass/glass-leaderboard'
import { P, pic, Data, People } from './parts'
const Q: Record<string, () => any> = { ...P, lyrb: () => <GlassLyrics variant="bare" value={5} onValueChange={() => {}} lines={[{ time: 0, text: 'The last tram' }, { time: 4.8, text: 'With nobody' }]} />, jsonb: () => <GlassJsonViewer variant="bare" data={Data} />, tiltb: () => <GlassTiltCard variant="bare" className="w-60"><img src={pic()} alt="" className="block w-full" /></GlassTiltCard>, leadb: () => <GlassLeaderboard variant="bare" items={People} /> }
export const All = () => <div className="grid grid-cols-[repeat(2,360px)] gap-x-10 gap-y-6">{Object.entries(Q).flatMap(([k, C]) => [<div key={k} data-k={k} className="min-w-0"><div data-in=""><p>Before</p><C /></div></div>, <div key={k + 2} className="min-w-0"><GlassProse data-in=""><p>Before</p><C /></GlassProse></div>])}</div>
