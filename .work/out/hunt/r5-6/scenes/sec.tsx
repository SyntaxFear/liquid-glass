import { useState } from 'react'
import { GlassStepper } from '@/components/liquid-glass/glass-stepper'
import { GlassKnob } from '@/components/liquid-glass/glass-knob'
import { GlassProgressCircle } from '@/components/liquid-glass/glass-progress-circle'
import { Switch } from '@/components/liquid-glass/controls/Switch'
import { Checkbox } from '@/components/liquid-glass/controls/Checkbox'
import { RadioGroup } from '@/components/liquid-glass/controls/RadioGroup'
import { Progress } from '@/components/liquid-glass/controls/Progress'
import { RangeSlider } from '@/components/liquid-glass/controls/RangeSlider'
import { GlassTabs, GlassButton } from '@/components/liquid-glass'
const One = () => <div className="flex w-60 flex-col gap-4 p-4"><GlassStepper aria-label="s" defaultValue="b" steps={['a', 'b', 'c'].map((v) => ({ value: v, label: v }))} /><div className="flex gap-4"><Checkbox checked={false} label="No" /><Checkbox checked label="Yes" /></div><div className="flex gap-4"><Switch checked={false} label="Off" /><Switch checked label="On" /></div><RadioGroup options={[{ value: 'a', label: 'A' }, { value: 'b', label: 'B' }]} value="a" direction="horizontal" label="r" /><RangeSlider value={40} label="Vol" /><Progress value={60} label="Up" /><div className="flex gap-3"><GlassKnob defaultValue={40} label="Gain" size="sm" /><GlassProgressCircle value={60} label="x" size="lg" /></div><GlassTabs aria-label="t" value="a" onValueChange={() => {}} options={[{ value: 'a', label: 'Day' }, { value: 'b', label: 'Week' }]} /><GlassButton className="self-start">Go</GlassButton></div>
export default function Sec() { const [d, set] = useState(false); const [a, setA] = useState(false); return <div className="flex min-h-dvh flex-wrap content-start bg-white text-neutral-900 dark:bg-[#1c1d20] dark:text-white"><div className="basis-full"><button id="flip" onClick={() => set(!d)}>flip section</button> <button id="attr" onClick={() => setA(!a)}>flip attr</button> <button id="page" onClick={() => { const e = document.documentElement; e.dataset.theme = e.dataset.theme === 'dark' ? 'light' : 'dark' }}>page</button></div>
  <section><One /></section>
  <section className={d ? 'dark bg-[#1c1d20] text-white' : 'x'} style={d ? { '--glass-surface': '#1c1d20' } as any : undefined}><One /></section>
  <section data-theme={a ? 'dark' : undefined} className={a ? 'bg-[#1c1d20] text-white' : ''} style={a ? { '--glass-surface': '#1c1d20' } as any : undefined}><One /></section></div> }
