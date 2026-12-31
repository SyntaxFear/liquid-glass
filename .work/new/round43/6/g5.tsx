import { useRef, useState } from 'react'
import { GlassRadarChart } from '@/components/liquid-glass/glass-radar-chart'
import { GlassBrowserTabs, GlassBrowserTabsPanel, type GlassBrowserTab } from '@/components/liquid-glass/glass-browser-tabs'
import { GlassPanel } from '@/components/liquid-glass/glass-panel'
const W = window as any
const log = (...a: any[]) => (W.log ??= []).push(a)
type Row = { of: string; lisbon: number | null; porto: number | null; faro?: number | null }
const D: Row[] = [{ of: 'Quiet', lisbon: 8.4, porto: 6.9, faro: 3 }, { of: 'Kitchen and pans', lisbon: 7.1, porto: 8.8, faro: 9 }, { of: 'Beds', lisbon: 9.2, porto: 7.5, faro: 5 }, { of: 'Garden', lisbon: 6.3, porto: null, faro: 1 }, { of: 'Donaudampfschifffahrt', lisbon: 5, porto: 5, faro: 10 }]
const S = [{ key: 'lisbon', label: 'Lisbon' }, { key: 'porto', label: 'Porto' }] as const
export function Radar() { const [p, set] = useState<any>({}); W.set = (f: any) => set(typeof f === 'string' ? (0, eval)(`(${f})`) : f); W.D = D; const r = useRef<HTMLDivElement>(null); W.R = r
  return <div className="w-[600px] max-w-full p-4 text-black dark:text-white"><GlassRadarChart ref={r} id="c" data-x="1" aria-label="Marks" data={D} x="of" series={S as any} max={10} onActiveChange={(i) => log('act', i)} {...p} /></div> }
export const Radars = () => <div className="grid gap-8 p-4 text-black sm:grid-cols-3 dark:text-white">
  <GlassRadarChart aria-label="a" data={D} x="of" series={[...S, { key: 'faro', label: 'Faro', tone: 'orange' }] as any} max={10} defaultActive={1} />
  <GlassRadarChart aria-label="b" data={D} x={(r) => r.of.slice(0, 3)} series={[{ key: 'lisbon', color: '#7c3aed' }]} height={200} legend format={{ style: 'unit', unit: 'kilogram' }} defaultActive={2} />
  <GlassRadarChart aria-label="c" data={D.map((d) => ({ ...d, lisbon: (d.lisbon ?? 0) - 7 }))} x="of" series={[{ key: 'lisbon', label: 'Change', tone: 'red' }]} min={-4} max={4} legend={false} />
  <GlassRadarChart aria-label="d" data={[]} x="of" series={[{ key: 'lisbon' }] as any} empty={<b>None yet</b>} />
  <GlassRadarChart aria-label="e" data={D.slice(0, 3)} x="of" series={[{ key: 'porto', label: 'P' }]} max={1000000} format={(v) => `${v} pts`} className="max-w-48" />
  <GlassRadarChart aria-label="f" data={Array.from({ length: 30 }, (_, i) => ({ d: `D${i + 1}`, v: 5 + 4 * Math.sin(i) }))} x="d" series={[{ key: 'v' }]} />
</div>
const T: GlassBrowserTab[] = [{ value: 'trip', label: 'Trip to Lisbon' }, { value: 'map', label: 'Map', unsaved: true }, { value: 'pin', label: 'Pinned', pinned: true }, { value: 'load', label: 'Load', loading: true }, { value: 'keep', label: 'Keep', closable: false }, { value: 'ico', label: 'A very very long name of a page that is cut', icon: <svg viewBox="0 0 24 24" fill="currentColor"><circle cx="12" cy="12" r="9" /></svg> }]
export function Tabs() {
  const [tabs, setTabs] = useState(T), [tab, setTab] = useState<string | null>('trip'), [p, set] = useState<any>({}); const r = useRef<HTMLDivElement>(null)
  W.set = set; W.R = r; W.tab = setTab; W.tabs = setTabs
  return <div className="p-6 text-black dark:text-white"><GlassBrowserTabs ref={r} id="b" data-x="1" title="T" aria-label="Open pages" items={tabs} onItemsChange={(t) => { log('items', t.map((x) => x.value).join()); setTabs(t) }} value={tab} onValueChange={(v) => { log('value', v); setTab(v) }} onClose={(i) => { log('close', i.value); return W.keep ? Promise.resolve(false) : undefined }} onAdd={() => { log('add'); const value = 'n' + tabs.length; setTabs((a) => [...a, { value, label: 'Untitled' }]); setTab(value) }} {...p}>
    {tabs.map((t) => <GlassBrowserTabsPanel key={t.value} value={t.value} id={'p-' + t.value} className="mt-4 p-2" keepMounted={t.value === 'map'} data-y="2"><input aria-label={t.label} /></GlassBrowserTabsPanel>)}</GlassBrowserTabs></div>
}
export function Own() { return <div className="p-6 text-black dark:text-white"><GlassBrowserTabs id="o" aria-label="Own" defaultItems={T} defaultValue="map" onItemsChange={(t) => log('items', t.map((x) => x.value).join())} onValueChange={(v) => log('value', v)}>{T.map((t) => <GlassBrowserTabsPanel key={t.value} value={t.value}>{t.label}</GlassBrowserTabsPanel>)}</GlassBrowserTabs>
  <div className="mt-6"><GlassBrowserTabs id="nul" aria-label="Null" defaultItems={T.slice(0, 2)} defaultValue={null} sortable={false} onValueChange={(v) => log('nul', v)} /></div></div> }
export const Looks = () => <div className="grid gap-6 bg-sky-200 p-4 text-black dark:bg-sky-950 dark:text-white">
  <GlassBrowserTabs aria-label="1" size="sm" defaultItems={T} onAdd={() => {}} />
  <GlassBrowserTabs aria-label="2" size="lg" surface="liquid" defaultItems={T.slice(0, 3)} className="w-96" onAdd={() => {}} />
  <GlassPanel className="p-4"><GlassBrowserTabs aria-label="3" variant="plain" defaultItems={T} defaultValue="ico" /></GlassPanel>
  <GlassBrowserTabs aria-label="4" surface="frosted" tempo="quick" defaultItems={T.slice(2, 3)} />
  <GlassBrowserTabs aria-label="5" defaultItems={[]} onAdd={() => {}} />
</div>
