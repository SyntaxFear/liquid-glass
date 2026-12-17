import * as React from 'react'
import { GlassSortableList } from '@/components/liquid-glass/glass-sortable-list'
import { GlassKanban } from '@/components/liquid-glass/glass-kanban'
import { RangeSlider } from '@/components/liquid-glass/controls/RangeSlider'
import { GlassTabs } from '@/components/liquid-glass/glass-tabs'
import { GlassSlideToConfirm } from '@/components/liquid-glass/glass-slide-to-confirm'
const L = (n) => Array.from({ length: n }, (_, k) => ({ value: 'v' + k, label: 'Row ' + k }))
export function Drag() { const [i, s] = React.useState<any>(L(5)); const [c, sc] = React.useState<any>(L(3).map((x) => ({ ...x, column: 'a' }))); const [v, sv] = React.useState(40); const [t, st] = React.useState('v0'); const [q, sq] = React.useState<any>({}); Object.assign(window as any, { D: { i: s, c: sc, v: sv, q: sq }, L, got: { i, c, v, t } })
 return <main className="w-[600px] bg-stage p-6">{!q.gone && <><div data-x="s"><GlassSortableList aria-label="S" items={i} onItemsChange={s} {...q} /></div><div data-x="k" className="mt-6 h-72"><GlassKanban aria-label="K" columns={[{ value: 'a', label: 'A' }, { value: 'b', label: 'B' }]} cards={c} onCardsChange={sc} /></div><div data-x="r" className="mt-6"><RangeSlider label="V" value={v} onChange={sv} {...q} /></div><div data-x="t" className="mt-6"><GlassTabs aria-label="T" options={L(3)} value={t} onValueChange={st} {...q} /></div><div className="mt-6" data-x="c"><GlassSlideToConfirm onConfirm={() => {}} {...q}>Slide</GlassSlideToConfirm></div></>}<button id="after" onClick={(e) => (e.target as any).dataset.n = '1'}>After</button></main> }
