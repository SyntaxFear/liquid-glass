import { useState } from 'react'
import { GlassDock, GlassDockItem, GlassDockSeparator } from '@/components/liquid-glass/glass-dock'
import { GlassAnalogClock } from '@/components/liquid-glass/glass-analog-clock'
import { GlassLockScreen } from '@/components/liquid-glass/glass-lock-screen'
const W: any = window
W.said ??= []
const I = () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="4" y="6" width="16" height="12" rx="2" /></svg>
export function Dock() {
  const [run, setRun] = useState(false)
  return <div style={{ height: 1200 }}><GlassDock aria-label="Apps" className="fixed inset-x-0 bottom-4 mx-auto max-w-[calc(100%-2rem)]">
  <GlassDockItem label="Mail" icon={<I />} badge={3} running onSelect={() => { W.said.push('mail') }} />
  <GlassDockItem label="Notes" icon={<I />} running={run} runningLabel="läuft" onSelect={async () => { W.said.push('notes'); await new Promise((r) => setTimeout(r, 1200)); setRun(true) }} />
  <GlassDockItem label="Many" icon={<I />} badge={140} badgeLabel={(n) => `${n} neue`} color="#ff3b30" />
  <GlassDockItem label="Beta" icon={<I />} badge="New" />
  <GlassDockItem label="Zero" icon={<I />} badge={0} />
  <GlassDockItem label="Off" icon={<I />} disabled onSelect={() => W.said.push('off')} />
  <GlassDockItem label="Pic"><img alt="" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='10' height='10'%3E%3Crect width='10' height='10' fill='green'/%3E%3C/svg%3E" /></GlassDockItem>
  <GlassDockSeparator />
  <GlassDockItem label="Help" icon={<I />} asChild><a href="#help" /></GlassDockItem>
</GlassDock></div>
}
export const DockEmpty = () => <div id="e"><GlassDock aria-label="None">{[]}</GlassDock></div>
export const DockSm = () => <div className="flex flex-col items-start gap-8 pt-10">{(['sm', 'md', 'lg'] as const).map((s) => <GlassDock key={s} size={s} magnify={false} aria-label={s}><GlassDockItem label="A" icon={<I />} running /><GlassDockItem label="B" icon={<I />} badge={2} /></GlassDock>)}</div>
export const LockIn = () => <div><button id="out">outside</button><div className="relative h-[560px] w-80"><button id="in">inside</button><GlassLockScreen inline><p>Hello</p></GlassLockScreen></div></div>
export const Clock = () => <GlassAnalogClock seconds aria-label="Local time" />
