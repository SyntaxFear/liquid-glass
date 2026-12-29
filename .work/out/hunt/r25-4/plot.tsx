import { useEffect, useState } from 'react'
import { GlassScatterPlot } from '@/components/liquid-glass/glass-scatter-plot'
import { GlassFlowDiagram } from '@/components/liquid-glass/glass-flow-diagram'
import { GlassSelect } from '@/components/liquid-glass/glass-select'
import { GlassChip, GlassChipGroup } from '@/components/liquid-glass/glass-chip'
import { Spots, InDialog, InSheet, Corner } from './kit'
const T: any = { de: ['Entfernung zum Hauptbahnhof', 'Übernachtungspreis', ['Unmittelbar am Wasser', 'Innenstadtlage', 'Naturschutzgebiet'], 'Ferienwohnung Schwarzwaldblick'], ka: ['მანძილი რკინიგზის სადგურამდე', 'ღამის ღირებულება', ['წყალთან ახლოს', 'ქალაქის ცენტრში', 'მთისწინეთში'], 'საოჯახო სასტუმრო მთაწმინდა'], ar: ['المسافة إلى المحطة', 'سعر الليلة', ['على الماء', 'في المدينة', 'في التلال'], 'بيت الضيافة'] }
const t = () => T[document.documentElement.lang] ?? T.de
const S = ({ cls }: { cls: string }) => { const w = t(); const data = Array.from({ length: 24 }, (_, i) => ({ km: 0.3 + 9 * ((i * 0.618) % 1), eur: 1200 - 90 * ((i * 0.618) % 1) * 9 + 200 * Math.sin(i), g: w[2][i % 3], n: `${w[3]} ${i}` })); return <GlassScatterPlot aria-label="p" className={cls} data={data} x="km" y="eur" label="n" group="g" xLabel={w[0]} yLabel={w[1]} xFormat={{ style: 'unit', unit: 'kilometer' }} format={{ style: 'currency', currency: 'EUR' }} /> }
const mk = (cls: string, id: string) => <S key={id} cls={cls} />
export const Sp = () => <Spots make={mk} />
export const Dl = () => <InDialog make={mk} />
export const Sh = () => <InSheet make={mk} />
export const Co = () => <Corner make={(c, i) => <div className="w-80">{mk('w-full', i)}</div>} />
// Measurements that stream in (a window of thirty), a field chosen for each axis, one group switched off.
export const Prog = () => {
  const [rows, set] = useState(() => Array.from({ length: 30 }, (_, i) => ({ id: i, load: (i * 7) % 60, ms: 20 + ((i * 13) % 90), err: (i % 5) - 1, host: i % 2 ? 'east' : 'west' })))
  const [y, setY] = useState<'ms' | 'err'>('ms'); const [off, setOff] = useState<string[]>([])
  useEffect(() => { const id = setInterval(() => set((r) => [...r.slice(1), { id: r[29].id + 1, load: (r[29].id * 11) % 60, ms: 20 + ((r[29].id * 17) % 300), err: (r[29].id % 7) - 2, host: r[29].id % 2 ? 'west' : 'east' }]), 300); return () => clearInterval(id) }, [])
  return <main className="max-w-lg p-4"><GlassChipGroup aria-label="h">{['east', 'west'].map((h) => <GlassChip key={h} pressed={!off.includes(h)} onPressedChange={(on) => setOff((o) => on ? o.filter((x) => x !== h) : [...o, h])}>{h}</GlassChip>)}</GlassChipGroup><button onClick={() => setY(y === 'ms' ? 'err' : 'ms')}>axis</button>
    <GlassScatterPlot aria-label="Load" data={rows.filter((r) => !off.includes(r.host))} groups={[{ key: 'east' }, { key: 'west' }]} x="load" xLabel="Load" y={y} yLabel={y} label={(r) => `#${r.id}`} group="host" /></main>
}
