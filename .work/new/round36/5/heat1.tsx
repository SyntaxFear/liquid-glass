import { useState } from 'react'
import { GlassHeatmap, GlassHeatmapDays } from '@/components/liquid-glass/glass-heatmap'
import { GlassTabs } from '@/components/liquid-glass/glass-tabs'
const day = (i: number) => new Date(Date.UTC(2026, 0, 1 + i)).toISOString().slice(0, 10)
const year = Array.from({ length: 300 }, (_, i) => ({ date: day(i), value: (i * 7) % 11 }))
const log = (...a: any[]) => ((window as any).log ??= []).push(a)
export const Days = () => { const [d, setD] = useState<any[]>([]), [here, setHere] = useState(true), [css, setCss] = useState(''), [loc, setLoc] = useState<string | undefined>(); (window as any).S = { setD, setHere, setCss, setLoc, year }
  return <main className="p-6"><style>{css}</style>{here && <><GlassHeatmapDays aria-label="Runs" id="d1" data={d} locale={loc} className="max-w-2xl" onActiveChange={(x) => log('act', x)} />
  <GlassHeatmap aria-label="G" id="g1" className="mt-8 max-w-2xl" rows={d.length ? ['Monday', 'Tuesday'] : []} columns={d.length ? ['8 am', '9 am', '10 am', '11 am', 'Noon', '1 pm', '2 pm'] : []} data={[d.slice(0, 7).map((x) => x.value), d.slice(7, 14).map((x) => x.value)]} empty={<button>Load it</button>} />
  <div className="text-right italic tracking-widest" id="hero"><GlassHeatmap id="g2" aria-label="H" className="mt-8 max-w-2xl" rows={[]} columns={[]} data={[]} /><GlassHeatmap aria-label="I" id="g3" className="mt-8 max-w-2xl" rows={['Mon', 'Tue']} columns={['9:00', '10:00']} data={[[1, 2], [3, 4]]} /></div></>}</main> }
