import { useEffect, useState } from 'react'
import { GlassHeatmap } from '@/components/liquid-glass/glass-heatmap'
import { GlassLineChart } from '@/components/liquid-glass/glass-chart'
const w = window as any
const data = [3, 8, 5, 9, 12, 7].map((v, i) => ({ month: 'M' + i, sold: v }))
export const Two = () => { const [s, set] = useState<any>(() => w.S ?? { fade: true }); useEffect(() => { w.S = s; w.put = (x: any) => set((a: any) => (w.S = { ...a, ...x })) }, [s])
  return <main className="p-10"><style>{'@keyframes come { from { opacity: 0; transform: translateX(120px) } }'}</style><div className="flex w-[640px] flex-col gap-10 rounded-3xl p-4" style={{ animation: s.fade ? 'come 600ms ease-out both' : undefined }}>
    <GlassHeatmap aria-label="h" rows={['a', 'b', 'c']} columns={['1', '2', '3', '4', '5']} data={[[1, 5, 9, 3, 2], [4, 9, 2, 7, 7], [9, 1, 4, 5, 6]]} defaultActive={{ row: 1, column: 4 }} />
    <GlassLineChart aria-label="l" data={data} x="month" series={[{ key: 'sold', name: 'Sold' }] as any} defaultActive={5} /></div></main> }
