import { useState } from 'react'
import { GlassOnboardingChecklist } from '@/components/liquid-glass/glass-onboarding-checklist'
import { GlassSoftButton } from '@/components/liquid-glass/glass-soft-button'
import { GlassAddressInput } from '@/components/liquid-glass/glass-address-input'
import { GlassTimeZonePicker } from '@/components/liquid-glass/glass-time-zone-picker'
import { GlassFunnelChart } from '@/components/liquid-glass/glass-funnel-chart'
import { GlassNotificationCenter } from '@/components/liquid-glass/glass-notification-center'
import { GlassTreeTable } from '@/components/liquid-glass/glass-tree-table'
const w = (typeof window === 'undefined' ? {} : window) as any
const ALL = ['account', 'home', 'friends', 'trip'].map((value) => ({ value, label: `Step ${value}`, description: `About ${value}`, action: <GlassSoftButton>Do {value}</GlassSoftButton> }))
export function Check() {
  const [value, setValue] = useState<string[]>(['account']); const [n, setN] = useState(3)
  Object.assign(w, { value: setValue, steps: setN })
  return <main className="p-6"><GlassOnboardingChecklist title="Begin" value={value} onValueChange={setValue} steps={ALL.slice(0, n)} /></main>
}
export function Address() {
  const [value, setValue] = useState<any>({ country: 'US' })
  w.address = setValue; w.now = value
  return <main className="p-6"><GlassAddressInput aria-label="Address" value={value} onValueChange={setValue} loadOptions={async (q, _s, c) => { await new Promise((r) => setTimeout(r, 150)); return [1, 2].map((i) => ({ value: `${q}${i}`, label: `${q} ${i}`, description: String(c), address: { line1: `${q} ${i}`, city: 'Town', region: 'CA', postalCode: '1000' + i } })) }} /></main>
}
export function Zone() {
  const [p, setP] = useState<any>({ value: 'Europe/Paris' })
  w.zone = (o: any) => setP((x: any) => ({ ...x, ...o })); w.now = p.value
  return <main className="p-6"><GlassTimeZonePicker aria-label="Zone" {...p} onValueChange={(value) => w.zone({ value })} className="w-80" /></main>
}
export function Funnel() {
  const [values, set] = useState([100, 60, 20]); w.values = set
  return <main className="p-6" style={{ width: 460 }}><GlassFunnelChart aria-label="Steps" data={values.map((value, i) => ({ label: 'Step ' + (i + 1), value }))} onActiveChange={(a) => (w.told ??= []).push(a)} /></main>
}
const news = (ids: string[]) => ids.map((id) => ({ id, group: id[0] === 'm' ? 'Mail' : 'Days', title: 'News ' + id, time: 1e12 }))
export function News() {
  const [items, set] = useState<any>(news(['m1', 'm2', 'd1'])); w.news = (ids: string[]) => set(news(ids))
  return <main className="p-6"><GlassNotificationCenter items={items} onItemsChange={set} /></main>
}
export function Tree() {
  const [data, set] = useState<any>([{ id: 'a', name: 'A', children: [] }, { id: 'b', name: 'B' }]); w.tree = set
  return <main className="p-6"><GlassTreeTable aria-label="Tree" selectable data={data} columns={[{ accessor: 'name', header: 'Name' }] as any} loadChildren={() => new Promise((r) => (w.loaded = r))} onSelectedChange={(s) => (w.sel = s)} /></main>
}
