import { useState } from 'react'
import { all, flows, ws, tabs, seats, ic, pics, goods } from './parts'
import { GlassCallAction, GlassCallControl, GlassCallControls } from '@/components/liquid-glass/glass-call-controls'
import { GlassPageHeader, GlassPageHeaderBack } from '@/components/liquid-glass/glass-page-header'
import { GlassSankeyChart } from '@/components/liquid-glass/glass-sankey-chart'
import { GlassWorkspaceSwitcher } from '@/components/liquid-glass/glass-workspace-switcher'
import { GlassBrowserTabs, GlassBrowserTabsPanel } from '@/components/liquid-glass/glass-browser-tabs'
import { GlassStorageMeter } from '@/components/liquid-glass/glass-storage-meter'
import { GlassRadialMenu } from '@/components/liquid-glass/glass-radial-menu'
import { GlassSoftButton } from '@/components/liquid-glass/glass-soft-button'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassCard } from '@/components/liquid-glass/glass-card'
import { GlassPanel } from '@/components/liquid-glass/glass-panel'
void all; void seats; void pics; void goods; void GlassPanel
export const Calls = () => <main className="grid gap-10 p-4">{[false, true].map((l) => <GlassCallControls key={String(l)} showLabels={l} startedAt={null as any}>
  <GlassCallControl kind="microphone" /><GlassCallControl kind="camera" /><GlassCallControl kind="screen" className="max-sm:hidden" /><GlassCallControl kind="hand" /><GlassCallAction kind="leave" /></GlassCallControls>)}</main>
// A project page as one would build it
export const Work = () => {
  const [w, setW] = useState('harbour'); const [t, setT] = useState<any>(tabs); const [v, setV] = useState<string | null>('trip'); const [last, setLast] = useState('')
  return <div className="min-h-screen bg-white px-4 pt-3 pb-20 text-neutral-900 sm:px-8 dark:bg-[#1c1d20] dark:text-white">
    <div className="mb-3 flex items-center justify-between gap-3"><GlassWorkspaceSwitcher workspaces={ws} value={w} onValueChange={setW} onAdd={() => {}} /><GlassWorkspaceSwitcher compact workspaces={ws} /></div>
    <GlassPageHeader title="Budget 2027" description="What the harbour spends, and where it comes from." back={<GlassPageHeaderBack href="#x">Projects</GlassPageHeaderBack>} actions={<><GlassSoftButton size="lg" iconOnly aria-label="Share">{ic}</GlassSoftButton><GlassSoftButton size="lg" variant="solid">Publish</GlassSoftButton></>} />
    <GlassBrowserTabs aria-label="Files" items={t} onItemsChange={setT} value={v} onValueChange={setV} onAdd={() => { const value = 'n' + t.length; setT([...t, { value, label: 'Untitled' }]); setV(value) }}>{t.map((x: any) => <GlassBrowserTabsPanel key={x.value} value={x.value} className="px-4 pt-2 text-sm">{x.label}</GlassBrowserTabsPanel>)}</GlassBrowserTabs>
    <div className="mt-6 grid gap-6 md:grid-cols-2"><GlassSankeyChart aria-label="Money" data={flows} format={{ style: 'currency', currency: 'EUR', maximumFractionDigits: 0 }} /><div className="grid content-start gap-6"><GlassStorageMeter label="Files" max={128e9} data={[{ label: 'Photos', value: 46.4e9 }, { label: 'Videos', value: 31.8e9 }, { label: 'Mail', value: 0.3e9 }]} />
    <GlassCard className="p-5"><GlassStorageMeter size="lg" label="Seats" max={40} format={String} data={[{ label: 'Design', value: 9 }, { label: 'Sales', value: 14 }]} /></GlassCard></div></div>
    <div className="mt-6 grid gap-3">{Array.from({ length: 12 }, (_, i) => <div key={i} className="h-20 rounded-2xl" style={{ background: `hsl(${i * 40} 70% 55%)` }} />)}</div>
    <p role="status">{last}</p><GlassRadialMenu label="Add" className="fixed right-4 bottom-4" items={['Photo', 'Note', 'Place', 'Date'].map((label) => ({ label, icon: ic, onSelect: () => setLast(label) }))} />
    <GlassButton>End</GlassButton>
  </div>
}
