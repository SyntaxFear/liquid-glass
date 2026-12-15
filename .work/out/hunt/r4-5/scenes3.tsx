import { useState } from 'react'
import { GlassDateReel } from '@/components/liquid-glass/glass-date-reel'
const One = ({ id, ...p }: any) => { const [v, s] = useState<any>(p.mode === 'time' ? '09:00' : '2026-05-05T09:00'); return <div data-r={id}><GlassDateReel aria-label={id} value={v} onValueChange={s} intro={false} {...p} /><output>{v}</output></div> }
export const reels = () => <div className="flex flex-col gap-4"><One id="s1" locale="en-US" /><One id="s5" locale="en-US" minuteStep={5} /><One id="s15" locale="en-US" minuteStep={15} mode="time" /><One id="h24" locale="tr" minuteStep={5} mode="time" /></div>
