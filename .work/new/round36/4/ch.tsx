import { useState } from 'react'
import { log } from './parts'
import { GlassSankeyChart } from '@/components/liquid-glass/glass-sankey-chart'
import { GlassWordCloud } from '@/components/liquid-glass/glass-word-cloud'
import { GlassFlowDiagram } from '@/components/liquid-glass/glass-flow-diagram'
import { GlassFunnelChart } from '@/components/liquid-glass/glass-funnel-chart'
const w = window as any
const D: any = {
  sankey: { none: [], one: [{ from: 'A', to: 'B', value: 5 }], many: [{ from: 'Salary', to: 'Budget', value: 3200 }, { from: 'Flat', to: 'Budget', value: 900 }, { from: 'Budget', to: 'Home', value: 1750 }, { from: 'Budget', to: 'Food', value: 780 }], less: [{ from: 'Salary', to: 'Budget', value: 3200 }, { from: 'Budget', to: 'Home', value: 1750 }] },
  cloud: { none: [], one: [{ label: 'rain', value: 4 }], many: ['breakfast', 'quiet', 'garden', 'view', 'kind', 'ruhige Frühstücksterrasse', '朝ごはん', 'إفطار'].map((label, i) => ({ label, value: 42 - 4 * i })), less: ['breakfast', 'garden'].map((label, i) => ({ label, value: 42 - 9 * i })) },
  flow: { none: [], one: [{ from: 'A', to: 'B' }], many: [{ from: 'ask', to: 'free' }, { from: 'free', to: 'offer', label: 'Yes' }, { from: 'free', to: 'other', label: 'No' }, { from: 'other', to: 'free', label: 'Again' }], less: [{ from: 'ask', to: 'free' }] },
  funnel: { none: [], one: [{ label: 'Invited', value: 860 }], many: [{ label: 'Invited', value: 860 }, { label: 'Opened', value: 512 }, { label: 'Answered', value: 148 }, { label: 'Came', value: 131 }], less: [{ label: 'Invited', value: 860 }, { label: 'Opened', value: 400 }] },
}
const C: any = { sankey: GlassSankeyChart, cloud: GlassWordCloud, flow: GlassFlowDiagram, funnel: GlassFunnelChart }
export function Chart() {
  const k = new URLSearchParams(location.search).get('k')!, X = C[k]
  const [s, set] = useState('many'); const [on, show] = useState(true); const [n, key] = useState(0); w.set = set; w.show = show; w.key = key; w.data = D[k]
  const props = k === 'flow' ? { nodes: [{ id: 'free', description: 'The calendar knows' }, { id: 'ask', description: 'By phone' }] } : {}
  return <div className="flex flex-col gap-10">{on && <X key={n} aria-label="One" data={D[k][s]} onActiveChange={log('one')} {...props} />}<X aria-label="Two" data={D[k].many} onActiveChange={log('two')} {...props} /></div>
}
export function Cloudy() { const c = new URLSearchParams(location.search).get('c')!; return <div className={c} style={{ width: 420 }}><GlassWordCloud data={'breakfast quiet garden view kind;open windows;lighthouse terrace fjord staff coffee off'.split(/[ ;]/).map((label, i) => ({ label, value: 40 - i * 2 }))} /></div> }
