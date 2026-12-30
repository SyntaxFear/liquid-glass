import { Checkbox } from '@/components/liquid-glass/controls/Checkbox'
import { Switch } from '@/components/liquid-glass/controls/Switch'
import { RangeSlider } from '@/components/liquid-glass/controls/RangeSlider'
import { RadioGroup } from '@/components/liquid-glass/controls/RadioGroup'
import { Progress } from '@/components/liquid-glass/controls/Progress'
import { GlassStepper } from '@/components/liquid-glass/glass-stepper'
import { GlassChoiceCard, GlassChoiceCardGroup } from '@/components/liquid-glass/glass-choice-card'
import { GlassProgressCircle } from '@/components/liquid-glass/glass-progress-circle'
import { GlassGauge } from '@/components/liquid-glass/glass-gauge'
import { GlassBattery } from '@/components/liquid-glass/glass-battery'
import { GlassKnob } from '@/components/liquid-glass/glass-knob'
import { GlassStorageMeter } from '@/components/liquid-glass/glass-storage-meter'
const O = ['Tea', 'Milk', 'Bread'].map((label) => ({ value: label.toLowerCase(), label }))
export const Page = () => <main className="flex w-[358px] flex-col gap-4 p-4">
  <div data-k="checkbox"><Checkbox checked label="Send me letters" /></div><div data-k="checkbox off"><Checkbox checked={false} label="Not me" /></div>
  <div data-k="switch"><Switch checked label="Send me letters" /></div><div data-k="switch off"><Switch checked={false} label="Not me" /></div>
  <div data-k="radio"><RadioGroup options={O as any} value="milk" label="Food" /></div><div data-k="slider"><RangeSlider value={30} label="Volume" /></div><div data-k="progress"><Progress value={40} label="Upload" /></div>
  <div data-k="stepper"><GlassStepper aria-label="Checkout" steps={['Address', 'Delivery', 'Payment'].map((n) => ({ value: n, label: n }))} defaultValue="Delivery" /></div>
  <div data-k="choice"><GlassChoiceCardGroup aria-label="Food" defaultValue="tea">{O.map((x) => <GlassChoiceCard key={x.value} value={x.value} title={x.label} />)}</GlassChoiceCardGroup></div>
  <div className="flex items-center gap-4"><div data-k="circle"><GlassProgressCircle aria-label="Up" value={60} /></div><div data-k="battery"><GlassBattery aria-label="Phone" value={60} /></div><div data-k="knob"><GlassKnob label="Gain" defaultValue={30} /></div></div>
  <div data-k="gauge"><GlassGauge aria-label="Room" value={25} /></div>
  <div data-k="storage"><GlassStorageMeter data={[{ label: 'Photos', value: 40 }, { label: 'Mail', value: 20 }]} max={100} label="Disk" /></div>
</main>
