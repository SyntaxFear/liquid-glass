import { useState } from 'react'
import { GlassLineChart, GlassBarChart } from '@/components/liquid-glass/glass-chart'
import { GlassAvatarGroup } from '@/components/liquid-glass/glass-avatar-group'
import { GlassAvatar } from '@/components/liquid-glass/glass-avatar'
import { GlassDescriptionList, GlassDescriptionItem } from '@/components/liquid-glass/glass-description-list'
import { applyFilters } from '@/components/liquid-glass/glass-filters'
import { GlassNumberTicker } from '@/components/liquid-glass/glass-number-ticker'
import { GlassChip } from '@/components/liquid-glass/glass-chip'
const iso = [{ d: '2026-10-01T08:00:00.000Z', n: 1 }, { d: '2026-10-02T08:00:00.000Z', n: 2 }, { d: '2026-10-09T08:00:00.000Z', n: 3 }]
const s = [{ key: 'n', label: 'N' }] as any
const rows = [{ tags: ['red', 'blue'], n: [3, 9] }] as any
const f = (type: string, accessor: string, operator: string, value: any) => applyFilters(rows, [{ field: 'a', operator, value } as any], [{ id: 'a', label: 'A', type, accessor: (r: any) => r[accessor], options: [{ value: 'red', label: 'r' }, { value: 'blue', label: 'b' }] } as any]).length
export default function Demo() {
  const [t, setT] = useState(() => Date.now() + 2500); const [ends, setEnds] = useState(0)
  return <div className="flex w-full flex-col gap-6">
    <div id="iso" className="w-[600px]"><GlassLineChart aria-label="iso" data={iso} x="d" series={s} /></div>
    <div id="date" className="w-[600px]"><GlassLineChart aria-label="date" data={iso} x={(r: any) => new Date(r.d)} series={s} /></div>
    <GlassAvatarGroup total={128} aria-label="g">{['Ana B', 'Mei C'].map((n) => <GlassAvatar key={n} name={n} />)}</GlassAvatarGroup>
    <output id="flt">{JSON.stringify({ optRed: f('options', 'tags', 'is', ['blue']), txtIs: f('text', 'tags', 'is', 'blue'), txtContains: f('text', 'tags', 'contains', 'blue'), num: f('number', 'n', 'is', 9) })}</output>
    <div id="dl"><GlassDescriptionList columns={3}><GlassDescriptionItem label="A" copy>1</GlassDescriptionItem><GlassDescriptionItem label="B">2</GlassDescriptionItem><GlassDescriptionItem label="C">3</GlassDescriptionItem></GlassDescriptionList></div>
    <div id="tick"><GlassNumberTicker until={t} onEnd={() => setEnds((n) => n + 1)} /></div>
    <button id="again" onClick={() => setT(Date.now() + 2500)}>again</button><output id="ends">{ends}</output>
    <div id="chip"><GlassChip onClick={() => {}}>Tap</GlassChip><GlassChip>Mark</GlassChip></div>
  </div>
}
