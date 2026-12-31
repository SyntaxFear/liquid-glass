import { useState } from 'react'
import { GlassField, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { GlassMonthPicker } from '@/components/liquid-glass/glass-month-picker'
const F = ({ l, v }: { l: string; v: string }) => { const [m, set] = useState<string | null>(v); return <GlassField><GlassFieldLabel>{l}</GlassFieldLabel><GlassMonthPicker className="w-full" value={m} onValueChange={set} today="2026-12-31" /></GlassField> }
/** Two side by side on a phone, and one of its own width. */
export function Two() { return <div className="flex flex-col gap-4 p-4"><div className="grid grid-cols-2 gap-3"><F l="From" v="2025-10" /><F l="To" v="2026-09" /></div><GlassMonthPicker aria-label="Alone" defaultValue="2026-09" /><GlassMonthPicker aria-label="None" /><div className="flex"><GlassMonthPicker className="w-fit" aria-label="Fit" defaultValue="2026-09" /></div></div> }
