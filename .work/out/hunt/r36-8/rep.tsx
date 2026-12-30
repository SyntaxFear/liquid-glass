import { GlassAppSwitcher } from '@/components/liquid-glass/glass-app-switcher'
import { GlassCompareSlider } from '@/components/liquid-glass/glass-compare-slider'
import { GlassDurationPicker } from '@/components/liquid-glass/glass-duration-picker'
import { GlassField, GlassFieldLabel, GlassFieldRow } from '@/components/liquid-glass/glass-field'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import { GlassPopover, GlassPopoverContent, GlassPopoverTrigger } from '@/components/liquid-glass/glass-popover'
import { GlassRadialMenu } from '@/components/liquid-glass/glass-radial-menu'
import { GlassCard } from '@/components/liquid-glass/glass-card'
import { GlassPanel } from '@/components/liquid-glass/glass-panel'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassStepper } from '@/components/liquid-glass/glass-stepper'
import { GlassKnob } from '@/components/liquid-glass/glass-knob'
import { GlassGauge } from '@/components/liquid-glass/glass-gauge'
import { GlassProgressCircle } from '@/components/liquid-glass/glass-progress-circle'
import { Checkbox } from '@/components/liquid-glass/controls/Checkbox'
import { Switch } from '@/components/liquid-glass/controls/Switch'
import { Progress } from '@/components/liquid-glass/controls/Progress'
import { RadioGroup } from '@/components/liquid-glass/controls/RadioGroup'
import { RangeSlider } from '@/components/liquid-glass/controls/RangeSlider'
import { useState } from 'react'
const pic = (c: string) => <div className="h-full w-full" style={{ background: c }} />
export const Comp = () => <main className="w-96 p-4"><GlassCompareSlider before={pic('#f00')} after={pic('#00f')} defaultValue={30} className="h-32" /><GlassCompareSlider orientation="vertical" before={pic('#f00')} after={pic('#00f')} defaultValue={70} className="mt-4 h-32" /></main>
const items = ['Photo', 'Note', 'Place', 'Date'].map((label) => ({ label, icon: <svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="8" /></svg> }))
export const Rad = () => <main className="relative h-[700px] p-4">{['size-20', 'w-full', 'absolute inset-x-0 bottom-40 mx-auto', 'absolute inset-0 m-auto', 'absolute right-24 bottom-24', 'self-center'].map((c) => <div key={c} data-r={c} className={c.startsWith('abs') ? '' : 'mb-4 flex flex-col'}><GlassRadialMenu label={c} items={items} className={c} /></div>)}</main>
const D = (p: any) => <GlassDurationPicker aria-label="Cook for" defaultValue={45 * 60000} {...p} />
export const Wheels = () => <main className="flex flex-col gap-4 p-4">
  <div data-b="field"><GlassField name="d"><GlassFieldLabel>Cook for</GlassFieldLabel><D /></GlassField></div>
  <div data-b="field-full"><GlassField name="d2"><GlassFieldLabel>Cook for</GlassFieldLabel><D className="w-full" /></GlassField></div>
  <div data-b="row"><GlassFieldRow><GlassField name="a"><GlassFieldLabel>Oven</GlassFieldLabel><D /></GlassField><GlassField name="b"><GlassFieldLabel>Rest</GlassFieldLabel><D /></GlassField></GlassFieldRow></div>
  <div data-b="two" className="grid grid-cols-2 gap-3"><D className="w-full" /><D className="w-full" /></div>
  <div data-b="flex1" className="flex gap-3"><GlassInput aria-label="n" className="min-w-0 flex-1" /><D /></div>
  <div data-b="three" className="flex gap-2"><D units={['h', 'min', 's']} /></div>
  <GlassPopover defaultOpen><GlassPopoverTrigger>Time</GlassPopoverTrigger><GlassPopoverContent className="w-56"><div data-b="pop"><D /></div></GlassPopoverContent></GlassPopover>
</main>
const Many = () => <>
  <Checkbox label="News" checked onChange={() => {}} /><Checkbox label="Off" checked={false} onChange={() => {}} /><Switch label="Let" checked onChange={() => {}} /><RadioGroup label="Speed" options={[{ value: 'a', label: 'Slow' }, { value: 'b', label: 'Fast' }]} value="a" onChange={() => {}} /><RangeSlider label="Vol" value={40} onChange={() => {}} /><Progress label="Up" value={40} />
  <GlassStepper aria-label="C" steps={['A', 'B', 'C'].map((v) => ({ value: v, label: v }))} defaultValue="B" /><div className="flex gap-4"><GlassKnob label="Gain" defaultValue={40} /><GlassProgressCircle label="p" value={60} /></div><GlassGauge label="g" value={60} />
</>
export const Waits = () => { const [on, set] = useState(false); const [k, key] = useState(0); (globalThis as any).late = set; (globalThis as any).again = key; return <main className="p-4 text-neutral-900 dark:text-white"><div className="grid w-[340px] gap-3"><Many key={k} />{on && <Many />}</div></main> }
export const Hundred = () => <main className="grid grid-cols-10 gap-3 p-4">{Array.from({ length: 100 }, (_, i) => <Checkbox key={i} label={`${i}`} defaultChecked={i % 2 === 0} />)}</main>
const Wall = Array.from({ length: 7 }, (_, i) => i)
export const Panes = () => { const [h, set] = useState(1); (globalThis as any).grow = set; return <main className="p-4 text-neutral-900 dark:text-white" style={{ background: 'repeating-linear-gradient(45deg,#7dd3fc 0 20px,#fde68a 20px 40px)' }}>
  <div className="columns-3 gap-4 *:mb-4 *:break-inside-avoid">{Wall.map((i) => <GlassCard key={i} className="p-4"><div style={{ height: 40 + i * 10 * h }}>Card {i}</div></GlassCard>)}<GlassPanel className="p-4">Panel<br />two</GlassPanel><GlassButton>Button</GlassButton></div>
  <div className="mt-4 grid grid-cols-3 gap-4"><GlassCard className="p-4">Grid</GlassCard><GlassPanel className="p-4"><div style={{ height: 60 * h }}>Grows</div></GlassPanel><div><GlassButton size="lg">Large</GlassButton><Switch label="On" checked onChange={() => {}} /></div></div>
</main> }
export const Apps = () => <main className="p-10"><GlassAppSwitcher defaultValue="mail" apps={[{ value: 'mail', label: 'Mail', icon: <b>M</b>, href: '#/mail' }, { value: 'docs', label: 'Docs', icon: <b>D</b>, href: '#/docs' }]} /></main>
