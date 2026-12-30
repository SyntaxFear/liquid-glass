import { useState } from 'react'
import { P } from './parts'
import { GlassWorldClock } from '@/components/liquid-glass/glass-world-clock'
export const World = () => { const [c, set] = useState([{ timeZone: 'America/New_York' }, { timeZone: 'Asia/Tokyo' }, { timeZone: 'Asia/Kolkata' }]); return <main className="w-[340px] p-4"><GlassWorldClock cities={c} onRemove={(x) => set((a) => a.filter((y) => y !== x))} /></main> }
