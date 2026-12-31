import { useState } from 'react'
import { GlassCandlestickChart } from '@/components/liquid-glass/glass-candlestick-chart'
import Basic from '@/docs/demos/glass-candlestick-chart-basic'
import Range from '@/docs/demos/glass-candlestick-chart-range'
const W = window as any
const days = [
  { day: '2026-10-01', open: 212, high: 218, low: 209, close: 216 }, { day: '2026-10-02', open: 216, high: 217, low: 204, close: 206 }, { day: '2026-10-05', open: null, high: 9, low: 1, close: 211 },
  { day: '2026-10-06', open: 206, high: null, low: null, close: 206 }, { day: '2026-10-07', open: 206, high: 1300, low: 205, close: 1211.5 },
]
export function Ends() {
  const [{ k, ...o }, set] = useState<any>({}); W.set = set
  return <div style={{ width: o.w ?? 600 }}><GlassCandlestickChart key={k} aria-label="Coffee" data={days} x="day" format={{ style: 'currency', currency: 'USD' }} onActiveChange={(i: any) => (W.act ??= []).push(i)} {...o} /></div>
}
export const Demos = () => <div className="grid gap-10"><Basic /><Range /></div>
