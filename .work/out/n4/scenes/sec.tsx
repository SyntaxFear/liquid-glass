import { useState } from 'react'
import { GlassStepper } from '@/components/liquid-glass/glass-stepper'
import { Switch } from '@/components/liquid-glass/controls/Switch'
import { Checkbox } from '@/components/liquid-glass/controls/Checkbox'
import { RadioGroup } from '@/components/liquid-glass/controls/RadioGroup'
import { RangeSlider } from '@/components/liquid-glass/controls/RangeSlider'
import { Progress } from '@/components/liquid-glass/controls/Progress'
import { GlassKnob } from '@/components/liquid-glass/glass-knob'
import { GlassProgressCircle } from '@/components/liquid-glass/glass-progress-circle'
import { GlassColorPicker } from '@/components/liquid-glass/glass-color-picker'
const One = () => <div className="flex w-72 flex-col gap-5 p-5"><GlassStepper aria-label="s" defaultValue="b" steps={['a', 'b', 'c'].map((v) => ({ value: v, label: v }))} /><Checkbox defaultChecked={false} {...({} as any)} label="Check" /><Checkbox {...({ defaultChecked: true } as any)} label="Checked" /><Switch label="Switch" {...({} as any)} /><RadioGroup {...({ options: [{ value: 'a', label: 'One' }, { value: 'b', label: 'Two' }], defaultValue: 'a', label: 'Radio' } as any)} /><RangeSlider {...({ defaultValue: 40, label: 'Range' } as any)} /><Progress {...({ value: 40, label: 'Progress' } as any)} /><div className="flex gap-4"><GlassKnob {...({ defaultValue: 40, label: 'Knob' } as any)} /><GlassProgressCircle {...({ value: 40, label: 'Circle' } as any)} /></div></div>
export default function Sec() {
  const inv = new URLSearchParams(location.search).get('theme') === 'dark'
  const [on, setOn] = useState(true)
  const c = inv ? (on ? 'light' : '') : on ? 'dark' : ''
  return <div className="flex bg-white text-neutral-900 dark:bg-[#1c1d20] dark:text-white"><button onClick={() => setOn(!on)} className="absolute top-0 left-0 text-xs">turn</button><One /><div data-sec style={{ '--glass-surface': 'initial' } as any} className={`${c} ${c === 'dark' ? 'bg-[#1c1d20] text-white' : c === 'light' ? 'bg-white text-neutral-900' : ''}`}><One /></div><div style={{ '--glass-surface': 'initial' } as any} data-theme={inv ? 'light' : 'dark'} className={inv ? 'bg-white text-neutral-900' : 'bg-[#1c1d20] text-white'}><One /></div></div>
}
