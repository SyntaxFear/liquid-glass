import { useState } from 'react'
import { GlassFlowDiagram } from '@/components/liquid-glass/glass-flow-diagram'
import { GlassSankeyChart } from '@/components/liquid-glass/glass-sankey-chart'
const W: any = window
W.said ??= []
const order = [
    { from: 'Order', to: 'In stock?' },
    { from: 'In stock?', to: 'Pack', label: 'Yes' },
    { from: 'In stock?', to: 'Reorder', label: 'No' },
    { from: 'Reorder', to: 'In stock?' },
]
export const Flow = () => <GlassFlowDiagram aria-label="An order" data={order} />
const ship = [...order, { from: 'Pack', to: 'Paid?' }, { from: 'Paid?', to: 'Ship', label: 'Yes' }, { from: 'Paid?', to: 'Remind the customer', label: 'No' }, { from: 'Paid?', to: 'Ship', label: 'Invoice' }, { from: 'Remind the customer', to: 'Paid?', label: 'Again' }, { from: 'Ship', to: 'Done' }]
export function FlowAll() {
  const [active, set] = useState<string | null>(null)
  return <GlassFlowDiagram orientation="horizontal" className="max-w-3xl" aria-label="Ship" data={ship} active={active} onActiveChange={(a) => { W.said.push(a); set(a) }} stepLabel="Schritt" leadsToLabel="Führt zu" descriptionLabel="Text"
    nodes={[{ id: 'Order', label: 'Bestellung', description: 'It comes in by mail', icon: <svg data-ic="" viewBox="0 0 24 24"><circle r="8" cx="12" cy="12" /></svg>, tone: 'blue' }, { id: 'Pack', tone: 'green' }, { id: 'Ship', tone: 'red', description: 'By four', kind: 'choice' }, { id: 'Alone' }]} />
}
export const FlowNone = () => <GlassFlowDiagram data={[]} empty="Nichts da" />
export const Sankey = () => <GlassSankeyChart
  aria-label="A month's money"
  data={[
    { from: 'Salary', to: 'Budget', value: 3200 },
    { from: 'Budget', to: 'Rent', value: 1400 },
    { from: 'Budget', to: 'Food', value: 620 },
  ]}
/>
export function SankeyAll() {
  const [active, set] = useState<string | number | null>('b')
  const [k, more] = useState(1)
  W.more = more
  return <GlassSankeyChart aria-label="Energy" height={360} tone="green" format={{ style: 'currency', currency: 'EUR', maximumFractionDigits: 0 }} locale="de" inLabel="Rein" outLabel="Raus" ofSourceLabel="Anteil" fromLabel="Von" toLabel="Nach" valueLabel="Wert" active={active} onActiveChange={(a) => { W.said.push(a); set(a) }}
    nodes={[{ id: 'b', label: 'Haushalt', tone: 'violet' as any }, { id: 'rent', label: 'Miete', color: '#ff3b30' }]}
    data={[{ from: 'Lohn', to: 'b', value: 3200 * k }, { from: 'Rente', to: 'b', value: 800 }, { from: 'b', to: 'rent', value: 1400 }, { from: 'b', to: 'Essen', value: 620 }, { from: 'b', to: 'Essen', value: 100, tone: 'orange' }, { from: 'b', to: 'Unbekannt', value: null }, { from: 'Essen', to: 'b', value: 50 }, { from: 'Essen', to: 'Markt', value: 720 }]} />
}
export const SankeyNone = () => <GlassSankeyChart data={[{ from: 'a', to: 'b', value: null }]} />
