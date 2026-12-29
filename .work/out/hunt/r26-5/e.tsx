import { useRef, useState } from 'react'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import { GlassListbox } from '@/components/liquid-glass/glass-listbox'
import { GlassMap, type GlassMapHandle, type GlassMapView } from '@/components/liquid-glass/glass-map'
import { GlassPanel } from '@/components/liquid-glass/glass-panel'
import { GlassTabs } from '@/components/liquid-glass/glass-tabs'
import { GlassTreemap } from '@/components/liquid-glass/glass-treemap'
const shops = [
  { id: 'old', label: 'Old Town', lat: 41.6934, lng: 44.8015, detail: 'Open until 20:00' }, { id: 'station', label: 'Main Station', lat: 41.7215, lng: 44.7985, detail: 'Open day and night' },
  { id: 'vake', label: 'Vake Park', lat: 41.7095, lng: 44.7511, detail: 'Open until 22:00' }, { id: 'lake', label: 'Turtle Lake', lat: 41.7003, lng: 44.7545, detail: 'Weekends' }, { id: 'air', label: 'Airport', lat: 41.6692, lng: 44.9547, detail: 'Arrivals hall' }, { id: 'bat', label: 'Batumi', lat: 41.6461, lng: 41.6405, detail: 'By the sea' },
]
const tile = ({ z, x, y, dark }: any) => `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="256" height="256"><rect width="256" height="256" fill="${(x + y) % 2 ? (dark ? '#26282c' : '#f3f1ec') : dark ? '#22352a' : '#cfe6c3'}"/><path d="M0 90L256 150M100 0L160 256" stroke="${dark ? '#4a4e57' : '#fbd98a'}" stroke-width="9"/><text x="8" y="20" font-size="11" fill="#888">${z}/${x}/${y}</text></svg>`)}`
export const Finder = () => {
  const [q, set] = useState(''), [at, choose] = useState<string | null>(null), map = useRef<GlassMapHandle>(null), [n, book] = useState('')
  const [saved] = useState<GlassMapView | undefined>(() => JSON.parse(localStorage.getItem('view') ?? 'null') ?? undefined)
  const found = shops.filter((s) => s.label.toLowerCase().includes(q.toLowerCase()))
  return (
    <div className="mx-auto flex max-w-4xl flex-col gap-4"><h1 className="text-2xl font-semibold">Our shops</h1><GlassInput aria-label="Search shops" placeholder="Search" value={q} onChange={(e: any) => set(e.target.value)} className="max-w-xs" />
      <div className="flex flex-col gap-4 sm:flex-row"><GlassListbox aria-label="Shops" options={found.map((s) => ({ value: s.id, label: s.label }))} value={at ?? ''} onValueChange={choose} className="w-full sm:w-56" />
        <GlassMap ref={map} aria-label="Our shops" tiles={tile} attribution={<a href="#c">© Example</a>} defaultValue={saved} onValueCommit={(v) => localStorage.setItem('view', JSON.stringify(v))} places={found.map((s) => ({ ...s, detail: <div>{s.detail}<br /><GlassButton size="sm" onClick={() => book(s.id)}>Collect here</GlassButton></div> }))} selected={at} onSelectedChange={choose} className="h-96 sm:flex-1" /></div>
      <GlassButton onClick={() => map.current?.fit()}>Show all</GlassButton><output data-book="">{n}</output><output data-at="">{at}</output><p>After the map.</p>{Array.from({ length: 14 }, (_, i) => <p key={i}>Text {i}</p>)}</div>
  )
}
const year = { 2025: [{ label: 'Personalkosten', children: [{ label: 'Gehälter', value: 412000 }, { label: 'Sozialversicherungsbeiträge', value: 88200 }, { label: 'Weiterbildung', value: 9400 }] }, { label: 'Betrieb', children: [{ label: 'Miete', value: 96000 }, { label: 'Strom', value: 14300 }, { label: 'Instandhaltung', value: 22100 }] }, { label: 'Werbung', value: 41000 }], 2026: [{ label: 'Personalkosten', children: [{ label: 'Gehälter', value: 470000 }, { label: 'Sozialversicherungsbeiträge', value: 97200 }] }, { label: 'Betrieb', children: [{ label: 'Miete', value: 101000 }, { label: 'Strom', value: 9300 }] }, { label: 'Werbung', value: 12000 }] }
export const Budget = () => {
  const [y, set] = useState<'2025' | '2026'>('2025')
  return <div className="mx-auto flex max-w-3xl flex-col gap-4"><h1 className="text-2xl font-semibold">Haushalt</h1><GlassTabs aria-label="Jahr" value={y} onValueChange={(v: any) => set(v)} options={[{ value: '2025', label: '2025' }, { value: '2026', label: '2026' }]} /><GlassPanel className="p-4"><GlassTreemap aria-label="Ausgaben" data={year[y]} valueLabel="Ausgaben" ofAllLabel="Von allem" ofGroupLabel="Der Gruppe" format={{ style: 'currency', currency: 'EUR', maximumFractionDigits: 0 }} /></GlassPanel>{Array.from({ length: 14 }, (_, i) => <p key={i}>Text {i}</p>)}</div>
}
