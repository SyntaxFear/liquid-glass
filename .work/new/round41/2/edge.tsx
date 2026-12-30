import { GlassChart, GlassDonutChart } from '@/components/liquid-glass/glass-chart'
import { GlassCandlestickChart } from '@/components/liquid-glass/glass-candlestick-chart'
import { GlassWordCloud } from '@/components/liquid-glass/glass-word-cloud'
const c = [{ day: '2026-10-01', open: 212, high: 218, low: 209, close: 216 }, { day: '2026-10-02', open: 216, high: 217, low: 204, close: 206 }]
export const Candle = () => <div className="-mx-4"><GlassCandlestickChart aria-label="C" data={c} x="day" /></div>
export const Cloud = () => <div className="-mx-4"><GlassWordCloud aria-label="W" data={[{ label: 'quiet', value: 4 }, { label: 'garden', value: 3 }]} /></div>
export const Line = () => <div className="-mx-4"><GlassChart aria-label="L" x="day" data={c} series={[{ key: 'open' }] as any} /></div>
export const Clip = () => <div className="-mx-4 h-60 overflow-x-auto" data-clip=""><GlassCandlestickChart aria-label="C" data={c} x="day" /></div>
void GlassDonutChart
