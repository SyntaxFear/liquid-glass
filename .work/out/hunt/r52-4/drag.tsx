import { useEffect, useRef, useState } from 'react'
import { GlassBentoGrid, GlassBentoTile } from '@/components/liquid-glass/glass-bento-grid'
import { GlassDock, GlassDockItem, GlassDockSeparator } from '@/components/liquid-glass/glass-dock'
import { GlassOnboardingChecklist } from '@/components/liquid-glass/glass-onboarding-checklist'
import { GlassMap, type GlassMapHandle } from '@/components/liquid-glass/glass-map'
import { GlassTicket } from '@/components/liquid-glass/glass-ticket'
import { GlassCoupon } from '@/components/liquid-glass/glass-coupon'
import { GlassProductCard } from '@/components/liquid-glass/glass-product-card'
import { GlassBattery } from '@/components/liquid-glass/glass-battery'
import { GlassGauge } from '@/components/liquid-glass/glass-gauge'
import { GlassWordCloud } from '@/components/liquid-glass/glass-word-cloud'
import { GlassHeatmap } from '@/components/liquid-glass/glass-heatmap'
import { GlassVirtualList } from '@/components/liquid-glass/glass-virtual-list'
import { GlassDurationPicker } from '@/components/liquid-glass/glass-duration-picker'
import { GlassTransferList } from '@/components/liquid-glass/glass-transfer-list'
import { GlassBrowserTabs, GlassBrowserTabsPanel, type GlassBrowserTab } from '@/components/liquid-glass/glass-browser-tabs'
import { GlassItem } from '@/components/liquid-glass/glass-item'
import { GlassButtonGroupItem } from '@/components/liquid-glass/glass-button-group'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassSoftButton } from '@/components/liquid-glass/glass-soft-button'
import { GlassDialog, GlassDialogClose, GlassDialogContent, GlassDialogFooter, GlassDialogTitle } from '@/components/liquid-glass/glass-dialog'
import { GlassSheet, GlassSheetBody, GlassSheetContent, GlassSheetTitle } from '@/components/liquid-glass/glass-sheet'
import { GlassToaster, toast } from '@/components/liquid-glass/glass-toast'
const wait = (ms: number) => new Promise((r) => setTimeout(r, ms))
const MIN = 60_000
const G = (d: string) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}><path d={d} /></svg>
const APPS = [{ id: 'map', label: 'Map', color: '#1e6ef4', icon: G('M4 6l5-2 6 2 5-2v14l-5 2-6-2-5 2z') }, { id: 'charge', label: 'Charging', color: '#2f7d5f', icon: G('M13 3L5 14h6l-1 7 8-11h-6z') }, { id: 'park', label: 'Parking', color: '#b45309', icon: G('M8 20V4h5a4 4 0 0 1 0 9H8') }, { id: 'shop', label: 'Snacks', color: '#be185d', icon: G('M4 8h16l-2 12H6z') }, { id: 'web', label: 'Pages', color: '#52525b', icon: G('M4 5h16v14H4zM4 9h16') }, { id: 'music', label: 'Words', color: '#7c3aed', icon: G('M4 12h16M12 4v16') }]
const STOPS = Array.from({ length: 24 }, (_, i) => ({ id: 'c' + i, label: `Charger ${i + 1}`, lat: 41.69 + (i % 6) * 0.012, lng: 44.76 + Math.floor(i / 6) * 0.02, detail: `${50 + (i % 4) * 50} kW`, free: i % 3 }))
export function App() {
  const [shown, setShown] = useState(['map', 'charge', 'park', 'shop', 'web']), [setup, setSetup] = useState(false), [app, setApp] = useState<string | null>(null), [done, setDone] = useState<string[]>([]), [corner, setCorner] = useState(true)
  const [charge, setCharge] = useState<number | null>(34), [on, setOn] = useState(false), [speed, setSpeed] = useState(0), [stop, setStop] = useState<string | null>(null), [route, setRoute] = useState(false)
  const [until, setUntil] = useState<number | null>(null), [paid, setPaid] = useState<any>(null), [off, setOff] = useState(false), [tabs, setTabs] = useState<GlassBrowserTab[]>([1, 2, 3, 4, 5, 6].map((n) => ({ value: 'p' + n, label: `Page number ${n}`, closable: n !== 1 })))
  const map = useRef<GlassMapHandle>(null)
  useEffect(() => { const t = setInterval(() => { setSpeed((s) => (on ? 0 : (s + 23) % 140)); if (on) setCharge((c) => Math.min(100, (c ?? 0) + 3)) }, 1000); return () => clearInterval(t) }, [on])
  useEffect(() => { if (shown.length > 5) setDone((d) => [...new Set([...d, 'apps'])]) }, [shown])
  const at = STOPS.find((s) => s.id === stop)
  ;(window as any).st = { shown, app, stop, route, on, until, off, tabs: tabs.map((t) => t.value).join(), done }
  const tiles = (
    <GlassBentoGrid variant="glass" columns={4} rowHeight={150}>
      <GlassBentoTile title="Speed"><GlassGauge size="lg" className="mx-auto" value={speed} max={160} label="km/h" target={90} zones={[{ from: 0, label: 'Fine', tone: 'blue' }, { from: 90, label: 'Too fast', tone: 'red' }]} /></GlassBentoTile>
      <GlassBentoTile title="Battery"><GlassBattery className="mx-auto" size="lg" value={charge} charging={on} label={on ? 'Charging' : 'Driving'} /></GlassBentoTile>
      <GlassBentoTile across={2} title="Busy hours at the chargers"><GlassHeatmap aria-label="Busy hours" rows={['Today', 'Tomorrow']} columns={['8', '10', '12', '14', '16', '18', '20']} data={[[2, 5, 9, 4, 8, 12, 3], [1, 4, 8, 8, 3, 7, 2]]} /></GlassBentoTile>
    </GlassBentoGrid>)
  return (
    <div className="relative isolate min-h-dvh overflow-clip bg-[#8ecae6] pb-28 text-[#0b2b3a] dark:bg-[#12384a] dark:text-white"><GlassToaster side="top" />
      <div aria-hidden className="absolute -bottom-24 -left-16 -z-10 size-[30rem] rounded-full bg-[#219ebc]" /><div aria-hidden className="absolute -right-10 top-32 -z-10 size-96 rounded-full bg-[#ffb703] dark:bg-[#b67d00]" />
      <main className="mx-auto grid max-w-5xl grid-cols-1 gap-6 p-4">
        <div className="flex items-center gap-3"><h1 className="flex-1 text-xl font-semibold">Good morning</h1><GlassBattery value={charge} charging={on} aria-label="Car" size="md" /><GlassButton onClick={() => setSetup(true)}>Dock</GlassButton></div>
        {tiles}
        {corner && <GlassOnboardingChecklist variant="glass" readOnly className="w-full max-w-sm" title="Your new car" doneTitle="All set" value={done} onDismiss={() => setCorner(false)} steps={[{ value: 'charge', label: 'Charge it once', description: 'Find a charger on the map.', action: <GlassSoftButton onClick={() => setApp('map')}>Open the map</GlassSoftButton> }, { value: 'apps', label: 'Put Words in the dock', description: 'Six fit in it.', action: <GlassSoftButton onClick={() => setSetup(true)}>Choose</GlassSoftButton> }, { value: 'park', label: 'Pay for parking', description: 'From the dock.' }]} />}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">{paid && <GlassTicket variant="glass" title="Parking" description="Old Town, level 2" details={[{ label: 'For', value: `${paid.ms / MIN} min` }, { label: 'Place', value: 'B 14' }]} number={`P-${paid.ms / MIN}`} code="https://p.example/1" status={paid.status}><GlassSoftButton onClick={() => setPaid({ ...paid, status: 'expired' })}>End it</GlassSoftButton></GlassTicket>}
          {shown.includes('shop') && <GlassProductCard variant="glass" className="max-w-64" title="Coffee and a bun" media={<div className="bg-[#cfe3d6]" />} price={off ? 3.2 : 4} originalPrice={off ? 4 : null} currency="EUR" badge={off ? '−20%' : undefined} onAdd={() => wait(500)} />}</div>
      </main>
      <GlassDock aria-label="Apps" className="fixed inset-x-0 bottom-4 mx-auto max-w-[calc(100%-2rem)]">{APPS.filter((a) => shown.includes(a.id)).map((a) => <GlassDockItem key={a.id} label={a.label} color={a.color} icon={a.icon} running={app === a.id} badge={a.id === 'charge' && charge !== null && charge < 40 ? '!' : null} badgeLabel="low" onSelect={() => setApp(a.id)} />)}<GlassDockSeparator /><GlassDockItem label="More" icon={G('M5 12h14')} onSelect={() => setSetup(true)} /></GlassDock>
      <GlassDialog open={setup} onOpenChange={setSetup}><GlassDialogContent className="max-w-2xl"><GlassDialogTitle>What is in the dock</GlassDialogTitle><GlassTransferList aria-label="Apps in the dock" className="h-80" options={APPS.map((a) => ({ value: a.id, label: a.label, disabled: a.id === 'map' }))} value={shown} onValueChange={setShown} toLabel="In the dock" /><GlassDialogFooter><GlassDialogClose>Done</GlassDialogClose></GlassDialogFooter></GlassDialogContent></GlassDialog>
      <GlassSheet open={app === 'map' || app === 'charge'} onOpenChange={(o) => o || setApp(null)}><GlassSheetContent><GlassSheetTitle>Chargers</GlassSheetTitle><GlassSheetBody className="flex flex-col gap-3">
        <GlassMap ref={map} aria-label="Chargers" className="h-72 shrink-0" places={STOPS.map((s) => ({ ...s, color: s.free ? '#2f7d5f' : '#df2530' }))} selected={stop} onSelectedChange={setStop} shapes={route && at ? [{ kind: 'line', color: '#1e6ef4', width: 5, points: [[41.7, 44.75], [at.lat, at.lng]], label: 'The way' }] : []} actions={<GlassButtonGroupItem aria-label="All of them" onClick={() => map.current?.fit()}>{G('M4 4h16v16H4z')}</GlassButtonGroupItem>} />
        <div className="flex flex-wrap items-center gap-2"><span data-at className="flex-1">{at ? `${at.label}, ${at.free} free` : 'Choose one'}</span><GlassSoftButton disabled={!at} onClick={() => { setRoute(true); map.current?.fit([at!.id]) }}>Go there</GlassSoftButton><GlassSoftButton variant="solid" disabled={!at} onClick={async () => { if (!at!.free) return toast.error('No place is free there'); setOn((o) => !o); setDone((d) => [...new Set([...d, 'charge'])]) }}>{on ? 'Stop' : 'Charge'}</GlassSoftButton></div>
        <GlassVirtualList variant="bare" aria-label="All chargers" className="h-48 shrink-0" items={STOPS} itemKey={(s) => s.id}>{(s) => <GlassItem title={s.label} meta={s.detail} selected={s.id === stop} onClick={() => setStop(s.id)} />}</GlassVirtualList>
        <GlassCoupon offer="1 h free" title="First charge" code="VOLT" expires={null} defaultApplied={false} applied={off} onApply={async () => { await wait(500) }} onAppliedChange={setOff} /></GlassSheetBody></GlassSheetContent></GlassSheet>
      <GlassDialog open={app === 'park'} onOpenChange={(o) => o || setApp(null)}><GlassDialogContent><GlassDialogTitle>Park for how long?</GlassDialogTitle><GlassDurationPicker aria-label="Park for" className="w-full" value={until} onValueChange={setUntil} max={12 * 60 * MIN} step={10} /><p data-pay>{until ? `€${(until / MIN / 20).toFixed(2)}` : 'Turn the wheels'}</p><GlassDialogFooter><GlassDialogClose>Close</GlassDialogClose><GlassButton disabled={!until} onClick={() => { setPaid({ ms: until, status: 'valid' }); setDone((d) => [...new Set([...d, 'park'])]); setApp(null) }}>Pay</GlassButton></GlassDialogFooter></GlassDialogContent></GlassDialog>
      <GlassDialog open={app === 'web'} onOpenChange={(o) => o || setApp(null)}><GlassDialogContent className="max-w-2xl"><GlassDialogTitle>Pages</GlassDialogTitle><GlassBrowserTabs variant="plain" aria-label="Pages" items={tabs} onItemsChange={setTabs} defaultValue="p2">{tabs.map((t) => <GlassBrowserTabsPanel key={t.value} value={t.value} keepMounted className="mt-3"><label>Note on {t.label} <input className="w-32 border" /></label></GlassBrowserTabsPanel>)}</GlassBrowserTabs><GlassDialogClose>Close</GlassDialogClose></GlassDialogContent></GlassDialog>
      <GlassDialog open={app === 'music'} onOpenChange={(o) => o || setApp(null)}><GlassDialogContent><GlassDialogTitle>Said most on the radio</GlassDialogTitle><GlassWordCloud aria-label="Words" height={220} data={[['rain', 60], ['bridge', 40], ['late', 33], ['sun', 20], ['Tbilisi', 18], ['snow', 9]].map(([label, value]: any) => ({ label, value }))} /><GlassDialogClose>Close</GlassDialogClose></GlassDialogContent></GlassDialog>
      <GlassDialog open={app === 'shop'} onOpenChange={(o) => o || setApp(null)}><GlassDialogContent><GlassDialogTitle>Snacks</GlassDialogTitle><GlassProductCard title="Apple" price={null} onAdd={() => {}} addLabel="Take" /><GlassDialogClose>Close</GlassDialogClose></GlassDialogContent></GlassDialog>
    </div>
  )
}
export function Page() { const [t, s] = useState<GlassBrowserTab[]>([1, 2, 3, 4, 5].map((n) => ({ value: 'p' + n, label: `Page number ${n}` }))); return <GlassBrowserTabs aria-label="Pages" items={t} onItemsChange={s} defaultValue="p2" /> }
import { GlassSortableList } from '@/components/liquid-glass/glass-sortable-list'
export function List() { return <GlassSortableList defaultItems={[1, 2, 3, 4].map((n) => ({ value: 's' + n, label: 'Row ' + n }))} aria-label="Rows" /> }
