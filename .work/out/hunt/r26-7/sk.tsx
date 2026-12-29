import { useState } from 'react'
import { GlassSankeyChart } from '@/components/liquid-glass/glass-sankey-chart'
import { GlassCard } from '@/components/liquid-glass/glass-card'
import { GlassTabs } from '@/components/liquid-glass/glass-tabs'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassSelect } from '@/components/liquid-glass/glass-select'
import Basic from '@/docs/demos/glass-sankey-chart-basic'
import Colors from '@/docs/demos/glass-sankey-chart-colors'

const eur = { style: 'currency', currency: 'EUR', maximumFractionDigits: 0 } as const
const years: Record<string, { from: string; to: string; value: number }[]> = {
  '2024': [
    { from: 'Solar', to: 'Grid', value: 620 }, { from: 'Wind', to: 'Grid', value: 910 }, { from: 'Gas', to: 'Power stations', value: 1400 },
    { from: 'Power stations', to: 'Grid', value: 720 }, { from: 'Power stations', to: 'Lost as heat', value: 680 },
    { from: 'Grid', to: 'Homes', value: 900 }, { from: 'Grid', to: 'Industry', value: 1050 }, { from: 'Grid', to: 'Lost as heat', value: 300 }, { from: 'Gas', to: 'Homes', value: 500 },
  ],
  '2025': [
    { from: 'Solar', to: 'Grid', value: 1220 }, { from: 'Wind', to: 'Grid', value: 1310 },
    { from: 'Grid', to: 'Homes', value: 1300 }, { from: 'Grid', to: 'Industry', value: 1130 }, { from: 'Grid', to: 'Lost as heat', value: 100 },
    { from: 'Grid', to: 'Batteries', value: 0 },
  ],
}
export const Energy = () => {
  const [y, set] = useState('2024')
  const [read, setRead] = useState<string | number | null>(null)
  return (
    <div className="mx-auto flex max-w-3xl flex-col gap-6">
      <header className="flex items-center justify-between"><h1 className="text-2xl font-bold">Energy report</h1><GlassButton size="sm">Share</GlassButton></header>
      <p>Where our power came from, and where it went. All numbers in gigawatt hours.</p>
      <GlassCard className="p-5">
        <div className="mb-4 flex items-center justify-between"><h2 className="font-semibold">Flows</h2>
          <GlassTabs aria-label="Year" size="sm" value={y} onValueChange={set} options={[{ value: '2024', label: '2024' }, { value: '2025', label: '2025' }]} /></div>
        <GlassSankeyChart aria-label="Energy" data={years[y]} height={320} nodes={[{ id: 'Solar', tone: 'orange' }, { id: 'Wind', tone: 'teal' }, { id: 'Gas', tone: 'neutral' }]} format={{ maximumFractionDigits: 0 }} active={read} onActiveChange={setRead} />
        <p id="read" className="mt-3 text-sm">Reading: {String(read)}</p>
      </GlassCard>
      <GlassSankeyChart aria-label="Money" data={[{ from: 'Salary', to: 'Budget', value: 3200 }, { from: 'Budget', to: 'Rent', value: 1400 }, { from: 'Budget', to: 'Food', value: 620 }]} format={eur} />
      <footer className="pb-10 text-sm">Source: the grid operator.</footer>
    </div>
  )
}
export const Usage = () => <div className="flex flex-col gap-8"><GlassSankeyChart
  aria-label="A month's money"
  data={[
    { from: 'Salary', to: 'Budget', value: 3200 },
    { from: 'Budget', to: 'Rent', value: 1400 },
    { from: 'Budget', to: 'Food', value: 620 },
  ]}
/><Basic /><Colors />
<div className="max-w-xl"><GlassSankeyChart aria-label="Changed" height={180} color="#c2185b" className="max-w-sm" amounts={false} data={[{ from: 'Shop', to: 'Paid', value: 12 }, { from: 'Web', to: 'Paid', value: 40 }, { from: 'Web', to: 'Returned', value: 6, tone: 'red' }]} /></div></div>
