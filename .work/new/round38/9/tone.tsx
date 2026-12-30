import { useState } from 'react'
import * as C from '@/components/liquid-glass/glass-chart'
import { GlassFunnelChart } from '@/components/liquid-glass/glass-funnel-chart'
import { GlassCandlestickChart } from '@/components/liquid-glass/glass-candlestick-chart'
import { GlassOrgChart } from '@/components/liquid-glass/glass-org-chart'
import { GlassRadarChart } from '@/components/liquid-glass/glass-radar-chart'
import { GlassScatterPlot } from '@/components/liquid-glass/glass-scatter-plot'
const { GlassBarChart, GlassLineChart, GlassAreaChart } = C as any
const init = () => JSON.parse(new URLSearchParams(location.search).get('d')!.split('/').slice(2).join('/') || '{}')
const of = (draw: (s: any) => any) => () => { const [s, set] = useState<any>(init); (window as any).put = (p: any) => set((w: any) => ({ ...w, ...p })); return <div style={{ width: 420 }}>{draw(s)}</div> }
const rows = [{ d: 'Mon', a: 4, open: 4, high: 9, low: 2, close: 8 }, { d: 'Tue', a: 9, open: 8, high: 9, low: 3, close: 4 }, { d: 'Wed', a: 6, open: 4, high: 8, low: 3, close: 6 }]
const one = (tone: any) => [{ key: 'a', label: 'Lake', tone }]
export const Bars = of((s) => <GlassBarChart aria-label="Bars" data={rows} x="d" series={one(s.tone)} active={1} />)
export const Line = of((s) => <GlassLineChart aria-label="Line" data={rows} x="d" series={one(s.tone)} active={1} />)
export const Area = of((s) => <GlassAreaChart aria-label="Area" data={rows} x="d" series={one(s.tone)} active={1} />)
export const Radar = of((s) => <GlassRadarChart aria-label="Radar" data={rows} x="d" series={one(s.tone)} active={1} />)
export const Funnel = of((s) => <GlassFunnelChart aria-label="Funnel" data={[{ label: 'Seen', value: 90 }, { label: 'Read', value: 50 }, { label: 'Paid', value: 20 }]} tone={s.tone} active={1} />)
export const Candle = of((s) => <GlassCandlestickChart aria-label="Candle" data={rows as any} x="d" downTone={s.tone} upTone={s.tone} active={1} />)
export const Org = of((s) => <GlassOrgChart aria-label="Org" items={[{ value: 'a', label: 'Ana', children: [{ value: 'b', label: s.tone ? 'Omar' : 'Mateo', src: undefined }] }] as any} value="b" />)
export const Plot = of((s) => <GlassScatterPlot aria-label="Plot" data={rows} x="a" y="open" tone={s.tone} active={1} />)
