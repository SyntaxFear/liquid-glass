import { GlassCard } from '@/components/liquid-glass/glass-card'
import { GlassPanel } from '@/components/liquid-glass/glass-panel'
import { GlassKnob } from '@/components/liquid-glass/glass-knob'
import { GlassProgressCircle } from '@/components/liquid-glass/glass-progress-circle'
import { Checkbox } from '@/components/liquid-glass/controls/Checkbox'
import { RadioGroup } from '@/components/liquid-glass/controls/RadioGroup'
import { RangeSlider } from '@/components/liquid-glass/controls/RangeSlider'
import { Progress } from '@/components/liquid-glass/controls/Progress'
const All = () => (<div className="flex flex-col gap-3"><Progress label="Booked" value={70} /><RangeSlider label="Volume" value={40} onChange={() => {}} /><div className="flex items-center gap-5"><Checkbox label="On" checked onChange={() => {}} /><Checkbox label="Off" checked={false} onChange={() => {}} /><GlassKnob aria-label="Bass" size="sm" defaultValue={40} /><GlassProgressCircle label="" aria-label="x" value={60} /></div><RadioGroup label="Berth" value="lo" onChange={() => {}} options={[{ value: 'lo', label: 'Lower' }, { value: 'up', label: 'Upper' }]} /></div>)
export default function S() { return <div className="mx-auto grid max-w-4xl grid-cols-2 gap-6 p-6 text-neutral-900 dark:text-white"><GlassCard className="p-5"><All /></GlassCard><GlassCard className="p-5 [--glass-surface:#fafafa] dark:[--glass-surface:#2c2d30]"><All /></GlassCard><GlassPanel className="p-5"><All /></GlassPanel><div className="p-5"><All /></div></div> }
