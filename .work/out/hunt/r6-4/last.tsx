import { useState } from 'react'
import { GlassEventCalendar } from '@/components/liquid-glass/glass-event-calendar'
import { GlassLineChart } from '@/components/liquid-glass/glass-chart'
import { GlassInput } from '@/components/liquid-glass/glass-input'
const ev: any = [{ value: 'b', label: 'Stand-up', start: '2026-10-26T09:00' }]
const m = ['A', 'B', 'C'].map((d, i) => ({ d, a: 1200000 + i * 1e5, b: 12 + i }))
const Clear = () => { const [v, set] = useState('abc'); return <div><GlassInput aria-label="F" clearLabel="Clear" value={v} onChange={(e: any) => set(e.target.value)} /><p>{v}</p></div> }
export default { ro: () => <GlassEventCalendar readOnly defaultEvents={ev} defaultDate="2026-10-26" weekStartsOn={1} locale="en-US" className="h-96 w-full" />, ch: () => <div className="w-full"><GlassLineChart aria-label="c" data={m} x="d" height={220} series={[{ key: 'a', label: 'Money' }, { key: 'b', label: 'Users' }]} /></div>, clear: Clear }
