import { useEffect, useState } from 'react'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassCard } from '@/components/liquid-glass/glass-card'
import { GlassPanel } from '@/components/liquid-glass/glass-panel'
import { GlassRadarChart } from '@/components/liquid-glass/glass-radar-chart'
import { GlassSankeyChart } from '@/components/liquid-glass/glass-sankey-chart'
const w = window as any
const G = [{ background: 'linear-gradient(120deg,#ff8a5c,#ffd36e 22%,#57c9a5 44%,#3b7dff 66%)' }, { background: 'linear-gradient(120deg,#111,#345)' }, {}, { background: '#ffcc00' }, { backgroundColor: '#2255cc' }] as any[]
const marks = [{ of: 'Quiet', a: 8 }, { of: 'Kitchen', a: 4 }, { of: 'Beds', a: 9 }]
export const S = () => { const [i, set] = useState(+(new URLSearchParams(location.hash.slice(1)).get('i') ?? 0)); useEffect(() => { w.go = set }, [])
  return <div className="flex flex-wrap items-start gap-4 p-6" style={{ ...G[i], minHeight: 600 }}><GlassButton>Press</GlassButton><GlassCard className="w-40 p-4">Card</GlassCard><GlassPanel className="w-40 p-4">Panel</GlassPanel><GlassRadarChart className="w-72" aria-label="M" data={marks} x="of" series={[{ key: 'a' }]} active={1} /><GlassSankeyChart className="w-80" aria-label="F" data={[{ from: 'a', to: 'b', value: 3 }, { from: 'a', to: 'c', value: 2 }]} active="b" /></div> }
