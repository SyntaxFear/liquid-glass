import { useState } from 'react'
import { GlassCombobox } from '@/components/liquid-glass/glass-combobox'
import { GlassVirtualKeyboard } from '@/components/liquid-glass/glass-virtual-keyboard'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import { GlassTreemap } from '@/components/liquid-glass/glass-treemap'
import { GlassRadarChart } from '@/components/liquid-glass/glass-radar-chart'
import { GlassGanttChart } from '@/components/liquid-glass/glass-gantt-chart'
import { GlassViewer360 } from '@/components/liquid-glass/glass-viewer-360'
import { GlassOrgChart } from '@/components/liquid-glass/glass-org-chart'
import { GlassOnboardingChecklist } from '@/components/liquid-glass/glass-onboarding-checklist'
import { GlassCallControl, GlassCallControls } from '@/components/liquid-glass/glass-call-controls'
import { GlassButton } from '@/components/liquid-glass/glass-button'
const W = () => window as any
const log = (k: string, v: any) => void ((W().log ??= {})[k] ??= []).push(v)
export const Kbd = () => <div className="flex w-96 flex-col gap-64"><GlassCombobox aria-label="City" options={[{ value: 'a', label: 'Amsterdam' }, { value: 'b', label: 'Berlin' }, { value: 'c', label: 'Athens' }]} onValueChange={(v) => log('c', v)} />
  <GlassInput aria-label="Fr" /><GlassVirtualKeyboard layout="azerty" id="k" locale="fr" /><GlassVirtualKeyboard layout={{ rows: ['abc', 'def', 'ghi'], shifted: ['123', '456', '789'] }} id="s" /></div>
const pic = (c: string) => `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="300" height="300"><rect width="300" height="300" fill="${c}"/></svg>`)}`
export const Finger = () => <div className="flex flex-col gap-4 pb-[1200px]">
  <GlassViewer360 alt="Shoe" images={['red', 'blue', 'green', 'gold', 'pink', 'teal'].map(pic)} className="w-60" onValueChange={(v) => log('v', v)} />
  <GlassRadarChart aria-label="Radar" data={[{ a: 'x', b: 1 }, { a: 'y', b: 2 }, { a: 'z', b: 3 }]} x="a" series={[{ key: 'b' }]} onActiveChange={(i) => log('r', i)} />
  <GlassTreemap aria-label="Tree" data={[{ label: 'P', children: [{ label: 'none', value: 0 }, { label: 'one', value: 5 }, { label: 'two', value: 9 }] }, { label: 'Q', children: [{ label: 'three', value: 3 }] }]} defaultActive={3} onActiveChange={(i) => log('t', i)} />
  <GlassGanttChart aria-label="Plan" defaultTasks={[{ value: 'a', label: 'A', start: '2026-10-01', end: '2026-10-20' }]} onTaskChange={(t) => log('g', t.start)} />
</div>
export const Gone = () => <div className="w-60"><GlassViewer360 alt="Gone" images={['/no1.jpg', '/no2.jpg']} /></div>
export function Rtl() {
  const [e, set] = useState<string[]>([])
  return <div className="flex flex-col gap-4"><GlassOrgChart aria-label="Firm" expanded={e} onExpandedChange={(x) => { log('e', x.join()); set(x) }} items={[{ value: 'ana', label: 'Ana', children: [{ value: 'leo', label: 'Leo' }] }]} />
    <GlassOnboardingChecklist title="Start" steps={[{ value: 'a', label: 'First', description: 'Alpha words' }, { value: 'b', label: 'Second', description: 'Hiddenphrase words' }]} />
    <GlassCallControls status="x"><GlassCallControl kind="microphone" level={0.8} /><GlassCallControl kind="speaker" tone="green" defaultPressed icon={<b>i</b>} pressedIcon={<b>P</b>} /><GlassCallControl kind="captions" /></GlassCallControls><GlassButton onClick={() => set(['ana'])}>All</GlassButton></div>
}
